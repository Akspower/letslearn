// Internal reporting only; never rendered as learner-facing project counters.
const fs=require('fs'),path=require('path'),{root,load}=require('../review/load.cjs'),w=load(),D=w.STUDIO_DATA,C=w.STUDIO_COVERAGE,S=w.STUDIO_SUBJECTS,P=w.STUDIO_PROGRESS.summary();
const read=p=>fs.readFileSync(path.join(root,p),'utf8'),write=(p,s)=>fs.writeFileSync(path.join(root,p),s),json=p=>JSON.parse(read(p));
const n=json('project/gpu-openapi/native-results.json'),wasm=json('project/gpu-openapi-compiler-results.json'),log=read('project/gpu-openapi/node-tests.txt'),routes=json('project/gpu-openapi/ui-route-check.json');
const tests=Number(log.match(/tests (\d+)/)[1]),passed=Number(log.match(/pass (\d+)/)[1]);if(tests!==passed||wasm.passed!==6||n.passed!==n.checks.length)throw Error('Focused checks incomplete');
const count=id=>C.filter(g=>g.subject===id&&w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length,remaining=C.filter(g=>!w.STUDIO_PROGRESS.gates(g.id).every(Boolean));
const table=['| Subject | Lessons | Teaching groups complete / planned | Still open |','|---|---:|---:|---:|',...S.map(s=>{const total=C.filter(g=>g.subject===s.id).length;return `| ${s.title} | ${D.lessons.filter(l=>l.subject===s.id).length} | ${count(s.id)}/${total} | ${total-count(s.id)} |`;})].join('\n');
const scope=`**GPU computing & graphics:12/24 declared teaching groups complete — GPUX-01 through GPUX-12.** The new six groups cover CUDA toolchain/debug/profiling, OpenCL discovery/build, memory/ownership, queues/events, optimization/portability and OpenGL core drawing. Fourteen GPU lessons retain gpu-indexing and gpu-handoff alongside twelve new companions. All new lessons include quick/deep explanations, analogy limits, worked exercises, interview cards, editable C++ and interactive visuals.

Ten completed subjects remain intact: C++34/34, AI36/36, CV13/13, mathematics6/6, camera14/14, Linux21/21, System Design4/4, Boards6/6, ROS7/7 and Tools26/26. GPU has12 groups open, then Video10, Protocols14 and Testing19: **${remaining.length} remaining groups**. CPU OpenCL/software OpenGL execution and unexecuted physical-GPU work are explicitly distinguished.

Internal baseline remains234 groups/968 gates: ${P.accepted}/${P.total} (${P.percent}%), content${P.content.done}/${P.content.total}, features${P.features.done}/${P.features.total}, release${P.release.done}/${P.release.total}. ${D.lessons.length} lessons and${P.checkedGroups} accepted groups. These equal-weight scope counters are not time or learner mastery; keep them out of the learner UI.`;
const evidence=`**${n.passed}/${n.checks.length} focused native checks:7 CPU model checks,18 actual OpenCL checks and10 actual OpenGL checks. Six new portable C++ programs pass host GCC and shipped Clang/Wasm;${passed}/${tests} integrated Node tests and${routes.renderedViews} VM route/depth checks pass.** Source hashes and observed compiler outputs agree; old lessons and first-six GPU evidence remain intact.

Actual OpenCL implementation: ${n.observations.opencl.device.platform}, ${n.observations.opencl.device.device}, type${n.observations.opencl.device.device_type}, ${n.observations.opencl.device.device_version}, driver${n.observations.opencl.device.driver}, language${n.observations.opencl.device.opencl_c}. Executed: intentional compile failure with retained diagnostic, correct CL1.2 program,1003-element affine operation, cross-queue write/kernel/read dependencies and ordered profiling stamps, host map/edit/unmap transition, COPY_HOST_PTR mutation isolation, simple/tiled stencil,64-item partial reduction, same-device binary reload, supported out-of-order queue and queried RGBA integer image sampling. This is real CPU OpenCL, not a GPU simulation or hardware-GPU benchmark.

Actual OpenGL: ${n.observations.opengl.renderer}; ${n.observations.opengl.version}, EGL headless through ModernGL${n.observations.opengl.moderngl}. Executed: intentionally invalid shader diagnostic, valid program, VBO/EBO/VAO indexed textured quad, sampler/uniform setup, identity and translation transforms, readback quadrant/clear-pixel oracles and no outstanding GL error. Actual rendered PNGs are included in the lesson. This is Mesa software rendering, not physical GPU/window/display validation.

Recorded Python${n.environment.python}; ${Object.entries(n.environment.packages).map(([k,v])=>k+'='+v).join('; ')}. Dependencies/ICD binaries are outside the shipped tree. The isolated PoCL installation uses temporary ICD registration; no system driver was changed. OpenCL timings are single illustrative intervals and make no speed-ranking claim; binary reuse is same-environment only; map/host flags do not establish physical zero-copy.

Not executed: ${n.not_executed.join('; ')}. cuda_fault.cu is source-reviewed target-only code with a deliberate one-past-end guard and corrected path; no CUDA diagnostic/PTX/SASS/profile output is fabricated. Earlier first-six CUDA target checks remain unexecuted. Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred. No hardware modification, cloud spend or publication occurred.`;
const next='Continue GPUX-13 OpenGL images/framebuffers, GPUX-14 streaming/compute, GPUX-15 GLES and GPUX-16 EGL; then GPUX-17–22 Vulkan and GPUX-23–24 cross-API sharing/HPC. Preserve the12 completed GPU teaching groups and their actual execution limits. After the remaining12 GPU groups, finish Video/GStreamer10 → Networks/protocols14 → Testing/V&V19. These55 groups precede the four feature and twelve release checks.';
const policy='Preserve the existing static site,14 subjects,234 stable topic IDs, lesson links, fieldwork.v1 learner state, bundled Clang/Wasm compiler and Aditya Kumar Sharma attribution. Work in connected batches without waiting for confirmation. Keep development percentages/gates/audit notes only in internal documents/data. Teaching content needs simple intuition and analogy limits, quick revision, deeper mechanisms, units/assumptions, useful actual code, interactive relationships, worked exercises, failure cases, interview reasoning and primary sources. Do not fabricate execution. Do not publish, flash boards or spend cloud resources.';
const ledger=['| ID | Subject | Scope | Lesson IDs | Content gates |','|---|---|---|---|---:|',...C.map(g=>`| ${g.id} | ${g.subject} | ${g.scope.replaceAll('|','/')} | ${g.lessons.join(', ')||'None'} | ${w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length}/4 |`)].join('\n');
write('PROJECT_STATUS.md',`# Fieldwork — authoritative project status\n\n${scope}\n\n## Subject inventory\n\n${table}\n\n## Current evidence and limits\n\n${evidence}\n\n## Continue\n\n${next}\n\n${policy}\n\n[Antigravity guide](ANTIGRAVITY_START_HERE.md) · [Current audit](project/review/AUDIT.md)\n\n## Complete scope ledger\n\n${ledger}\n`);
const audit=`# GPU12/24 teaching-scope audit\n\n${scope}\n\n## Evidence and limits\n\n${evidence}\n\nEvidence files: project/gpu-openapi/native-results.json, native-log.txt, build-log.txt, wasm-check.txt, node-tests.txt, ui-route-check.json, acceptance.json and SOURCES.md; project/gpu-openapi-fixtures.json and gpu-openapi-compiler-results.json. Previous Tools26/26 evidence remains in project/tools-foundations/ and project/tools-closure/. Historical snapshots do not override PROJECT_STATUS.md.\n\n## Continue\n\n${next}\n`;
write('project/review/AUDIT.md',audit);write('project/gpu-openapi/AUDIT.md',audit);
write('project/PROGRESS.md',`# Current internal progress\n\n${scope}\n\nSee [PROJECT_STATUS.md](../PROJECT_STATUS.md).\n`);
write('project/SUBJECT_STATUS.md',`# Subject status\n\n${table}\n\nTeaching completion is distinct from target validation and release.\n`);
write('project/NEXT_STEPS.md',`# Continue from this checkpoint\n\n${next}\n\n${policy}\n`);
write('project/progress-snapshot.json',JSON.stringify({baseline:w.STUDIO_PROGRESS.baseline,summary:P,accepted:w.STUDIO_PROGRESS.accepted,features:w.STUDIO_PROGRESS.features,release:w.STUDIO_PROGRESS.release,subjects:S.map(s=>({id:s.id,lessons:D.lessons.filter(l=>l.subject===s.id).length,accepted:count(s.id),total:C.filter(g=>g.subject===s.id).length})),linux:w.STUDIO_LINUX_REVIEW,platforms:w.STUDIO_PLATFORM_REVIEW,tools:w.STUDIO_TOOLS_REVIEW,gpu:w.STUDIO_GPU_REVIEW,deliveryPolicy:'project/FAST_DELIVERY.md',handover:'ANTIGRAVITY_START_HERE.md'},null,2)+'\n');
const order=['gpu','video','protocols','testing'];
const remainingLedger=order.map(id=>'### '+S.find(s=>s.id===id).title+'\n\n| ID | Scope to finish | Verification goal | Existing lessons |\n|---|---|---|---|\n'+remaining.filter(g=>g.subject===id).map(g=>'| '+g.id+' | '+g.scope.replaceAll('|','/')+' | '+g.verification.replaceAll('|','/')+' | '+(g.lessons.join(', ')||'None')+' |').join('\n')).join('\n\n');
const handover=`# Antigravity — start here

Open this extracted **Fieldwork_Engineering_Studio** folder. Continue this exact website; do not scaffold a replacement. This guide and PROJECT_STATUS.md override historical checkpoint narratives.

## 1. Copy into Antigravity

> Read ANTIGRAVITY_START_HERE.md, PROJECT_STATUS.md and project/FAST_DELIVERY.md. GPUX-01–12 are complete for teaching scope; GPU is12/24. Start GPUX-13 images/framebuffers and GPUX-14 streaming/compute, then GLES/EGL, Vulkan and cross-API/HPC. Finish the remaining12 GPU groups in the exact ledger below. Preserve all14 current GPU lessons and their IDs. Then finish Video/GStreamer10, Networks/protocols14 and Testing/V&V19. Work in connected batches without waiting for confirmation. Preserve14 subjects, stable IDs, learner data, author credit and the local compiler. Each topic needs simple intuition with analogy limits, short revision plus substantive mechanisms, meaningful code with actual output, interactive visuals, worked exercises, failure cases, interview cards and primary references. Keep project counters/audit banners out of the learner UI. Separate host models from actual hardware/SDK execution; never fabricate output. Update this handover and deliver the whole ZIP. Do not publish automatically.

## 2. Completed scope and current evidence

${scope}

${table}

${evidence}

The site is a durable open learning resource, not a dated course calendar. Preserve broad embedded C++/DSA, math, Arm/CPU/Linux, AI/DL/CV/perception, sensors/ISP, GPU compute/graphics, boards, middleware, protocols, simulation, V&V and system-design coverage. Reference PDFs were inspiration, not text to copy; do not assume those private files are in this package.

## 3. First concrete next batch

1. Start GPUX-13 images/framebuffers: textures/formats/filtering/mipmaps, pixel alignment, FBO attachments/completeness, depth/stencil/blend, sRGB and clipping/culling. Extend the actual headless OpenGL fixture rather than replacing it.
2. GPUX-14 covers streaming buffers, mapping/PBOs, fences/readback stalls, context/thread ownership and supported compute/SSBO work. GPUX-15 adds GLES capability/precision/mobile distinctions; GPUX-16 adds EGL surfaces/images/fences and documented DMA-BUF import metadata.
3. Then complete GPUX-17–22 Vulkan and GPUX-23–24 interop/HPC using the exact scopes below. Preserve the full API breadth and distinct capability/ownership contracts.
4. Use primary docs and real local runtimes when available. Current OpenCL is PoCL CPU and OpenGL is Mesa llvmpipe; neither supports a hardware-GPU performance claim. NVIDIA CUDA tools/device remain unavailable. Do not invent measured output.
5. Each topic needs meaningful code, independent output checks, changing visuals, worked cases and interview/failure reasoning. Keep source and generated content synchronized.
6. Run proportionate focused checks, update this guide/trackers, save the whole ZIP and continue within the user's requested batch without confirmation.

## 4. Order and finishing conditions

| Order | Subject | Finish condition |
|---:|---|---|
| 1 | GPU computing & graphics | GPUX-13–24 remaining; preserve14 current lessons and first12 completed groups |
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
| project/review/write_report.cjs | Current reporting entry point → gpu-openapi/report.cjs |
| PROJECT_STATUS.md | Authoritative internal inventory and exact scope ledger |

Newest authoring source: project/gpu-openapi/build.py + lessons.pyfrag → content-gpu-openapi.js,6 portable C++ files and gpu-openapi-fixtures.json. Native source is native/gpu-openapi/: actual OpenCL C kernels/Python host, actual headless GL shader/draw/readback, target-only CUDA defect and verification. The six new models use **assets/openapi-labs.js / StudioOpenApiLabs / data-openapi-***. Preserve all prior lab modules; in particular workflow-labs.js belongs to AI training.

Acceptance: project/gpu-openapi/accept.cjs appends GPUX-07–12 records through content-gpu-openapi-status.js after the first-six status file. STUDIO_GPU_REVIEW is aggregated by progress.js. Future batches append records and preserve earlier evidence. PoCL CPU and llvmpipe execution are real API results; proprietary drivers, physical GPU timing and CUDA tools remain distinct target work. First-six evidence stays in project/gpu-foundations/; Tools26/26 evidence and Python companions are unchanged.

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
python3 native/gpu-openapi/verify.py
python3 project/gpu-openapi/build.py
node tests/cpp-compiler.test.cjs gpu-openapi
node project/gpu-openapi/accept.cjs
node project/review/write_report.cjs
\x60\x60\x60

Read native/gpu-openapi/README.md for clean-environment dependency setup, OpenCL ICD registration, software-renderer boundaries and target-only CUDA instructions. Dependencies installed outside the source tree are not in the ZIP. A new machine must recreate them. Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred. Existing old evidence is preserved; don't rerun every native/compiler suite for unrelated prose changes.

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
write('README.md',read('README.md').replace(/^\*\*Ten teaching subjects[^\n]+/m,`**Ten teaching subjects complete; GPU teaching scope12/24 delivered.** ${D.lessons.length} lessons. [Continue in Antigravity](ANTIGRAVITY_START_HERE.md) · [Internal tracker](PROJECT_STATUS.md).`));
console.log(JSON.stringify({lessons:D.lessons.length,gpu:count('gpu'),native:n.passed,hardwareGpuExecuted:false,wasm:wasm.passed,tests:passed,remainingGroups:remaining.length,summary:P},null,2));
