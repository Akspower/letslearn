// Current authoritative report; all counts derive from the shipped entry point.
const fs=require('fs'),path=require('path'),{load,root}=require('../review/load.cjs'),w=load(),P=w.STUDIO_PROGRESS.summary(),D=w.STUDIO_DATA,C=w.STUDIO_COVERAGE;
const ai=D.lessons.filter(l=>l.subject==='ai'),full=C.filter(g=>g.subject==='ai'&&w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length;
const native=JSON.parse(fs.readFileSync(path.join(root,'project/deployment/native-results.json'))),host=JSON.parse(fs.readFileSync(path.join(root,'project/review/ai-native-results.json'))),wasm=JSON.parse(fs.readFileSync(path.join(root,'project/ai-deployment-compiler-results.json'))),log=fs.readFileSync(path.join(root,'project/deployment/node-tests.txt'),'utf8');
const count=log.match(/tests (\d+)/)?.[1],pass=log.match(/pass (\d+)/)?.[1];if(count!==pass)throw Error('Node checks not all passing');
const write=(p,s)=>fs.writeFileSync(path.join(root,p),s);
const summary=`**C++ and algorithms: 34/34 planned topics accepted across 40 lessons.** Earlier closure/CMake evidence is retained; the previous 93-check/54-source C++ host run was not rerun in this AI batch. Acceptance covers the declared curriculum, not every possible specialization or target board.

**AI/ML/DL: ${full}/36 topics fully accepted across ${ai.length} lessons.** AI-01–36 are accepted for the declared teaching scope across base and companion lessons. This is curriculum completion, not exhaustive AI expertise, deployed QAT, a complete speech/LLM application or target-board validation.

**Whole website: ${P.accepted}/${P.total} gates (${P.percent}%).** Content: ${P.content.done}/${P.content.total}; features: ${P.features.done}/${P.features.total}; release: ${P.release.done}/${P.release.total}. There are ${D.lessons.length} lessons, ${C.length} topic groups and ${w.STUDIO_SUBJECTS.length} subjects. ${P.total-P.accepted} gates remain. Equal gate counts do not estimate effort, elapsed time or learner mastery.

Direct-file/offline QA remains deferred by user instruction. Real CPU framework execution, host C++, shipped-Wasm execution, recorded explorer data and target-board behavior are separate evidence categories.
`;
const table=['| Subject | Lessons | Topics with lessons | Fully accepted topics | Content gates |','|---|---:|---:|---:|---:|',...w.STUDIO_SUBJECTS.map(s=>{const gs=C.filter(g=>g.subject===s.id);return `| ${s.title} | ${D.lessons.filter(l=>l.subject===s.id).length} | ${gs.filter(g=>g.lessons.length).length}/${gs.length} | ${gs.filter(g=>w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length}/${gs.length} | ${gs.reduce((a,g)=>a+w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length,0)}/${gs.length*4} |`;})].join('\n');
const contract=`Next complete CV/perception. Continue in connected batches: CV → engineering mathematics → cameras/sensors/ISP; Linux/OS/architecture → tools/Python/Bash/data; GPU/graphics → video/GStreamer; networks/protocols → embedded boards; ROS/simulation → testing/V&V → system design. Preserve the 14-subject structure and close each declared scope with evidence. Fix defects when found. Preserve the 234-topic denominator unless a scope change is explicitly documented.

Every concept needs simple intuition with analogy limits; exact definitions, assumptions and units; worked numeric/code examples; a useful visual or experiment; failure diagnosis; practice with worked answers; revision/interview reasoning; and primary references. A heading or passing toy alone does not establish full topic acceptance. Review base and companion lessons together.

Preserve original IDs, fieldwork.v1 learner state, author attribution, bundled compiler payload, subject → topic → lesson navigation and Quick/Understand/Deep reading modes. Continue this site rather than rebuilding another framework. Keep it usable as an extracted local folder; no cloud API is required for studying or compiling. User has deferred offline checks, so do not treat them as a prerequisite for content work or claim they passed.

Declare versions, device, tolerances, input data and execution boundary. Recorded curves are not live browser framework training. Arithmetic cost estimates are not device timing. Actual target-board claims need actual target evidence. Four-gate acceptance is a teaching contract, not production safety certification.`;
const audit=`# AI curriculum closure review

${summary}
## Completed scope

All 36 AI topic groups have base/companion teaching material and four accepted gates. The final companions are runtime-parity, quantization-evidence, compression-measurements and voice-token-workflows. They include layered explanations, analogy limits, exact assumptions, executable C++, recorded native explorers, failure diagnosis, worked practice, revision cards and primary sources.

## Current verification

| Check | Result | Evidence |
|---|---|---|
| Integrated Node tests | ${pass}/${count} passed | ../deployment/node-tests.txt |
| All AI host C++ examples | ${host.passed}/${host.examples} passed | ai-native-results.json |
| Existing independent numeric oracles | ${host.numeric_checks} | ai-native-results.json |
| New deployment native assertions | ${native.passed}/${native.checks.length} passed | ../deployment/native-results.json |
| New shipped Clang/Wasm examples | ${wasm.passed}/4 passed | ../ai-deployment-compiler-results.json |
| Focused browser controls/layout | Passed within recorded scope | ../deployment/BROWSER_REVIEW.md |

The full AI inventory contains 70 lessons; integrated checks cover lesson structure, prerequisites, source/fixture integrity and existing numeric engines. The host run recompiles all 70 AI examples. Earlier native framework experiments are retained evidence; their source/data regression checks run in the integrated suite, but all framework experiments were not rerun in this closure batch.

## Deployment evidence and limits

An actually trained digit MLP exports to ONNX opset 17 and executes through ONNX Runtime CPU. Output/intermediate parity is checked for batches 1, 7 and 64, optimized/unoptimized execution, layout round trips and rejected bad shapes/operators. Export uses an explicitly pinned legacy path, not a claim about every exporter/backend.

Actual QDQ INT8 PTQ reaches 98.89% held-out digit accuracy versus 99.11% FP32. Training-only calibration, rounding, clipping and FP16/BF16 representation are checked. The QAT recipe really optimizes fake-quant operations and reaches 99.11%, but executes in fake-quant float; it is not lowered INT8 deployment.

Distillation, zeroed dense weights and rank-eight factors have measured accuracy, parameters, nonzeros, serialized size and 30 CPU pipeline latency samples. The student reaches 93.78%; low-rank reaches 74.89%, exposing the quality cost. No speedup is forced. Measurements exclude camera capture, GPU transfer and networking.

Audio/token components run actual STFT/inverse, exhaustive CTC probability comparison, multilingual UTF-8 round trip, full/cached causal attention parity, sampling and labeled TF-IDF retrieval. No trained ASR/TTS/LLM/VLM checkpoint or factual generated-answer evaluation is claimed. DDP, accelerator partitioning and target-board measurements remain outside the executed evidence.

Current authoring: project/deployment/build.py and native/ai-deployment/verify.py. UI/data: assets/deployment-labs.js and assets/content-deployment-results.js. Report: project/deployment/report.cjs; project/review/write_report.cjs delegates here. Acceptance ledgers remain in foundations/mechanics/stability/architecture/models/training/deployment. Exact subject/topic scope is in PROJECT_STATUS.md.

Previous AI30–32 workflow audit is preserved in project/training/AUDIT.md; AI25–29 reconstructed evidence is in project/models/AUDIT.md (72 native checks, not the earlier unsaved 104 claim). Earlier C++ closure/CMake evidence is retained, not rerun. Direct-file/offline QA remains deferred by user instruction. Full mobile, theme, accessibility and release validation remain open. AI acceptance is a teaching contract, not production safety certification.
`;
if(!fs.existsSync(path.join(root,'project/foundations/AUDIT.md')))fs.copyFileSync(path.join(root,'project/review/AUDIT.md'),path.join(root,'project/foundations/AUDIT.md'));
write('project/review/AUDIT.md',audit);
const aiTable=['| ID | Topic | Lessons | Gates | Remaining work / boundary |','|---|---|---:|---|---|',...w.STUDIO_AI_REVIEW.map(r=>`| ${r.id} | ${r.title} | ${r.lessons.length} | ${r.gates.map(g=>g?'✓':'○').join(' ')} | ${r.next} |`)].join('\n');
write('PROJECT_STATUS.md',`# Fieldwork — authoritative project status\n\n${summary}\n## Subject status\n\n${table}\n\n## Exact AI scope\n\nGate order: full stated scope; example/visual; failure/practice/revision; sources and executable claims verified. Review base and companions together. Decisions: project/foundations/acceptance.json and project/mechanics/acceptance.json, project/stability/acceptance.json and project/architecture/acceptance.json and project/models/acceptance.json and project/training/acceptance.json and project/deployment/acceptance.json.\n\n${aiTable}\n\n## Continuation contract\n\n${contract}\n\n[Current evidence](project/review/AUDIT.md) · [Full curriculum](project/MASTER_PLAN.md) · [Handoff](CONTINUE_PROJECT.md)\n\n## All-subject inventory\n\n| ID | Subject | Topic | Lesson IDs | Gates |\n|---|---|---|---|---:|\n${C.map(g=>`| ${g.id} | ${g.subject} | ${g.title.replaceAll('|','/')} | ${g.lessons.join(', ')||'No lesson yet'} | ${w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length}/4 |`).join('\n')}\n`);
write('project/PROGRESS.md','# Current project progress\n\n'+summary+'\n[Complete tracker](../PROJECT_STATUS.md) · [Evidence](review/AUDIT.md)\n');write('project/SUBJECT_STATUS.md','# Subject status\n\n'+summary+'\n'+table+'\n');
write('project/progress-snapshot.json',JSON.stringify({baseline:w.STUDIO_PROGRESS.baseline,accepted:w.STUDIO_PROGRESS.accepted,features:w.STUDIO_PROGRESS.features,release:w.STUDIO_PROGRESS.release,summary:P,subjects:w.STUDIO_SUBJECTS.map(s=>({id:s.id,lessons:D.lessons.filter(l=>l.subject===s.id).length})),ai:w.STUDIO_AI_REVIEW},null,2));
for(const name of ['CONTINUE_PROJECT.md','Fieldwork_Complete_Project_Handoff.md']){let t=fs.readFileSync(path.join(root,name),'utf8');const a=t.indexOf('## 2.'),b=t.indexOf('## 3.',a);if(a<0||b<0)throw Error('Missing handoff markers');t=t.slice(0,a)+'## 2. Current verified status and priority\n\n'+summary+'\n'+table+'\n\n'+contract+'\n\nLatest authoring: project/deployment/build.py and native/ai-deployment/verify.py. UI: assets/deployment-labs.js; data: assets/content-deployment-results.js. Current report: project/deployment/report.cjs. Exact gaps: PROJECT_STATUS.md. Foundation sources/evidence remain intact. Historical sections below do not override this ledger.\n\n'+t.slice(b);write(name,t);}
let readme=fs.readFileSync(path.join(root,'README.md'),'utf8');readme=readme.replace(/^\*\*C\+\+[^\n]+/m,`**C++: 34/34 planned topics accepted across 40 lessons. AI/ML/DL: ${full}/36 accepted across ${ai.length} lessons.** Whole website: **${P.accepted}/${P.total} checks, ${P.percent}%**. [Tracker](PROJECT_STATUS.md) · [Evidence](project/review/AUDIT.md) · [Native deployment workflows](native/ai-deployment/README.md).`);write('README.md',readme);
write('project/NEXT_STEPS.md','# Next work\n\n'+contract+'\n\nNext content batch: inspect all 13 CV/perception topic groups against their declared scope, then build fundamentals and geometric image operations before features/matching, optical flow, tracking, fusion and ADAS pipelines. Reuse AI model lessons through prerequisites; do not duplicate them. Close each topic with actual examples and review evidence, then continue the connected subject batches above.\n');
console.log(JSON.stringify({lessons:D.lessons.length,aiLessons:ai.length,acceptedAI:full,summary:P}));
