const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  vm = require("node:vm"),
  path = require("node:path");
const {load,root}=require('../project/review/load.cjs');
const ctx={window:load()};
const {
  STUDIO_DATA: D,
  STUDIO_COVERAGE: C,
  STUDIO_SUBJECTS: S,
  STUDIO_PROGRESS: P,
} = ctx.window;
test("baseline preserves all mapped topics and has no duplicate identities", () => {
  assert.equal(C.length, 234);
  assert.equal(new Set(C.map((x) => x.id)).size, C.length);
  for (const g of C) {
    assert.ok(S.some((s) => s.id === g.subject));
    for (const id of g.lessons)
      assert.ok(D.lessons.some((l) => l.id === id && l.topic === g.id));
  }
});
test("lesson navigation, quizzes and source files have valid targets", () => {
  assert.equal(new Set(D.lessons.map((x) => x.id)).size, D.lessons.length);
  for (const l of D.lessons) {
    assert.ok(C.some((g) => g.id === l.topic));
    assert.equal(typeof l.quiz.why, "string");
    assert.ok(l.quiz.answer >= 0 && l.quiz.answer < l.quiz.options.length);
    for (const pair of l.cards) assert.equal(pair.length, 2);
    for (const id of l.prerequisites || [])
      assert.ok(D.lessons.some((x) => x.id === id));
    assert.equal(
      fs.readFileSync(path.join(root, "examples", l.file), "utf8"),
      l.code,
    );
    for (const c of l.scenarios || [])
      assert.equal(
        fs.readFileSync(path.join(root, "examples", c.file), "utf8"),
        c.code,
      );
  }
});
test("progress counts gates, not lesson cards or available examples", () => {
  assert.equal(P.summary().total, 968);
  assert.equal(P.summary().accepted, 957);
  assert.equal(P.summary().percent, "98.9");
  assert.equal(P.summary().checkedGroups, 234);
  assert.equal(P.summary().release.done, 5);
  assert.deepEqual(Array.from(P.release.filter(g => g.done), g => g.id), ["R03", "R04", "R05", "R08", "R10"]);
  assert.equal(P.gates("CPP-10").filter(Boolean).length, 4);
  for (const id of Object.keys(P.accepted)) {
    assert.ok(C.some((g) => g.id === id));
    assert.equal(P.gates(id).length, 4);
  }
});

test("advanced scope companions and runnable scenarios are integrated", () => {
  const rows = ctx.window.STUDIO_CPP_SCOPE;
  assert.equal(rows.length, 28);
  assert.equal(new Set(rows.map(r => r.topic)).size, 28);
  for (const r of rows) {
    const l = D.lessons.find(l => l.topic === r.topic);
    assert.ok(l.deep.includes(r.title));
    assert.ok(l.cards.some(c => c[0] === r.title));
    assert.ok(r.practice && r.answer && r.failure);
  }
  for (const id of ["template-forward", "iterator-erase"]) {
    const c = D.lessons.find(l => l.id === id).scenarios.at(-1);
    assert.equal(c.standard, "c++20");
    assert.equal(c.code, fs.readFileSync(path.join(root, "examples", c.file), "utf8"));
  }
  assert.ok(fs.readFileSync(path.join(root, "index.html"), "utf8").includes('src="assets/content-cpp-advanced.js"'));
});

test("all 34 C++ topic acceptances have scope, lesson and evidence mappings", () => {
 const audit=JSON.parse(fs.readFileSync(path.join(root,"project/cpp-acceptance.json"),"utf8"));
 assert.equal(audit.topics.length,34);
 assert.equal(new Set(audit.topics.map(r=>r.topic)).size,34);
 assert.equal(ctx.window.STUDIO_CPP_CLOSURE.length,28);
 for(const row of audit.topics){
  assert.ok(row.scope && row.review && row.sources.length);
  assert.deepEqual(Array.from(P.gates(row.topic)),row.gates);
  for(const id of row.lessons)assert.ok(D.lessons.some(l=>l.id===id&&l.topic===row.topic));
  for(const file of row.evidence)assert.ok(fs.existsSync(path.join(root,file)),file);
 }
});
