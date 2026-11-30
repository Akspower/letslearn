const test = require("node:test"),
  assert = require("node:assert/strict");
const E = require("../assets/gpu-engine.js");
test("byte addressing: known pitched RGB value and in-allocation semantic error", () => {
  const m = E.bufferLayout({
    width: 5,
    height: 3,
    channels: 3,
    bytes: 1,
    padding: 3,
    x: 2,
    y: 1,
    channel: 1,
  });
  assert.equal(m.offset, 25);
  assert.equal(m.wrong, 22);
  assert.equal(m.pitch, 18);
  assert.equal(m.allocation, 54);
  assert.equal(m.accessedSpan, 51);
  assert.equal(m.wrongRow, 1);
  assert.equal(m.wrongX, 1);
  assert.equal(m.wrongChannel, 1);
});
test("byte addressing stays inside its allocation and packed layouts agree", () => {
  let cases = 0;
  for (const width of [1, 2, 5, 8])
    for (const height of [1, 3, 5])
      for (const channels of [1, 3, 4])
        for (const bytes of [1, 2, 3, 4])
          for (const padding of [0, 1, 3, 8])
            for (let y = 0; y < height; y++)
              for (let x = 0; x < width; x++)
                for (let channel = 0; channel < channels; channel++) {
                  const m = E.bufferLayout({
                    width,
                    height,
                    channels,
                    bytes,
                    padding,
                    x,
                    y,
                    channel,
                  });
                  assert.ok(m.offset >= 0 && m.offset + bytes <= m.allocation);
                  assert.equal(m.offset - m.wrong, y * padding);
                  if (!padding || !y) assert.equal(m.offset, m.wrong);
                  const last = E.bufferLayout({
                    width,
                    height,
                    channels,
                    bytes,
                    padding,
                    x: width - 1,
                    y: height - 1,
                    channel: channels - 1,
                  });
                  assert.equal(last.offset + bytes, m.accessedSpan);
                  cases++;
                }
  assert.equal(cases, 18432);
});
test("uneven launch enumerates each valid element exactly once, including offset origin", () => {
  for (const dimensions of [1, 2, 3])
    for (const width of [1, 3, 4, 5, 13])
      for (const height of [1, 3, 7])
        for (const depth of [1, 3])
          for (const bx of [1, 4, 8]) {
            const m = E.launch({
                dimensions,
                width,
                height,
                depth,
                bx,
                by: 3,
                bz: 2,
                ox: 5,
                oy: 3,
                oz: 2,
              }),
              visits = new Set();
            let padded = 0;
            for (let z = 0; z < m.global[2]; z++)
              for (let y = 0; y < m.global[1]; y++)
                for (let x = 0; x < m.global[0]; x++) {
                  const p = E.workItem(m, [x, y, z]);
                  for (let axis = 0; axis < 3; axis++) {
                    assert.equal(
                      p.group[axis] * m.local[axis] + p.local[axis],
                      p.position[axis],
                    );
                    assert.equal(
                      p.globalId[axis] - m.offset[axis],
                      p.position[axis],
                    );
                  }
                  assert.ok(p.localLinear >= 0 && p.localLinear < m.blockSize);
                  if (p.valid) {
                    assert.equal(visits.has(p.logicalIndex), false);
                    visits.add(p.logicalIndex);
                  } else {
                    assert.equal(p.logicalIndex, null);
                    padded++;
                  }
                }
            assert.equal(visits.size, m.active);
            assert.equal(padded, m.padded);
            assert.equal(visits.size + padded, m.launched);
          }
});
test("known image and volume tails use logical dimensions, not rounded strides", () => {
  const s = {
    dimensions: 2,
    width: 13,
    height: 7,
    depth: 3,
    bx: 4,
    by: 3,
    bz: 2,
    ox: 5,
  };
  const m = E.launch(s);
  assert.equal(m.active, 91);
  assert.equal(m.launched, 144);
  assert.equal(m.padded, 53);
  assert.equal(E.workItem(m, [10, 4, 0]).logicalIndex, 62);
  assert.equal(E.workItem(m, [15, 8, 0]).valid, false);
  const volume = E.launch({ ...s, dimensions: 3 });
  assert.equal(volume.active, 273);
  assert.equal(volume.launched, 576);
  assert.equal(volume.padded, 303);
  assert.equal(E.workItem(volume, [12, 6, 2]).logicalIndex, 272);
  assert.equal(E.workItem(volume, [0, 0, 3]).valid, false);
});
test("completion is not dependency correctness; reuse boundaries differ per resource", () => {
  for (const mode of ["serial", "waited"]) {
    const boundaries = {
      "host-input": 3,
      "device-input": 7,
      "device-output": 9,
      "host-output": 9,
    };
    for (const [resource, at] of Object.entries(boundaries)) {
      assert.equal(E.handoff(mode, at - 1, resource).ready, false);
      assert.equal(E.handoff(mode, at, resource).ready, true);
      assert.equal(E.handoff(mode, at, resource).valid, true);
    }
  }
  const broken = E.handoff("missing", 6, "host-output");
  assert.equal(broken.resultComplete, true);
  assert.equal(broken.ready, true);
  assert.equal(broken.valid, false);
  assert.deepEqual(broken.states, ["complete", "complete", "complete"]);
});
test("invalid model inputs fail explicitly instead of silently generating a diagram", () => {
  assert.throws(
    () => E.launch({ dimensions: 2, width: 3, height: 3, bx: 0, by: 2 }),
    RangeError,
  );
  assert.throws(
    () =>
      E.bufferLayout({
        width: 1,
        height: 1,
        channels: 1,
        bytes: 1,
        padding: 0,
        x: 1,
        y: 0,
        channel: 0,
      }),
    RangeError,
  );
  assert.throws(() => E.handoff("unknown", 0, "host-input"), RangeError);
});
