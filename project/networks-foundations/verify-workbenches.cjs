// Execute an edited input for each lesson with the same Clang/Wasm worker as the website.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const {run} = require("../../tests/cpp-compiler.test.cjs");
const {root,load} = require("../review/load.cjs");
const host = JSON.parse(fs.readFileSync(path.join(__dirname,"host-results.json")));
const examples = load().STUDIO_DATA.lessons.filter(l=>l.subject==="protocols");
const alternative = ["1473 0","1","2 1","4","0 160","50 1","6","2 200","4","3 60","3","4","1 2300","2"];
(async()=>{
  const results = [];
  for (const [i,l] of examples.entries()) {
    const verified = host.programs.find(x=>x.file===l.file);
    const sample = verified.cases.find(x=>x.stdin===alternative[i]);
    assert.ok(sample,l.id);
    assert.equal(l.code,fs.readFileSync(path.join(root,"examples",l.file),"utf8"));
    const observed = await run(l.code,sample.stdin,"c++17");
    assert.ok(observed.ok,l.id+" "+JSON.stringify(observed.diagnostics));
    assert.equal(observed.stdout,sample.stdout,l.id);
    results.push({id:l.id,file:l.file,sha256:verified.sha256,stdin:sample.stdin,stdout:observed.stdout,matched:true});
  }
  fs.writeFileSync(path.join(__dirname,"worked-inputs.json"),JSON.stringify(results,null,2)+"\n");
  console.log(results.length,"alternate inputs matched in Clang/Wasm");
})().catch(error=>{console.error(error);process.exitCode=1;});

