// Current report entry point. UI never renders these implementation counters.
const fs=require('fs'),path=require('path'),{root,load}=require('../review/load.cjs'),w=load(),D=w.STUDIO_DATA,C=w.STUDIO_COVERAGE,S=w.STUDIO_SUBJECTS,P=w.STUDIO_PROGRESS.summary();
const read=p=>fs.readFileSync(path.join(root,p),'utf8'),write=(p,s)=>fs.writeFileSync(path.join(root,p),s),json=p=>JSON.parse(read(p));
const n=json('project/platforms-robotics/native-results.json'),wasm=json('project/platforms-robotics-compiler-results.json'),log=read('project/platforms-robotics/node-tests.txt'),routes=json('project/platforms-robotics/ui-route-check.json');
const tests=Number(log.match(/tests (\d+)/)[1]),passed=Number(log.match(/pass (\d+)/)[1]);if(tests!==passed||wasm.passed!==13||n.passed!==n.checks.length)throw Error('Current focused checks incomplete');
const count=id=>C.filter(g=>g.subject===id&&w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length;
const table=['| Subject | Lessons | Topics taught / planned | Topic groups still open |','|---|---:|---:|---:|',...S.map(s=>{const gs=C.filter(g=>g.subject===s.id);return `| ${s.title} | ${D.lessons.filter(l=>l.subject===s.id).length} | ${count(s.id)}/${gs.length} | ${gs.length-count(s.id)} |`;})].join('\n');
const scope=`Embedded Boards now has **6/6 declared teaching groups** and ROS & Simulation **7/7**, with thirteen new lessons, editable C++ programs and interactive panels. Board coverage includes Jetson AGX Orin, Qualcomm Dragonwing IQ-9075 EVK and Renesas R-Car V4H. Robotics coverage includes ROS communication, frames/time, QoS/execution, recording/replay, simulation foundations, Gazebo/CARLA and Isaac/vehicle workflows. Teaching completion does not imply device or middleware execution.

Preserved completed subjects: C++/algorithms34/34, AI/ML/DL36/36, CV/perception13/13, mathematics6/6, cameras/sensors/ISP14/14, Linux/OS/architecture21/21 and System Design4/4. **Nine of fourteen subject scopes are complete.** GPU has two existing lessons but its24 topic groups remain open. Tools, video, protocols and testing are still open. Remaining topic groups: ${C.filter(g=>!w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length}.

Internal checklist: ${P.accepted}/${P.total} (${P.percent}%), with content ${P.content.done}/${P.content.total}, features ${P.features.done}/${P.features.total}, release ${P.release.done}/${P.release.total}. ${D.lessons.length} lessons; ${C.length} topic groups. These equal-weight gates are not an estimate of time, all possible engineering knowledge or learner mastery. Never render these counters in the learner interface.`;
const evidence=`${n.passed}/${n.checks.length} host checks;13/13 portable C++ programs compiled/run with host GCC and shipped Clang/Wasm;${passed}/${tests} integrated Node tests;${routes.renderedViews} VM route/depth render checks. Original example/source pairs match. Source hashes bind the supplied native/ROS/simulator source and instructions to the host evidence.

Executed: manifest-schema rejection cases, quantization/saturation/rounding, optical coordinate transforms, URDF rotation/tree math, CSV replay gap/clock-epoch checks, bounded frame matching/overflow/reset, repeatable seeded noise, Python syntax and XML parsing, and SDF inertia math. Interactive controls are exercised through their actual input callbacks. Thirteen code programs cover bandwidth, lifetime/bottleneck, identity, quantization, memory traffic, SRAM tiles, queues, transforms, QoS, replay, integration error, sensor matching and latency.

Supplied and source-reviewed, but NOT runtime-validated: ROS 2 Jazzy C++ ament package with synthetic image pub/sub, enable service, launch and URDF; Gazebo Harmonic SDF/clock bridge instructions; CARLA0.9.15 client with bounded exact-frame matching and cleanup; board manifests and deployment workflows. This host has no ROS/Gazebo/CARLA/Isaac or board SDK runtime, so ROS C++ compilation, middleware communication, engine execution, model conversion and physical board/camera/accelerator/thermal operation remain unexecuted. Public Qualcomm identity and Renesas HyCo lifecycle were checked against official sources; the user's physical board revision is still unknown.

Earlier Linux teaching evidence remains valid with its explicit limits: the kernel module was not built/loaded and strace was blocked by ptrace policy. Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred by the user's delivery policy. No target safety certification, hosting or publication is claimed.`;
const order=['tools','gpu','video','protocols','testing'];
const next='Start with Tools, Python & data: TOOL-01 (compiler/build/sysroot workflow), then TOOL-02 (debugger/ELF/core-dump workflow), then PY-01–03 and DATA-01–03. Finish all26 tools/equipment groups, then GPU/graphics24 → video/GStreamer10 → networks/protocols14 → testing/V&V19. Boards and ROS/simulation teaching scopes are complete; link them into subsequent tool/GPU/video lessons rather than rewriting them. Resolve four feature and twelve final-release items at the final integration milestone. The exact remaining93 IDs, scope and verification goals are in ANTIGRAVITY_START_HERE.md.';
const policy='Use project/FAST_DELIVERY.md. Preserve the current static website, stable topic/lesson IDs, fieldwork.v1 state, bundled compiler and Aditya Kumar Sharma attribution. Continue in connected batches without requesting confirmation. Keep technical limits but no build percentages, gates, audit banners or delivery notes in learner pages. No publication or real-board modification is authorized. Preserve the234-topic/968-gate baseline and record genuine scope changes instead of silently removing requirements.';
const ledger=['| ID | Subject | Scope | Lesson IDs | Content gates |','|---|---|---|---|---:|',...C.map(g=>`| ${g.id} | ${g.subject} | ${g.scope.replaceAll('|','/')} | ${g.lessons.join(', ')||'None'} | ${w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length}/4 |`)].join('\n');
write('PROJECT_STATUS.md',`# Fieldwork — authoritative project status\n\n${scope}\n\n## Subject inventory\n\n${table}\n\n## Current evidence and limits\n\n${evidence}\n\n## Continue\n\n${next}\n\n[Antigravity start guide](ANTIGRAVITY_START_HERE.md) · [Current audit](project/review/AUDIT.md)\n\n${policy}\n\n## Complete scope ledger\n\n${ledger}\n`);
write('project/review/AUDIT.md',`# Current embedded boards and ROS/simulation teaching-scope audit\n\n${scope}\n\n## Current verification\n\n${evidence}\n\nSources: project/platforms-robotics/SOURCES.md. Evidence: project/platforms-robotics/native-results.json, build-log.txt, wasm-check.txt, node-tests.txt, ui-route-check.json; project/platforms-robotics-fixtures.json; project/platforms-robotics-compiler-results.json. ROS C++ and engine/board paths are explicitly source-reviewed only.\n\nEarlier foundations evidence remains in project/linux-foundations/; its old14/21 snapshot is historical. UI cleanup remains in project/ui-cleanup/. Old snapshots do not override PROJECT_STATUS.md.\n\n${next}\n`);
write('project/platforms-robotics/AUDIT.md',read('project/review/AUDIT.md'));
write('project/PROGRESS.md',`# Current internal progress\n\n${scope}\n\nSee [PROJECT_STATUS.md](../PROJECT_STATUS.md) for exact coverage and evidence boundaries.\n`);
write('project/SUBJECT_STATUS.md',`# Subject status\n\n${table}\n\nTeaching scope is separate from device validation. See [Antigravity handover](../ANTIGRAVITY_START_HERE.md).\n`);
write('project/NEXT_STEPS.md',`# Continue from this checkpoint\n\n${next}\n\n${policy}\n`);
write('project/progress-snapshot.json',JSON.stringify({baseline:w.STUDIO_PROGRESS.baseline,summary:P,accepted:w.STUDIO_PROGRESS.accepted,features:w.STUDIO_PROGRESS.features,release:w.STUDIO_PROGRESS.release,subjects:S.map(s=>({id:s.id,lessons:D.lessons.filter(l=>l.subject===s.id).length,accepted:count(s.id),total:C.filter(g=>g.subject===s.id).length})),linux:w.STUDIO_LINUX_REVIEW,platforms:w.STUDIO_PLATFORM_REVIEW,deliveryPolicy:'project/FAST_DELIVERY.md',handover:'ANTIGRAVITY_START_HERE.md'},null,2)+'\n');
const handover=`# Antigravity — start here

Open this extracted **Fieldwork_Engineering_Studio** folder as your project. Continue this exact website; do not scaffold a replacement. This guide is self-contained and takes precedence over historical checkpoint notes. The user wants the remaining subjects completed with clear explanations, meaningful code and visuals, then one final integrated website.

## 1. Copy this instruction into Antigravity

> Read ANTIGRAVITY_START_HERE.md, PROJECT_STATUS.md and project/FAST_DELIVERY.md. Continue the existing Fieldwork Engineering Studio website from the verified checkpoint. Start with TOOL-01 and TOOL-02, then PY-01–03 and DATA-01–03, preserving the full fourteen-subject scope and exact remaining ledger below. Work in connected batches without waiting for confirmation. Each topic needs simple intuition with analogy limits, concise revision plus deeper mechanism, useful editable code with actual output, interactive visual, worked exercise, failure cases, interview cards and primary references. Preserve the clean learner UI: no project percentages, acceptance gates, audit banners or delivery notes. Keep implementation tracking only in Markdown/project data. Do not fabricate execution or hardware evidence. Maintain learner data, stable links, compiler assets and author attribution. Finish with a complete ZIP; do not publish automatically.

## 2. What is complete, and what that means

${scope}

${table}

${evidence}

The user asked for a durable open learning resource, not a dated course calendar. Avoid milestone dates in learner pages. Retain the original breadth: embedded C++, deep C++/DSA, math, CPU/Arm/Linux, AI/DL/CV/perception, sensors/ISP, GPU compute/graphics, boards, middleware, protocols, simulation, testing and system design. The exact existing scope is in assets/coverage.js. Earlier reference PDFs are inspiration only; do not copy book text or assume the PDFs are in this ZIP.

## 3. First concrete batch

1. Inspect existing TOOL-01 and TOOL-02 scopes below and reuse build-targets, template-forward and Linux toolchain/diagnostics lessons by link. Add tool-specific workflows rather than duplicating explanations.
2. TOOL-01: provide a minimal multi-target CMake project, debug/release presets or documented commands, compiler diagnostics and a host-versus-target/sysroot comparison. Actually configure/build/run it when the tools exist. Record compiler/CMake versions and any unavailable cross target.
3. TOOL-02: add a controlled crashing native program, symbolic backtrace/core workflow and ELF inspection. Explain debug symbols, optimization/inlining and stripped binaries. Do not present a narrated stack as debugger output.
4. Integrate these lessons, a useful interactive build/dependency or symbol-resolution model, revision cards and exercises. Add acceptance records only for the declared scope that has evidence.
5. Continue PY-01–03 (engineering Python/NumPy/automation) and DATA-01–03 (datasets, small cloud, services). Reuse AI fixture conventions and existing Bash lessons. Real cloud operations require an actual configured account; use explicit local substitutes where appropriate.
6. Finish all remaining DEV/TOOL groups, then follow the subject order in section4. Some vendor, licensed and bench tools will need documented alternatives and clearly unexecuted device steps.

## 4. Execution order through the final package

| Order | Subject | Start and finish condition |
|---:|---|---|
| 1 | Tools, Python & data | TOOL-01/02 first; all26 mapped groups covered with practical workflows |
| 2 | GPU computing & graphics | Extend the2 existing lessons; all24 groups, including CUDA/OpenCL/OpenGL/GLES/Vulkan |
| 3 | Video & GStreamer | All10 groups; connect negotiated formats, buffers and timestamps to the Linux/V4L2 lessons |
| 4 | Networks & protocols | All14 groups; packet/transaction framing, timing, errors and real engineering use cases |
| 5 | Testing & validation | All19 groups; retain V&V/IV&V, safety, UDS and licensed-tool distinctions |
| 6 | Integration and release | Close remaining feature/release checks with evidence, then create one final ZIP |

The completed board lessons use Jetson AGX Orin, Qualcomm **Dragonwing IQ-9075 EVK** (the authoritative public name corresponding to the request) and Renesas R-Car V4H/White Hawk. Actual module/carrier revisions still require physical evidence. Renesas's older DNN Compiler page is discontinued and points to **HyCo**; keep the exact version/support/license requirements. Board access, driver imports, accelerator availability and SDK compatibility are not implied by host models. Keep LLM/GenAI concise relative to CNN/ViT, perception and optimization priorities.

## 5. How this codebase fits together

| Path | Role / editing rule |
|---|---|
| index.html | Classic deferred local scripts; add lesson scripts before curriculum.js, acceptance data after it and before progress.js, labs before app.js |
| assets/coverage.js | Fixed234 topic IDs, scopes and verification goals |
| assets/curriculum.js | Subject/topic/lesson mapping; preserve stable identities |
| assets/content-*.js | Lesson data: quick, understand, deep, prerequisites, code/file, quiz, cards, sources, scenarios |
| assets/app.js | Subject→topic→lesson navigation, reading levels, code editor, notes and routing; new labs need panel dispatch and updateAll integration |
| assets/*-labs.js | Standalone panels/pure models; use a distinct data-* namespace and accessible numeric/text outputs |
| assets/styles.css | Existing responsive day/night styling; reuse panel, controls and table classes |
| assets/compiler-*.js | Bundled real Clang/Wasm compiler; preserve payload and worker limits |
| examples/ | Each lesson/scenario source must exactly match its downloaded file |
| native/ | Host/device companion exercises with clear requirements and execution boundaries |
| project/*/build.py | Authoring generators for batches; update generator and generated content together |
| assets/progress.js and content-*-status.js | Internal acceptance metadata; never display these counters in learner UI |
| project/review/load.cjs | Loads current content/mappings and checks source/example equality |
| project/review/write_report.cjs | Current report entry point → project/platforms-robotics/report.cjs; adapt to new batches |
| tests/ | Focused logic/fixture checks plus existing cheap regressions |
| PROJECT_STATUS.md | Authoritative internal subject/topic status |

Newest example batch: project/platforms-robotics/build.py + boards.pyfrag + robotics.pyfrag → assets/content-platforms-robotics.js +13 examples + project/platforms-robotics-fixtures.json. Native runner: native/platforms-robotics/verify.py. Interactive models: assets/platform-labs.js. Acceptance: project/platforms-robotics/accept.cjs → assets/content-platforms-status.js. The original Linux batch remains in project/linux-embedded/. Follow these patterns, but do not import generators in a way that reruns unrelated experiments.

For a new subject, connect its review array to the internal progress aggregator in assets/progress.js; add it to the report generator. Do not add the old topicReview or progressPage UI back. Current lesson code runs C++17/20 with exceptions/native threads/syscalls/GPU APIs unavailable in the browser. Offer runnable host companions for those features. Explain visual models separately from arbitrary edited code execution.

## 6. Delivery and quality rules

- Keep navigation predictable; short Quick recall and substantive deeper explanations. Use familiar analogies with their limits. Include units, assumptions, a worked numerical/code case, a meaningful modification and expected reasoning.
- A lab must teach a changing relationship. Do not replace interactive behavior with a decorative diagram or fabricated compiler output. Every visual needs readable labels and a text interpretation.
- Do not label a heading, source listing or passed host simulation as target hardware validation. The supplied kernel module remains unbuilt/unloaded until there is real evidence. Explicitly separate source review, host execution, browser execution and device execution.
- Preserve fieldwork.v1 storage schema, read markers, notes, revision ratings, saved editor content, language standard choices and author credit. Old #/progress links resolve to the study desk.
- Do not add project counters, build banners or review status to home/subjects/topics/lessons/paths/search/preferences/guide. Learner read progress and technical limitations are useful and stay.
- No account/API key is required to read the site. Keep core content and assets local. Treat C++ compilation separately from a real Linux/GPU runtime. Do not promise direct-file behavior has been tested where it has not.
- Follow focused checks: compile/run changed examples, verify numerical boundaries and new controls, then run cheap regressions when shared code changes. Reuse valid old evidence. Broad browser/mobile/theme/accessibility/release and offline checks remain explicitly deferred until the final integration milestone.
- Do not delete Testing/V&V to speed up development. Safety standards, vendor-specific claims and current APIs need primary-source verification. Avoid reproducing copyrighted books or licensed tool manuals.
- Do not deploy, flash hardware, spend cloud resources or send communications as part of this handover. The task is to finish code/content and deliver the ZIP.

## 7. Commands and known environment limits

Run from the project root:

\x60\x60\x60bash
npm test
node project/review/load.cjs
node project/ui-cleanup/check.cjs
# Only when changing this native/content batch:
python3 native/platforms-robotics/verify.py
python3 project/platforms-robotics/build.py
node tests/cpp-compiler.test.cjs platforms-robotics
# After evidence passes and acceptance metadata is updated:
node project/platforms-robotics/accept.cjs
node project/review/write_report.cjs
\x60\x60\x60

The current delivered host was x86_64 Linux with GCC, Python and Node; ROS, CMake, Gazebo, CARLA, Isaac and board runtimes were absent. Earlier Linux evidence recorded missing kernel build headers and ptrace blocking strace. Do not carry these host limitations over as assumptions about the user's machine; inspect the new environment. A Mac can run portable code, but Linux kernel/Bash/driver behavior may need a Linux VM. No actual Jetson/Qualcomm/Renesas/ROS simulator was used for this batch.

Adding lessons changes count assertions in tests/curriculum.test.cjs and some subject suites, plus project/ui-cleanup/check.cjs. Update expected totals from data, not to conceal failures. Register new compiler fixture suites in both suite-selection lists of tests/cpp-compiler.test.cjs. Save actual logs, preserve source hashes and run the report generator only after it points to current evidence. Do not rerun old native suites merely to regenerate prose.

## 8. Final acceptance and ZIP

Finish the exact remaining ledger below. Keep personal notes/private PDFs outside any public-hosting package. Resolve remaining working-feature items and all final-release items from assets/progress.js with evidence at the final milestone; deferred checks are not passed checks. Check navigation/search, code and source links, learner-state import/export, day/night/phone layouts, keyboard/accessibility, compiler failure/stop paths, legal notices and supported hosting/direct-file behavior. Record browser/runtime/version and unresolved limitations honestly.

Remaining feature checks (from current internal metadata):

${w.STUDIO_PROGRESS.features.filter(x=>!x.done).map(x=>'- '+x.title+': '+x.evidence).join('\n')}

Final release checks (all remain open):

${w.STUDIO_PROGRESS.release.map(x=>'- '+x.title).join('\n')}

ZIP one top-level Fieldwork_Engineering_Studio/ folder with index.html, all local assets including compiler payload, examples, native companions, license/notices, trackers and this handover. Exclude caches, node_modules, temporary binaries, .git and duplicate dist trees. Verify ZIP CRC and extracted-file equality. Deliver the complete integrated ZIP with a short list of newly completed scopes and remaining limits. Keep this file updated so another assistant can resume without the chat.

## 9. Exact remaining topic ledger

These are all unaccepted groups, including GPU groups with existing partial lessons. Each row retains the original full scope and verification target; nothing was removed to make completion look faster.

${order.map(id=>{const sub=S.find(s=>s.id===id);return '### '+sub.title+'\n\n| ID | Scope to finish | Verification goal | Existing lessons |\n|---|---|---|---|\n'+C.filter(g=>g.subject===id&&!w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).map(g=>'| '+g.id+' | '+g.scope.replaceAll('|','/')+' | '+g.verification.replaceAll('|','/')+' | '+(g.lessons.join(', ')||'None')+' |').join('\n');}).join('\n\n')}
`;
write('ANTIGRAVITY_START_HERE.md',handover);
for(const file of ['CONTINUE_PROJECT.md','Fieldwork_Complete_Project_Handoff.md']){let t=read(file);const a=t.indexOf('## 2.'),b=t.indexOf('## 3.',a);if(a<0||b<0)throw Error('Missing handoff markers');t=t.slice(0,a)+'## 2. Current verified status and continuation\n\nRead **ANTIGRAVITY_START_HERE.md first** for the latest precise continuation contract. Historical sections below do not override it.\n\n'+scope+'\n\n'+table+'\n\n'+next+'\n\n'+evidence+'\n\n'+t.slice(b);write(file,t);}
let fast=read('project/FAST_DELIVERY.md');fast=fast.replace(/## Execution order[\s\S]*?## Completion labels/,'## Execution order\n\n'+next+'\n\n## Completion labels');write('project/FAST_DELIVERY.md',fast);
let readme=read('README.md');readme=readme.replace(/^\*\*(?:C\+\+|Seven teaching subjects|Nine teaching subjects)[^\n]+/m,`**Nine teaching subjects complete, including Embedded Boards6/6 and ROS & Simulation7/7.** ${D.lessons.length} lessons. [Continue in Antigravity](ANTIGRAVITY_START_HERE.md) · [Internal tracker](PROJECT_STATUS.md).`);if(!readme.includes('ANTIGRAVITY_START_HERE.md'))readme+='\nContinue development: [Antigravity start guide](ANTIGRAVITY_START_HERE.md).\n';write('README.md',readme);
console.log(JSON.stringify({lessons:D.lessons.length,boards:count('boards'),robotics:count('robotics'),native:n.passed,wasm:wasm.passed,tests:passed,remainingGroups:C.filter(g=>!w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length,summary:P},null,2));
