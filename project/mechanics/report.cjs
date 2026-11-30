// Current authoritative report; all counts derive from the shipped entry point.
const fs=require('fs'),path=require('path'),{load,root}=require('../review/load.cjs'),w=load(),P=w.STUDIO_PROGRESS.summary(),D=w.STUDIO_DATA,C=w.STUDIO_COVERAGE;
const ai=D.lessons.filter(l=>l.subject==='ai'),full=C.filter(g=>g.subject==='ai'&&w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length;
const native=JSON.parse(fs.readFileSync(path.join(root,'project/mechanics/native-results.json'))),host=JSON.parse(fs.readFileSync(path.join(root,'project/review/ai-native-results.json'))),wasm=JSON.parse(fs.readFileSync(path.join(root,'project/ai-mechanics-compiler-results.json'))),log=fs.readFileSync(path.join(root,'project/mechanics/node-tests.txt'),'utf8');
const count=log.match(/tests (\d+)/)?.[1],pass=log.match(/pass (\d+)/)?.[1];if(count!==pass)throw Error('Node checks not all passing');
const write=(p,s)=>fs.writeFileSync(path.join(root,p),s);
const summary=`**C++ and algorithms: 34/34 planned topics accepted across 40 lessons.** Earlier closure/CMake evidence is retained; the previous 93-check/54-source C++ host run was not rerun in this AI batch. Acceptance covers the declared curriculum, not every possible specialization or target board.

**AI/ML/DL: ${full}/36 topics fully accepted across ${ai.length} lessons.** AI-01–13 and AI-18/19 are accepted. All 36 topics have lessons, but the remaining ${36-full} retain scope or verification gaps. Lesson presence is not full acceptance.

**Whole website: ${P.accepted}/${P.total} gates (${P.percent}%).** Content: ${P.content.done}/${P.content.total}; features: ${P.features.done}/${P.features.total}; release: ${P.release.done}/${P.release.total}. There are ${D.lessons.length} lessons, ${C.length} topic groups and ${w.STUDIO_SUBJECTS.length} subjects. ${P.total-P.accepted} gates remain. Equal gate counts do not estimate effort, elapsed time or learner mastery.

Direct-file/offline QA remains deferred by user instruction. Real CPU framework execution, host C++, shipped-Wasm execution, recorded explorer data and target-board behavior are separate evidence categories.
`;
const table=['| Subject | Lessons | Topics with lessons | Fully accepted topics | Content gates |','|---|---:|---:|---:|---:|',...w.STUDIO_SUBJECTS.map(s=>{const gs=C.filter(g=>g.subject===s.id);return `| ${s.title} | ${D.lessons.filter(l=>l.subject===s.id).length} | ${gs.filter(g=>g.lessons.length).length}/${gs.length} | ${gs.filter(g=>w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length}/${gs.length} | ${gs.reduce((a,g)=>a+w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length,0)}/${gs.length*4} |`;})].join('\n');
const contract=`Continue with AI-14–17 schedules, initialization, normalization and regularization; then AI-20–29 resizing/architectures; then AI-30–36 training/evaluation/deployment; then CV/perception and the remaining subjects. Fix defects when found. Preserve the 234-topic denominator unless a scope change is explicitly documented.

Every concept needs simple intuition with analogy limits; exact definitions, assumptions and units; worked numeric/code examples; a useful visual or experiment; failure diagnosis; practice with worked answers; revision/interview reasoning; and primary references. A heading or passing toy alone does not establish full topic acceptance. Review base and companion lessons together.

Preserve original IDs, fieldwork.v1 learner state, author attribution, bundled compiler payload, subject → topic → lesson navigation and Quick/Understand/Deep reading modes. Continue this site rather than rebuilding another framework. Keep it usable as an extracted local folder; no cloud API is required for studying or compiling. User has deferred offline checks, so do not treat them as a prerequisite for content work or claim they passed.

Declare versions, device, tolerances, input data and execution boundary. Recorded curves are not live browser framework training. Arithmetic cost estimates are not device timing. Actual target-board claims need actual target evidence. Four-gate acceptance is a teaching contract, not production safety certification.`;
const audit=`# Training-mechanics batch review

${summary}
## Delivered work

Five companions complete AI-09–13 alongside their base lessons: autodiff-paths, gradient-route-audit, activation-contracts, loss-contract-audit and optimizer-state-audit. They contain short recall, simple analogy with limits, exact formulas, worked exercises, failure cases, quizzes, revision and versioned primary references. Five editable C++ programs include observed stdout and source hashes.

The activation explorer inspects 15 recorded PyTorch value/derivative curves. The optimizer explorer compares seven update rules, two coordinates and three supplied gradient updates. A labelled shared-node graph explains branch accumulation. These controls inspect saved calculations; the separate bundled compiler executes edited C++.

Acceptance decisions are recorded in [mechanics/acceptance.json](../mechanics/acceptance.json). AI-14–17 and AI-20–36 remain open. This batch does not claim full CNN training, ONNX parity, quantization accuracy or target-board speed.

## Verification

| Check | Result | Evidence |
|---|---|---|
| Integrated Node content/navigation/numeric tests | ${pass}/${count} pass | ../mechanics/node-tests.txt |
| AI host C++17 programs | ${host.passed}/${host.examples} pass | ai-native-results.json |
| Existing independent numeric oracles | ${host.numeric_checks} pass | ai-native-results.json |
| Actual PyTorch CPU assertions | ${native.passed}/${native.checks.length} pass | ../mechanics/native-results.json |
| New bundled Clang/Wasm programs under Node | ${wasm.passed}/5 pass | ../ai-mechanics-compiler-results.json |
| Browser observations | Exact scope recorded separately | ../mechanics/BROWSER_REVIEW.md |

Environment: ${Object.entries(native.environment).map(([k,v])=>`${k} ${v}`).join('; ')}. Native tests include full shared Jacobian/JVP/VJP, finite differences, accumulation/leaf/detach/no-grad, actual convolution/pooling gradients, nonfinite handling, 15 activation derivatives, weighted losses and invalid/empty cases, optimizer recurrences/state restore, and an actual L-BFGS closure solve.

Convolution fixture: x=[1,2,3], k=[2,−1], upstream=[3,5] gives y=[0,1], dx=[6,7,−5], dk=[13,21]. Native and C++ results agree. CIoU differentiates alpha with epsilon 1e−12. Float comparisons use declared tolerances; a linspace sample near zero need not be exactly zero. JSON normalizes signed zero; both sides of serialized curve equality are normalized.

## Recovery and continuity

The work environment reset before the first mechanics archive was saved. The saved version-2 foundation archive was restored, and the five companions, source, native tests and explorers were reconstructed and rerun. This report covers the reconstructed files only; earlier unsaved check counts are not treated as current evidence.

Foundation evidence is preserved in [foundations/AUDIT.md](../foundations/AUDIT.md), including 52 native checks and seven compiler examples, not newly rerun here. Current integrated Node and AI host tests include those lessons. The previous import audit remains in [ANTIGRAVITY_IMPORT_AUDIT.md](ANTIGRAVITY_IMPORT_AUDIT.md).

Reproduction: [native instructions](../../native/ai-mechanics/README.md). Intentional edit order: native/ai-mechanics/verify.py → project/mechanics/build.py → project/review/check_ai.py → npm test and npm run test:mechanics:compiler → human acceptance review → project/review/track.cjs → project/mechanics/report.cjs. Older generators may overwrite later content; use them only for their owned source and rerun integrated checks. The current report entry point project/review/write_report.cjs delegates here.
`;
if(!fs.existsSync(path.join(root,'project/foundations/AUDIT.md')))fs.copyFileSync(path.join(root,'project/review/AUDIT.md'),path.join(root,'project/foundations/AUDIT.md'));
write('project/review/AUDIT.md',audit);
const aiTable=['| ID | Topic | Lessons | Gates | Remaining work / boundary |','|---|---|---:|---|---|',...w.STUDIO_AI_REVIEW.map(r=>`| ${r.id} | ${r.title} | ${r.lessons.length} | ${r.gates.map(g=>g?'✓':'○').join(' ')} | ${r.next} |`)].join('\n');
write('PROJECT_STATUS.md',`# Fieldwork — authoritative project status\n\n${summary}\n## Subject status\n\n${table}\n\n## Exact AI scope\n\nGate order: full stated scope; example/visual; failure/practice/revision; sources and executable claims verified. Review base and companions together. Decisions: project/foundations/acceptance.json and project/mechanics/acceptance.json.\n\n${aiTable}\n\n## Continuation contract\n\n${contract}\n\n[Current evidence](project/review/AUDIT.md) · [Full curriculum](project/MASTER_PLAN.md) · [Handoff](CONTINUE_PROJECT.md)\n\n## All-subject inventory\n\n| ID | Subject | Topic | Lesson IDs | Gates |\n|---|---|---|---|---:|\n${C.map(g=>`| ${g.id} | ${g.subject} | ${g.title.replaceAll('|','/')} | ${g.lessons.join(', ')||'No lesson yet'} | ${w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length}/4 |`).join('\n')}\n`);
write('project/PROGRESS.md','# Current project progress\n\n'+summary+'\n[Complete tracker](../PROJECT_STATUS.md) · [Evidence](review/AUDIT.md)\n');write('project/SUBJECT_STATUS.md','# Subject status\n\n'+summary+'\n'+table+'\n');
write('project/progress-snapshot.json',JSON.stringify({baseline:w.STUDIO_PROGRESS.baseline,accepted:w.STUDIO_PROGRESS.accepted,features:w.STUDIO_PROGRESS.features,release:w.STUDIO_PROGRESS.release,summary:P,subjects:w.STUDIO_SUBJECTS.map(s=>({id:s.id,lessons:D.lessons.filter(l=>l.subject===s.id).length})),ai:w.STUDIO_AI_REVIEW},null,2));
for(const name of ['CONTINUE_PROJECT.md','Fieldwork_Complete_Project_Handoff.md']){let t=fs.readFileSync(path.join(root,name),'utf8');const a=t.indexOf('## 2.'),b=t.indexOf('## 3.',a);if(a<0||b<0)throw Error('Missing handoff markers');t=t.slice(0,a)+'## 2. Current verified status and priority\n\n'+summary+'\n'+table+'\n\n'+contract+'\n\nLatest authoring: project/mechanics/build.py and native/ai-mechanics/verify.py. UI: assets/mechanics-labs.js; data: assets/content-mechanics-results.js. Current report: project/mechanics/report.cjs. Exact gaps: PROJECT_STATUS.md. Foundation sources/evidence remain intact. Historical sections below do not override this ledger.\n\n'+t.slice(b);write(name,t);}
let readme=fs.readFileSync(path.join(root,'README.md'),'utf8');readme=readme.replace(/^\*\*C\+\+[^\n]+/m,`**C++: 34/34 planned topics accepted across 40 lessons. AI/ML/DL: ${full}/36 accepted across ${ai.length} lessons.** Whole website: **${P.accepted}/${P.total} checks, ${P.percent}%**. [Tracker](PROJECT_STATUS.md) · [Evidence](project/review/AUDIT.md) · [PyTorch mechanics lab](native/ai-mechanics/README.md).`);write('README.md',readme);
write('project/NEXT_STEPS.md','# Next work\n\n'+contract+'\n\nNext batch AI-14–17: parameter groups, plateau/OneCycle/restarts, EMA/SWA and scheduler restore; initialization distributions across seeds/depth; spatial normalization endpoints and train/eval running statistics; actual tiny-data overfit and held-out regularization curves. These are not accepted merely because existing lessons are present.\n');
console.log(JSON.stringify({lessons:D.lessons.length,aiLessons:ai.length,acceptedAI:full,summary:P}));
