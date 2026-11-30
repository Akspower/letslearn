// Fast fingerprint and result check for the audited build; it does not rerun the tests.
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const {load, root} = require("../review/load.cjs");
const read = file => JSON.parse(fs.readFileSync(path.join(__dirname, file), "utf8"));
const digest = file => crypto.createHash("sha256").update(fs.readFileSync(path.join(root,file))).digest("hex");
const w = load(), content = read("content.json"), fingerprint = read("build-fingerprint.json");
for (const [file, sha] of Object.entries(fingerprint.runtimeFiles)) assert.equal(digest(file),sha,file);
for (const [file, entry] of Object.entries(fingerprint.compilerFiles)) assert.equal(digest(file),entry.sha256,file);
assert.equal(w.STUDIO_DATA.lessons.length,content.lessons);
assert.equal(w.STUDIO_COVERAGE.length,content.topics);
assert.deepEqual(content.issues,[]);
const compiled = read("compiler.json"), native = read("native.json");
const identifiers = new Set(w.STUDIO_DATA.lessons.flatMap(l => [l,...l.scenarios||[]].map(s => s.file+"|"+(s.standard||l.standard||"c++17"))));
assert.equal(compiled.checked,identifiers.size);
assert.equal(compiled.checked,compiled.total);
assert.equal(native.results.length,compiled.checked);
for (const x of compiled.results) {
  assert.ok(x.compiled && x.matched && x.identity,x.file);
  assert.equal(digest("examples/"+x.file),x.sha256,x.file);
}
assert.ok(native.results.every(x=>x.compiled && x.match && x.exit===0));
for (const browser of ["chrome","chromium","firefox"]) {
  const report = read("browser-"+browser+".json");
  assert.deepEqual(report.errors,[]);
  assert.deepEqual(report.failed_requests,[]);
  for (const run of report.runs) {
    for (const key of ["problems","overflow","notChanged","missing_local"]) assert.deepEqual(run[key],[],key+" "+run.width);
    assert.equal(run.stats.depths,3*content.lessons);
    assert.equal(run.stats.responsiveLabs,content.lessons);
    assert.equal(run.stats.quizAnswers,content.quizChoices);
  }
  const flow = read("workflows-"+browser+".json");
  assert.equal(flow.checks.length,52);
  assert.deepEqual(flow.page_errors,[]);
}
const surface = read("surfaces.json");
assert.deepEqual(surface.issues,[]);
assert.equal(surface.cards.count,content.revisionCards);
assert.equal(surface.video.full_decode,true);
assert.ok(read("accessibility.json").runs.every(r=>r.issues.length===0));
const refs = read("references.json").results;
const destinations = [...new Set(w.STUDIO_DATA.lessons.flatMap(l=>l.sources.map(pair=>pair[1].split("#")[0])))].sort();
assert.deepEqual(refs.map(r=>r.url).sort(),destinations);
assert.ok(refs.every(r=>r.status!==404&&r.status!==410));
const checks = JSON.parse(fs.readFileSync(path.join(root,"project/testing-closure/browser-results.json"),"utf8"));
for(const [file,sha] of Object.entries(checks.source_hashes))assert.equal(digest(file),sha,file);
assert.deepEqual(Array.from(w.STUDIO_PROGRESS.release.filter(x=>x.done),x=>x.id),["R03","R04","R05","R08","R10"]);
console.log("Build fingerprints and all recorded site-review results match.");
