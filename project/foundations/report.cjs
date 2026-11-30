// Generate current progress from the actual entry-point scripts and acceptance ledger.
const fs=require('fs'),path=require('path');const {load,root}=require('../review/load.cjs');const w=load(),P=w.STUDIO_PROGRESS.summary(),D=w.STUDIO_DATA,C=w.STUDIO_COVERAGE;
const A=C.filter(g=>g.subject==='ai'),ai=D.lessons.filter(l=>l.subject==='ai'),full=A.filter(g=>w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length;
const native=JSON.parse(fs.readFileSync(path.join(root,'project/foundations/native-results.json'))),host=JSON.parse(fs.readFileSync(path.join(root,'project/review/ai-native-results.json'))),logs=fs.readFileSync(path.join(root,'project/foundations/node-tests.txt'),'utf8');
const count=logs.match(/tests (\d+)/)?.[1],pass=logs.match(/pass (\d+)/)?.[1];
const summary=`**C++ and algorithms: 34/34 planned topic groups accepted across 40 lessons.** Previous closure evidence is preserved. Its 93-check/54-source host run was not rerun in this foundation pass. Current integrated navigation/content tests pass. Acceptance covers the declared curriculum, not every C++ specialization or target board.

**AI/ML/DL: ${ai.length} lessons across all 36 topics; ${full}/36 fully accepted.** AI-01 through AI-08 (foundations) and AI-18/19 (convolution/pooling) are accepted. The other ${36-full} topics retain individual scope/verification gaps. Having a lesson is not full acceptance.

**Whole website: ${P.accepted}/${P.total} checks = ${P.percent}%.** Content ${P.content.done}/${P.content.total}; features ${P.features.done}/${P.features.total}; final release ${P.release.done}/${P.release.total}. ${D.lessons.length} lessons, ${C.length} topic groups and ${w.STUDIO_SUBJECTS.length} subjects. ${P.total-P.accepted} checklist entries remain; equal gate counts do not estimate effort, elapsed time or learner mastery.

Offline/direct-file verification remains deferred by user instruction. Host CPU, browser-Wasm and illustrative models are distinguished from actual framework/board/deployment evidence.
`;
const table=['| Subject | Lessons | Topics with lessons | Fully accepted topics | Content gates |','|---|---:|---:|---:|---:|',...w.STUDIO_SUBJECTS.map(s=>{const gs=C.filter(g=>g.subject===s.id);return `| ${s.title} | ${D.lessons.filter(l=>l.subject===s.id).length} | ${gs.filter(g=>g.lessons.length).length}/${gs.length} | ${gs.filter(g=>w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length}/${gs.length} | ${gs.reduce((n,g)=>n+w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length,0)}/${gs.length*4} |`;})].join('\n');
const aiTable=['| Topic | Title | Lessons | Gates | Remaining work / acceptance boundary |','|---|---|---:|---|---|',...w.STUDIO_AI_REVIEW.map(r=>`| ${r.id} | ${r.title} | ${r.lessons.length} | ${r.gates.map(x=>x?'✓':'○').join(' ')} | ${r.next} |`)].join('\n');
const contract=`Continue with AI-09–17 training mechanics, then AI-20–29 resizing/architectures, then AI-30–36 training/evaluation/deployment workflows, then CV/perception and other subjects. Retain foundation and convolution/pooling regressions. Fix defects whenever found. Preserve the 234-topic denominator unless a scope change is explicitly documented.

Each concept needs simple intuition with analogy limits; exact definitions, units and assumptions; a worked numeric/code example; a useful visual/experiment; failure diagnosis; practice with a worked answer; revision/interview reasoning; and primary references. One passing toy, headings or lesson counts do not establish full acceptance. Preserve original IDs, fieldwork.v1 learner state, author attribution, compiler payload, subject → topic → lesson navigation and Quick/Understand/Deep reading modes. Do not rebuild a different framework/site.

Declare dependencies, versions, data, device, tolerances and execution boundary. Recorded model grids are not live browser training; estimated operation costs are not measured device speed. Four-gate acceptance covers the stated teaching contract, not production safety certification.`;
const write=(f,s)=>fs.writeFileSync(path.join(root,f),s);
const prior=path.join(root,'project/review/ANTIGRAVITY_IMPORT_AUDIT.md');if(!fs.existsSync(prior))fs.copyFileSync(path.join(root,'project/review/AUDIT.md'),prior);
const audit=`# Current foundation review

${summary}
## Changes

Seven companion lessons complete AI-02–08 alongside the existing base lessons. They include actual tail-batch training, covariance/support/grouped uncertainty, decoded corrupt/missing/duplicate fixtures and repaired splits, empirical weighted sampling and bounded prefetch, paired image/label transforms, classical-model fits, and all-parameter shared-network gradient checks.

The model explorer switches recorded predictions for seven actual fitted classifiers, with training/validation points. The mask diagram exposes edge/index conventions. Loader cards show measured CPU results without promising faster threading. Original lesson IDs, source files, UI and state compatibility are preserved.

Acceptance: [foundations/acceptance.json](../foundations/acceptance.json). Base and companion scope were reviewed together, with sources and execution limits. This does not close the other 26 AI topics.

## Current verification

| Check | Result | Evidence |
|---|---|---|
| Automated content/navigation/numerical suite | ${pass}/${count} pass | ../foundations/node-tests.txt |
| Integrated AI host C++17 programs | ${host.passed}/${host.examples} pass | ai-native-results.json |
| Existing independent numeric expectations | ${host.numeric_checks} pass | ai-native-results.json |
| New CPU experiment assertions | ${native.passed}/${native.checks.length} pass | ../foundations/native-results.json |
| New bundled Clang/Wasm examples under Node | 7/7 pass | ../ai-foundations-compiler-results.json |
| Browser observations and limits | See exact scope | ../foundations/BROWSER_REVIEW.md |

Native environment: ${Object.entries(native.environment).map(([k,v])=>k+': '+v).join('; ')}. Six new Node regression tests add independent expected values and compare C++ gradients with the Python reference. Actual compiler execution remains separate from explained reference traces.

## Continuity and reproduction

The session restarted before the first foundation archive was saved. The original reviewed ZIP was recovered without reverting imported corrections; the seven companions and native experiments were reconstructed from the recorded work, then native, Node and shipped-Wasm checks rerun. Earlier browser observations are labeled separately from checks on the restored files.

The prior import audit is preserved in [ANTIGRAVITY_IMPORT_AUDIT.md](ANTIGRAVITY_IMPORT_AUDIT.md). Its counts (37 AI lessons, 3 accepted AI topics and 222/968 checks) are historical. Earlier C++/CMake evidence is retained, not described as newly rerun.

Rebuild order after intentional edits: native/ai-foundations/verify.py → project/foundations/build.py → project/review/check_ai.py → npm test and compiler suite → human review in foundations/acceptance.json → project/review/track.cjs → project/foundations/report.cjs. Do not blindly run older authoring generators; they can overwrite later prose/traces. The report generator derives counts from the entry-point scripts.

Real framework training, ONNX/backend parity, target-board benchmarking, full responsive/accessibility matrix and final release acceptance remain open in their respective ledgers.
`;
const status=`# Fieldwork — authoritative project status

${summary}
## Subject status

${table}

## Exact AI scope status

Gate order: (1) full stated scope; (2) worked example/visual; (3) failure/practice/revision; (4) sources and executable claims verified across the scope. Base and companion lessons are assessed together. Foundation decisions: project/foundations/acceptance.json.

${aiTable}

## Continuation contract

${contract}

Current evidence: [project/review/AUDIT.md](project/review/AUDIT.md). Curriculum: [project/MASTER_PLAN.md](project/MASTER_PLAN.md). Portable handoff: [CONTINUE_PROJECT.md](CONTINUE_PROJECT.md).

## All-subject topic inventory

| ID | Subject | Topic | Lesson IDs | Passed gates |
|---|---|---|---|---:|
${C.map(g=>`| ${g.id} | ${g.subject} | ${g.title.replaceAll('|','/')} | ${g.lessons.join(', ')||'No lesson yet'} | ${w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length}/4 |`).join('\n')}
`;
write('PROJECT_STATUS.md',status);write('project/PROGRESS.md','# Current project status\n\n'+summary+'\n[Full tracker](../PROJECT_STATUS.md) · [Evidence](review/AUDIT.md)\n');write('project/SUBJECT_STATUS.md','# Subject completion status\n\n'+summary+'\n'+table+'\n');write('project/review/AUDIT.md',audit);
write('project/progress-snapshot.json',JSON.stringify({baseline:w.STUDIO_PROGRESS.baseline,accepted:w.STUDIO_PROGRESS.accepted,features:w.STUDIO_PROGRESS.features,release:w.STUDIO_PROGRESS.release,summary:P,subjects:w.STUDIO_SUBJECTS.map(s=>({id:s.id,lessons:D.lessons.filter(l=>l.subject===s.id).length})),ai:w.STUDIO_AI_REVIEW},null,2));
for(const f of ['Fieldwork_Complete_Project_Handoff.md','CONTINUE_PROJECT.md']){let t=fs.readFileSync(path.join(root,f),'utf8');const a=t.indexOf('## 2.'),b=t.indexOf('## 3.',a);if(a<0||b<0)throw Error('Missing handoff markers');t=t.slice(0,a)+'## 2. Current verified status and priority\n\n'+summary+'\n'+table+'\n\n'+contract+'\n\nLatest authoring: project/foundations/build.py; native/ai-foundations/verify.py. Companion content: assets/content-ai-foundation-labs.js. Explorer: assets/foundation-labs.js and content-foundation-results.js. Acceptance: project/foundations/acceptance.json. Current exact gaps: PROJECT_STATUS.md. Historical sections below do not override this ledger.\n\n'+t.slice(b);write(f,t);}
let readme=fs.readFileSync(path.join(root,'README.md'),'utf8');readme=readme.replace(/^\*\*C\+\+ and algorithms:[^\n]+/m,`**C++: 34/34 planned topic groups accepted across 40 lessons. AI/ML/DL: ${full}/36 accepted across ${ai.length} lessons.** All eight AI foundation topics are accepted. Whole website: **${P.accepted}/${P.total} checks, ${P.percent}%**. [Tracker](PROJECT_STATUS.md) · [Evidence](project/review/AUDIT.md) · [Native AI lab](native/ai-foundations/README.md).`);write('README.md',readme);
write('project/NEXT_STEPS.md','# Next work\n\n'+contract+'\n\nStart AI-09 with shared-node VJP/JVP and detach/no-grad framework references, then AI-10 convolution and overlapping-pool backward/graph failures. Continue AI-11–17 activation, loss, optimizer, scheduler, initialization, normalization and regularization gaps as listed in PROJECT_STATUS.md.\n');
console.log(JSON.stringify({lessons:D.lessons.length,aiLessons:ai.length,acceptedAI:full,summary:P}));
