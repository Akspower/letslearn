// Generate current developer reporting. Do not render these counters in learner UI.
const fs=require('fs'),path=require('path'),{root,load}=require('../review/load.cjs'),w=load(),D=w.STUDIO_DATA,C=w.STUDIO_COVERAGE,S=w.STUDIO_SUBJECTS,P=w.STUDIO_PROGRESS.summary();
const read=p=>fs.readFileSync(path.join(root,p),'utf8'),write=(p,s)=>fs.writeFileSync(path.join(root,p),s),json=p=>JSON.parse(read(p));
const n=json('project/testing-foundations/native-results.json'),a=json('project/testing-foundations/ai-results.json'),c=json('project/testing-foundations/cmake-results.json'),compiler=json('project/testing-foundations-compiler-results.json'),routes=json('project/testing-foundations/ui-route-check.json'),log=read('project/testing-foundations/node-tests.txt');
const tests=Number(log.match(/tests (\d+)/)[1]),passed=Number(log.match(/pass (\d+)/)[1]);
const count=id=>C.filter(g=>g.subject===id&&w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length,remaining=C.filter(g=>!w.STUDIO_PROGRESS.gates(g.id).every(Boolean));
if(tests!==passed||compiler.passed!==9||n.passed<45||a.passed!==35||c.passed!==5||D.lessons.length!==254||count('testing')!==9||remaining.length!==24)throw Error('Unexpected current evidence/inventory');
const table=['| Subject | Lessons | Teaching groups complete / planned | Remaining |','|---|---:|---:|---:|',...S.map(s=>{const total=C.filter(g=>g.subject===s.id).length;return `| ${s.title} | ${D.lessons.filter(l=>l.subject===s.id).length} | ${count(s.id)}/${total} | ${total-count(s.id)} |`;})].join('\n');
const scope=`**Testing & Validation:9/19 teaching groups complete, VFY-01–09.** This delivery adds nine integrated lessons, nine changing interactive labs, nine editable C++ examples with actual output, worked exercises, interview cards, native/tool/framework companions and the complete19-topic tool/execution plan.

**Twelve subjects retain complete teaching scope:** C++34/34, Linux21/21, mathematics6/6, camera14/14, CV13/13, AI36/36, GPU24/24, boards6/6, ROS7/7, tools26/26, system design4/4 and Video10/10. Remaining curriculum: Testing10 and Networks14 — **24 groups**. All14 subjects and234 stable topic IDs are preserved.

Internal baseline: **${P.accepted}/${P.total} (${P.percent}%)**, content${P.content.done}/${P.content.total}, features${P.features.done}/${P.features.total}, release${P.release.done}/${P.release.total}. ${D.lessons.length} lessons and${P.checkedGroups} accepted groups. These counters measure declared checklist gates, not time, mastery, product safety or hardware validation. Keep them out of learner pages.`;
const evidence=`**9/9 new portable C++ programs pass GCC and shipped Clang/Wasm. ${n.passed} focused native/tool checks,35 CPU PyTorch checks,5 CTest executions,${passed}/${tests} integrated Node tests and${routes.renderedViews} VM route/depth checks pass.** CTest repeats selected native fixtures and includes an expected failing mutant; it is not five additional independent requirement proofs.

VFY-01–03: actual native timestamp/ID/clock/age/skew contract tests, failure precedence, padding mean35, fake dark→missing→bright recovery and500 seeded oracle/permutation/time-shift cases. Real installed GStreamer synthetic black/white GRAY8 input passes through actual appsink/pixel mapping into the same simple brightness consumer and checks EOS. This is software integration, not physical camera capture or neural inference.

VFY-04: actual compiler conversion-warning rejection, GCC C analyzer use-after-free, ASan heap-use-after-free, UBSan signed overflow and TSan CPU data race. **LeakSanitizer fails at runtime with its ptrace warning.** The default corrected ASan/UBSan run encounters the same leak-runtime failure; a separate corrected run passes with leak detection explicitly disabled. No leak-free claim. Cppcheck/clang-tidy/Valgrind and commercial VectorCAST/CANoe workflows are explained, not claimed executed.

VFY-05–06: real gcov line/branch/condition evidence, one age-boundary mutant that survives weak tests and is killed by equality,10,000 seeded random packet cases under UBSan plus all17 constructed valid payload lengths/truncations/checksum faults, minimized legacy false accept A5 09 09 and valid-packet recovery. Random fuzzing is not a coverage-guided campaign. Full-source gcov line execution100% and branch-site execution100% coexist with branch outcomes64.71% and condition outcomes61.76%; this is not whole-product MC/DC completion.

VFY-07–09: CPU PyTorch${a.framework}, float64 unless specified, seed9075. Hand convolution/pool references, noncontiguous/stride/border/dtype and finite/overflow/underflow checks, smooth gradcheck and ReLU convention, sigmoid/tanh/BCE derivatives, SGD/Adam hand updates, zero versus None, stale-gradient freezing, scaled accumulation and optimizer resume. Tiny affine regression loss decreases from${a.metrics.overfit_initial} to${a.metrics.overfit_final}; the selected shuffled-label affine task has loss${a.metrics.shuffled_final}. A detached-loop control fails to learn. BatchNorm/Dropout modes and serialized model/optimizer checkpoint next-step equality pass. These do not establish held-out accuracy, GPU/backend parity or generalization.

Runtime/build identity and raw output are retained in project/testing-foundations/. Third-party SDKs, PyTorch/CMake installations and compiled native binaries are not bundled. Prior GPU and Video evidence remains unchanged, including unavailable physical CUDA/Vulkan execution, Video combined-tracer timeout and source-only OpenCV bridge.

Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred as requested. VM route checks are not visual-browser/offline verification. Physical camera/board, hardware codec/DMA-BUF, production load/soak, HIL, licensed tools and product certification remain separate. No deployment, flashing or cloud spend occurred.`;
const next='Continue VFY-10–14 (dataset/model evaluation, backend parity, GPU/graphics, camera/media and performance), then VFY-15–19 (resilience, simulation, safety/process, statistics and interface correctness). Then complete Networks NET-01–14. Keep the four feature items and twelve release checks separate; direct-file/offline checks remain deferred until resumed.';
const policy='Preserve the existing static site, stable IDs, Aditya Kumar Sharma attribution, fieldwork.v1 learner state and bundled Clang/Wasm compiler. Work in connected batches without confirmation pauses. Keep project percentages/gates/audit banners out of learner-facing pages. Teach simple intuition plus analogy limits, precise units/assumptions, substantive mechanisms, meaningful editable code with observed output, changing visuals, worked exercises, failure cases and primary sources. Separate portable models, actual host/API execution and target evidence. Never fabricate execution, delete scope silently or publish automatically.';
const ledger=['| ID | Subject | Scope | Lesson IDs | Content gates |','|---|---|---|---|---:|',...C.map(g=>`| ${g.id} | ${g.subject} | ${g.scope.replaceAll('|','/')} | ${g.lessons.join(', ')||'None'} | ${w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length}/4 |`)].join('\n');
const remainingLedger=['testing','protocols'].map(id=>'### '+S.find(s=>s.id===id).title+'\n\n| ID | Exact remaining scope | Verification goal |\n|---|---|---|\n'+remaining.filter(g=>g.subject===id).map(g=>'| '+g.id+' | '+g.scope.replaceAll('|','/')+' | '+g.verification.replaceAll('|','/')+' |').join('\n')).join('\n\n');
write('PROJECT_STATUS.md',`# Fieldwork — authoritative project status\n\n${scope}\n\n## Subject inventory\n\n${table}\n\n## Evidence and limits\n\n${evidence}\n\n## Continue\n\n${next}\n\n${policy}\n\n[Testing plan](project/TESTING_VALIDATION_PLAN.md) · [Antigravity guide](ANTIGRAVITY_START_HERE.md) · [Current audit](project/review/AUDIT.md)\n\n## Complete scope ledger\n\n${ledger}\n`);
const audit=`# Testing9/19 teaching-scope audit\n\n${scope}\n\n## Observed evidence and limits\n\n${evidence}\n\nSource-bound evidence: project/testing-foundations/{native-results.json,native-commands.json,ai-results.json,cmake-results.json,ctest.txt,gcov-summary.txt,coverage.cpp.gcov,acceptance.json,node-tests.txt,ui-route-check.json}; project/testing-foundations-fixtures.json and testing-foundations-compiler-results.json. Native instructions: native/testing-foundations/README.md. The complete scope/tool plan is project/TESTING_VALIDATION_PLAN.md.\n\nHistorical subject audits remain historical; PROJECT_STATUS.md and this report override older continuation orders.\n\n## Next\n\n${next}\n`;
write('project/review/AUDIT.md',audit);write('project/testing-foundations/AUDIT.md',audit);
write('project/PROGRESS.md',`# Current internal progress\n\n${scope}\n\nSee [PROJECT_STATUS.md](../PROJECT_STATUS.md).\n`);write('project/SUBJECT_STATUS.md',`# Subject status\n\n${table}\n\nTeaching completion is separate from hardware, licensed tools and release validation.\n`);write('project/NEXT_STEPS.md',`# Continue from this checkpoint\n\n${next}\n\n[Complete Testing plan](TESTING_VALIDATION_PLAN.md)\n\n${policy}\n`);
write('project/progress-snapshot.json',JSON.stringify({baseline:w.STUDIO_PROGRESS.baseline,summary:P,accepted:w.STUDIO_PROGRESS.accepted,features:w.STUDIO_PROGRESS.features,release:w.STUDIO_PROGRESS.release,subjects:S.map(s=>({id:s.id,lessons:D.lessons.filter(l=>l.subject===s.id).length,accepted:count(s.id),total:C.filter(g=>g.subject===s.id).length})),linux:w.STUDIO_LINUX_REVIEW,platforms:w.STUDIO_PLATFORM_REVIEW,tools:w.STUDIO_TOOLS_REVIEW,gpu:w.STUDIO_GPU_REVIEW,video:w.STUDIO_VIDEO_REVIEW,testing:w.STUDIO_TESTING_REVIEW,deliveryPolicy:'project/FAST_DELIVERY.md',handover:'ANTIGRAVITY_START_HERE.md'},null,2)+'\n');
const features=w.STUDIO_PROGRESS.features.filter(x=>!x.done).map(x=>'- '+x.title+': '+x.evidence).join('\n'),release=w.STUDIO_PROGRESS.release.map(x=>'- '+x.title).join('\n');
const handover=`# Antigravity — start here

Open the extracted **Fieldwork_Engineering_Studio** folder. Continue this exact website. This guide and PROJECT_STATUS.md override older checkpoint narratives.

## 1. Copy into Antigravity

> Read ANTIGRAVITY_START_HERE.md, PROJECT_STATUS.md, project/FAST_DELIVERY.md and project/TESTING_VALIDATION_PLAN.md. Testing is9/19 for teaching scope, VFY-01–09. Continue VFY-10–14, then VFY-15–19, then Networks NET-01–14. Preserve all254 lessons,14 subjects,234 stable topic IDs, author attribution, learner state and the local compiler. Keep simple intuition, quick revision, deep mechanisms, units, real code/output, changing visuals, exercises and primary references. Do not display developer completion counters in study pages. Use actual available tools and label limitations. Retain the LSan runtime failure, Video tracer timeout/OpenCV source-only boundary and GPU hardware/Vulkan limits. Work in connected batches without confirmation pauses, update this handover and deliver the complete ZIP. Do not publish automatically.

## 2. Current scope

${scope}

${table}

## 3. Current evidence

${evidence}

## 4. Exact next order

${next}

Read project/TESTING_VALIDATION_PLAN.md for every tool, procedure, artifact and scope boundary. The first next topic is **VFY-10**: scene-grouped split identity, annotation/leakage audits, class/condition slices, thresholds/calibration/OOD and uncertainty. Build a tiny auditable dataset/manifest and independent metric oracles before adding a large evaluation framework.

| Batch | Scope | Concrete completion target |
|---|---|---|
| Next | VFY-10–14 | Dataset evaluation, backend parity, GPU/graphics correctness, camera faults/recovery and timing distributions |
| Then | VFY-15–19 | Resilience, MIL/SIL/PIL/HIL/VIL, safety/process and independence, statistics, interface correctness teaching |
| Then | NET-01–14 | All remaining networking/protocol scopes with bytes, events, timing, failure and actual available host examples |
| Final integration | Features and release | Four open feature items and twelve release checks backed by actual evidence when resumed |

Testing education remains in scope. The faster policy reduces redundant development verification, not the subject's concepts. VFY-19 teaching must not automatically close deferred broad browser/offline release checks.

## 5. Integration map

| Path | Role |
|---|---|
| index.html | Classic deferred scripts: content before curriculum, status after curriculum/before progress, labs before app |
| assets/coverage.js | Stable234 scopes and original verification goals |
| assets/curriculum.js | Subject/topic/lesson relationships |
| assets/content-testing-foundations.js | Nine generated lessons: quick/understand/deep, source, trace, cards, quiz and prerequisites |
| project/testing-foundations/build.py + lessons.pyfrag | Authoritative authoring source; edit here before regenerating |
| assets/testing-foundation-labs.js | Unique StudioTestingFoundationLabs namespace and data-tfound-* controls |
| assets/content-testing-foundations-status.js | Initializes STUDIO_TESTING_REVIEW for VFY-01–09; future batches append |
| assets/progress.js | Internal gate aggregation and current focus; never restore developer tracker UI |
| assets/app.js | labPanel dispatch and updateLab for the new namespace |
| examples/vfy_*.cpp | Exact portable source mirrored by lessons and traces |
| native/testing-foundations/ | Requirements/adapter/diagnostic/coverage/fuzz C++ and actual CPU PyTorch checks, CMake project and instructions |
| project/testing-foundations/ | Source-bound native/AI/CTest/Node/route/coverage evidence, acceptance and report generator |
| tests/cpp-compiler.test.cjs | New compiler suite registered in both arrays |
| project/review/write_report.cjs | Current report entry → testing-foundations/report.cjs |

Do not overwrite previous subject lab modules or review collections. workflow-labs.js belongs to AI. Existing GPU and Video examples are useful prerequisites for VFY-11–15, not evidence to relabel as new hardware execution.

## 6. Authoring and UI policy

${policy}

- Preserve subject→topic→lesson navigation, bounded responsive text, day/night themes and author credit. No dates/course deadlines or project audit banners in lessons.
- Preserve fieldwork.v1 read markers, notes, revisions, editor changes and standards. Old #/progress routes to the study desk. Personal reading state is distinct from developer acceptance.
- The browser compiler runs portable C++17/20. Native GStreamer, sanitizers, threading and Python/PyTorch are separate companions. Visuals explain a selected model and do not follow arbitrary editor changes.
- Keep C++/CV/perception/CNN/ViT and optimization deeper than brief LLM/GenAI coverage. PDFs are inspiration, not permission to copy or evidence that private files are included.
- Preserve Orin, Qualcomm Dragonwing IQ-9075 EVK and Renesas R-Car V4H/White Hawk context; actual module/carrier/BSP support requires target evidence. Retain the corrected Renesas HyCo reference.
- The native diagnostic suite contains intentional defects. A nonzero exit counts as detected failure only with the intended diagnostic. LSan runtime failure is unverified; the corrected ASan/UBSan fallback explicitly disables leak detection.
- CMake/CTest was executed. Cppcheck/clang-tidy/Valgrind/GoogleTest/Catch2/VectorCAST instructions are not execution claims. Coverage-guided fuzzing is explained but the current actual campaign is seeded randomized testing.

## 7. Reproduce only relevant checks

Run from the website root:

\x60\x60\x60bash
npm test
node project/review/load.cjs
node project/ui-cleanup/check.cjs
# When the corresponding source changes and dependencies are available:
python3 native/testing-foundations/verify.py
python3 native/testing-foundations/ai_checks.py
python3 project/testing-foundations/build.py
node tests/cpp-compiler.test.cjs testing-foundations
node project/testing-foundations/accept.cjs
node project/review/write_report.cjs
\x60\x60\x60

Read native/testing-foundations/README.md for normal pkg-config/SDK builds, CMake/CTest, framework setup, diagnostic profiles and limits. The recorded Python framework and temporary tools are not bundled. Keep actual commands/stdout/stderr/source hashes. If a new environment cannot reproduce a tool, preserve historical valid evidence for unchanged source and label the new limitation.

New content changes deliberate inventory assertions in tests and project/ui-cleanup/check.cjs. Compute totals from actual data. Add new compiler suites to both arrays. Run focused evidence first, one integrated cheap pass when shared loading changes, then generate acceptance/reports. Do not repeatedly run unrelated historical native suites.

## 8. Remaining features and release checks

Open features:

${features}

Open release checks:

${release}

The five new CTest cases do not close the full native-profile feature across all subjects. The nine interactive models do not close the complete media/transcript feature. Broad browser/mobile/theme/accessibility/direct-file/offline checks remain deferred. No automatic publication, board flashing or cloud spend.

## 9. Full-package delivery

Keep one top-level Fieldwork_Engineering_Studio/ with index.html, all compiler assets/licenses, examples, native sources, original media, internal trackers and this guide. Exclude caches, native binaries/core dumps, temporary SDK/dependencies, node_modules, .git and duplicate dist. Check ZIP CRC, old-file preservation and byte equality. Deliver the complete integrated ZIP, not a separate set of new lesson files.

## 10. Exact remaining scope ledger

All${remaining.length} remaining groups follow. No original scope was removed.

${remainingLedger}
`;
write('ANTIGRAVITY_START_HERE.md',handover);
for(const file of ['CONTINUE_PROJECT.md','Fieldwork_Complete_Project_Handoff.md']){const s=read(file),start=s.indexOf('## 2.'),end=s.indexOf('## 3.',start);if(start<0||end<0)throw Error('Missing handover markers');write(file,s.slice(0,start)+'## 2. Current verified status and continuation\n\nRead ANTIGRAVITY_START_HERE.md first; it overrides historical sections below.\n\n'+scope+'\n\n'+table+'\n\n'+next+'\n\n'+evidence+'\n\n'+s.slice(end));}
write('project/FAST_DELIVERY.md',read('project/FAST_DELIVERY.md').replace(/## Execution order[\s\S]*?## Completion labels/,'## Execution order\n\n'+next+'\n\n## Completion labels'));
write('README.md',read('README.md').replace(/^\*\*Twelve teaching subjects[^\n]+/m,`**Twelve teaching subjects complete; Testing & Validation now9/19.** ${D.lessons.length} lessons. [Testing plan](project/TESTING_VALIDATION_PLAN.md) · [Continue in Antigravity](ANTIGRAVITY_START_HERE.md) · [Internal tracker](PROJECT_STATUS.md).`));
console.log(JSON.stringify({lessons:D.lessons.length,testing:count('testing'),nativeChecks:n.passed,aiChecks:a.passed,ctest:c.passed,compiler:compiler.passed,tests:passed,routes:routes.renderedViews,remainingGroups:remaining.length,summary:P},null,2));
