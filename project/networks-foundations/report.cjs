// Refresh the internal handover from the accepted curriculum. Never render this into learner pages.
const fs = require("node:fs"), path = require("node:path"), assert=require("node:assert/strict");
const {load,root}=require("../review/load.cjs");
const w=load(), p=w.STUDIO_PROGRESS, groups=w.STUDIO_COVERAGE, lessons=w.STUDIO_DATA.lessons;
const net=groups.filter(g=>g.subject==="protocols"), summary=p.summary();
assert.equal(net.filter(g=>p.gates(g.id).every(Boolean)).length,14);
const read=f=>fs.readFileSync(path.join(root,f),"utf8");
const save=(f,text)=>fs.writeFileSync(path.join(root,f),text.trimEnd()+"\n");
const safe=s=>String(s).replaceAll("|","\\|").replaceAll("\n"," ");
const table = (heads,rs)=>[heads.map(safe),heads.map(()=>"---"),...rs.map(r=>r.map(safe))].map(r=>"| "+r.join(" | ")+" |").join("\n");
const subjects=table(["Subject","Lessons","Accepted / planned","Remaining"],w.STUDIO_SUBJECTS.map(s=>{
  const gs=groups.filter(g=>g.subject===s.id),a=gs.filter(g=>p.gates(g.id).every(Boolean)).length;
  return [s.title,lessons.filter(l=>l.subject===s.id).length,a+"/"+gs.length,gs.length-a];
}));
const headline="**Networks & protocols is complete at 14/14.** All "+w.STUDIO_SUBJECTS.length+" subjects have completed their planned teaching scope. The website has "+lessons.length+" published lessons and "+summary.checkedGroups+"/"+groups.length+" accepted topic groups.";
const counts="The internal checklist stands at "+summary.accepted+"/"+summary.total+" ("+summary.percent+"%). Curriculum "+summary.content.done+"/"+summary.content.total+", working features "+summary.features.done+"/"+summary.features.total+", final validation "+summary.release.done+"/"+summary.release.total+".";
const next="Begin with F17, native project profiles. Continue with F18 explanatory media and transcripts, F19 glossary and bookmarks, and F20 prerequisite connections. As evidence becomes available, close the outstanding release checks. Keep learner progress and project completion separate.";
const outstanding=(list)=>list.filter(x=>!x.done).map(x=>"- **"+x.id+"** "+x.title).join("\n");
const netMap=table(["Topic","Lesson","Practical task"],net.map(g=>[g.id,lessons.find(l=>l.id===g.lessons[0]).title,g.verification]));
const editFiles="Edit chapter material in `project/networks-foundations/lessons.json` (NET-01–07) or `closure.json` (NET-08–14) beside it. Edit C++ in `examples/net_*.cpp`, and the controls in `assets/network-labs.js` and `assets/network-link-labs.js`. Rebuild with `python3 project/networks-foundations/build.py`. Verification commands and dependencies are in `native/networks-foundations/README.md`. Run the focused checks before refreshing acceptance with `node project/networks-foundations/accept.cjs` and updating this handover with `node project/review/write_report.cjs`.";
const status="# Fieldwork Engineering Studio — internal status\n\n"+headline+"\n\n"+counts+"\n\n"+next+"\n\n"+subjects+
 "\n\n[Network practical evidence](project/networks-foundations/AUDIT.md) · [Whole-site verification](project/site-review/AUDIT.md) · [Antigravity handover](ANTIGRAVITY_START_HERE.md)\n\n## Stable scope ledger\n\n"+
 table(["ID","Subject","Scope","Lessons","Accepted gates"],groups.map(g=>[g.id,g.subject,g.scope,g.lessons.join(", "),p.gates(g.id).filter(Boolean).length+"/4"]));
save("PROJECT_STATUS.md",status);
save("project/PROGRESS.md","# Curriculum and product progress\n\n"+headline+"\n\n"+counts+"\n\n"+next+"\n\n[Subject inventory](SUBJECT_STATUS.md) · [Whole-site audit](site-review/AUDIT.md) · [Network evidence](networks-foundations/AUDIT.md)");
save("project/SUBJECT_STATUS.md","# Subject inventory\n\n"+subjects);
save("project/NEXT_STEPS.md","# Remaining product work\n\n"+headline+"\n\n"+next+
 "\n\n| Order | Deliverable | First action | Acceptance evidence |\n|---|---|---|---|\n| 1 · F17 | Native project profiles | Open the existing project briefs and inventory their host, board and vendor-runtime requirements. Start with the camera capture-to-inference profile. | Build and run on each environment claimed, capture measured outputs and record any unavailable device. |\n| 2 · F18 | Explanatory media and transcripts | Map the existing visuals and replay clips to the remaining difficult concepts. | Locally playable media, captions or transcripts and checked desktop/mobile layout. |\n| 3 · F19 | Glossary and bookmarks | Link core terms back to lessons and extend the existing study-state schema compatibly. | Test local bookmarks, existing notes and backup round trips. |\n| 4 · F20 | Prerequisite connections | Review starting points and cross-subject paths for each learner goal. | Acyclic links, reachable steps and an editorial sequence review. |\n\n## Open release checks\n\n"+outstanding(p.release)+"\n\n[Current results](site-review/AUDIT.md) · [All accepted scopes](../PROJECT_STATUS.md)");
