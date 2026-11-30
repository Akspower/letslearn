const test = require("node:test"),
  a = require("node:assert/strict"),
  E = require("../assets/vision-engine.js");
const near = (x, y, t = 1e-8) => a.ok(Math.abs(x - y) < t, `${x} != ${y}`);
test("all bounded pixel addresses point to visible samples, never padding", () => {
  let count = 0;
  for (const kind of ["NV12", "UYVY", "RGB"])
    for (let padding = 0; padding <= 6; padding++)
      for (let y = 0; y < 4; y++)
        for (let x = 0; x < 4; x++) {
          const m = E.format({ kind, padding, x, y });
          const cells = m.planes.flatMap((p) => p.cells);
          a.equal(cells.length, m.allocation);
          for (const i of m.selected) {
            a.ok(i >= 0 && i < m.allocation);
            a.notEqual(cells[i].label, "pad");
          }
          a.equal(cells.filter((c) => c.label !== "pad").length, m.visible);
          count++;
        }
  a.equal(count, 336);
  a.deepEqual(
    E.format({ kind: "NV12", x: 2, y: 1, padding: 2 }).selected,
    [8, 26, 27],
  );
  a.deepEqual(
    E.format({ kind: "UYVY", x: 2, y: 1, padding: 2 }).selected,
    [15, 14, 16],
  );
});
test("color contracts preserve neutral black/white and distinguish range/matrix", () => {
  for (const matrix of ["601", "709"]) {
    a.deepEqual(E.yuv(16, 128, 128, matrix, "limited").rgb, [0, 0, 0]);
    a.deepEqual(E.yuv(235, 128, 128, matrix, "limited").rgb, [255, 255, 255]);
    a.deepEqual(E.yuv(16, 128, 128, matrix, "full").rgb, [16, 16, 16]);
  }
  a.deepEqual(E.yuv(100, 90, 180).rgb, [181, 70, 21]);
  a.notDeepEqual(
    E.yuv(100, 90, 180, "601").rgb,
    E.yuv(100, 90, 180, "709").rgb,
  );
  for (const y of [0, 16, 128, 235, 255])
    for (const u of [0, 128, 255])
      for (const v of [0, 128, 255])
        a.ok(E.yuv(y, u, v).rgb.every((x) => x >= 0 && x <= 255));
});
test("tensor permutation maps every coordinate uniquely; normalization follows output channel", () => {
  for (const layout of ["NCHW", "NHWC"])
    for (const order of ["RGB", "BGR"])
      for (const normalized of [0, 1]) {
        const seen = new Set();
        for (let y = 0; y < 2; y++)
          for (let x = 0; x < 3; x++)
            for (let c = 0; c < 3; c++) {
              const m = E.tensor({ layout, order, normalized, y, x, c });
              seen.add(m.at);
              const raw =
                20 + 60 * (order === "RGB" ? c : 2 - c) + 20 * y + 5 * x;
              near(
                m.value,
                normalized
                  ? (raw / 255 - [0.5, 0.4, 0.3][c]) / [0.25, 0.2, 0.1][c]
                  : raw,
              );
            }
        a.equal(seen.size, 18);
      }
  a.deepEqual(E.strides([1, 3, 2, 3]), [18, 6, 3, 1]);
  a.equal(E.offset([3, 2], [1, 3], [2, 1]), 5);
  a.equal(E.tensor({ normalized: 0 }).value, 25);
  a.equal(E.tensor({ normalized: 0 }).wrong, 80);
});
test("broadcast detects mismatch but also exposes legal wrong-axis normalization", () => {
  a.deepEqual(E.broadcast([1, 3, 2, 3], [1, 3, 1, 1]), [1, 3, 2, 3]);
  a.deepEqual(E.broadcast([1, 3, 2, 3], [3]), [1, 3, 2, 3]);
  a.throws(() => E.broadcast([1, 3, 2, 4], [3]), RangeError);
  a.deepEqual(E.broadcast([], [2, 3]), [2, 3]);
});
function referenceConv(s) {
  const ke = s.dilation * (s.k - 1) + 1,
    oh = Math.floor((s.h + 2 * s.pad - ke) / s.stride) + 1,
    ow = Math.floor((s.w + 2 * s.pad - ke) / s.stride) + 1;
  const out = Array(s.cout * oh * ow).fill(0);
  // Scatter real input samples into outputs: independent traversal from the gather implementation.
  for (let c = 0; c < s.cin; c++)
    for (let iy = 0; iy < s.h; iy++)
      for (let ix = 0; ix < s.w; ix++) {
        const group = Math.floor(c / (s.cin / s.groups)),
          local = c % (s.cin / s.groups),
          v = (((c * s.h + iy) * s.w + ix) % 9) - 4;
        for (
          let o = (group * s.cout) / s.groups;
          o < ((group + 1) * s.cout) / s.groups;
          o++
        )
          for (let ky = 0; ky < s.k; ky++)
            for (let kx = 0; kx < s.k; kx++) {
              const yy = (iy + s.pad - ky * s.dilation) / s.stride,
                xx = (ix + s.pad - kx * s.dilation) / s.stride;
              if (
                Number.isInteger(xx) &&
                Number.isInteger(yy) &&
                xx >= 0 &&
                xx < ow &&
                yy >= 0 &&
                yy < oh
              )
                out[(o * oh + yy) * ow + xx] +=
                  v * (((o + local + ky + kx) % 3) - 1);
            }
      }
  return out;
}
test("convolution agrees with independent scatter reference across group/shape/tail matrix", () => {
  let count = 0;
  for (const h of [3, 5])
    for (const w of [3, 5])
      for (const k of [1, 3])
        for (const stride of [1, 2])
          for (const dilation of [1, 2])
            for (const pad of [0, 1])
              for (const cin of [2, 4])
                for (const cout of [2, 4])
                  for (const groups of [1, 2, 4]) {
                    const s = {
                      h,
                      w,
                      k,
                      stride,
                      dilation,
                      pad,
                      cin,
                      cout,
                      groups,
                    };
                    if (
                      cin % groups ||
                      cout % groups ||
                      h + 2 * pad < dilation * (k - 1) + 1 ||
                      w + 2 * pad < dilation * (k - 1) + 1
                    )
                      continue;
                    const m = E.conv(s);
                    a.deepEqual(m.output, referenceConv(s));
                    a.equal(m.macs, m.output.length * (cin / groups) * k * k);
                    a.equal(m.terms.at(-1).sum, m.value);
                    count++;
                  }
  a.ok(count > 400);
  console.log("Convolution configurations:", count);
  const m = E.conv({ cin: 4, cout: 4, groups: 2, stride: 2 });
  a.deepEqual(m.output.slice(0, 9), [-5, 8, 5, -5, 0, -5, 5, -10, 9]);
  a.equal(m.params, 72);
  a.equal(m.macs, 648);
});
test("pooling values, negative borders, ties, and adaptive overlaps are explicit", () => {
  a.deepEqual(E.pool({}).output, [6, 6, 2, 4]);
  a.deepEqual(E.pool({ kind: "average" }).output, [-0.75, -0.5, -4.75, 2]);
  a.equal(E.pool({ kind: "max", pad: 1 }).selected.value, -4);
  a.equal(E.pool({ kind: "average", pad: 1, include: 0 }).selected.value, -4);
  a.equal(E.pool({ kind: "average", pad: 1, include: 1 }).selected.value, -1);
  a.equal(E.pool({ input: Array(16).fill(7) }).selected.winner.index, 0);
  const m = E.pool({ adaptive: 1, target: 3, ox: 1, oy: 0 });
  a.deepEqual([m.selected.x0, m.selected.x1], [1, 3]);
  near(E.pool({ kind: "average", adaptive: 1, target: 1 }).selected.value, -1);
});
test("pooling gradients match finite differences away from ties, including padded denominators", () => {
  const input = Array.from({ length: 16 }, (_, i) => i - 8 + 0.01 * i * i),
    eps = 1e-5;
  let checks = 0;
  for (const kind of ["max", "min", "average"])
    for (const pad of [0, 1])
      for (const include of [0, 1])
        for (const adaptive of [0, 1]) {
          const s = {
            kind,
            pad,
            include,
            adaptive,
            target: 3,
            ox: 0,
            oy: 0,
            input,
          };
          const m = E.pool(s);
          for (let i = 0; i < 16; i++) {
            const plus = input.slice(),
              minus = input.slice();
            plus[i] += eps;
            minus[i] -= eps;
            const numeric =
              (E.pool({ ...s, input: plus }).selected.value -
                E.pool({ ...s, input: minus }).selected.value) /
              (2 * eps);
            near(m.gradient[i], numeric, 1e-7);
            checks++;
          }
        }
  a.equal(checks, 384);
});
test("resampling exposes phase aliasing and bounded interpolated values", () => {
  a.ok(E.resize({ mode: "nearest", phase: 0 }).output.every((x) => x === 0));
  a.ok(E.resize({ mode: "nearest", phase: 1 }).output.every((x) => x === 1));
  for (const phase of [0, 1])
    for (const mode of ["area", "linear"])
      a.ok(E.resize({ mode, phase }).output.every((x) => x === 0.5));
  const up = E.resize({ mode: "linear", size: 9 });
  near(up.output[1], 0.5);
  a.ok(up.output.every((x) => x >= 0 && x <= 1));
});
test("letterbox actual scales and asymmetric integer padding round-trip coordinates", () => {
  a.deepEqual(E.letterbox(640, 480, 640, 640), {
    rw: 640,
    rh: 480,
    left: 0,
    top: 80,
    right: 0,
    bottom: 80,
    sx: 1,
    sy: 1,
  });
  for (const [w, h, dw, dh] of [
    [641, 479, 640, 640],
    [1280, 721, 320, 321],
    [3, 7, 8, 8],
  ]) {
    const m = E.letterbox(w, h, dw, dh);
    a.equal(m.left + m.rw + m.right, dw);
    a.equal(m.top + m.rh + m.bottom, dh);
    for (const x of [0, w / 3, w]) near((x * m.sx + m.left - m.left) / m.sx, x);
    for (const y of [0, h / 3, h]) near((y * m.sy + m.top - m.top) / m.sy, y);
  }
});
test("invalid contracts fail visibly rather than returning plausible numbers", () => {
  for (const fn of [
    () => E.format({ x: 4 }),
    () => E.format({ kind: "TILED" }),
    () => E.yuv(NaN, 128, 128),
    () => E.offset([2], [1], [2]),
    () => E.geometry({ h: 1, w: 1, k: 5 }),
    () => E.conv({ groups: 3 }),
    () => E.pool({ input: [1] }),
    () => E.resize({ mode: "area", size: 9 }),
    () => E.letterbox(0, 1, 3, 3),
  ])
    a.throws(fn, RangeError);
});
