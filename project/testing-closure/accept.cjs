const {root,load}=require('../review/load.cjs'),fs=require('fs'),crypto=require('crypto'),assert=require('node:assert/strict');
const file=p=>fs.readFileSync(root+'/'+p),get=p=>JSON.parse(file(p)),hash=p=>crypto.createHash('sha256').update(file(p)).digest('hex');
const w=load(),h=get('project/testing-closure/host-results.json'),b=get('project/testing-closure/browser-results.json'),f=get('project/testing-closure-fixtures.json'),c=get('project/testing-closure-compiler-results.json');
assert.equal(hash('native/testing-closure/bench.py'),h.source_sha256);
for(const [p,sha] of Object.entries(b.source_hashes))assert.equal(hash(p),sha,p);
for(const key of ['real browser compiler runs edited source','late A discarded while B is pending','reset restores original and clears output','session notes survive rejected write with export warning'])assert.ok(b.checks.includes(key),key);
assert.equal(c.passed,10);assert.equal(f.length,10);
const topics=w.STUDIO_COVERAGE.filter(g=>g.subject==='testing').slice(9).map((g,i)=>{
 const fx=f[i],l=w.STUDIO_DATA.lessons.find(x=>x.id===fx.id);assert.equal(l.topic,g.id);assert.equal(fx.sha256,hash('examples/'+fx.file));assert.equal(l.code,file('examples/'+fx.file).toString());assert.equal(c.results.find(x=>x.name===fx.id&&x.passed).observed_stdout,fx.output);
 assert.ok(l.prerequisites.every(id=>w.STUDIO_DATA.lessons.some(x=>x.id===id)));assert.ok(b.checks.includes('keyboard changes '+l.id));
 const checks=i===9?b.checks:h.checks.filter(x=>x[0]===10+i).map(x=>x[1]);assert.ok(checks.length>0);
 return {id:g.id,title:g.title,scope:g.scope,lessons:[l.id],gates:[true,true,true,true],review:g.verification+'. Observed: '+checks.join('; ')+'. Limits and setup are stated in the lesson and native companion.',change:'Delivered interactive lesson, worked example and verified portable C++ with focused practical evidence.',next:'Networks NET-01–14. Physical hardware, licensed tools and release checks remain separately tracked.',sources:l.sources,evidence:['native/testing-closure/README.md','project/testing-closure-fixtures.json','project/testing-closure-compiler-results.json','project/testing-closure/host-results.json','project/testing-closure/browser-results.json','examples/'+l.file]};
});assert.equal(topics.length,10);
fs.writeFileSync(root+'/assets/content-testing-closure-status.js','window.STUDIO_TESTING_REVIEW.push(...'+JSON.stringify(topics,null,2)+');\n');
fs.writeFileSync(root+'/project/testing-closure/acceptance.json',JSON.stringify({contract:'VFY-10 through VFY-19 teaching scope. Source-bound host, software graphics and focused browser results; no hardware/offline/certification claim.',topics},null,2)+'\n');
console.log('10 closure groups accepted; 9 earlier groups preserved');

