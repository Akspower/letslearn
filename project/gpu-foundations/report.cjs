// Internal reporting only; never rendered as learner-facing project counters.
const fs=require('fs'),path=require('path'),{root,load}=require('../review/load.cjs'),w=load(),D=w.STUDIO_DATA,C=w.STUDIO_COVERAGE,S=w.STUDIO_SUBJECTS,P=w.STUDIO_PROGRESS.summary();
const read=p=>fs.readFileSync(path.join(root,p),'utf8'),write=(p,s)=>fs.writeFileSync(path.join(root,p),s),json=p=>JSON.parse(read(p));
const n=json('project/gpu-foundations/native-results.json'),wasm=json('project/gpu-foundations-compiler-results.json'),log=read('project/gpu-foundations/node-tests.txt'),routes=json('project/gpu-foundations/ui-route-check.json');
const tests=Number(log.match(/tests (\d+)/)[1]),passed=Number(log.match(/pass (\d+)/)[1]);if(tests!==passed||wasm.passed!==6||n.passed!==n.checks.length)throw Error('Focused checks incomplete');
const count=id=>C.filter(g=>g.subject===id&&w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length,remaining=C.filter(g=>!w.STUDIO_PROGRESS.gates(g.id).every(Boolean));
const table=['| Subject | Lessons | Teaching groups complete / planned | Still open |','|---|---:|---:|---:|',...S.map(s=>{const total=C.filter(g=>g.subject===s.id).length;return `| ${s.title} | ${D.lessons.filter(l=>l.subject===s.id).length} | ${count(s.id)}/${total} | ${total-count(s.id)} |`;})].join('\n');
const scope=`**GPU computing & graphics:6/24 declared teaching groups complete — GPUX-01 through GPUX-06.** Six new lessons cover architecture/residency, CUDA launch/context/build/indexing, memory/pitch/allocation/coherency, access patterns/collectives/synchronization, streams/events/graphs and math libraries/precision/roofline. Eight GPU lessons now include the preserved gpu-indexing and gpu-handoff lessons. Each new group has quick/deeper explanations, analogy limits, a worked exercise, interview cards, an interactive visual, portable C++ and real CUDA companion source.

Ten previously completed subjects remain intact: C++34/34, AI36/36, CV13/13, mathematics6/6, camera14/14, Linux21/21, System Design4/4, Boards6/6, ROS7/7 and Tools26/26. GPU has18 groups still open, followed by Video10, Protocols14 and Testing19: **${remaining.length} remaining groups**. GPU teaching acceptance is distinct from unexecuted target verification.

Internal baseline remains234 groups/968 gates: ${P.accepted}/${P.total} (${P.percent}%), content${P.content.done}/${P.content.total}, features${P.features.done}/${P.features.total}, release${P.release.done}/${P.release.total}. ${D.lessons.length} lessons and${P.checkedGroups} accepted groups. These are equal-weight scope counters, not time or learner-mastery estimates. Keep them out of the learner UI.`;
const evidence=`**${n.passed}/${n.checks.length} host reference checks;6/6 new portable C++ programs compiled/run with host GCC and shipped Clang/Wasm;${passed}/${tests} integrated Node tests;${routes.renderedViews} VM route/depth checks.** Source/example hashes and observed compiler output agree. Existing GPU lessons and earlier subject evidence remain intact.

Executed CPU checks: fictional-resource residency, uneven1D/2D/3D exactly-once coverage, pitched pixel/padding and wrong packed interpretation, aligned/misaligned/strided sector models, shared-bank padding model, reduction/scan/stencil against independent oracles at four sizes, deliberately incorrect reduction/scan rejection, dependency-constrained ideal timeline, roofline units/ceilings, scalar-versus-NumPy SAXPY and FP16 rounding. These are explicit models/reference computations, not CUDA emulation or device benchmarks.

Recorded environment: Python${n.environment.python}; ${n.environment.platform}; nvcc=${n.environment.nvcc}; NVIDIA device nodes=${JSON.stringify(n.environment.nvidia_device_nodes)}. CUDA source main.cu/kernels.cuh and CMake are supplied and source-reviewed, but not compiled/linked or executed here. They implement uneven SAXPY/image/volume kernels, pitched/pinned/device memory, reduction/scan/stencil, an event dependency, graph capture/replay, and a controlled custom-versus-cuBLAS comparison with output checks and separate host/event timing. README documents exact launch assumptions, target setup, error boundaries, mapped/managed-memory extensions and actual sanitizer/timeline procedures.

Not executed: ${n.not_executed.join('; ')}. The original GPU verification goals remain target-validation work; none has been silently deleted or passed by a CPU model. Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred by user policy. No hardware change, driver installation, cloud spend or publication occurred.`;
const next='Continue GPUX-07 CUDA compilation/profiling, then GPUX-08–11 OpenCL (preserve gpu-handoff), GPUX-12–16 OpenGL/GLES/EGL, GPUX-17–22 Vulkan and GPUX-23–24 cross-API interoperability/HPC. That closes the remaining18 GPU groups. Then Video/GStreamer10 → Networks/protocols14 → Testing/V&V19. After these61 groups, close the four feature and twelve release checks with actual evidence. Do not redo completed teaching groups; retain explicit GPU device-validation limits.';
const policy='Preserve the existing static site,14 subjects,234 stable topic IDs, lesson links, fieldwork.v1 learner state, bundled Clang/Wasm compiler and Aditya Kumar Sharma attribution. Work in connected batches without waiting for confirmation. Keep development percentages/gates/audit notes only in internal documents/data. Teaching content needs simple intuition and analogy limits, quick revision, deeper mechanisms, units/assumptions, useful actual code, interactive relationships, worked exercises, failure cases, interview reasoning and primary sources. Do not fabricate execution. Do not publish, flash boards or spend cloud resources.';
const ledger=['| ID | Subject | Scope | Lesson IDs | Content gates |','|---|---|---|---|---:|',...C.map(g=>`| ${g.id} | ${g.subject} | ${g.scope.replaceAll('|','/')} | ${g.lessons.join(', ')||'None'} | ${w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length}/4 |`)].join('\n');
write('PROJECT_STATUS.md',`# Fieldwork — authoritative project status\n\n${scope}\n\n## Subject inventory\n\n${table}\n\n## Current evidence and limits\n\n${evidence}\n\n## Continue\n\n${next}\n\n${policy}\n\n[Antigravity guide](ANTIGRAVITY_START_HERE.md) · [Current audit](project/review/AUDIT.md)\n\n## Complete scope ledger\n\n${ledger}\n`);
const audit=`# GPU first6 teaching-scope audit\n\n${scope}\n\n## Evidence and limits\n\n${evidence}\n\nEvidence files: project/gpu-foundations/native-results.json, native-log.txt, build-log.txt, wasm-check.txt, node-tests.txt, ui-route-check.json, acceptance.json and SOURCES.md; project/gpu-foundations-fixtures.json and gpu-foundations-compiler-results.json. Previous Tools26/26 evidence remains in project/tools-foundations/ and project/tools-closure/. Historical snapshots do not override PROJECT_STATUS.md.\n\n## Continue\n\n${next}\n`;
write('project/review/AUDIT.md',audit);write('project/gpu-foundations/AUDIT.md',audit);
write('project/PROGRESS.md',`# Current internal progress\n\n${scope}\n\nSee [PROJECT_STATUS.md](../PROJECT_STATUS.md).\n`);
write('project/SUBJECT_STATUS.md',`# Subject status\n\n${table}\n\nTeaching completion is distinct from target validation and release.\n`);
write('project/NEXT_STEPS.md',`# Continue from this checkpoint\n\n${next}\n\n${policy}\n`);
write('project/progress-snapshot.json',JSON.stringify({baseline:w.STUDIO_PROGRESS.baseline,summary:P,accepted:w.STUDIO_PROGRESS.accepted,features:w.STUDIO_PROGRESS.features,release:w.STUDIO_PROGRESS.release,subjects:S.map(s=>({id:s.id,lessons:D.lessons.filter(l=>l.subject===s.id).length,accepted:count(s.id),total:C.filter(g=>g.subject===s.id).length})),linux:w.STUDIO_LINUX_REVIEW,platforms:w.STUDIO_PLATFORM_REVIEW,tools:w.STUDIO_TOOLS_REVIEW,gpu:w.STUDIO_GPU_REVIEW,deliveryPolicy:'project/FAST_DELIVERY.md',handover:'ANTIGRAVITY_START_HERE.md'},null,2)+'\n');
const order=['gpu','video','protocols','testing'];
const remainingLedger=order.map(id=>'### '+S.find(s=>s.id===id).title+'\n\n| ID | Scope to finish | Verification goal | Existing lessons |\n|---|---|---|---|\n'+remaining.filter(g=>g.subject===id).map(g=>'| '+g.id+' | '+g.scope.replaceAll('|','/')+' | '+g.verification.replaceAll('|','/')+' | '+(g.lessons.join(', ')||'None')+' |').join('\n')).join('\n\n');
const handover=`# Antigravity — start here

Open this extracted **Fieldwork_Engineering_Studio** folder. Continue this exact website; do not scaffold a replacement. This guide and PROJECT_STATUS.md override historical checkpoint narratives.

## 1. Copy into Antigravity

> Read ANTIGRAVITY_START_HERE.md, PROJECT_STATUS.md and project/FAST_DELIVERY.md. GPUX-01–06 are complete for teaching scope; GPU is6/24. Start GPUX-07 compilation/profiling, then GPUX-08–11 OpenCL. Finish the remaining18 GPU groups in the exact ledger below. Preserve all8 current GPU lessons and their IDs. Then finish Video/GStreamer10, Networks/protocols14 and Testing/V&V19. Work in connected batches without waiting for confirmation. Preserve14 subjects, stable IDs, learner data, author credit and the local compiler. Each topic needs simple intuition with analogy limits, short revision plus substantive mechanisms, meaningful code with actual output, interactive visuals, worked exercises, failure cases, interview cards and primary references. Keep project counters/audit banners out of the learner UI. Separate host models from actual hardware/SDK execution; never fabricate output. Update this handover and deliver the whole ZIP. Do not publish automatically.

## 2. Completed scope and current evidence

${scope}

${table}

${evidence}

The site is a durable open learning resource, not a dated course calendar. Preserve broad embedded C++/DSA, math, Arm/CPU/Linux, AI/DL/CV/perception, sensors/ISP, GPU compute/graphics, boards, middleware, protocols, simulation, V&V and system-design coverage. Reference PDFs were inspiration, not text to copy; do not assume those private files are in this package.

## 3. First concrete next batch

1. Begin GPUX-07 with compilation/PTX/SASS, resource reports, CUDA-GDB, Compute Sanitizer and Nsight. Reuse native/gpu-foundations/ actual CUDA sources, but do not imply they were device-tested here.
2. Then complete GPUX-08–11: discovery/capabilities, contexts/queues/programs/build logs/NDRange, memory/sharing, events/profiling/atomics/subgroups and optimization/portability. Preserve the existing gpu-handoff lesson.
3. Continue GPUX-12–16 OpenGL/GLES/EGL, GPUX-17–22 Vulkan and GPUX-23–24 interop/HPC. Preserve the exact catalog scopes below rather than replacing them with overview headings.
4. For each group use primary documentation, meaningful code, output checks, a distinct visual relationship, worked exercises and failure/interview reasoning. Browser C++ cannot execute CUDA/OpenCL/graphics APIs; provide real installed-runtime companions and explicit limits.
5. Run proportionate focused checks and cheap shared regressions when integration changes. Record actual device/SDK results only where available; broad browser/offline/release work remains deferred until final integration.
6. Update this guide, acceptance metadata and the complete ZIP after each authorized batch. Do not stop to request confirmation between groups within the user's target.

## 4. Order and finishing conditions

| Order | Subject | Finish condition |
|---:|---|---|
| 1 | GPU computing & graphics | GPUX-07–24 remaining; preserve8 current lessons and first6 completed groups |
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
| project/review/write_report.cjs | Current reporting entry point → gpu-foundations/report.cjs |
| PROJECT_STATUS.md | Authoritative internal inventory and exact scope ledger |

Newest authoring source: project/gpu-foundations/build.py plus lessons.pyfrag → content-gpu-foundations.js,6 C++ examples and gpu-foundations-fixtures.json. Native models/source: native/gpu-foundations/. Its verify.py records38 actual CPU checks and explicitly absent CUDA tools/device. The six new visuals use **assets/cuda-foundation-labs.js / StudioCudaFoundationLabs / data-cudaf-***. Keep the existing GPU engine and its two lessons; do not overwrite older lab modules.

Acceptance: project/gpu-foundations/accept.cjs writes STUDIO_GPU_REVIEW via content-gpu-foundations-status.js, loaded before progress.js. The progress aggregator now includes that array. A next GPU batch should append its own completed rows without dropping the first6. Its target execution limits remain open and recorded even when teaching scope is accepted. Previous Tools26/26 evidence and Python companions remain unchanged.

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
python3 native/gpu-foundations/verify.py
python3 project/gpu-foundations/build.py
node tests/cpp-compiler.test.cjs gpu-foundations
node project/gpu-foundations/accept.cjs
node project/review/write_report.cjs
\x60\x60\x60

Read native/gpu-foundations/README.md for CPU prerequisites, CUDA12-based source, supported target setup and execution limitations. Dependencies installed outside the source tree are not in the ZIP. A new machine must recreate them. Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred. Existing old evidence is preserved; don't rerun every native/compiler suite for unrelated prose changes.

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
write('README.md',read('README.md').replace(/^\*\*Ten teaching subjects[^\n]+/m,`**Ten teaching subjects complete; GPU foundations6/24 delivered.** ${D.lessons.length} lessons. [Continue in Antigravity](ANTIGRAVITY_START_HERE.md) · [Internal tracker](PROJECT_STATUS.md).`));
console.log(JSON.stringify({lessons:D.lessons.length,gpu:count('gpu'),native:n.passed,deviceExecuted:false,wasm:wasm.passed,tests:passed,remainingGroups:remaining.length,summary:P},null,2));
