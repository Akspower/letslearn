const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const {root, load} = require("../review/load.cjs");
const w = load(), d = w.STUDIO_DATA, topics = w.STUDIO_COVERAGE;
const byId = new Map(d.lessons.map(l => [l.id,l]));
const outputs = JSON.parse(fs.readFileSync(path.join(__dirname,"compiler.json"))).results;
const recorded = new Map(outputs.map(r => [r.file,r]));
const text = x => typeof x === "string" && x.trim().length > 0;
const issues=[], urls=new Set(), allCovered=new Set(), prereqVisited=new Set(), visiting=new Set();
let cards=0, answers=0, cases=0, steps=0, sources=0, dependencies=0;
function check(value,id,reason) {if (!value) issues.push({id,reason});}
function verifyChain(id) {
  if (visiting.has(id)) {check(false,id,"cyclic prerequisite");return;}
  if (prereqVisited.has(id)) return;
  visiting.add(id);
  for (const before of byId.get(id)?.prerequisites || []) {
    dependencies++;check(byId.has(before),id,"missing prerequisite "+before);verifyChain(before);
  }
  visiting.delete(id);prereqVisited.add(id);
}
check(byId.size===d.lessons.length,"lessons","duplicate IDs");
check(new Set(topics.map(t=>t.id)).size===topics.length,"topics","duplicate IDs");
for (const l of d.lessons) {
  verifyChain(l.id);
  const topic=topics.find(g=>g.id===l.topic);
  check(topic && topic.subject===l.subject && topic.lessons.includes(l.id),l.id,"incorrect topic membership");
  for (const k of ["title","subtitle","quick","understand","deep","code","file"]) check(text(l[k]),l.id,"empty "+k);
  check(l.quiz.options.length>1 && Number.isInteger(l.quiz.answer) && l.quiz.answer>=0 && l.quiz.answer<l.quiz.options.length,l.id,"invalid quiz answer");
  check(text(l.quiz.q) && text(l.quiz.why) && l.quiz.options.every(text) && new Set(l.quiz.options).size===l.quiz.options.length,l.id,"empty or duplicate quiz data");
  answers+=l.quiz.options.length;cards+=l.cards.length;
  check(l.cards.length>0 && l.cards.every(c=>c.length===2 && c.every(text)),l.id,"invalid revision cards");
  check(l.sources.length>0,l.id,"missing references");
  for(const [title,url] of l.sources){
    sources++;urls.add(url);
    check(text(title)&&["http:","https:"].includes(new URL(url).protocol),l.id,"invalid reference");
  }
  for(const item of [l,...l.scenarios||[]]){
    const bytes=fs.readFileSync(path.join(root,"examples",item.file));
    check(bytes.toString("utf8")===item.code,l.id,"download differs from editor");
    const witnessed=recorded.get(item.file);
    check(witnessed?.compiled && witnessed.matched && witnessed.identity && witnessed.sha256===crypto.createHash("sha256").update(bytes).digest("hex"),l.id,"compiler record mismatch");
    if(item===l)continue;
    cases++;steps+=item.steps.length;
    check(text(item.title) && typeof item.output==="string" && item.steps.length>0 && item.steps.every(step=>text(step.label)&&text(step.detail)),l.id,"empty scenario or step");
    if(witnessed.stdout!==item.output) {
      const choices=(fs.readdirSync(path.join(root,"project")).filter(f=>f.endsWith("-fixtures.json"))
        .flatMap(f=>{const a=JSON.parse(fs.readFileSync(path.join(root,"project",f)));return Array.isArray(a)?a:[];}))
        .filter(f=>f.file===item.file).flatMap(f=>f.outputs||[f.output]);
      check(choices.includes(witnessed.stdout) && (choices.includes(item.output) || choices.length>1 && item.output.startsWith("Permitted output A:") && choices.every(value=>item.output.includes(value))),l.id,"scenario reference output differs from execution");
    }
  }
}
for (const p of d.paths) {
  const groups=topics.filter(g=>p.prefix.includes(g.id.split("-")[0]));
  groups.forEach(g=>allCovered.add(g.id));
  check(groups.some(g=>g.lessons.length),p.title,"empty learning path");
  check(p.ready.every(id=>groups.some(g=>g.lessons.includes(id))),p.title,"starter outside path");
}
check(allCovered.size===topics.length,"paths","orphan topic in learning paths");
for(const p of d.projects){
  check(p.steps.length>0&&p.steps.every(text),p.id,"empty project steps");
  for(const resource of [p.file?"examples/"+p.file:null,p.guide].filter(Boolean))check(fs.existsSync(path.join(root,resource)),p.id,"missing project asset "+resource);
}
const report={lessons:byId.size,topics:topics.length,openTopics:topics.filter(g=>!g.lessons.length).map(g=>g.id),paths:d.paths.length,topicsReachableFromPaths:allCovered.size,scenarios:cases,scenarioSteps:steps,quizChoices:answers,revisionCards:cards,contextualSourceListings:sources,uniqueSourceLinks:urls.size,prerequisiteLinks:dependencies,projects:d.projects.length,bySubject:w.STUDIO_SUBJECTS.map(s=>({name:s.title,lessons:d.lessons.filter(l=>l.subject===s.id).length,groups:topics.filter(g=>g.subject===s.id).length,groupsWithLessons:topics.filter(g=>g.subject===s.id&&g.lessons.length).length})),issues};
fs.writeFileSync(path.join(__dirname,"content.json"),JSON.stringify(report,null,2)+"\n");
console.log(JSON.stringify({...report,bySubject:undefined},null,2));
process.exitCode=issues.length?1:0;

