// Reconstruct subject acceptance only after the changed tutorials have executable evidence.
const fs=require("node:fs"), path=require("node:path"), crypto=require("node:crypto"), assert=require("node:assert/strict");
const {root,load}=require("../review/load.cjs");
const read=file=>JSON.parse(fs.readFileSync(path.join(root,file)));
const write=(file,value)=>fs.writeFileSync(path.join(root,file),JSON.stringify(value,null,2)+"\n");
const sha=file=>crypto.createHash("sha256").update(fs.readFileSync(path.join(root,file))).digest("hex");
const host=read("project/networks-foundations/host-results.json");
const alternates=read("project/networks-foundations/worked-inputs.json");
const browser=read("project/networks-foundations/browser-results.json");
const compiled=read("project/site-review/compiler.json");
const fixtures=read("project/networks-foundations-fixtures.json");
const w=load();
assert.deepEqual(browser.errors,[]);
for(const [file,hash] of Object.entries(browser.hashes))assert.equal(sha(file),hash,file);
assert.ok(browser.saved_note_roundtrip && browser.visible_compiler.stdout.includes("admitted 1/2"));
assert.equal(fixtures.length,14);
const reviews=w.STUDIO_COVERAGE.filter(g=>g.subject==="protocols").map((g,i)=>{
  const fixture=fixtures[i],lesson=w.STUDIO_DATA.lessons.find(l=>l.id===fixture.id);
  assert.equal(lesson.topic,g.id);
  const uniqueSha=sha("examples/"+lesson.file);
  assert.equal(fixture.sha256,uniqueSha);
  assert.equal(lesson.code,fs.readFileSync(path.join(root,"examples",lesson.file),"utf8"));
  const native=host.programs.find(x=>x.file===fixture.file);
  const observed=compiled.results.find(x=>x.file===fixture.file);
  const alternative=alternates.find(x=>x.id===lesson.id);
  assert.ok(native.cases.length>=4 && native.invalid_input_exit!==0);
  assert.ok(observed.compiled && observed.matched && observed.identity && alternative.matched);
  for(const actual of [native.sha256,observed.sha256,alternative.sha256])assert.equal(actual,uniqueSha);
  assert.equal(native.default,fixture.output);assert.equal(observed.stdout,fixture.output);
  assert.ok(browser.runs.length>=2 && browser.runs.every(r=>r.lessons.some(x=>x.id===lesson.id)));
  assert.ok([lesson.quick,lesson.understand,lesson.deep].every(x=>x.includes("<h3>")) && lesson.sources.length>=2 && lesson.cards.length>=4);
  return {id:g.id,title:g.title,scope:g.scope,lessons:[lesson.id],gates:[true,true,true,true],
    review:g.verification,change:"Published lesson, trace, worked examples, revision cards and editable C++.",
    next:"Curriculum complete. Product features and release follow-up are tracked in project/NEXT_STEPS.md.",
    sources:lesson.sources,evidence:["project/networks-foundations/host-results.json","project/networks-foundations/worked-inputs.json","project/networks-foundations/browser-results.json","examples/"+lesson.file]};
});
assert.equal(reviews.length,14);
write("project/networks-foundations/acceptance.json",{contract:"NET-01 through NET-14 teaching scope with host and offline browser evidence.",reviews});
fs.writeFileSync(path.join(root,"assets/content-networks-status.js"),"window.STUDIO_NETWORK_REVIEW = "+JSON.stringify(reviews,null,2)+";\n");
const current=load(),snap=read("project/progress-snapshot.json"),p=current.STUDIO_PROGRESS;
Object.assign(snap,{summary:p.summary(),accepted:p.accepted,features:p.features,release:p.release,networks:reviews,
  subjects:current.STUDIO_SUBJECTS.map(s=>{const groups=current.STUDIO_COVERAGE.filter(g=>g.subject===s.id);
  return {id:s.id,lessons:current.STUDIO_DATA.lessons.filter(l=>l.subject===s.id).length,accepted:groups.filter(g=>p.gates(g.id).every(Boolean)).length,total:groups.length};})});
write("project/progress-snapshot.json",snap);
assert.equal(p.summary().checkedGroups,234);
console.log("Networks 14/14;",current.STUDIO_DATA.lessons.length,"lessons;",JSON.stringify(p.summary()));

