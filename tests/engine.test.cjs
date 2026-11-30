const { test } = require("node:test");
const assert = require("node:assert/strict");
const E = require("../assets/engine.js");
const near = (a, b, tol = 1e-9) =>
  assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);
test("camera reference geometry and limits", () => {
  near((E.fov(6.4, 4) * 180) / Math.PI, 77.31961650818019);
  near(E.coverage(6.4, 4, 10), 16);
  near(E.fov(6.4, 4, "equidistant"), 1.6);
  assert.equal(E.coverage(12, 2, 10, "equidistant"), null);
  assert.ok(E.fov(6.4, 8) < E.fov(6.4, 4));
  assert.throws(() => E.fov(0, 4));
});
test("queue conservation, timestamps and overload across supported settings", () => {
  for (const fps of [10, 30, 60])
    for (const service of [5, 45, 80])
      for (const capacity of [1, 3, 8])
        for (const policy of ["oldest", "newest"]) {
          const r = E.pipeline({ fps, service, capacity, policy });
          assert.equal(r.completed + r.dropped, 180);
          assert.equal(new Set(r.frames.map((f) => f.id)).size, r.completed);
          for (const [i, f] of r.frames.entries()) {
            assert.ok(f.start >= f.capture - 1e-8);
            near(f.end - f.start, service);
            near(f.display - f.end, 8);
            if (i) assert.ok(f.start >= r.frames[i - 1].end - 1e-8);
          }
          if (service < 1000 / fps) {
            assert.equal(r.dropped, 0);
            near(r.p95, service + 8);
          }
          assert.ok(r.p95 <= r.max + 1e-8);
        }
  const old = E.pipeline({ policy: "oldest" }),
    fresh = E.pipeline({ policy: "newest" });
  assert.ok(old.p95 < fresh.p95);
  assert.equal(old.completed, 136);
  assert.equal(old.dropped, 44);
  near(old.p95, 153, 1e-8);
});
test("forward fixture and one head update", () => {
  const n = E.network({});
  assert.deepEqual(n.z, [0, 0, 1, -2]);
  assert.deepEqual(n.a, [0, 0, 1, 0]);
  near(n.pooled, 0.25);
  near(n.prediction, 0.125);
  near(n.loss, 0.3828125);
  near(n.dw, -0.21875);
  near(n.db, -0.875);
  const s = E.step([0.5, 0], [n.dw, n.db], {}, {});
  near(s.params[0], 0.521875);
  near(s.params[1], 0.0875);
  assert.ok(E.network({ w: s.params[0], b: s.params[1] }).loss < n.loss);
});
test("head gradients and activation derivatives match central differences at smooth points", () => {
  const h = 1e-5;
  for (const act of ["relu", "sigmoid", "tanh", "silu", "linear"])
    for (const pool of ["average", "max", "min"]) {
      const p = {
          input: [1.3, 0.2, 2.7, 2.1, 0.8, 0.1, 0.4, 1.2, 3.1],
          act,
          pool,
          w: 0.7,
          b: 0.2,
        },
        r = E.network(p);
      for (const [key, g] of [
        ["w", r.dw],
        ["b", r.db],
      ])
        near(
          (E.network({ ...p, [key]: p[key] + h }).loss -
            E.network({ ...p, [key]: p[key] - h }).loss) /
            (2 * h),
          g,
          1e-6,
        );
    }
  for (const a of ["relu", "sigmoid", "tanh", "silu", "linear"])
    for (const x of [-2, -0.3, 0.3, 2])
      near(
        (E.activation(x + h, a) - E.activation(x - h, a)) / (2 * h),
        E.derivative(x, a),
        1e-6,
      );
});
test("AdamW first step uses bias correction and decoupled weight decay", () => {
  const r = E.step(
    [0.5, 0],
    [-0.21875, -0.875],
    {},
    { type: "adamw", lr: 0.1 },
  );
  near(r.params[0], 0.5994999954285717);
  near(r.params[1], 0.09999999885714288);
  assert.equal(r.state.t, 1);
});
