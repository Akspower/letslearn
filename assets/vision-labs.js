(function () {
  "use strict";
  const E = window.StudioVision;
  const defaults = {
    "pixel-formats": {
      kind: "NV12",
      x: 2,
      y: 1,
      padding: 2,
      luma: 100,
      u: 90,
      v: 180,
      matrix: "601",
      range: "limited",
    },
    "tensor-layout": {
      layout: "NCHW",
      order: "RGB",
      x: 1,
      y: 0,
      c: 0,
      normalized: 1,
    },
    convolution: {
      w: 5,
      h: 5,
      k: 3,
      stride: 1,
      dilation: 1,
      pad: 1,
      cin: 2,
      cout: 2,
      groups: 1,
      oc: 0,
      ox: 1,
      oy: 1,
      term: 0,
      channel: 0,
    },
    pooling: {
      kind: "max",
      k: 2,
      stride: 2,
      pad: 0,
      include: 0,
      adaptive: 0,
      target: 2,
      ox: 0,
      oy: 0,
    },
    resampling: { mode: "nearest", size: 3, phase: 0 },
  };
  const states = Object.fromEntries(
    Object.entries(defaults).map(([k, v]) => [k, { ...v }]),
  );
  const titles = {
    "pixel-formats": "Find the samples behind one pixel",
    "tensor-layout": "Same values. Different addresses.",
    convolution: "Follow a filter through the image",
    pooling: "What survives the window?",
    resampling: "Watch a pattern disappear",
  };
  const f = (x) => (Number.isFinite(x) ? Number(x.toFixed(4)).toString() : "—");
  function range(id, key, label, min, max) {
    return `<div class="control"><label for="vx-${key}">${label}<output data-vx-value="${key}">${states[id][key]}</output></label><input id="vx-${key}" data-vx="${key}" type="range" min="${min}" max="${max}" step="1" value="${states[id][key]}"></div>`;
  }
  function select(id, key, label, items) {
    return `<div class="control"><label for="vx-${key}">${label}</label><select id="vx-${key}" data-vx="${key}">${items
      .map((x) => {
        const [v, l] = Array.isArray(x) ? x : [x, x];
        return `<option value="${v}" ${String(states[id][key]) === String(v) ? "selected" : ""}>${l}</option>`;
      })
      .join("")}</select></div>`;
  }
  function controls(id) {
    const r = (...args) => range(id, ...args),
      q = (...args) => select(id, ...args);
    if (id === "pixel-formats")
      return (
        q("kind", "Storage format", ["NV12", "UYVY", "RGB"]) +
        r("padding", "Padding per row · bytes", 0, 6) +
        r("x", "Pixel x", 0, 3) +
        r("y", "Pixel y", 0, 3) +
        `<details><summary>Color conversion contract</summary>${
          q("matrix", "Y′CbCr matrix", [
            ["601", "BT.601"],
            ["709", "BT.709"],
          ]) +
          q("range", "Code-value range", ["limited", "full"]) +
          r("luma", "Y′ sample", 0, 255) +
          r("u", "Cb / U sample", 0, 255) +
          r("v", "Cr / V sample", 0, 255)
        }</details>`
      );
    if (id === "tensor-layout")
      return (
        q("layout", "Contiguous output layout", ["NCHW", "NHWC"]) +
        q("order", "Output channel order", ["RGB", "BGR"]) +
        q("normalized", "Numeric transformation", [
          [1, "(byte / 255 − mean) / std"],
          [0, "Raw byte value as a number"],
        ]) +
        r("x", "Pixel x", 0, 2) +
        r("y", "Pixel y", 0, 1) +
        r("c", "Output channel", 0, 2)
      );
    if (id === "convolution")
      return (
        r("w", "Input width", 3, 7) +
        r("h", "Input height", 3, 7) +
        r("k", "Kernel side", 1, 3) +
        r("stride", "Stride", 1, 2) +
        r("dilation", "Dilation", 1, 2) +
        r("pad", "Zero padding per side", 0, 2) +
        q("cin", "Input channels", [2, 4]) +
        q("cout", "Output channels", [2, 4]) +
        q("groups", "Groups", [1, 2, 4]) +
        r("oc", "Output channel", 0, states[id].cout - 1) +
        r("channel", "Shown input channel", 0, states[id].cin - 1) +
        r("term", "Multiply–accumulate step", 0, 35)
      );
    if (id === "pooling")
      return (
        q("kind", "Reduction", ["max", "average", "min"]) +
        q("adaptive", "Window placement", [
          [0, "Fixed kernel / stride"],
          [1, "Adaptive target"],
        ]) +
        r("k", "Fixed kernel side", 2, 3) +
        r("stride", "Fixed stride", 1, 2) +
        r("pad", "Fixed padding", 0, 1) +
        q("include", "Average denominator", [
          [0, "Exclude padding"],
          [1, "Include zero padding"],
        ]) +
        r("target", "Adaptive output side", 1, 4)
      );
    return (
      q("mode", "Sampling rule", [
        ["nearest", "Nearest · asymmetric / floor"],
        ["linear", "Bilinear · half-pixel / clamp"],
        ["area", "Area · exact 2×2 box"],
      ]) +
      q("size", "Output side", [
        [3, "3 · downsample"],
        [9, "9 · upsample"],
      ]) +
      q("phase", "Checkerboard phase", [
        [0, "Original"],
        [1, "Shift by one pixel"],
      ])
    );
  }
  function grid(
    values,
    w,
    {
      selected = [],
      winner = [],
      gradient = false,
      output = false,
      channel = 0,
      title = "",
    } = {},
  ) {
    return `<div class="vx-matrix"><p class="matrix-label">${title}</p><div class="vx-grid" style="--vx-cols:${w}">${values
      .map((v, i) => {
        const sel = selected.includes(i),
          win = winner.includes(i),
          cls = `vx-cell ${sel ? "active" : ""} ${win ? "winner" : ""} ${gradient ? "gradient" : ""}`;
        return output
          ? `<button class="${cls}" data-vx-output="${i}" data-vx-width="${w}" aria-label="Output row ${Math.floor(i / w)} column ${i % w}: ${f(v)}" aria-pressed="${sel}">${f(v)}</button>`
          : `<span class="${cls}" title="row ${Math.floor(i / w)}, column ${i % w}, value ${f(v)}" style="--vx-strength:${Math.min(0.65, Math.abs(v) / 10)}">${f(v)}</span>`;
      })
      .join("")}</div></div>`;
  }
  function metrics(items) {
    return `<div class="metrics">${items.map(([k, v]) => `<div class="metric"><span class="metric-label">${k}</span><span class="metric-value">${v}</span></div>`).join("")}</div>`;
  }
  function visual(id, s) {
    if (id === "pixel-formats") {
      const m = E.format(s),
        col = E.yuv(s.luma, s.u, s.v, s.matrix, s.range),
        sh = m.shared;
      const picture = Array.from(
        { length: 16 },
        (_, i) =>
          `<span class="vx-pixel ${i % 4 >= sh[0] && i % 4 < sh[0] + sh[2] && Math.floor(i / 4) >= sh[1] && Math.floor(i / 4) < sh[1] + sh[3] ? "shared" : ""} ${i === s.y * 4 + s.x ? "active" : ""}">${i % 4},${Math.floor(i / 4)}</span>`,
      ).join("");
      return `<div class="vx-format-head"><div><p class="matrix-label">4 × 4 image · highlighted shared samples</p><div class="vx-pixels">${picture}</div></div><p class="lab-caption">${s.kind === "NV12" ? "One U/V pair serves a 2×2 luma region." : s.kind === "UYVY" ? "One U/V pair serves two horizontal pixels." : "Each pixel has its own R, G and B samples."}<br>Outline = selected pixel. Shaded region = shared chroma footprint.</p></div>${m.planes
        .map(
          (p) =>
            `<p class="matrix-label">${p.name} · base ${p.base} · pitch ${p.pitch} bytes</p><div class="vx-plane">${Array.from(
              { length: p.rows },
              (_, r) =>
                `<div class="vx-byte-row">${p.cells
                  .filter((c) => c.row === r)
                  .map(
                    (c) =>
                      `<span class="vx-byte ${c.label === "pad" ? "padding" : ""} ${m.selected.includes(c.offset) ? "active" : ""}"><small>${c.offset}</small>${c.label}</span>`,
                  )
                  .join("")}</div>`,
            ).join("")}</div>`,
        )
        .join("")}${metrics([
        ["Selected byte offsets", m.selected.join(", ")],
        ["Visible bytes", m.visible],
        ["Allocated bytes", m.allocation],
      ])}<div class="vx-color-result"><span class="vx-swatch" style="background:rgb(${col.rgb.join(",")})" aria-label="Converted sample color"></span><div><strong>Separate sample conversion: RGB ${col.rgb.join(", ")}</strong><p class="lab-caption">Y′=${s.luma}, U=${s.u}, V=${s.v}; BT.${s.matrix} ${s.range}. Clipped and rounded for display. These adjustable sample values are separate from the address labels above. No chroma reconstruction filter or transfer-function conversion is modeled.</p></div></div>`;
    }
    if (id === "tensor-layout") {
      const m = E.tensor(s),
        idx = m.at;
      return `<p class="formula">Input RGB byte ${m.src} → output ${s.layout} element ${idx}</p><div class="vx-dual">${grid(m.source, 3, { selected: [m.src], title: "Input storage · six RGB pixels" })}${grid(m.data, s.layout === "NCHW" ? 6 : 3, { selected: [idx], title: `Output storage · ${s.layout} / ${s.order}` })}</div>${metrics(
        [
          ["Shape", m.shape.join(" × ")],
          ["Element strides", m.strides.join(", ")],
          ["Selected value", f(m.value)],
        ],
      )}<p class="formula">${s.normalized ? `(${m.raw} / 255 − ${m.mean}) / ${m.std} = ${f(m.value)}` : `Raw channel value = ${m.raw}`}</p><p>Change layout: the same coordinate retains its value but changes address. Change channel order: it selects a different source channel. The channel constants refer to the <strong>output</strong> order.</p><p class="lab-caption">Contiguous N=1, H=2, W=3, C=3; output cells are displayed in linear storage order. Means [.5,.4,.3] and stds [.25,.2,.1] are teaching values, not a model recommendation. A reshape-only reinterpretation reads source[${idx}] = ${m.wrong}; a reshape alone cannot implement a nontrivial permutation (an identity layout can agree).</p>`;
    }
    if (id === "convolution") {
      const m = E.conv(s),
        term = m.terms[s.term],
        selected = m.terms
          .filter((t) => t.valid && t.c === s.channel)
          .map((t) => t.iy * m.w + t.ix),
        current =
          term.valid && term.c === s.channel ? [term.iy * m.w + term.ix] : [];
      return `<p class="formula">[1, ${m.cin}, ${m.h}, ${m.w}] → [1, ${m.cout}, ${m.oh}, ${m.ow}]</p><div class="vx-dual">${grid(m.input.slice(s.channel * m.w * m.h, (s.channel + 1) * m.w * m.h), m.w, { selected, winner: current, title: `Input channel ${s.channel} · footprint / current sample` })}${grid(m.output.slice(s.oc * m.ow * m.oh, (s.oc + 1) * m.ow * m.oh), m.ow, { selected: [s.oy * m.ow + s.ox], output: true, title: `Output channel ${s.oc} · click a cell` })}</div><div class="vx-mac"><span class="eyebrow">Term ${s.term + 1} of ${m.terms.length} · group ${m.group}</span><p>input[c=${term.c}, y=${term.iy}, x=${term.ix}] ${term.valid ? "" : "(zero padding)"}</p><strong>${term.value} × ${term.weight} = ${term.product}</strong><p>Running sum: <strong>${term.sum}</strong> · complete output: <strong>${m.value}</strong></p><button data-vx-next>Next multiply–accumulate →</button></div>${metrics(
        [
          ["Effective kernel", `${m.effective} × ${m.effective}`],
          ["Weights · no bias", m.params],
          ["Dense MAC count", m.macs],
        ],
      )}<p class="lab-caption">Fixed synthetic inputs and weights; zero bias, zero padding, N=1. MAC count includes zero-padded terms and is not a hardware instruction count or timing. The colored footprint uses the shown input channel; a grouped filter may not read that channel.</p><details><summary>All products for this output</summary><div class="table-wrap"><table><tr><th>c,y,x</th><th>Input</th><th>Weight</th><th>Product</th><th>Sum</th></tr>${m.terms.map((t) => `<tr><td>${t.c},${t.iy},${t.ix}${t.valid ? "" : " · pad"}</td><td>${t.value}</td><td>${t.weight}</td><td>${t.product}</td><td>${t.sum}</td></tr>`).join("")}</table></div></details>`;
    }
    if (id === "pooling") {
      const m = E.pool(s),
        win = m.selected;
      return `<div class="vx-dual">${grid(m.input, 4, { selected: win.valid.map((c) => c.index), winner: s.kind === "average" ? [] : [win.winner.index], title: "Input · selected window / winner" })}${grid(m.output, m.ow, { selected: [s.oy * m.ow + s.ox], output: true, title: "Pooled output · click a cell" })}</div><p class="formula">${s.kind === "average" ? `${win.valid.map((c) => c.value).join(" + ")} divided by ${win.divisor}` : `${s.kind} of [${win.valid.map((c) => c.value).join(", ")}]`} → ${f(win.value)}</p>${grid(m.gradient, 4, { gradient: true, selected: win.valid.map((c) => c.index), title: "Input gradient from selected output · upstream gradient = 1" })}<p>${s.kind === "average" ? "Each valid input receives 1 / denominator. Padding has no input variable to receive a gradient." : "Only the chosen extremum receives this gradient. This model chooses the first row-major winner when values tie; a tie is a nondifferentiable point."}</p>${metrics(
        [
          ["Output shape", `${m.oh} × ${m.ow}`],
          ["Real samples", win.valid.length],
          ["Gradient sum", f(m.gradient.reduce((a, b) => a + b, 0))],
        ],
      )}<p class="lab-caption">${s.adaptive ? "Adaptive windows use floor(start) and ceil(end), and may overlap. Fixed kernel, stride, padding and include-padding controls do not apply in this mode." : "Fixed windows use floor output sizing and dilation 1. Max/min exclude padding; only average uses the denominator control."} Min is a comparison operation, not a claim that common CNNs use it by default.</p>`;
    }
    const m = E.resize(s);
    return `<div class="vx-dual">${grid(m.input, 6, { title: "6 × 6 checkerboard" })}${grid(m.output, m.size, { title: `${m.size} × ${m.size} samples` })}</div>${metrics(
      [
        ["Input mean", "0.5"],
        ["Output mean", f(m.mean)],
        ["Rule", s.mode],
      ],
    )}<p class="formula">${s.mode === "nearest" ? "source = floor(destination × 6 / output_size)" : s.mode === "linear" ? "source = (destination + 0.5) × 6 / output_size − 0.5" : "output = mean of the four source samples in its 2 × 2 block"}</p><p>Flip the checkerboard phase. Nearest downsampling switches between all zeros and all ones; box averaging remains 0.5. Bilinear happens to average this exact 2× reduction too. That special case does not make every bilinear reduction an adequate antialiasing filter.</p><p class="lab-caption">Nearest uses asymmetric coordinates and floor rounding. Bilinear uses half-pixel coordinates and clamps boundary samples. Area is implemented only for exact 2× downsampling; choosing it sets output size to 3.</p>`;
  }
  function clamp(id) {
    const s = states[id];
    if (id === "convolution") {
      s.groups = Math.min(s.groups, s.cin, s.cout);
      s.oc = Math.min(s.oc, s.cout - 1);
      s.channel = Math.min(s.channel, s.cin - 1);
      try {
        const g = E.geometry(s);
        s.ox = Math.min(s.ox, g.ow - 1);
        s.oy = Math.min(s.oy, g.oh - 1);
        s.term = Math.min(s.term, (s.cin / s.groups) * s.k * s.k - 1);
      } catch {}
    }
    if (id === "pooling") {
      const g = E.geometry({
        w: 4,
        h: 4,
        k: s.k,
        stride: s.stride,
        pad: s.pad,
      });
      s.ox = Math.min(s.ox, (s.adaptive ? s.target : g.ow) - 1);
      s.oy = Math.min(s.oy, (s.adaptive ? s.target : g.oh) - 1);
    }
    if (id === "resampling" && s.mode === "area") s.size = 3;
  }
  function sync(root, id) {
    const s = states[id];
    for (const el of root.querySelectorAll("[data-vx]")) {
      const key = el.dataset.vx;
      el.value = s[key];
      if (key === "oc") el.max = s.cout - 1;
      if (key === "channel") el.max = s.cin - 1;
      if (key === "term") el.max = (s.cin / s.groups) * s.k * s.k - 1;
      if (id === "resampling" && key === "size")
        el.disabled = s.mode === "area";
      if (id === "convolution" && key === "groups")
        for (const option of el.options)
          option.disabled = Number(option.value) > Math.min(s.cin, s.cout);
      if (id === "pooling") {
        if (["k", "stride", "pad"].includes(key))
          el.disabled = Boolean(s.adaptive);
        if (key === "include")
          el.disabled = Boolean(s.adaptive) || s.kind !== "average";
        if (key === "target") el.disabled = !s.adaptive;
      }
    }
    for (const el of root.querySelectorAll("[data-vx-value]"))
      el.textContent = s[el.dataset.vxValue];
  }
  function update(root) {
    const id = root.dataset.lab;
    clamp(id);
    sync(root, id);
    try {
      root.querySelector("[data-vx-visual]").innerHTML = visual(id, states[id]);
    } catch (e) {
      root.querySelector("[data-vx-visual]").innerHTML =
        `<p class="vx-error" role="status">${e.message}</p>`;
    }
  }
  function panel(id) {
    return `<section class="lab-panel"><div class="lab-header"><div><p class="eyebrow">Change one thing. Inspect the mechanism.</p><h2>${titles[id]}</h2></div><span class="tag">Numerical model</span></div><div class="lab-content" data-lab="${id}"><div class="gpu-lab-layout"><div class="gpu-visual" data-vx-visual></div><div class="gpu-controls">${controls(id)}<button data-vx-reset="${id}">Reset experiment</button></div></div></div></section>`;
  }
  function onInput(el) {
    if (!el.dataset.vx) return false;
    const root = el.closest("[data-lab]"),
      id = root.dataset.lab,
      key = el.dataset.vx;
    states[id][key] = [
      "kind",
      "layout",
      "order",
      "matrix",
      "range",
      "mode",
    ].includes(key)
      ? el.value
      : Number(el.value);
    update(root);
    return true;
  }
  function onClick(el) {
    const b = el.closest("[data-vx-reset],[data-vx-output],[data-vx-next]");
    if (!b) return false;
    const root = b.closest("[data-lab]"),
      id = root.dataset.lab,
      s = states[id];
    if (b.dataset.vxReset) {
      states[id] = { ...defaults[id] };
    } else if (b.hasAttribute("data-vx-next")) {
      s.term = (s.term + 1) % ((s.cin / s.groups) * s.k * s.k);
    } else {
      const i = Number(b.dataset.vxOutput),
        w = Number(b.dataset.vxWidth);
      s.ox = i % w;
      s.oy = Math.floor(i / w);
    }
    update(root);
    if (b.hasAttribute("data-vx-next"))
      root.querySelector("[data-vx-next]")?.focus();
    else if (b.hasAttribute("data-vx-output"))
      root.querySelector(`[data-vx-output="${b.dataset.vxOutput}"]`)?.focus();
    return true;
  }
  window.StudioVisionLabs = {
    supports: (id) => Object.hasOwn(defaults, id),
    panel,
    update,
    onInput,
    onClick,
  };
})();
