(function () {
  "use strict";
  const E = window.StudioGPU;
  const defaults = {
    "buffer-layout": {
      width: 5,
      height: 3,
      channels: 3,
      bytes: 1,
      padding: 3,
      x: 2,
      y: 1,
      channel: 1,
    },
    "gpu-indexing": {
      dimensions: 2,
      width: 13,
      height: 7,
      depth: 3,
      bx: 4,
      by: 3,
      bz: 2,
      ox: 0,
      oy: 0,
      oz: 0,
      x: 0,
      y: 0,
      z: 0,
    },
    "gpu-handoff": { mode: "waited", cursor: 2, resource: "device-input" },
  };
  const state = Object.fromEntries(
    Object.entries(defaults).map(([k, v]) => [k, { ...v }]),
  );
  const titles = {
    "buffer-layout": "Follow one pixel into memory",
    "gpu-indexing": "Give every element an address",
    "gpu-handoff": "Find the safe handoff",
  };
  const units = (items) =>
    `<div class="metrics">${items.map(([k, v]) => `<div class="metric"><span class="metric-label">${k}</span><span class="metric-value">${v}</span></div>`).join("")}</div>`;
  function range(id, key, label, min, max) {
    return `<div class="control"><label for="gx-${key}">${label}<output data-gpu-value="${key}">${state[id][key]}</output></label><input id="gx-${key}" data-gpu="${key}" type="range" min="${min}" max="${max}" step="1" value="${state[id][key]}"></div>`;
  }
  function select(id, key, label, options) {
    return `<div class="control"><label for="gx-${key}">${label}</label><select id="gx-${key}" data-gpu="${key}">${options.map(([v, label]) => `<option value="${v}" ${String(state[id][key]) === String(v) ? "selected" : ""}>${label}</option>`).join("")}</select></div>`;
  }
  function controls(id) {
    if (id === "buffer-layout")
      return `${range(id, "width", "Width · pixels", 1, 8)}${range(id, "height", "Height · rows", 1, 5)}${range(id, "channels", "Channels per pixel", 1, 4)}${range(id, "bytes", "Bytes per channel", 1, 4)}${range(id, "padding", "Padding per row · bytes", 0, 8)}${range(id, "x", "Selected x", 0, state[id].width - 1)}${range(id, "y", "Selected y", 0, state[id].height - 1)}${range(id, "channel", "Selected channel", 0, state[id].channels - 1)}`;
    if (id === "gpu-indexing") {
      const s = state[id],
        m = E.launch(s);
      return `${select(id, "dimensions", "Domain", [
        [1, "1D · vector"],
        [2, "2D · image"],
        [3, "3D · volume"],
      ])}${range(id, "width", "Logical width", 1, 24)}${s.dimensions > 1 ? range(id, "height", "Logical height", 1, 12) : ""}${s.dimensions > 2 ? range(id, "depth", "Logical depth", 1, 6) : ""}${range(id, "bx", "Block / local size x", 1, 8)}${s.dimensions > 1 ? range(id, "by", "Block / local size y", 1, 6) : ""}${s.dimensions > 2 ? range(id, "bz", "Block / local size z", 1, 4) : ""}${range(id, "ox", "OpenCL global offset x", 0, 10)}${range(id, "x", "Inspect launched x", 0, m.global[0] - 1)}${s.dimensions > 1 ? range(id, "y", "Inspect launched y", 0, m.global[1] - 1) : ""}${s.dimensions > 2 ? range(id, "z", "Inspect z / shown slice", 0, m.global[2] - 1) : ""}`;
    }
    return `${select(id, "mode", "Dependency graph", [
      ["serial", "One ordered stream / queue"],
      ["waited", "Two queues · explicit wait"],
      ["missing", "Two queues · missing upload wait"],
    ])}${select(id, "resource", "Buffer to inspect", [
      ["host-input", "Host input · safe to rewrite?"],
      ["device-input", "Device input · safe to recycle?"],
      ["device-output", "Device output · safe to overwrite?"],
      ["host-output", "Host output · ready to consume?"],
    ])}${range(id, "cursor", "Model time · arbitrary units", 0, 10)}<p class="lab-caption">Upload = 3, kernel = 4, readback = 2 units. These are invented durations. The missing-wait case shows one possible bad schedule, not a prediction.</p>`;
  }
  function panel(id) {
    return `<section class="lab-panel"><div class="lab-header"><div><p class="eyebrow">Interactive lab</p><h2>${titles[id]}</h2></div><span class="tag">Teaching model</span></div><div class="lab-content" data-lab="${id}"><div class="gpu-lab-layout"><div class="gpu-visual"><div data-gpu-visual></div><div data-gpu-metrics></div></div><div class="gpu-controls"><div data-gpu-controls>${controls(id)}</div><button data-gpu-reset="${id}">Reset experiment</button></div></div></div></section>`;
  }
  function clamp(id) {
    const s = state[id];
    if (id === "buffer-layout") {
      s.x = Math.min(s.x, s.width - 1);
      s.y = Math.min(s.y, s.height - 1);
      s.channel = Math.min(s.channel, s.channels - 1);
    }
    if (id === "gpu-indexing") {
      const m = E.launch(s);
      ["x", "y", "z"].forEach(
        (k, i) => (s[k] = Math.min(s[k], m.global[i] - 1)),
      );
    }
  }
  function syncControls(root, id, rebuild = false) {
    if (rebuild)
      root.querySelector("[data-gpu-controls]").innerHTML = controls(id);
    const s = state[id],
      maxima =
        id === "buffer-layout"
          ? { x: s.width - 1, y: s.height - 1, channel: s.channels - 1 }
          : id === "gpu-indexing"
            ? Object.fromEntries(
                ["x", "y", "z"].map((k, i) => [k, E.launch(s).global[i] - 1]),
              )
            : {};
    for (const el of root.querySelectorAll("[data-gpu]")) {
      el.value = s[el.dataset.gpu];
      if (maxima[el.dataset.gpu] !== undefined) el.max = maxima[el.dataset.gpu];
    }
    for (const el of root.querySelectorAll("[data-gpu-value]"))
      el.textContent = s[el.dataset.gpuValue];
  }
  function bufferVisual(s) {
    const m = E.bufferLayout(s),
      cells = [];
    for (let y = 0; y < m.height; ++y) {
      const row = [];
      for (let i = 0; i < m.pitch; ++i) {
        const at = y * m.pitch + i,
          selected = at >= m.offset && at < m.offset + m.bytes,
          mistaken = at >= m.wrong && at < m.wrong + m.bytes;
        row.push(
          `<span class="byte-cell ${i >= m.packed ? "padding" : "channel-" + (Math.floor(i / m.bytes) % m.channels)} ${selected ? "selected" : ""} ${mistaken && !selected ? "mistaken" : ""}" title="Byte ${at}${i >= m.packed ? " · padding" : ""}">${selected ? "●" : mistaken ? "×" : ""}</span>`,
        );
      }
      cells.push(
        `<div class="memory-row"><span class="mono">y=${y}<small>@${y * m.pitch}</small></span><div class="byte-strip" style="--byte-count:${m.pitch}">${row.join("")}</div></div>`,
      );
    }
    const wrongDescription = m.wrongPadding
      ? "padding"
      : `row ${m.wrongRow}, x=${m.wrongX}, channel ${m.wrongChannel}, byte ${m.wrongByte}`;
    return {
      html: `<p class="lab-caption">One tile = one byte. Row starts are byte offsets from the allocation base. Channel colours repeat inside each pixel.</p><div class="memory-map" aria-label="Byte layout with row padding">${cells.join("")}</div><div class="gpu-legend"><span>● selected channel bytes</span><span>× wrong packed address</span><span class="padding-key">Hatched: padding</span></div><div class="formula-block"><span>Correct byte offset</span><strong>${m.y} × ${m.pitch} + (${m.x} × ${m.channels} + ${m.channel}) × ${m.bytes} = ${m.offset}</strong></div><div class="trace-explanation" role="status"><strong>${m.offset === m.wrong ? "Both formulas happen to agree here." : "Ignoring pitch selects different bytes."}</strong><p>Packed-row assumption gives ${m.wrong}${m.offset === m.wrong ? ". Try y > 0 with nonzero padding." : ": " + wrongDescription + ". It is inside the allocation, so an ordinary bounds check may miss this bug."}</p></div><p class="lab-caption">This is a byte-address model. Two-, three- and four-byte channel selections describe stored formats; they do not create typed C++ objects or guarantee alignment. Pixel meaning and endianness are separate.</p>`,
      metrics: units([
        ["Packed row", m.packed + " B"],
        ["Actual pitch", m.pitch + " B"],
        ["Allocated here", m.allocation + " B"],
        ["Span through last pixel", m.accessedSpan + " B"],
      ]),
    };
  }
  function indexVisual(s) {
    const m = E.launch(s),
      item = E.workItem(m, [s.x, s.y, s.z]),
      cells = [];
    for (let y = 0; y < m.global[1]; ++y)
      for (let x = 0; x < m.global[0]; ++x) {
        const p = E.workItem(m, [x, y, s.z]);
        cells.push(
          `<span class="thread-cell ${p.valid ? "active" : "padded"} ${x === s.x && y === s.y ? "selected" : ""} ${x % m.local[0] === 0 ? "group-left" : ""} ${y % m.local[1] === 0 ? "group-top" : ""}" title="(${x},${y},${s.z}) · ${p.valid ? "active" : "guarded out"}">${x === s.x && y === s.y ? "●" : p.valid ? "" : "×"}</span>`,
        );
      }
    const xyz = (a) => a.join(", ");
    return {
      html: `<p class="lab-caption">Logical extent (${xyz(m.extent)}), rounded launch (${xyz(m.global)}). Thick tile edges mark block / work-group boundaries. ${m.dimensions === 3 ? "Showing z=" + s.z + " only; totals include every slice." : "Unused axes have extent 1."}</p><div class="thread-map" style="--thread-cols:${m.global[0]}" role="img" aria-label="${m.active} active items and ${m.padded} padded items in the complete launch">${cells.join("")}</div><div class="gpu-legend"><span>● inspected item</span><span>× padded · guard out</span><span>Filled: valid element</span></div><div class="formula-block"><span>Relative coordinate = group × local size + local ID</span><strong>(${xyz(item.group)}) × (${xyz(m.local)}) + (${xyz(item.local)}) = (${xyz(item.position)})</strong></div><div class="table-wrap" tabindex="0" role="region" aria-label="Selected GPU work item"><table><tr><th>Inspect this item</th><th>Value</th></tr><tr><td>CUDA blockIdx / OpenCL group ID</td><td>${xyz(item.group)}</td></tr><tr><td>CUDA threadIdx / OpenCL local ID</td><td>${xyz(item.local)}</td></tr><tr><td>OpenCL global ID · includes offset</td><td>${xyz(item.globalId)}</td></tr><tr><td>Local linear ID · x fastest</td><td>${item.localLinear}</td></tr><tr><td>Logical tightly packed index</td><td>${item.valid ? item.logicalIndex : "None · outside logical extent"}</td></tr></table></div><div class="trace-explanation" role="status"><strong>${item.valid ? "This item owns one logical element." : "This item must skip the data access."}</strong><p>${item.valid ? "The linear index assumes tightly packed scalar elements. Apply real row/slice pitch for padded images." : "Check all active dimensions before computing or using an element address. Never let an invalid lane bypass a required group barrier."}</p></div><p class="lab-caption">Arithmetic model only. It does not query block limits, schedule warps, model occupancy, or run CUDA/OpenCL. This view uses uniform groups; non-uniform OpenCL groups require separate capability and language checks.</p>`,
      metrics: units([
        ["Grid / groups", m.groups.join(" × ")],
        ["Items per group", m.blockSize],
        ["Valid items", m.active],
        ["Padded items", m.padded],
      ]),
    };
  }
  function handoffVisual(s) {
    const m = E.handoff(s.mode, s.cursor, s.resource);
    const rows = m.operations
      .map(
        (o, i) =>
          `<div class="timeline-row"><div><strong>${o.label}</strong><small>Queue ${o.queue} · ${m.states[i]}</small></div><div class="timeline-track"><span class="timeline-bar ${o.id}" style="left:${o.start * 10}%;width:${(o.end - o.start) * 10}%">${o.start}–${o.end}</span><i class="timeline-cursor" style="left:${s.cursor * 10}%"></i></div></div>`,
      )
      .join("");
    return {
      html: `<div class="dependency-flow"><span>Upload</span><b>${s.mode === "missing" ? "✕ missing wait" : "→ dependency"}</b><span>Kernel</span><b>→ dependency</b><span>Readback</span></div><p class="lab-caption">${s.mode === "serial" ? "Commands are ordered in one stream / in-order queue." : s.mode === "waited" ? "Queue B waits for the upload event from queue A. Kernel and readback stay ordered in B." : "Kernel can begin before upload completes. A later readback wait cannot repair the missing input dependency."}</p><div class="handoff-timeline" role="img" aria-label="Three operation intervals at model time ${s.cursor}">${rows}<div class="timeline-scale"><span>0</span><span>5</span><span>10 model units</span></div></div><div class="trace-explanation ${m.valid ? "" : "hazard"}" role="status"><strong>${m.ready ? "Completion boundary reached" : "Buffer still in use / not ready"}</strong><p>${s.resource.replaceAll("-", " ")}: ${m.ready ? "the model has reached" : "wait until"} time ${m.readyAt}. ${s.resource === "host-output" ? "The host must observe the completion event before reading the result." : "Recycling is safe only after the listed last use and observing its completion."}</p><p>${m.valid ? "Required command dependencies are present. This graph establishes order; it does not guarantee hardware overlap." : "The graph is invalid for this dataflow. Even after all commands finish, the result is not established as correct."}</p></div><p class="lab-caption">The cursor stands for observing command completion, not sleeping for a guessed duration. The toy buffers are distinct, have no other consumers and have no aliasing. A real frame pool must include every outstanding consumer.</p>`,
      metrics: units([
        ["Observed model time", s.cursor],
        ["Selected boundary", m.readyAt],
        ["Result complete", m.resultComplete ? "Yes" : "No"],
        ["Dependencies", m.valid ? "Present" : "Missing"],
      ]),
    };
  }
  function update(root) {
    const id = root.dataset.lab,
      s = state[id];
    if (!s) return;
    const result =
      id === "buffer-layout"
        ? bufferVisual(s)
        : id === "gpu-indexing"
          ? indexVisual(s)
          : handoffVisual(s);
    root.querySelector("[data-gpu-visual]").innerHTML = result.html;
    root.querySelector("[data-gpu-metrics]").innerHTML = result.metrics;
  }
  function onInput(el) {
    if (!el.dataset.gpu) return false;
    const root = el.closest("[data-lab]"),
      id = root.dataset.lab,
      key = el.dataset.gpu;
    state[id][key] = ["mode", "resource"].includes(key)
      ? el.value
      : Number(el.value);
    clamp(id);
    syncControls(root, id, key === "dimensions");
    if (key === "dimensions") root.querySelector("#gx-dimensions").focus();
    update(root);
    return true;
  }
  function onClick(el) {
    const btn = el.closest("[data-gpu-reset]");
    if (!btn) return false;
    const id = btn.dataset.gpuReset,
      root = btn.closest("[data-lab]");
    state[id] = { ...defaults[id] };
    syncControls(root, id, true);
    update(root);
    return true;
  }
  window.StudioGPULabs = {
    supports: (id) => Object.hasOwn(defaults, id),
    panel,
    update,
    onInput,
    onClick,
  };
})();
