const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
test('local entry point and lazy compiler dependencies are packaged',()=>{
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const references=[...html.matchAll(/<(?:script|link)\b[^>]*(?:src|href)="([^"]+)"/g)].map(m=>m[1]);
 references.push(...['worker-source','clang','lld','sysroot'].map(n=>'assets/compiler-'+n+'.js'));
 for(const ref of references){assert.ok(!/^(?:https?:)?\/\//.test(ref),ref);assert.ok(fs.statSync(path.join(root,ref)).isFile(),ref);}
 assert.ok(!/<script[^>]*type="module"/.test(html));
 const css=fs.readFileSync(path.join(root,'assets/styles.css'),'utf8');
 assert.ok(!/@import|url\(\s*['"]?(?:https?:)?\/\//.test(css),'no external CSS dependency');
 // This is a packaging check, NOT a browser offline or file-origin execution test.
});
test('new toolchain lessons have matching traces, output and specific exercises',()=>{
 const ctx={window:{STUDIO_DATA:{lessons:[]}}};vm.createContext(ctx);
 vm.runInContext(fs.readFileSync(path.join(root,'assets/content-toolchain-gaps.js'),'utf8'),ctx);
 const fixtures=JSON.parse(fs.readFileSync(path.join(root,'project/toolchain-fixtures.json'),'utf8'));
 for(const lesson of ctx.window.STUDIO_DATA.lessons){
  assert.ok(lesson.deep.includes('Exercise ·'));
  assert.ok(lesson.scenarios.length);
  for(const scenario of lesson.scenarios){
   assert.equal(scenario.frames.length,scenario.steps.length);
   assert.equal(scenario.code,fs.readFileSync(path.join(root,'examples',scenario.file),'utf8'));
   assert.equal(scenario.output,fixtures.find(f=>f.file===scenario.file).output);
  }
 }
});
