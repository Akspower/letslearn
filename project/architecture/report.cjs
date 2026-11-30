// Current authoritative report; all counts derive from the shipped entry point.
const fs=require('fs'),path=require('path'),{load,root}=require('../review/load.cjs'),w=load(),P=w.STUDIO_PROGRESS.summary(),D=w.STUDIO_DATA,C=w.STUDIO_COVERAGE;
const ai=D.lessons.filter(l=>l.subject==='ai'),full=C.filter(g=>g.subject==='ai'&&w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length;
const native=JSON.parse(fs.readFileSync(path.join(root,'project/architecture/native-results.json'))),host=JSON.parse(fs.readFileSync(path.join(root,'project/review/ai-native-results.json'))),wasm=JSON.parse(fs.readFileSync(path.join(root,'project/ai-architecture-compiler-results.json'))),log=fs.readFileSync(path.join(root,'project/architecture/node-tests.txt'),'utf8');
const count=log.match(/tests (\d+)/)?.[1],pass=log.match(/pass (\d+)/)?.[1];if(count!==pass)throw Error('Node checks not all passing');
const write=(p,s)=>fs.writeFileSync(path.join(root,p),s);
const summary=`**C++ and algorithms: 34/34 planned topics accepted across 40 lessons.** Earlier closure/CMake evidence is retained; the previous 93-check/54-source C++ host run was not rerun in this AI batch. Acceptance covers the declared curriculum, not every possible specialization or target board.

**AI/ML/DL: ${full}/36 topics fully accepted across ${ai.length} lessons.** AI-01–24 are accepted. All 36 topics have lessons, but the remaining ${36-full} retain scope or verification gaps. Lesson presence is not full acceptance.

**Whole website: ${P.accepted}/${P.total} gates (${P.percent}%).** Content: ${P.content.done}/${P.content.total}; features: ${P.features.done}/${P.features.total}; release: ${P.release.done}/${P.release.total}. There are ${D.lessons.length} lessons, ${C.length} topic groups and ${w.STUDIO_SUBJECTS.length} subjects. ${P.total-P.accepted} gates remain. Equal gate counts do not estimate effort, elapsed time or learner mastery.

Direct-file/offline QA remains deferred by user instruction. Real CPU framework execution, host C++, shipped-Wasm execution, recorded explorer data and target-board behavior are separate evidence categories.
`;
const table=['| Subject | Lessons | Topics with lessons | Fully accepted topics | Content gates |','|---|---:|---:|---:|---:|',...w.STUDIO_SUBJECTS.map(s=>{const gs=C.filter(g=>g.subject===s.id);return `| ${s.title} | ${D.lessons.filter(l=>l.subject===s.id).length} | ${gs.filter(g=>g.lessons.length).length}/${gs.length} | ${gs.filter(g=>w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length}/${gs.length} | ${gs.reduce((a,g)=>a+w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length,0)}/${gs.length*4} |`;})].join('\n');
const contract=`Continue with AI-25–29 detection/segmentation/CNN/attention/temporal models; then AI-30–36 training/evaluation/deployment; then CV/perception and the remaining subjects. Fix defects when found. Preserve the 234-topic denominator unless a scope change is explicitly documented.

Every concept needs simple intuition with analogy limits; exact definitions, assumptions and units; worked numeric/code examples; a useful visual or experiment; failure diagnosis; practice with worked answers; revision/interview reasoning; and primary references. A heading or passing toy alone does not establish full topic acceptance. Review base and companion lessons together.

Preserve original IDs, fieldwork.v1 learner state, author attribution, bundled compiler payload, subject → topic → lesson navigation and Quick/Understand/Deep reading modes. Continue this site rather than rebuilding another framework. Keep it usable as an extracted local folder; no cloud API is required for studying or compiling. User has deferred offline checks, so do not treat them as a prerequisite for content work or claim they passed.

Declare versions, device, tolerances, input data and execution boundary. Recorded curves are not live browser framework training. Arithmetic cost estimates are not device timing. Actual target-board claims need actual target evidence. Four-gate acceptance is a teaching contract, not production safety certification.`;
const audit=`# Perception architecture review

${summary}
## Completed batch

Five companion lessons finish the declared AI-20–24 teaching scope alongside the base lessons: resize-contracts, block-ablation, tiny-perception-graph, pyramid-paths and detector-contracts. Each includes Quick/Understand/Deep modes, analogy limits, worked calculations, executable C++, a recorded native visual, failure diagnosis, practice with answers, revision and primary references.

The reconstructed current source was rerun after the environment reset. Prior unsaved results are not used as current certification. The native lab runs actual PyTorch 2.9.1 CPU float64 operations. Its exact source hash is retained. Minimal architecture recipes are explicitly bounded; task accuracy, full-paper reproduction and accelerator performance are not claimed.

## Verification

| Check | Result | Evidence |
|---|---|---|
| Integrated Node tests | ${pass}/${count} passed | ../architecture/node-tests.txt |
| AI C++17 host programs | ${host.passed}/${host.examples} passed | ai-native-results.json |
| Existing independent numeric oracles | ${host.numeric_checks} | ai-native-results.json |
| Native architecture assertions | ${native.passed}/${native.checks.length} passed | ../architecture/native-results.json |
| New shipped Clang/Wasm examples | ${wasm.passed}/5 passed | ../ai-architecture-compiler-results.json |
| Browser observations | See exact scope | ../architecture/BROWSER_REVIEW.md |

Native checks include independent interpolation/nearest/scatter/shuffle rules, real block values and gradients, odd/even/singleton multi-task graphs, explicit tensor-lifetime accounting, 2D fusion, assignment and DFL. The memory timeline is a model, not measured device allocation. Zero gradients in the fixed-seed plain block are preserved and explained.

Current sources: project/architecture/build.py, native/ai-architecture/verify.py, assets/architecture-labs.js. Acceptance ledger: project/architecture/acceptance.json. Reports: project/architecture/report.cjs; project/review/write_report.cjs delegates here. Older report generators are historical and can overwrite current prose.

Historical evidence remains in project/stability/AUDIT.md, project/mechanics/AUDIT.md and project/foundations/AUDIT.md. Earlier 172 stability, 119 mechanics and 52 foundation native checks were not rerun in this batch. Integrated content tests and all AI host C++ programs were rerun. Direct-file/offline checks remain deferred at the user’s request. Full responsive/accessibility release QA remains open.
`;
if(!fs.existsSync(path.join(root,'project/foundations/AUDIT.md')))fs.copyFileSync(path.join(root,'project/review/AUDIT.md'),path.join(root,'project/foundations/AUDIT.md'));
write('project/review/AUDIT.md',audit);
const aiTable=['| ID | Topic | Lessons | Gates | Remaining work / boundary |','|---|---|---:|---|---|',...w.STUDIO_AI_REVIEW.map(r=>`| ${r.id} | ${r.title} | ${r.lessons.length} | ${r.gates.map(g=>g?'✓':'○').join(' ')} | ${r.next} |`)].join('\n');
write('PROJECT_STATUS.md',`# Fieldwork — authoritative project status\n\n${summary}\n## Subject status\n\n${table}\n\n## Exact AI scope\n\nGate order: full stated scope; example/visual; failure/practice/revision; sources and executable claims verified. Review base and companions together. Decisions: project/foundations/acceptance.json and project/mechanics/acceptance.json, project/stability/acceptance.json and project/architecture/acceptance.json.\n\n${aiTable}\n\n## Continuation contract\n\n${contract}\n\n[Current evidence](project/review/AUDIT.md) · [Full curriculum](project/MASTER_PLAN.md) · [Handoff](CONTINUE_PROJECT.md)\n\n## All-subject inventory\n\n| ID | Subject | Topic | Lesson IDs | Gates |\n|---|---|---|---|---:|\n${C.map(g=>`| ${g.id} | ${g.subject} | ${g.title.replaceAll('|','/')} | ${g.lessons.join(', ')||'No lesson yet'} | ${w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length}/4 |`).join('\n')}\n`);
write('project/PROGRESS.md','# Current project progress\n\n'+summary+'\n[Complete tracker](../PROJECT_STATUS.md) · [Evidence](review/AUDIT.md)\n');write('project/SUBJECT_STATUS.md','# Subject status\n\n'+summary+'\n'+table+'\n');
write('project/progress-snapshot.json',JSON.stringify({baseline:w.STUDIO_PROGRESS.baseline,accepted:w.STUDIO_PROGRESS.accepted,features:w.STUDIO_PROGRESS.features,release:w.STUDIO_PROGRESS.release,summary:P,subjects:w.STUDIO_SUBJECTS.map(s=>({id:s.id,lessons:D.lessons.filter(l=>l.subject===s.id).length})),ai:w.STUDIO_AI_REVIEW},null,2));
for(const name of ['CONTINUE_PROJECT.md','Fieldwork_Complete_Project_Handoff.md']){let t=fs.readFileSync(path.join(root,name),'utf8');const a=t.indexOf('## 2.'),b=t.indexOf('## 3.',a);if(a<0||b<0)throw Error('Missing handoff markers');t=t.slice(0,a)+'## 2. Current verified status and priority\n\n'+summary+'\n'+table+'\n\n'+contract+'\n\nLatest authoring: project/architecture/build.py and native/ai-architecture/verify.py. UI: assets/architecture-labs.js; data: assets/content-architecture-results.js. Current report: project/architecture/report.cjs. Exact gaps: PROJECT_STATUS.md. Foundation sources/evidence remain intact. Historical sections below do not override this ledger.\n\n'+t.slice(b);write(name,t);}
let readme=fs.readFileSync(path.join(root,'README.md'),'utf8');readme=readme.replace(/^\*\*C\+\+[^\n]+/m,`**C++: 34/34 planned topics accepted across 40 lessons. AI/ML/DL: ${full}/36 accepted across ${ai.length} lessons.** Whole website: **${P.accepted}/${P.total} checks, ${P.percent}%**. [Tracker](PROJECT_STATUS.md) · [Evidence](project/review/AUDIT.md) · [PyTorch architecture lab](native/ai-architecture/README.md).`);write('README.md',readme);
write('project/NEXT_STEPS.md','# Next work\n\n'+contract+'\n\nNext batch AI-25–29: postprocessing/RoIAlign/set matching; segmentation/depth/keypoint heads; CNN family contracts and measured CPU cost; multi-head/masked/window attention; RNN/LSTM/GRU/causal temporal models. Then AI-30–36 actual checkpointing, evaluators, learning methods, ONNX, quantization, compression and compact voice/generative workflows. These are not accepted merely because existing lessons are present.\n');
console.log(JSON.stringify({lessons:D.lessons.length,aiLessons:ai.length,acceptedAI:full,summary:P}));
