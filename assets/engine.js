(function (root) {
  "use strict";
  function fov(width, focal, model = "rectilinear") {
    if (width <= 0 || focal <= 0) throw Error("Positive dimensions required");
    return model === "equidistant"
      ? width / focal
      : 2 * Math.atan(width / (2 * focal));
  }
  function coverage(width, focal, distance, model = "rectilinear") {
    const a = fov(width, focal, model);
    return a >= Math.PI ? null : 2 * distance * Math.tan(a / 2);
  }
  function quantile(a, p) {
    if (!a.length) return 0;
    const b = [...a].sort((x, y) => x - y);
    return b[Math.min(b.length - 1, Math.max(0, Math.ceil(p * b.length) - 1))];
  }
  function pipeline({
    fps = 30,
    service = 45,
    capacity = 3,
    policy = "oldest",
    count = 180,
    display = 8,
  }) {
    if (fps <= 0 || service <= 0 || capacity < 1)
      throw Error("Invalid pipeline settings");
    let next = 0,
      time = 0,
      active = null,
      queue = [],
      finish = Infinity,
      dropped = 0;
    const frames = [];
    const interval = 1000 / fps;
    while (next < count || active || queue.length) {
      const arrival = next < count ? next * interval : Infinity;
      if (finish <= arrival) {
        time = finish;
        active.end = time;
        active.display = time + display;
        frames.push(active);
        active = null;
        finish = Infinity;
        if (queue.length) {
          active = queue.shift();
          active.start = time;
          finish = time + service;
        }
      } else {
        time = arrival;
        const f = { id: next++, capture: time };
        if (!active) {
          active = f;
          active.start = time;
          finish = time + service;
        } else if (queue.length < capacity) queue.push(f);
        else if (policy === "oldest") {
          queue.shift();
          queue.push(f);
          dropped++;
        } else dropped++;
      }
    }
    const age = frames.map((f) => f.display - f.capture),
      end = frames.length ? frames.at(-1).display : 0;
    return {
      frames,
      dropped,
      completed: frames.length,
      p50: quantile(age, 0.5),
      p95: quantile(age, 0.95),
      max: Math.max(...age),
      throughput: end ? (frames.length * 1000) / end : 0,
      elapsed: end,
    };
  }
  function activation(x, type) {
    switch (type) {
      case "relu":
        return Math.max(0, x);
      case "sigmoid":
        return 1 / (1 + Math.exp(-x));
      case "tanh":
        return Math.tanh(x);
      case "silu":
        return x / (1 + Math.exp(-x));
      default:
        return x;
    }
  }
  function derivative(x, type) {
    const q = 1 / (1 + Math.exp(-x));
    switch (type) {
      case "relu":
        return x > 0 ? 1 : 0;
      case "sigmoid":
        return q * (1 - q);
      case "tanh":
        return 1 - Math.tanh(x) ** 2;
      case "silu":
        return q + x * q * (1 - q);
      default:
        return 1;
    }
  }
  function network({
    input = [1, 0, 2, 2, 1, 0, 0, 1, 3],
    kernel = [1, 0, 0, -1],
    act = "relu",
    pool = "average",
    w = 0.5,
    b = 0,
    target = 1,
  }) {
    const z = [];
    for (let y = 0; y < 2; y++)
      for (let x = 0; x < 2; x++)
        z.push(
          input[y * 3 + x] * kernel[0] +
            input[y * 3 + x + 1] * kernel[1] +
            input[(y + 1) * 3 + x] * kernel[2] +
            input[(y + 1) * 3 + x + 1] * kernel[3],
        );
    const a = z.map((x) => activation(x, act));
    const pooled =
      pool === "average"
        ? a.reduce((s, x) => s + x, 0) / 4
        : pool === "max"
          ? Math.max(...a)
          : Math.min(...a);
    const prediction = w * pooled + b,
      error = prediction - target;
    const gp = a.map((x, i) =>
      pool === "average" ? 1 / 4 : i === a.indexOf(pooled) ? 1 : 0,
    );
    return {
      z,
      a,
      pooled,
      prediction,
      loss: 0.5 * error * error,
      dw: error * pooled,
      db: error,
      dz: z.map((x, i) => error * w * gp[i] * derivative(x, act)),
      dpool: error * w,
    };
  }
  function step(
    params,
    grads,
    state,
    { type = "sgd", lr = 0.1, decay = 0.01 },
  ) {
    const n = {
      t: (state.t || 0) + 1,
      m: [...(state.m || [0, 0])],
      v: [...(state.v || [0, 0])],
    };
    const next = params.map((p, i) => {
      const g = grads[i];
      if (type === "momentum") {
        n.m[i] = 0.9 * n.m[i] + g;
        return p - lr * n.m[i];
      }
      if (type === "adamw") {
        n.m[i] = 0.9 * n.m[i] + 0.1 * g;
        n.v[i] = 0.999 * n.v[i] + 0.001 * g * g;
        const mh = n.m[i] / (1 - 0.9 ** n.t),
          vh = n.v[i] / (1 - 0.999 ** n.t);
        return p * (1 - lr * decay) - (lr * mh) / (Math.sqrt(vh) + 1e-8);
      }
      return p - lr * g;
    });
    return { params: next, state: n };
  }
  const api = {
    fov,
    coverage,
    pipeline,
    network,
    step,
    activation,
    derivative,
    quantile,
  };
  root.StudioEngine = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
