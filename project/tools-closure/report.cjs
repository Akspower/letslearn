// Internal reporting only; never rendered as learner-facing project counters.
const fs=require('fs'),path=require('path'),{root,load}=require('../review/load.cjs'),w=load(),D=w.STUDIO_DATA,C=w.STUDIO_COVERAGE,S=w.STUDIO_SUBJECTS,P=w.STUDIO_PROGRESS.summary();
const read=p=>fs.readFileSync(path.join(root,p),'utf8'),write=(p,s)=>fs.writeFileSync(path.join(root,p),s),json=p=>JSON.parse(read(p));
const n=json('project/tools-closure/native-results.json'),wasm=json('project/tools-closure-compiler-results.json'),log=read('project/tools-closure/node-tests.txt'),routes=json('project/tools-closure/ui-route-check.json');
const tests=Number(log.match(/tests (\d+)/)[1]),passed=Number(log.match(/pass (\d+)/)[1]);if(tests!==passed||wasm.passed!==13||n.passed!==n.checks.length)throw Error('Focused checks incomplete');
const count=id=>C.filter(g=>g.subject===id&&w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length,remaining=C.filter(g=>!w.STUDIO_PROGRESS.gates(g.id).every(Boolean));
const table=['| Subject | Lessons | Teaching groups complete / planned | Still open |','|---|---:|---:|---:|',...S.map(s=>{const total=C.filter(g=>g.subject===s.id).length;return `| ${s.title} | ${D.lessons.filter(l=>l.subject===s.id).length} | ${count(s.id)}/${total} | ${total-count(s.id)} |`;})].join('\n');
const scope=`**Tools, Python & Data is26/26 for the declared teaching scope.** The remaining PY-01–03, DATA-01–03 and TOOL-06–12 now have thirteen integrated lessons, interactive visual models, editable portable C++, actual Python/native companions, worked exercises, interview cards and primary references. First13 DEV-01–08/TOOL-01–05 content and evidence remain intact.

**Ten of fourteen subject scopes are complete:** C++/algorithms34/34, AI/ML/DL36/36, CV/perception13/13, mathematics6/6, cameras/sensors/ISP14/14, Linux/OS/architecture21/21, System Design4/4, Embedded Boards6/6, ROS/Simulation7/7 and Tools26/26. GPU retains two existing lessons, with its24 groups still open. Video10, protocols14 and testing19 also remain open: **${remaining.length} topic groups** total.

Internal baseline remains234 topic groups and968 gates: ${P.accepted}/${P.total} (${P.percent}%), content${P.content.done}/${P.content.total}, features${P.features.done}/${P.features.total}, release${P.release.done}/${P.release.total}. ${D.lessons.length} lessons and${P.checkedGroups} accepted groups. These equal-weight counters describe recorded scope, not time, learner mastery or all possible specialist knowledge. Keep them out of the learner UI.`;
const evidence=`New batch: **${n.passed}/${n.checks.length} host integration checks;17/17 pytest requirement cases;13/13 new C++ examples compiled and executed with host GCC and shipped Clang/Wasm;${passed}/${tests} integrated Node tests;${routes.renderedViews} VM route/depth checks.** Source/example hashes and observed compiler outputs agree. The integration regression exposed a lab-module naming collision; the new module now has its own data-tools-labs.js/StudioDataToolsLabs/data-datatools-* namespace, and the original AI workflow module was restored byte-for-byte from the prior package. The final integrated suite passed.

Executed: bounded Python JSONL validation, atomic output behavior, CLI exits, literal subprocess arguments and a real timeout; NumPy stride/view/broadcast/dtype fixtures and OpenCV RGB/BGR conversion; canonical JSON/SHA256/gzip/corruption/replay checks; actual loopback HTTP authentication/roles, transient retry, idempotent object upload, hash/size rejection, retrieval, telemetry accept/duplicate/conflict and health. An original ONNX MatMul/Add/Relu graph passes its checker and executes in ONNX Runtime CPU on three inputs, agreeing with NumPy. Original PCAP generation/parsing and malformed packet/CAN identifier tests execute. Pytest produces JUnit and real branch/statement coverage; a deliberately strict-positive mutant is rejected by the zero-boundary oracle. Host scenario freshness, SDK metadata/hash consistency and boot-trial rollback policies execute as explicit models.

Recorded environment: Python${n.environment.python}; ${Object.entries(n.environment.packages).map(([k,v])=>k+'='+v).join('; ')}. Coverage.json is the actual pytest subset coverage, not whole-project coverage or a correctness/safety claim. Test dependencies are not bundled. Actual inputs, outputs and hashes are in project/tools-closure/native-results.json; tiny.onnx and original.pcap are original small inspectable fixtures.

Not executed: ${n.not_executed.join('; ')}. The optional PyTorch recipe and Dockerfile are source-reviewed only. Local HTTP is an educational in-memory loopback fixture, not a production server or cloud-provider emulator; retry timing/backoff is modeled separately from its immediate bounded retry test. SHA256 and compatibility tuples do not prove authenticity or vendor support. Prior physical board/ROS/Linux boundaries remain unchanged. Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred by user instruction. No hardware modification, cloud provisioning, deployment or publication occurred.`;
const next='Start GPU computing & graphics: all24 GPU groups, reusing the2 existing lessons. Cover CUDA/OpenCL/OpenGL/GLES/Vulkan and the exact catalog scopes; keep real GPU execution distinct from host models. Then Video & GStreamer10 → Networks & protocols14 → Testing & validation19. After these67 groups, address the four remaining feature items and twelve final-release items. Do not redo completed Tools26/26; optional hardware/SDK experiments remain clearly separate extensions.';
const policy='Preserve the existing static site,14 subjects,234 stable topic IDs, lesson links, fieldwork.v1 learner state, bundled Clang/Wasm compiler and Aditya Kumar Sharma attribution. Work in connected batches without waiting for confirmation. Keep development percentages/gates/audit notes only in internal documents/data. Teaching content needs simple intuition and analogy limits, quick revision, deeper mechanisms, units/assumptions, useful actual code, interactive relationships, worked exercises, failure cases, interview reasoning and primary sources. Do not fabricate execution. Do not publish, flash boards or spend cloud resources.';
const ledger=['| ID | Subject | Scope | Lesson IDs | Content gates |','|---|---|---|---|---:|',...C.map(g=>`| ${g.id} | ${g.subject} | ${g.scope.replaceAll('|','/')} | ${g.lessons.join(', ')||'None'} | ${w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length}/4 |`)].join('\n');
write('PROJECT_STATUS.md',`# Fieldwork — authoritative project status\n\n${scope}\n\n## Subject inventory\n\n${table}\n\n## Current evidence and limits\n\n${evidence}\n\n## Continue\n\n${next}\n\n${policy}\n\n[Antigravity guide](ANTIGRAVITY_START_HERE.md) · [Current audit](project/review/AUDIT.md)\n\n## Complete scope ledger\n\n${ledger}\n`);
const audit=`# Tools26/26 teaching-scope audit\n\n${scope}\n\n## Evidence and limits\n\n${evidence}\n\nEvidence files: project/tools-closure/native-results.json, pytest-log.txt, junit.xml, coverage.json, build-log.txt, wasm-check.txt, node-tests.txt, ui-route-check.json, acceptance.json and SOURCES.md; project/tools-closure-fixtures.json and tools-closure-compiler-results.json. First13 evidence remains in project/tools-foundations/. Historical snapshots do not override PROJECT_STATUS.md.\n\n## Continue\n\n${next}\n`;
write('project/review/AUDIT.md',audit);write('project/tools-closure/AUDIT.md',audit);
write('project/PROGRESS.md',`# Current internal progress\n\n${scope}\n\nSee [PROJECT_STATUS.md](../PROJECT_STATUS.md).\n`);
write('project/SUBJECT_STATUS.md',`# Subject status\n\n${table}\n\nTeaching completion is distinct from target validation and release.\n`);
write('project/NEXT_STEPS.md',`# Continue from this checkpoint\n\n${next}\n\n${policy}\n`);
write('project/progress-snapshot.json',JSON.stringify({baseline:w.STUDIO_PROGRESS.baseline,summary:P,accepted:w.STUDIO_PROGRESS.accepted,features:w.STUDIO_PROGRESS.features,release:w.STUDIO_PROGRESS.release,subjects:S.map(s=>({id:s.id,lessons:D.lessons.filter(l=>l.subject===s.id).length,accepted:count(s.id),total:C.filter(g=>g.subject===s.id).length})),linux:w.STUDIO_LINUX_REVIEW,platforms:w.STUDIO_PLATFORM_REVIEW,tools:w.STUDIO_TOOLS_REVIEW,deliveryPolicy:'project/FAST_DELIVERY.md',handover:'ANTIGRAVITY_START_HERE.md'},null,2)+'\n');
const order=['gpu','video','protocols','testing'];
const remainingLedger=order.map(id=>'### '+S.find(s=>s.id===id).title+'\n\n| ID | Scope to finish | Verification goal | Existing lessons |\n|---|---|---|---|\n'+remaining.filter(g=>g.subject===id).map(g=>'| '+g.id+' | '+g.scope.replaceAll('|','/')+' | '+g.verification.replaceAll('|','/')+' | '+(g.lessons.join(', ')||'None')+' |').join('\n')).join('\n\n');
const handover=`# Antigravity — start here

Open this extracted **Fieldwork_Engineering_Studio** folder. Continue this exact website; do not scaffold a replacement. This guide and PROJECT_STATUS.md override historical checkpoint narratives.

## 1. Copy into Antigravity

> Read ANTIGRAVITY_START_HERE.md, PROJECT_STATUS.md and project/FAST_DELIVERY.md. Tools, Python & Data is now26/26 for its declared teaching scope. Start GPU/graphics24, preserving the2 existing GPU lessons and completing the exact remaining ledger below. Then finish Video/GStreamer10, Networks/protocols14 and Testing/V&V19. Work in connected batches without waiting for confirmation. Preserve14 subjects, stable IDs, learner data, author credit and the local compiler. Each topic needs simple intuition with analogy limits, short revision plus substantive mechanisms, meaningful code with actual output, interactive visuals, worked exercises, failure cases, interview cards and primary references. Keep project counters/audit banners out of the learner UI. Separate host models from actual hardware/SDK execution; never fabricate output. Update this handover and deliver the whole ZIP. Do not publish automatically.

## 2. Completed scope and current evidence

${scope}

${table}

${evidence}

The site is a durable open learning resource, not a dated course calendar. Preserve broad embedded C++/DSA, math, Arm/CPU/Linux, AI/DL/CV/perception, sensors/ISP, GPU compute/graphics, boards, middleware, protocols, simulation, V&V and system-design coverage. Reference PDFs were inspiration, not text to copy; do not assume those private files are in this package.

## 3. First concrete next batch

1. Inspect GPU-01 through the full24-group catalog in assets/coverage.js and identify the2 existing lessons; reuse their IDs and functioning examples.
2. Build connected groups covering execution/memory hierarchy, throughput/latency and CPU/GPU handoff. Tie buffer ownership, strides, synchronization and copy costs to completed C++/Linux/camera/AI lessons.
3. Cover actual CUDA/OpenCL programming and their toolchains, then OpenGL/GLES/Vulkan rendering/compute, shader stages, resources and synchronization as prescribed by the exact ledger. The APIs are related but not interchangeable.
4. Use primary vendor/Khronos documentation with release/extension support boundaries. Browser C++ cannot execute GPU kernels. Provide host/reference models plus real SDK source recipes; claim device execution only when a suitable runtime/device is available.
5. Give each lesson a distinct useful visual, editable code, worked modification, common bugs and interview reasoning. Preserve mathematical units and architectural caveats.
6. Run focused new-example/logic checks and cheap shared regressions when integration changes. Keep broad browser/offline/release work deferred until the integration milestone. Update acceptance only for completed declared scope, then continue the remaining subjects.

## 4. Order and finishing conditions

| Order | Subject | Finish condition |
|---:|---|---|
| 1 | GPU computing & graphics | All24 topic groups, reusing existing2 lessons |
| 2 | Video & GStreamer | All10 groups, connected to V4L2/buffers/timestamps and perception |
| 3 | Networks & protocols | All14 groups, including framing, timing, errors and concrete engineering use |
| 4 | Testing & validation | All19 groups, retaining V&V/IV&V, safety and licensed-tool distinctions |
| 5 | Final integration | Four feature items and twelve release checks, supported by actual evidence |

${next}

Completed board lessons use Jetson AGX Orin, Qualcomm Dragonwing IQ-9075 EVK and Renesas R-Car V4H/White Hawk. Exact module/carrier/BSP support still needs target evidence. Renesas HyCo replaces the discontinued compiler reference. Keep LLM/GenAI concise relative to CNN/ViT, perception and optimization priorities.

## 5. Codebase map and current batch

| Path | Role |
|---|---|
| index.html | Classic deferred local scripts; content before curriculum.js, status after curriculum and before progress.js, lab engines before app.js |
| assets/coverage.js | Stable234 topic IDs, full scopes and verification targets |
| assets/curriculum.js | Topic/subject/lesson relationships |
| assets/content-*.js | quick/understand/deep, code/file, cards, quiz, prerequisites, sources and trace scenarios |
| assets/app.js | Navigation, reading/editor/notes, labPanel dispatch and updateLab calls |
| assets/*-labs.js | Independent visual models; use unique global and data-* namespaces |
| examples/ | Downloaded source must exactly equal lesson/scenario code |
| native/ | Real host/target companions with declared prerequisites and execution limits |
| assets/progress.js | Internal acceptance; never restore progressPage/topicReview UI |
| project/review/load.cjs | Loads data and checks example/source identity |
| project/review/write_report.cjs | Current reporting entry point → tools-closure/report.cjs |
| PROJECT_STATUS.md | Authoritative internal inventory and exact scope ledger |

Newest authoring source: project/tools-closure/build.py plus python_data.pyfrag and specialist.pyfrag. It writes content-tools-closure.js,13 C++ files and tools-closure-fixtures.json. Actual Python source is in native/tools-closure/. Native verification writes source hashes,30 integration checks and17 pytest cases; ONNX and PCAP fixtures are original. The thirteen new visuals use **assets/data-tools-labs.js / StudioDataToolsLabs / data-datatools-***. Do not overwrite assets/workflow-labs.js: it belongs to older AI training lessons.

Acceptance: project/tools-closure/accept.cjs appends thirteen records to STUDIO_TOOLS_REVIEW through content-tools-closure-status.js after the original content-tools-status.js. The first13 tooling generator/evidence remains under project/tools-foundations/. Do not import an old generator in a way that reruns unrelated experiments.

Browser compilation supports portable C++17/20, not Python, native threads/syscalls, GPU/SDK APIs or exceptions. Python excerpts in deep views are clearly marked as local companion source. Visuals are models, not arbitrary edited-code execution. Native instructions provide actual runtime boundaries.

## 6. Quality and learner UI rules

${policy}

- Keep subject → topic → lesson navigation predictable, day/night styling and bounded responsive text. Reuse existing classes and distinct interaction namespaces.
- Preserve fieldwork.v1 read markers, notes, revision ratings, saved editor code and standard choices. Old #/progress links resolve to the study desk. Learner read progress is different from project completion tracking.
- Keep sources and files local for core reading. Do not promise direct-file compilation/offline behavior has been tested when it has not.
- Prefer meaningful numerical/boundary cases and actual outputs over arbitrary text-length tests. Explain simulation assumptions and which physical stages are bypassed.
- Hardware support, standards and changing APIs require primary documentation. Do not copy copyrighted books or licensed manuals. No heading-only content earns acceptance.
- The user's faster-delivery policy reduces low-value development checks; it does not remove the Testing/V&V educational subject.

## 7. Reproduction and evidence

Run from the project root:

\x60\x60\x60bash
npm test
node project/review/load.cjs
node project/ui-cleanup/check.cjs
# Only when this batch changes, after installing its stated dependencies:
python3 native/tools-closure/verify.py
python3 project/tools-closure/build.py
node tests/cpp-compiler.test.cjs tools-closure
node project/tools-closure/accept.cjs
node project/review/write_report.cjs
\x60\x60\x60

Read native/tools-closure/README.md for dependency versions, optional tool recipes and limitations. Dependencies installed outside the source tree are not in the ZIP. A new machine must recreate them. Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred. Existing old evidence is preserved; don't rerun every native/compiler suite for unrelated prose changes.

When adding lessons, update deliberate totals in tests/curriculum.test.cjs, subject suites and project/ui-cleanup/check.cjs from real data. Register a new compiler suite in both selection lists in tests/cpp-compiler.test.cjs. Keep source hashes and observed stdout; inspect every failure. Generate reports only after the current evidence passes. Build notes belong in project documents, not lesson banners.

## 8. Final acceptance and ZIP

Remaining working features:

${w.STUDIO_PROGRESS.features.filter(x=>!x.done).map(x=>'- '+x.title+': '+x.evidence).join('\n')}

Final release checks (all still open):

${w.STUDIO_PROGRESS.release.map(x=>'- '+x.title).join('\n')}

Finish those with actual evidence at final integration; deferred is not passed. Retain compiler assets, license notices, code/source links, learner-state import/export, compiler failure/stop behavior, keyboard/mobile/theme checks and supported hosting/direct-file behavior. Keep personal notes and private PDFs outside a public-hosting package.

ZIP one top-level Fieldwork_Engineering_Studio/ folder containing index.html, assets including compiler payload, examples, native companions, licensing, trackers and this handover. Exclude caches, temporary binaries, node_modules, .git and duplicate dist trees. Verify ZIP CRC and file-byte equality. Deliver the full integrated package with concise new scope and limits; no automatic publication.

## 9. Exact remaining topic ledger

All${remaining.length} unaccepted groups appear below. Partial GPU lessons do not close their broader groups. No original scope was deleted.

${remainingLedger}
`;
write('ANTIGRAVITY_START_HERE.md',handover);
for(const file of ['CONTINUE_PROJECT.md','Fieldwork_Complete_Project_Handoff.md']){let s=read(file);const a=s.indexOf('## 2.'),b=s.indexOf('## 3.',a);if(a<0||b<0)throw Error('handover markers');s=s.slice(0,a)+'## 2. Current verified status and continuation\n\nRead ANTIGRAVITY_START_HERE.md first; it overrides historical sections below.\n\n'+scope+'\n\n'+table+'\n\n'+next+'\n\n'+evidence+'\n\n'+s.slice(b);write(file,s);}
let fast=read('project/FAST_DELIVERY.md').replace(/## Execution order[\s\S]*?## Completion labels/,'## Execution order\n\n'+next+'\n\n## Completion labels');write('project/FAST_DELIVERY.md',fast);
write('README.md',read('README.md').replace(/^\*\*Nine teaching subjects[^\n]+/m,`**Ten teaching subjects complete; Tools, Python & Data26/26 delivered.** ${D.lessons.length} lessons. [Continue in Antigravity](ANTIGRAVITY_START_HERE.md) · [Internal tracker](PROJECT_STATUS.md).`));
console.log(JSON.stringify({lessons:D.lessons.length,tools:count('tools'),native:n.passed,pytest:17,wasm:wasm.passed,tests:passed,remainingGroups:remaining.length,summary:P},null,2));
