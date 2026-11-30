// Single current reporting source; all counters stay in internal project documents.
const fs=require('fs'),path=require('path'),{root,load}=require('../review/load.cjs'),w=load(),D=w.STUDIO_DATA,C=w.STUDIO_COVERAGE,S=w.STUDIO_SUBJECTS,P=w.STUDIO_PROGRESS.summary();
const read=p=>fs.readFileSync(path.join(root,p),'utf8'),write=(p,s)=>fs.writeFileSync(path.join(root,p),s),json=p=>JSON.parse(read(p));
const n=json('project/gpu-closure/native-results.json'),wasm=json('project/gpu-closure-compiler-results.json'),log=read('project/gpu-closure/node-tests.txt'),routes=json('project/gpu-closure/ui-route-check.json');
const tests=Number(log.match(/tests (\d+)/)[1]),passed=Number(log.match(/pass (\d+)/)[1]);if(tests!==passed||wasm.passed!==12||n.passed!==44)throw Error('Current evidence incomplete');
const count=id=>C.filter(g=>g.subject===id&&w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length,remaining=C.filter(g=>!w.STUDIO_PROGRESS.gates(g.id).every(Boolean));
if(count('gpu')!==24||D.lessons.length!==235||remaining.length!==43)throw Error('Unexpected inventory');
const table=['| Subject | Lessons | Teaching groups complete / planned | Remaining |','|---|---:|---:|---:|',...S.map(s=>{const total=C.filter(g=>g.subject===s.id).length;return `| ${s.title} | ${D.lessons.filter(l=>l.subject===s.id).length} | ${count(s.id)}/${total} | ${total-count(s.id)} |`;})].join('\n');
const scope=`**GPU computing & graphics: 24/24 declared teaching groups complete.** GPUX-13–24 add twelve integrated lessons, interactive labs, editable C++ models, worked exercises, interview cards and native/target companions. GPU now has26 lessons, preserving gpu-indexing and gpu-handoff plus the24 group companions.

**Eleven subjects have completed teaching scope:** C++34/34, Linux21/21, mathematics6/6, camera14/14, CV13/13, AI36/36, GPU24/24, boards6/6, ROS7/7, tools26/26 and system design4/4. Remaining: Video/GStreamer10, Networks/protocols14 and Testing/V&V19 — **43 groups**. Teaching acceptance does not imply all hardware/SDK/release validation has run.

Internal baseline remains234 groups/968 gates: **${P.accepted}/${P.total} (${P.percent}%)**, content${P.content.done}/${P.content.total}, features${P.features.done}/${P.features.total}, release${P.release.done}/${P.release.total}. ${D.lessons.length} lessons and${P.checkedGroups} accepted groups. These equal-weight scope counters are not elapsed-work estimates or learner mastery. Keep them out of learner-facing pages.`;
const evidence=`**12/12 new C++ examples pass GCC and shipped Clang/Wasm. ${n.passed}/${n.checks.length} focused host/API/compiler checks, ${passed}/${tests} integrated Node tests and ${routes.renderedViews} VM route/depth checks pass.** Exact example/source pairs, fixture hashes, observed outputs, prerequisite links and all12 interactive model listeners are checked.

Actual desktop OpenGL: ${n.observations.opengl.renderer}, ${n.observations.opengl.version}, ModernGL${n.observations.opengl.moderngl}. Eleven checks cover RGB row packing, mipmap generation, FBO pixel output, depth rejection, alpha blending, PBO readback, uneven SSBO compute, compute-to-compute visibility and orphan/update. PBO equality does not establish asynchronous speed.

Actual EGL/OpenGL ES: EGL${n.observations.gles_egl.egl_version}; ${n.observations.gles_egl.version}; ${n.observations.gles_egl.renderer}. Nine checks cover pbuffer/config/context, known pixels, GLSL ES300 fragment compilation and queried mediump precision. EGL DMA-BUF import is advertised but was not exercised. This is real software API execution, not mobile silicon, window/display, external-memory or power validation.

Three shaderc checks compile original Vulkan GLSL to${n.observations.shaderc.compiled_bytes} bytes of SPIR-V, inspect the binary magic and retain an actual invalid-source diagnostic. Vulkan compute was attempted and failed at instance creation: **${n.observations.vulkan.reason}**. No Vulkan device dispatch, clean validation-layer run, swapchain/resize or performance result is claimed. The full target compute companion is source-reviewed; its downstream API path remains unexecuted. Portable models cover allocation alignment, dependency scopes, frame/image reuse, timestamp wrap, interop contracts and scaling.

Twenty-one host checks include six checksum-verified Python CPU benchmark trials. Timings are explicitly CPU results, with no GPU speedup claim. Not executed: ${n.not_executed.join('; ')}. Physical CUDA/OpenCL GPU work from earlier batches remains target-only. Prior GPU foundation/OpenCL/GL evidence is preserved in project/gpu-foundations/ and project/gpu-openapi/; current work does not relabel historical results.

Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred as requested. VM checks exercise templates, routes and preserved learner state, not visual browser/offline behavior. No deployment, board flashing, system driver changes or cloud spend occurred.`;
const next='Next: complete Video & GStreamer GST-01–10 as one connected subject, then Networks & protocols NET-01–14, then Testing & validation VFY-01–19. Preserve the11 completed subjects. After those43 groups, finish the four feature items and twelve release checks with actual evidence; direct-file/offline checks remain deferred until explicitly resumed.';
const policy='Preserve the existing static website,14 subjects,234 stable topic IDs, all lesson links, fieldwork.v1 learner state, bundled Clang/Wasm compiler and Aditya Kumar Sharma attribution. Work in connected batches without confirmation pauses. Keep project counters/gates/audit banners out of the learner UI. Each topic needs simple intuition with analogy limits, concise revision plus substantial mechanisms, units/assumptions, meaningful editable code, interactive relationships, worked exercises, failure cases, interview reasoning and primary references. Keep portable models, real host/API execution and target hardware validation distinct. Do not fabricate output or silently delete scope. Do not publish, flash or spend cloud resources.';
const ledger=['| ID | Subject | Scope | Lesson IDs | Content gates |','|---|---|---|---|---:|',...C.map(g=>`| ${g.id} | ${g.subject} | ${g.scope.replaceAll('|','/')} | ${g.lessons.join(', ')||'None'} | ${w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length}/4 |`)].join('\n');
write('PROJECT_STATUS.md',`# Fieldwork — authoritative project status\n\n${scope}\n\n## Subject inventory\n\n${table}\n\n## Evidence and limits\n\n${evidence}\n\n## Continue\n\n${next}\n\n${policy}\n\n[Antigravity guide](ANTIGRAVITY_START_HERE.md) · [Current audit](project/review/AUDIT.md)\n\n## Complete scope ledger\n\n${ledger}\n`);
const audit=`# GPU24/24 teaching-scope audit\n\n${scope}\n\n## Evidence\n\n${evidence}\n\n## Files\n\nCurrent evidence: project/gpu-closure/native-results.json, native-log.txt, build-log.txt, wasm-check.txt, node-tests.txt, ui-route-check.json, acceptance.json, SOURCES.md, affine.spv, shader-invalid-build.txt and vulkan-attempt.txt; project/gpu-closure-fixtures.json and gpu-closure-compiler-results.json. The portable examples and all native sources are included. Previous GPU/Tools evidence is unchanged. Historical audit snapshots do not override PROJECT_STATUS.md.\n\n## Next\n\n${next}\n`;
write('project/review/AUDIT.md',audit);write('project/gpu-closure/AUDIT.md',audit);
write('project/PROGRESS.md',`# Current internal progress\n\n${scope}\n\nSee [PROJECT_STATUS.md](../PROJECT_STATUS.md).\n`);
write('project/SUBJECT_STATUS.md',`# Subject status\n\n${table}\n\nTeaching scope is separate from hardware and release validation.\n`);
write('project/NEXT_STEPS.md',`# Continue from this checkpoint\n\n${next}\n\n${policy}\n`);
write('project/progress-snapshot.json',JSON.stringify({baseline:w.STUDIO_PROGRESS.baseline,summary:P,accepted:w.STUDIO_PROGRESS.accepted,features:w.STUDIO_PROGRESS.features,release:w.STUDIO_PROGRESS.release,subjects:S.map(s=>({id:s.id,lessons:D.lessons.filter(l=>l.subject===s.id).length,accepted:count(s.id),total:C.filter(g=>g.subject===s.id).length})),linux:w.STUDIO_LINUX_REVIEW,platforms:w.STUDIO_PLATFORM_REVIEW,tools:w.STUDIO_TOOLS_REVIEW,gpu:w.STUDIO_GPU_REVIEW,deliveryPolicy:'project/FAST_DELIVERY.md',handover:'ANTIGRAVITY_START_HERE.md'},null,2)+'\n');
const remainingLedger=['video','protocols','testing'].map(id=>'### '+S.find(s=>s.id===id).title+'\n\n| ID | Scope to finish | Verification goal | Existing lessons |\n|---|---|---|---|\n'+remaining.filter(g=>g.subject===id).map(g=>'| '+g.id+' | '+g.scope.replaceAll('|','/')+' | '+g.verification.replaceAll('|','/')+' | '+(g.lessons.join(', ')||'None')+' |').join('\n')).join('\n\n');
const features=w.STUDIO_PROGRESS.features.filter(x=>!x.done).map(x=>'- '+x.title+': '+x.evidence).join('\n'),release=w.STUDIO_PROGRESS.release.map(x=>'- '+x.title).join('\n');
const handover=`# Antigravity — start here

Open this extracted **Fieldwork_Engineering_Studio** folder. Continue this exact website; do not scaffold a replacement. This guide and PROJECT_STATUS.md override historical checkpoint narratives.

## 1. Copy into Antigravity

> Read ANTIGRAVITY_START_HERE.md, PROJECT_STATUS.md and project/FAST_DELIVERY.md. GPU is24/24 for teaching scope, with26 GPU lessons and all prior IDs preserved. Start Video & GStreamer and complete its10 groups, then Networks/protocols14, then Testing/V&V19. Follow the exact remaining ledger below. Preserve the11 completed subjects and every execution limit: actual CPU OpenCL and software GL/ES are not physical GPU results; Vulkan shader compilation succeeded but device creation failed. Build connected batches without waiting for confirmation. Each topic needs simple intuition and analogy limits, short revision plus substantive mechanisms, meaningful editable code with actual output, interactive visuals, worked exercises, failure cases, interview reasoning and primary sources. Keep development counters out of the learner UI. Preserve author credit, learner state and the local compiler. Update this handover and deliver the whole ZIP. Do not publish automatically.

## 2. Completed scope

${scope}

${table}

## 3. Evidence and exact limits

${evidence}

Read native/gpu-closure/README.md for observed API checks, clean-environment reproduction and a16-step camera/interop/WSI/HPC target worksheet. No hardware/SDK claim becomes true merely because its teaching group is accepted. An external dependency is not bundled just because it existed in the author's temporary environment.

## 4. Next connected subject

${next}

Start by reading the Video scopes in assets/coverage.js. Connect V4L2/plane layouts and ownership to caps negotiation, appsrc/appsink, queues/backpressure, timestamps/clocks, codecs/container distinctions, GPU memory features and end-to-end debugging. Prefer actual installed GStreamer tools/plugins for small synthetic pipelines; inspect versions and plugin availability first. Keep target camera, proprietary codec and GPU memory paths explicitly separate when unavailable. Every declared subtopic needs an explanation and a concrete exercise; do not count headings or links alone.

Use the exact remaining ledger in section9. Do not guess new topic IDs or create a parallel curriculum. Finish all10 video groups before moving to protocols unless the user changes priorities.

| Order | Subject | Finish condition |
|---:|---|---|
| 1 | Video & GStreamer | All10 declared groups, linked to camera/perception and observed local pipeline evidence where available |
| 2 | Networks & protocols | All14 groups, including framing, errors, timing and concrete engineering use |
| 3 | Testing & validation | All19 groups; preserve V&V, IV&V, UDS and licensed-tool distinctions |
| 4 | Final integration | Four feature items and twelve release checks, backed by actual evidence |

## 5. Codebase map

| Path | Role |
|---|---|
| index.html | Classic deferred scripts; content before curriculum.js, status after curriculum and before progress.js, labs before app.js |
| assets/coverage.js | Stable234 IDs and complete scopes/verification goals |
| assets/curriculum.js | Subject/topic/lesson relationships |
| assets/content-*.js | quick/understand/deep, source/code, quizzes/cards, prerequisites and trace scenarios |
| assets/app.js | Navigation, editor/notes, labPanel dispatch and updateLab |
| assets/*-labs.js | Independent interactive models with unique globals/data attributes |
| examples/ | Downloaded C++ must exactly match lesson/scenario source |
| native/ | Host/API/target companions with explicit prerequisites and execution boundaries |
| assets/progress.js | Internal acceptance only; never restore project progress UI |
| project/review/load.cjs | Current inventory and source/example identity |
| project/review/write_report.cjs | Current entry point → gpu-closure/report.cjs |
| PROJECT_STATUS.md | Authoritative inventory and complete scope ledger |

New authoring: project/gpu-closure/build.py + lessons.pyfrag generate twelve lessons/C++ fixtures. The builder embeds relevant native source as separately labeled deep-reading excerpts. Edit source before regenerating; do not overwrite generated content by rerunning a stale authoring script.

New interactive module: **assets/gpu-closure-labs.js / StudioGpuClosureLabs / data-gclose-***. Prior modules remain intact; workflow-labs.js belongs to AI training, not GPU. The12 controls cover row padding, ring reuse, quantization, NV12 planes, command states, atom ranges, bindings, dependencies, frame/image identity, amortization, interop contracts and roofline/scaling.

GPU acceptance loads three status files in order: content-gpu-foundations-status.js initializes STUDIO_GPU_REVIEW; content-gpu-openapi-status.js appends7–12; content-gpu-closure-status.js appends13–24. Do not erase older evidence or replace all status records when extending another subject.

Native files: gl_lab.py for desktop GL, egl_es_lab.py for ES/EGL, shader_compile.py + affine.comp for actual GLSL/SPIR-V compilation, vulkan_compute.py for the unexecuted downstream Vulkan target path, mobile.frag for actual ES compile, verify.py for evidence and README.md for reproduction/target worksheet. System libraries and temporary dependency environments are not in the ZIP.

## 6. Teaching and UI rules

${policy}

- The site is evergreen open learning, not a dated course calendar. Preserve clear subject → topic → lesson navigation, day/night styling, bounded text and responsive controls.
- Preserve fieldwork.v1 notes, read markers, ratings, edited code and standards. Old #/progress links resolve to the study desk. Personal reading progress is distinct from project completion counters.
- Browser compilation is portable C++17/20, not Python, GPU APIs, native syscalls or arbitrary target SDKs. Native code shown in deep views is clearly labeled. Visuals do not follow edited code unless explicitly wired to actual execution.
- Use examples and primary sources, not copied books. PDFs were inspiration; do not assume private PDFs are in this archive.
- Keep C++/CV/perception/CNN/ViT and optimization deeper than the concise LLM/GenAI coverage.
- Board lessons retain Jetson AGX Orin, Qualcomm Dragonwing IQ-9075 EVK and Renesas R-Car V4H/White Hawk. Module/carrier/BSP-specific claims need actual target evidence. Renesas HyCo supersedes the discontinued compiler reference.
- Fast delivery means proportionate verification and reuse of valid evidence. It does not remove the educational Testing/V&V subject or allow fabricated measurements.

## 7. Reproduce current checks

Run from the website root:

\x60\x60\x60bash
npm test
node project/review/load.cjs
node project/ui-cleanup/check.cjs
# When changing this GPU batch, with dependencies from its README:
python3 native/gpu-closure/verify.py
python3 project/gpu-closure/build.py
node tests/cpp-compiler.test.cjs gpu-closure
node project/gpu-closure/accept.cjs
node project/review/write_report.cjs
\x60\x60\x60

The native verification script regenerates results and source hashes; retain historical results when comparing environments. New machines may lack shaderc/EGL/ICDs. A missing runtime is unexecuted evidence, not a fake pass. Current tests intentionally bind the authored software runtime evidence; adapt environment assertions only when a real replacement run supports the new claim.

When adding content, update deliberate totals in tests/curriculum.test.cjs, subject integration suites and project/ui-cleanup/check.cjs from real data. Register a compiler suite in both arrays in tests/cpp-compiler.test.cjs. Preserve source/output hashes. Run reports after evidence passes. Do not rerun every old framework/native/compiler suite for unrelated prose edits.

## 8. Feature/release finish and packaging

Working features still open:

${features}

Final release checks still open:

${release}

Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred. Do not label them passed. Preserve licenses, compiler assets, local source links, state import/export and author credit. Keep personal notes/private PDFs out of a public-hosting package.

ZIP one top-level Fieldwork_Engineering_Studio/ folder with index.html, assets including compiler payload, examples, native companions, licenses, trackers and this guide. Exclude caches, temporary binaries/dependency trees, node_modules, .git and duplicate dist. Verify CRC and byte equality against selected files. Save the complete integrated ZIP, not only the latest batch. No automatic publication.

## 9. Exact remaining topic ledger

All${remaining.length} remaining groups are below. No original scope has been deleted.

${remainingLedger}
`;
write('ANTIGRAVITY_START_HERE.md',handover);
for(const file of ['CONTINUE_PROJECT.md','Fieldwork_Complete_Project_Handoff.md']){let s=read(file);const a=s.indexOf('## 2.'),b=s.indexOf('## 3.',a);if(a<0||b<0)throw Error('Missing handover markers');write(file,s.slice(0,a)+'## 2. Current verified status and continuation\n\nRead ANTIGRAVITY_START_HERE.md first; it overrides historical sections below.\n\n'+scope+'\n\n'+table+'\n\n'+next+'\n\n'+evidence+'\n\n'+s.slice(b));}
write('project/FAST_DELIVERY.md',read('project/FAST_DELIVERY.md').replace(/## Execution order[\s\S]*?## Completion labels/,'## Execution order\n\n'+next+'\n\n## Completion labels'));
write('README.md',read('README.md').replace(/^\*\*Ten teaching subjects[^\n]+/m,`**Eleven teaching subjects complete, including GPU24/24.** ${D.lessons.length} lessons. [Continue in Antigravity](ANTIGRAVITY_START_HERE.md) · [Internal tracker](PROJECT_STATUS.md).`));
console.log(JSON.stringify({lessons:D.lessons.length,gpu:count('gpu'),native:n.passed,wasm:wasm.passed,tests:passed,routes:routes.renderedViews,remainingGroups:remaining.length,summary:P},null,2));