const handover="# Continue Fieldwork in Antigravity\n\nExtract the complete ZIP, open its Fieldwork_Engineering_Studio folder and keep all paths relative to that root. Double-click `index.html` to study.\n\n## Current checkpoint\n\n"+headline+"\n\n"+counts+"\n\n"+subjects+"\n\n## Start the next session\n\n> Continue this existing website from F17. Read PROJECT_STATUS.md, project/NEXT_STEPS.md and the whole-site and network evidence. Open the existing project briefs. Identify the camera pipeline’s native build target, allowed input and expected output. Implement and measure the first missing profile in the available environment. Preserve Aditya Kumar Sharma attribution, all stable lesson IDs, the fieldwork.v1 personal data, static paths, local compiler and third-party notices. Deliver one private ZIP. Keep development counters in the project documents.\n\n"+next+"\n\n## Completed networking lessons\n\n"+netMap+"\n\n## Source and verification\n\n"+editFiles+"\n\nAsset order in index.html loads lesson content before the curriculum index, acceptance before progress and the lab models before app.js. The workbench runs portable C++ in a local worker. Socket, MQTT and virtual-CAN companions run separately on a development host. Board timing, electrical margin and proprietary runtimes require separate evidence.\n\n## Open release checks\n\n"+outstanding(p.release)+"\n\n[Product work order](project/NEXT_STEPS.md) · [Network evidence](project/networks-foundations/AUDIT.md) · [Whole-site audit](project/site-review/AUDIT.md) · [Complete project handover](CONTINUE_PROJECT.md)";
save("ANTIGRAVITY_START_HERE.md",handover);
for(const f of ["CONTINUE_PROJECT.md","Fieldwork_Complete_Project_Handoff.md"]){
  let s=read(f);
  const start=s.indexOf("## 2. Current checkpoint"),end=s.indexOf("## 3. Authority",start);
  assert.ok(start>=0 && end>start);
  s=s.slice(0,start)+"## 2. Current checkpoint\n\n"+headline+"\n\n"+counts+"\n\n"+next+"\n\n"+subjects+"\n\n[Verified network topics](project/networks-foundations/AUDIT.md) · [Resume in Antigravity](ANTIGRAVITY_START_HERE.md)\n\n"+s.slice(end);
  s=s.replace("PROJECT_STATUS.md and project/review/AUDIT.md contain","PROJECT_STATUS.md and project/site-review/AUDIT.md contain");
  s=s.replace("## 10. Exact next work for AI/ML/DL","## 10. Historical AI/ML/DL work order");
  s=s.replace(/^\| ([A-Z]+-\d+) — .*? \| ([01]{4}) \| ([^|]+) \|$/gm,(old,id)=>{
    const g=groups.find(x=>x.id===id);if(!g)return old;
    return "| "+[g.id+" — "+g.title,g.scope,g.verification,p.gates(g.id).map(v=>v?1:0).join(""),g.lessons.join(", ")].map(safe).join(" | ")+" |";
  });
  const b=s.indexOf("## Appendix B"),c=s.indexOf("## Appendix C",b);
  assert.ok(b>=0&&c>b);
  const bySubject=w.STUDIO_SUBJECTS.map(subject=>"### "+subject.title+"\n\n"+table(["Lesson","Group","Example","Additional scenarios","Prerequisites","Cards"],lessons.filter(l=>l.subject===subject.id).map(l=>[l.id+" — "+l.title,l.topic,"examples/"+l.file,(l.scenarios||[]).map(sc=>sc.file).join(", ")||"Visual lab",(l.prerequisites||[]).join(", ")||"None",l.cards.length]))).join("\n\n");
  s=s.slice(0,b)+"## Appendix B — all published lessons and executable cases\n\n"+bySubject+"\n\n"+s.slice(c);
  const flags=xs=>table(["ID","Check","Status","Evidence or remaining scope"],xs.map(x=>[x.id,x.title,x.done?"Checked":"Open",x.evidence]));
  const lift=s.indexOf("## Appendix C"),stop=s.indexOf("## Appendix D",lift);
  assert.ok(lift>=0 && stop>lift);
  s=s.slice(0,lift)+"## Appendix C — product-feature and release gates\n\n### Feature gates\n\n"+flags(p.features)+"\n\n### Whole-product release gates\n\n"+flags(p.release)+"\n\n"+s.slice(stop);
  save(f,s);
}
let fast=read("project/FAST_DELIVERY.md");
fast=fast.replace(/(## Execution order\n\n)[\s\S]*?(\n\n## Completion labels)/,"$1"+next+"$2");
save("project/FAST_DELIVERY.md",fast);
let top=read("README.md").replace(/^\*\*(Thirteen teaching subjects complete|Networks & protocols is complete).*$/m,headline+" [Handover](ANTIGRAVITY_START_HERE.md) · [Internal tracker](PROJECT_STATUS.md).");
top=top.replace("3. Choose C++ & algorithms, then a topic and lesson.","3. Choose a subject, then a topic and lesson. For the protocol course open **Networks & protocols**.");
save("README.md",top);
console.log("Refreshed subject inventory, scope register, project order and Antigravity handovers.");

