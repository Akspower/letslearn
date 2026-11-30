(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.StudioVision = api;
})(typeof window === "undefined" ? globalThis : window, function () {
  "use strict";
  function integer(x, lo, hi, name) {
    if (!Number.isInteger(x) || x < lo || x > hi) throw new RangeError(name);
    return x;
  }
  const clip = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
  function yuv(y, u, v, matrix = "601", range = "limited") {
    if (
      ![y, u, v].every((x) => Number.isFinite(x) && x >= 0 && x <= 255) ||
      !["601", "709"].includes(matrix) ||
      !["limited", "full"].includes(range)
    )
      throw new RangeError("Color contract");
    const kr = matrix === "601" ? 0.299 : 0.2126,
      kb = matrix === "601" ? 0.114 : 0.0722,
      kg = 1 - kr - kb;
    const yy = range === "limited" ? (y - 16) / 219 : y / 255,
      cb = (u - 128) / (range === "limited" ? 224 : 255),
      cr = (v - 128) / (range === "limited" ? 224 : 255);
    const r = yy + 2 * (1 - kr) * cr,
      b = yy + 2 * (1 - kb) * cb,
      g = (yy - kr * r - kb * b) / kg;
    const raw = [r, g, b].map((x) => x * 255);
    return { raw, rgb: raw.map((x) => Math.round(clip(x, 0, 255))) };
  }
  function format(s) {
    const { kind = "NV12", x = 2, y = 1, padding = 2 } = s;
    integer(x, 0, 3, "x");
    integer(y, 0, 3, "y");
    integer(padding, 0, 6, "padding");
    if (!["NV12", "UYVY", "RGB"].includes(kind)) throw new RangeError("format");
    const width = 4,
      height = 4,
      pitch = (kind === "RGB" ? 12 : kind === "UYVY" ? 8 : 4) + padding;
    const planes = [],
      selected = [];
    function plane(name, rows, visible, base, make) {
      const cells = [];
      for (let row = 0; row < rows; row++)
        for (let col = 0; col < pitch; col++)
          cells.push({
            offset: base + row * pitch + col,
            row,
            col,
            label: col >= visible ? "pad" : make(row, col),
          });
      planes.push({ name, rows, pitch, base, cells });
    }
    if (kind === "NV12") {
      plane("Y′", 4, 4, 0, (r, c) => `Y${r * 4 + c}`);
      plane(
        "CbCr",
        2,
        4,
        pitch * 4,
        (r, c) => `${c % 2 ? "V" : "U"}${r * 2 + Math.floor(c / 2)}`,
      );
      selected.push(
        y * pitch + x,
        4 * pitch + Math.floor(y / 2) * pitch + 2 * Math.floor(x / 2),
        4 * pitch + Math.floor(y / 2) * pitch + 2 * Math.floor(x / 2) + 1,
      );
    } else if (kind === "UYVY") {
      plane(
        "Packed UYVY",
        4,
        8,
        0,
        (r, c) =>
          ["U", "Y", "V", "Y"][c % 4] +
          (c % 2 ? r * 4 + Math.floor(c / 2) : r * 2 + Math.floor(c / 4)),
      );
      const pair = y * pitch + 4 * Math.floor(x / 2);
      selected.push(pair + 1 + 2 * (x % 2), pair, pair + 2);
    } else {
      plane(
        "Interleaved RGB",
        4,
        12,
        0,
        (r, c) => "RGB"[c % 3] + (r * 4 + Math.floor(c / 3)),
      );
      selected.push(...[0, 1, 2].map((c) => y * pitch + 3 * x + c));
    }
    return {
      kind,
      width,
      height,
      pitch,
      planes,
      selected,
      allocation: pitch * (kind === "NV12" ? 6 : 4),
      visible: kind === "NV12" ? 24 : kind === "UYVY" ? 32 : 48,
      shared:
        kind === "NV12"
          ? [2 * Math.floor(x / 2), 2 * Math.floor(y / 2), 2, 2]
          : kind === "UYVY"
            ? [2 * Math.floor(x / 2), y, 2, 1]
            : [x, y, 1, 1],
    };
  }
  function strides(shape) {
    let v = 1;
    return shape
      .map((_, i) => {
        const at = shape.length - i - 1,
          r = v;
        v *= integer(shape[at], 1, 100000, "shape");
        return r;
      })
      .reverse();
  }
  function offset(shape, st, coords) {
    if (shape.length !== st.length || shape.length !== coords.length)
      throw new RangeError("rank");
    return coords.reduce(
      (n, x, i) => n + integer(x, 0, shape[i] - 1, "coordinate") * st[i],
      0,
    );
  }
  function broadcast(a, b) {
    const n = Math.max(a.length, b.length),
      out = [];
    for (let i = 1; i <= n; i++) {
      const x = a[a.length - i] ?? 1,
        y = b[b.length - i] ?? 1;
      integer(x, 1, 100000, "axis");
      integer(y, 1, 100000, "axis");
      if (x !== y && x !== 1 && y !== 1)
        throw new RangeError("incompatible broadcast");
      out.unshift(Math.max(x, y));
    }
    return out;
  }
  function tensor(s) {
    const {
      layout = "NCHW",
      order = "RGB",
      x = 1,
      y = 0,
      c = 0,
      normalized = 1,
    } = s;
    if (!["NCHW", "NHWC"].includes(layout) || !["RGB", "BGR"].includes(order))
      throw new RangeError("tensor contract");
    integer(x, 0, 2, "x");
    integer(y, 0, 1, "y");
    integer(c, 0, 2, "c");
    const source = Array.from(
      { length: 18 },
      (_, i) =>
        20 +
        60 * (i % 3) +
        20 * Math.floor(i / 9) +
        5 * Math.floor((i % 9) / 3),
    );
    const shape = layout === "NCHW" ? [1, 3, 2, 3] : [1, 2, 3, 3],
      st = strides(shape),
      data = Array(18),
      means = [0.5, 0.4, 0.3],
      std = [0.25, 0.2, 0.1];
    for (let yy = 0; yy < 2; yy++)
      for (let xx = 0; xx < 3; xx++)
        for (let cc = 0; cc < 3; cc++) {
          const src = (yy * 3 + xx) * 3 + (order === "RGB" ? cc : 2 - cc);
          const at =
            layout === "NCHW" ? cc * 6 + yy * 3 + xx : (yy * 3 + xx) * 3 + cc;
          data[at] = normalized
            ? (source[src] / 255 - means[cc]) / std[cc]
            : source[src];
        }
    const src = (y * 3 + x) * 3 + (order === "RGB" ? c : 2 - c),
      at = offset(shape, st, layout === "NCHW" ? [0, c, y, x] : [0, y, x, c]);
    return {
      source,
      shape,
      strides: st,
      data,
      src,
      at,
      value: data[at],
      raw: source[src],
      mean: means[c],
      std: std[c],
      wrong: source[at],
    };
  }
  function geometry(s) {
    const { w = 5, h = 5, k = 3, stride = 1, dilation = 1, pad = 1 } = s;
    integer(w, 1, 12, "width");
    integer(h, 1, 12, "height");
    integer(k, 1, 5, "kernel");
    integer(stride, 1, 4, "stride");
    integer(dilation, 1, 3, "dilation");
    integer(pad, 0, 3, "padding");
    const effective = dilation * (k - 1) + 1,
      ow = Math.floor((w + 2 * pad - effective) / stride) + 1,
      oh = Math.floor((h + 2 * pad - effective) / stride) + 1;
    if (ow < 1 || oh < 1)
      throw new RangeError(
        "Effective kernel is larger than padded input. Reduce kernel/dilation or add padding.",
      );
    return { w, h, k, stride, dilation, pad, effective, ow, oh };
  }
  function conv(s) {
    const m = geometry(s),
      { cin = 2, cout = 2, groups = 1, oc = 0, ox = 0, oy = 0 } = s;
    integer(cin, 1, 8, "input channels");
    integer(cout, 1, 8, "output channels");
    integer(groups, 1, 8, "groups");
    if (cin % groups || cout % groups)
      throw new RangeError("Groups must divide both channel counts.");
    integer(oc, 0, cout - 1, "output channel");
    integer(ox, 0, m.ow - 1, "output x");
    integer(oy, 0, m.oh - 1, "output y");
    const input = Array.from(
        { length: cin * m.w * m.h },
        (_, i) => (i % 9) - 4,
      ),
      terms = [];
    const weight = (o, c, ky, kx) => ((o + c + ky + kx) % 3) - 1;
    function at(o, x, y, record = false) {
      let sum = 0;
      const first = Math.floor(o / (cout / groups)) * (cin / groups);
      for (let c = first; c < first + cin / groups; c++)
        for (let ky = 0; ky < m.k; ky++)
          for (let kx = 0; kx < m.k; kx++) {
            const ix = x * m.stride - m.pad + kx * m.dilation,
              iy = y * m.stride - m.pad + ky * m.dilation,
              valid = ix >= 0 && ix < m.w && iy >= 0 && iy < m.h,
              value = valid ? input[(c * m.h + iy) * m.w + ix] : 0,
              w = weight(o, c - first, ky, kx);
            sum += value * w;
            if (record)
              terms.push({
                c,
                ix,
                iy,
                ky,
                kx,
                valid,
                value,
                weight: w,
                product: value * w,
                sum,
              });
          }
      return sum;
    }
    const output = [];
    for (let o = 0; o < cout; o++)
      for (let y = 0; y < m.oh; y++)
        for (let x = 0; x < m.ow; x++) output.push(at(o, x, y));
    const value = at(oc, ox, oy, true),
      params = cout * (cin / groups) * m.k * m.k;
    return {
      ...m,
      cin,
      cout,
      groups,
      input,
      output,
      terms,
      value,
      params,
      macs: params * m.ow * m.oh,
      group: Math.floor(oc / (cout / groups)),
    };
  }
  const poolInput = [-4, -2, -2, -5, -3, 6, 6, -1, -8, 2, 4, 3, -7, -6, 1, 0];
  function pool(s) {
    const {
      kind = "max",
      k = 2,
      stride = 2,
      pad = 0,
      include = 0,
      adaptive = 0,
      target = 2,
      ox = 0,
      oy = 0,
    } = s;
    if (!["max", "average", "min"].includes(kind))
      throw new RangeError("pool kind");
    integer(target, 1, 4, "target");
    const g = geometry({ w: 4, h: 4, k, stride, pad, dilation: 1 });
    const ow = adaptive ? target : g.ow,
      oh = adaptive ? target : g.oh;
    integer(ox, 0, ow - 1, "x");
    integer(oy, 0, oh - 1, "y");
    const input = s.input ? s.input.slice() : poolInput.slice();
    if (input.length !== 16 || !input.every(Number.isFinite))
      throw new RangeError("input");
    function windowAt(x, y) {
      const x0 = adaptive ? Math.floor((x * 4) / ow) : x * stride - pad,
        y0 = adaptive ? Math.floor((y * 4) / oh) : y * stride - pad,
        x1 = adaptive ? Math.ceil(((x + 1) * 4) / ow) : x0 + k,
        y1 = adaptive ? Math.ceil(((y + 1) * 4) / oh) : y0 + k;
      const cells = [];
      for (let yy = y0; yy < y1; yy++)
        for (let xx = x0; xx < x1; xx++)
          cells.push({
            x: xx,
            y: yy,
            valid: xx >= 0 && xx < 4 && yy >= 0 && yy < 4,
            index: yy * 4 + xx,
            value:
              xx >= 0 && xx < 4 && yy >= 0 && yy < 4 ? input[yy * 4 + xx] : 0,
          });
      const valid = cells.filter((c) => c.valid);
      if (!valid.length) throw new RangeError("empty pool");
      const divisor = include && !adaptive ? cells.length : valid.length;
      let winner = valid[0];
      for (const c of valid)
        if (kind === "min" ? c.value < winner.value : c.value > winner.value)
          winner = c;
      const value =
        kind === "average"
          ? valid.reduce((a, c) => a + c.value, 0) / divisor
          : winner.value;
      return { cells, valid, divisor, winner, value, x0, y0, x1, y1 };
    }
    const selected = windowAt(ox, oy),
      gradient = Array(16).fill(0),
      output = [];
    if (kind === "average")
      for (const c of selected.valid) gradient[c.index] = 1 / selected.divisor;
    else gradient[selected.winner.index] = 1;
    for (let y = 0; y < oh; y++)
      for (let x = 0; x < ow; x++) output.push(windowAt(x, y).value);
    return { input, output, ow, oh, selected, gradient };
  }
  function resize(s) {
    const { mode = "nearest", size = 3, phase = 0 } = s;
    if (!["nearest", "linear", "area"].includes(mode))
      throw new RangeError("resize mode");
    integer(size, 2, 12, "output size");
    integer(phase, 0, 1, "phase");
    if (mode === "area" && size !== 3)
      throw new RangeError("This area model is exactly 6×6 → 3×3.");
    const input = Array.from(
        { length: 36 },
        (_, i) => (Math.floor(i / 6) + (i % 6) + phase) % 2,
      ),
      output = [];
    const sample = (x, y) => input[clip(y, 0, 5) * 6 + clip(x, 0, 5)];
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        if (mode === "nearest")
          output.push(
            sample(Math.floor((x * 6) / size), Math.floor((y * 6) / size)),
          );
        else if (mode === "area")
          output.push(
            (sample(2 * x, 2 * y) +
              sample(2 * x + 1, 2 * y) +
              sample(2 * x, 2 * y + 1) +
              sample(2 * x + 1, 2 * y + 1)) /
              4,
          );
        else {
          const sx = ((x + 0.5) * 6) / size - 0.5,
            sy = ((y + 0.5) * 6) / size - 0.5,
            x0 = Math.floor(sx),
            y0 = Math.floor(sy),
            a = sx - x0,
            b = sy - y0;
          output.push(
            (1 - a) * (1 - b) * sample(x0, y0) +
              a * (1 - b) * sample(x0 + 1, y0) +
              (1 - a) * b * sample(x0, y0 + 1) +
              a * b * sample(x0 + 1, y0 + 1),
          );
        }
      }
    return {
      input,
      output,
      size,
      mean: output.reduce((a, b) => a + b, 0) / output.length,
    };
  }
  function letterbox(w, h, dw, dh) {
    for (const x of [w, h, dw, dh]) integer(x, 1, 10000, "dimension");
    const r = Math.min(dw / w, dh / h),
      rw = Math.max(1, Math.round(w * r)),
      rh = Math.max(1, Math.round(h * r)),
      left = Math.floor((dw - rw) / 2),
      top = Math.floor((dh - rh) / 2);
    return {
      rw,
      rh,
      left,
      top,
      right: dw - rw - left,
      bottom: dh - rh - top,
      sx: rw / w,
      sy: rh / h,
    };
  }
  return {
    yuv,
    format,
    strides,
    offset,
    broadcast,
    tensor,
    geometry,
    conv,
    pool,
    resize,
    letterbox,
  };
});
