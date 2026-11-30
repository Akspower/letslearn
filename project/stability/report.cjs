// Current authoritative report; all counts derive from the shipped entry point.
const fs=require('fs'),path=require('path'),{load,root}=require('../review/load.cjs'),w=load(),P=w.STUDIO_PROGRESS.summary(),D=w.STUDIO_DATA,C=w.STUDIO_COVERAGE;
const ai=D.lessons.filter(l=>l.subject==='ai'),full=C.filter(g=>g.subject==='ai'&&w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length;
const native=JSON.parse(fs.readFileSync(path.join(root,'project/stability/native-results.json'))),host=JSON.parse(fs.readFileSync(path.join(root,'project/review/ai-native-results.json'))),wasm=JSON.parse(fs.readFileSync(path.join(root,'project/ai-stability-compiler-results.json'))),log=fs.readFileSync(path.join(root,'project/stability/node-tests.txt'),'utf8');
const count=log.match(/tests (\d+)/)?.[1],pass=log.match(/pass (\d+)/)?.[1];if(count!==pass)throw Error('Node checks not all passing');
const write=(p,s)=>fs.writeFileSync(path.join(root,p),s);
const summary=`**C++ and algorithms: 34/34 planned topics accepted across 40 lessons.** Earlier closure/CMake evidence is retained; the previous 93-check/54-source C++ host run was not rerun in this AI batch. Acceptance covers the declared curriculum, not every possible specialization or target board.

**AI/ML/DL: ${full}/36 topics fully accepted across ${ai.length} lessons.** AI-01–19 are accepted. All 36 topics have lessons, but the remaining ${36-full} retain scope or verification gaps. Lesson presence is not full acceptance.

**Whole website: ${P.accepted}/${P.total} gates (${P.percent}%).** Content: ${P.content.done}/${P.content.total}; features: ${P.features.done}/${P.features.total}; release: ${P.release.done}/${P.release.total}. There are ${D.lessons.length} lessons, ${C.length} topic groups and ${w.STUDIO_SUBJECTS.length} subjects. ${P.total-P.accepted} gates remain. Equal gate counts do not estimate effort, elapsed time or learner mastery.

Direct-file/offline QA remains deferred by user instruction. Real CPU framework execution, host C++, shipped-Wasm execution, recorded explorer data and target-board behavior are separate evidence categories.
`;
const table=['| Subject | Lessons | Topics with lessons | Fully accepted topics | Content gates |','|---|---:|---:|---:|---:|',...w.STUDIO_SUBJECTS.map(s=>{const gs=C.filter(g=>g.subject===s.id);return `| ${s.title} | ${D.lessons.filter(l=>l.subject===s.id).length} | ${gs.filter(g=>g.lessons.length).length}/${gs.length} | ${gs.filter(g=>w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length}/${gs.length} | ${gs.reduce((a,g)=>a+w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length,0)}/${gs.length*4} |`;})].join('\n');
const contract=`Continue with AI-20–29 resizing/architectures; then AI-30–36 training/evaluation/deployment; then CV/perception and the remaining subjects. Fix defects when found. Preserve the 234-topic denominator unless a scope change is explicitly documented.

Every concept needs simple intuition with analogy limits; exact definitions, assumptions and units; worked numeric/code examples; a useful visual or experiment; failure diagnosis; practice with worked answers; revision/interview reasoning; and primary references. A heading or passing toy alone does not establish full topic acceptance. Review base and companion lessons together.

Preserve original IDs, fieldwork.v1 learner state, author attribution, bundled compiler payload, subject → topic → lesson navigation and Quick/Understand/Deep reading modes. Continue this site rather than rebuilding another framework. Keep it usable as an extracted local folder; no cloud API is required for studying or compiling. User has deferred offline checks, so do not treat them as a prerequisite for content work or claim they passed.

Declare versions, device, tolerances, input data and execution boundary. Recorded curves are not live browser framework training. Arithmetic cost estimates are not device timing. Actual target-board claims need actual target evidence. Four-gate acceptance is a teaching contract, not production safety certification.`;
const audit=`# Training stability review

${summary}
## New work

Four companion lessons complete AI-14–17 alongside the base lessons: scheduler-replay, initialization-depth, normalization-axes and generalization-experiment. Each includes concise recall, analogy limits, exact assumptions, code/output, failure diagnosis, exercises with worked answers, revision and primary references. Base text was corrected where it overstated generalization or omitted current verification.

Four explorers inspect actual saved PyTorch experiments: seven scheduler sequences; six initialization families and three seeds; spatial normalization outputs; and four trained model recipes across three seeds. They do not execute Python or infer curves from editor text. Logarithmic chart scales and zero display floors are explicit. C++ remains a separate real compiler path.

Acceptance: [stability/acceptance.json](../stability/acceptance.json). AI-20–36 remain open. Foundation and training-mechanics evidence is retained; full CNN architecture, deployment, accelerator parity and board speed are not claimed here.

## Current verification

| Check | Result | Evidence |
|---|---|---|
| Integrated Node suite | ${pass}/${count} pass | ../stability/node-tests.txt |
| AI host C++17 programs | ${host.passed}/${host.examples} pass | ai-native-results.json |
| Existing independent numeric oracles | ${host.numeric_checks} pass | ai-native-results.json |
| Actual PyTorch CPU assertions | ${native.passed}/${native.checks.length} pass | ../stability/native-results.json |
| New shipped Clang/Wasm examples under Node | ${wasm.passed}/4 pass | ../ai-stability-compiler-results.json |
| Browser observations and limits | Exact scope recorded separately | ../stability/BROWSER_REVIEW.md |

Environment: ${Object.entries(native.environment).map(([k,v])=>k+' '+v).join('; ')}. Native evidence includes a source hash. Scheduler replay checks parameters, rates and momentum; initialization checks moments and seed repeatability; normalization checks spatial formulas, wrong axes, running buffers and valid folding; regularization actually trains twelve model runs and freezes first-stop candidates before diagnostic continuation. Test data never selects a checkpoint.

The environment reset before the first stability save. The saved version-3 archive was restored; reconstructed source and experiments were rerun. This report describes those final reconstructed files. Prior unsaved observations do not certify the current browser build.

## Reproduction and boundaries

[Native instructions](../../native/ai-stability/README.md). Order: native experiment → project/stability/build.py → host/compiler/integrated checks → human acceptance → project/review/track.cjs → project/stability/report.cjs. Current project/review/write_report.cjs delegates to this report. Older generators can overwrite later prose; rerun intentionally with integrated checks.

Previous evidence: [mechanics/AUDIT.md](../mechanics/AUDIT.md), [foundations/AUDIT.md](../foundations/AUDIT.md), and [ANTIGRAVITY_IMPORT_AUDIT.md](ANTIGRAVITY_IMPORT_AUDIT.md). Their old counts are historical. Mechanics 119 PyTorch checks and foundation 52 native checks were not rerun in this batch; integrated Node and AI C++ tests include their content.

No universal regularization ranking, cross-platform determinism or safety-critical deployment claim follows from these synthetic CPU experiments. Full responsive/accessibility testing and final release remain open. Direct-file/offline checks remain deferred by user request.
`;
if(!fs.existsSync(path.join(root,'project/foundations/AUDIT.md')))fs.copyFileSync(path.join(root,'project/review/AUDIT.md'),path.join(root,'project/foundations/AUDIT.md'));
write('project/review/AUDIT.md',audit);
const aiTable=['| ID | Topic | Lessons | Gates | Remaining work / boundary |','|---|---|---:|---|---|',...w.STUDIO_AI_REVIEW.map(r=>`| ${r.id} | ${r.title} | ${r.lessons.length} | ${r.gates.map(g=>g?'✓':'○').join(' ')} | ${r.next} |`)].join('\n');
write('PROJECT_STATUS.md',`# Fieldwork — authoritative project status\n\n${summary}\n## Subject status\n\n${table}\n\n## Exact AI scope\n\nGate order: full stated scope; example/visual; failure/practice/revision; sources and executable claims verified. Review base and companions together. Decisions: project/foundations/acceptance.json and project/mechanics/acceptance.json and project/stability/acceptance.json.\n\n${aiTable}\n\n## Continuation contract\n\n${contract}\n\n[Current evidence](project/review/AUDIT.md) · [Full curriculum](project/MASTER_PLAN.md) · [Handoff](CONTINUE_PROJECT.md)\n\n## All-subject inventory\n\n| ID | Subject | Topic | Lesson IDs | Gates |\n|---|---|---|---|---:|\n${C.map(g=>`| ${g.id} | ${g.subject} | ${g.title.replaceAll('|','/')} | ${g.lessons.join(', ')||'No lesson yet'} | ${w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length}/4 |`).join('\n')}\n`);
write('project/PROGRESS.md','# Current project progress\n\n'+summary+'\n[Complete tracker](../PROJECT_STATUS.md) · [Evidence](review/AUDIT.md)\n');write('project/SUBJECT_STATUS.md','# Subject status\n\n'+summary+'\n'+table+'\n');
write('project/progress-snapshot.json',JSON.stringify({baseline:w.STUDIO_PROGRESS.baseline,accepted:w.STUDIO_PROGRESS.accepted,features:w.STUDIO_PROGRESS.features,release:w.STUDIO_PROGRESS.release,summary:P,subjects:w.STUDIO_SUBJECTS.map(s=>({id:s.id,lessons:D.lessons.filter(l=>l.subject===s.id).length})),ai:w.STUDIO_AI_REVIEW},null,2));
for(const name of ['CONTINUE_PROJECT.md','Fieldwork_Complete_Project_Handoff.md']){let t=fs.readFileSync(path.join(root,name),'utf8');const a=t.indexOf('## 2.'),b=t.indexOf('## 3.',a);if(a<0||b<0)throw Error('Missing handoff markers');t=t.slice(0,a)+'## 2. Current verified status and priority\n\n'+summary+'\n'+table+'\n\n'+contract+'\n\nLatest authoring: project/stability/build.py and native/ai-stability/verify.py. UI: assets/stability-labs.js; data: assets/content-stability-results.js. Current report: project/stability/report.cjs. Exact gaps: PROJECT_STATUS.md. Foundation sources/evidence remain intact. Historical sections below do not override this ledger.\n\n'+t.slice(b);write(name,t);}
let readme=fs.readFileSync(path.join(root,'README.md'),'utf8');readme=readme.replace(/^\*\*C\+\+[^\n]+/m,`**C++: 34/34 planned topics accepted across 40 lessons. AI/ML/DL: ${full}/36 accepted across ${ai.length} lessons.** Whole website: **${P.accepted}/${P.total} checks, ${P.percent}%**. [Tracker](PROJECT_STATUS.md) · [Evidence](project/review/AUDIT.md) · [PyTorch stability lab](native/ai-stability/README.md).`);write('README.md',readme);
write('project/NEXT_STEPS.md','# Next work\n\n'+contract+'\n\nNext batch AI-20–24: resampling and coordinate conventions; residual/SE/spatial/CSP/SPPF blocks; full tiny backbone/neck/head graph with odd dimensions; 2D FPN/PAN/BiFPN fusion; detector parameterizations and assignment. Then detection/segmentation/CNN/ViT/temporal scope and the training/evaluation/deployment topics. These are not accepted merely because existing lessons are present.\n');
console.log(JSON.stringify({lessons:D.lessons.length,aiLessons:ai.length,acceptedAI:full,summary:P}));
