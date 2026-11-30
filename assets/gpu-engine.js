// Arithmetic teaching models. No device execution or measured timing.
(function (root) {
  "use strict";
  function integer(n, name, min = 0, max = 1048576) {
    if (!Number.isSafeInteger(n) || n < min || n > max)
      throw new RangeError(name + " is outside the model's integer range");
    return n;
  }
  function bufferLayout(s) {
    const width = integer(s.width, "width", 1, 64),
      height = integer(s.height, "height", 1, 32),
      channels = integer(s.channels, "channels", 1, 4),
      bytes = integer(s.bytes, "bytes per channel", 1, 4),
      padding = integer(s.padding, "padding", 0, 64),
      x = integer(s.x, "x", 0, width - 1),
      y = integer(s.y, "y", 0, height - 1),
      channel = integer(s.channel, "channel", 0, channels - 1);
    const packed = width * channels * bytes,
      pitch = packed + padding,
      offset = y * pitch + (x * channels + channel) * bytes,
      wrong = (y * width * channels + x * channels + channel) * bytes,
      wrongRow = Math.floor(wrong / pitch),
      withinRow = wrong % pitch;
    return {
      width,
      height,
      channels,
      bytes,
      padding,
      x,
      y,
      channel,
      packed,
      pitch,
      offset,
      wrong,
      allocation: height * pitch,
      accessedSpan: (height - 1) * pitch + packed,
      wrongRow,
      wrongPadding: withinRow >= packed,
      wrongX: Math.floor(withinRow / (channels * bytes)),
      wrongChannel: Math.floor(withinRow / bytes) % channels,
      wrongByte: withinRow % bytes,
    };
  }
  const ceilDiv = (n, d) => Math.floor(n / d) + (n % d ? 1 : 0);
  function launch(s) {
    const dimensions = integer(s.dimensions, "dimensions", 1, 3);
    const extent = [
      s.width,
      dimensions > 1 ? s.height : 1,
      dimensions > 2 ? s.depth : 1,
    ].map((n, i) => integer(n, "extent " + i, 1, 64));
    const local = [
      s.bx,
      dimensions > 1 ? s.by : 1,
      dimensions > 2 ? s.bz : 1,
    ].map((n, i) => integer(n, "local " + i, 1, 16));
    const groups = extent.map((n, i) => ceilDiv(n, local[i]));
    const global = groups.map((n, i) => n * local[i]);
    const offset = [
      s.ox || 0,
      dimensions > 1 ? s.oy || 0 : 0,
      dimensions > 2 ? s.oz || 0 : 0,
    ].map((n, i) => integer(n, "offset " + i, 0, 64));
    const active = extent.reduce((a, b) => a * b, 1),
      launched = global.reduce((a, b) => a * b, 1);
    return {
      dimensions,
      extent,
      local,
      groups,
      global,
      offset,
      active,
      launched,
      padded: launched - active,
      blockSize: local.reduce((a, b) => a * b, 1),
    };
  }
  function workItem(model, position) {
    const p = position.map((n, i) =>
      integer(n, "position " + i, 0, model.global[i] - 1),
    );
    const group = p.map((n, i) => Math.floor(n / model.local[i]));
    const local = p.map((n, i) => n % model.local[i]);
    const valid = p.every((n, i) => n < model.extent[i]);
    return {
      position: p,
      group,
      local,
      globalId: p.map((n, i) => n + model.offset[i]),
      valid,
      logicalIndex: valid
        ? (p[2] * model.extent[1] + p[1]) * model.extent[0] + p[0]
        : null,
      localLinear:
        (local[2] * model.local[1] + local[1]) * model.local[0] + local[0],
    };
  }
  function handoff(mode, cursor, resource) {
    if (!["serial", "waited", "missing"].includes(mode))
      throw new RangeError("Unknown dependency model");
    integer(cursor, "cursor", 0, 10);
    if (
      !["host-input", "device-input", "device-output", "host-output"].includes(
        resource,
      )
    )
      throw new RangeError("Unknown buffer");
    // Two legal DAGs share a critical path; a third intentionally omits upload→kernel.
    const kernelStart = mode === "missing" ? 0 : 3,
      kernelEnd = kernelStart + 4,
      readEnd = kernelEnd + 2;
    const operations = [
      {
        id: "upload",
        label: "Upload",
        queue: "A",
        start: 0,
        end: 3,
        needs: [],
      },
      {
        id: "kernel",
        label: "Kernel",
        queue: mode === "serial" ? "A" : "B",
        start: kernelStart,
        end: kernelEnd,
        needs: mode === "missing" ? [] : ["upload"],
      },
      {
        id: "readback",
        label: "Readback",
        queue: mode === "serial" ? "A" : "B",
        start: kernelEnd,
        end: readEnd,
        needs: ["kernel"],
      },
    ];
    const readyAt = {
      "host-input": 3,
      "device-input": kernelEnd,
      "device-output": readEnd,
      "host-output": readEnd,
    }[resource];
    return {
      mode,
      cursor,
      resource,
      operations,
      readyAt,
      ready: cursor >= readyAt,
      valid: mode !== "missing",
      resultComplete: cursor >= readEnd,
      states: operations.map((o) =>
        cursor < o.start ? "queued" : cursor < o.end ? "running" : "complete",
      ),
    };
  }
  const api = { bufferLayout, ceilDiv, launch, workItem, handoff };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.StudioGPU = api;
})(typeof window !== "undefined" ? window : globalThis);
