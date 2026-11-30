const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const {load,root}=require("../project/review/load.cjs");
test("every networking topic has a dedicated lab, all lesson levels, a valid quiz and an identical downloadable program",()=>{
  const site=load(),ctx={window:{}};
  vm.createContext(ctx);
  for(const f of ["network-link-labs.js","network-labs.js"])vm.runInContext(fs.readFileSync(path.join(root,"assets",f),"utf8"),ctx,{filename:f});
  const groups=site.STUDIO_COVERAGE.filter(g=>g.subject==="protocols");
  assert.equal(groups.length,14);
  for(const g of groups){
    assert.equal(g.lessons.length,1);
    const lesson=site.STUDIO_DATA.lessons.find(l=>l.id===g.lessons[0]);
    assert.equal(lesson.subject,"protocols");assert.equal(new Set([lesson.quick,lesson.understand,lesson.deep]).size,3);
    assert.ok(lesson.quiz.options[lesson.quiz.answer]);assert.ok(lesson.cards.length>=4);
    assert.ok(ctx.window.StudioNetworkLabs.supports(lesson.id));
    const panel=ctx.window.StudioNetworkLabs.panel(lesson.id);
    assert.ok(panel.includes('data-network-lab="'+lesson.id+'"') && panel.includes('class="net-outcome"'));
    assert.equal(lesson.code,fs.readFileSync(path.join(root,"examples",lesson.file),"utf8"));
  }
});

