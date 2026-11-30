// Authoritative current reporting; project counters are never rendered in study UI.
const fs=require('fs'),path=require('path'),{root,load}=require('../review/load.cjs'),w=load(),D=w.STUDIO_DATA,C=w.STUDIO_COVERAGE,S=w.STUDIO_SUBJECTS,P=w.STUDIO_PROGRESS.summary();
const read=p=>fs.readFileSync(path.join(root,p),'utf8'),write=(p,s)=>fs.writeFileSync(path.join(root,p),s),json=p=>JSON.parse(read(p));
const n=json('project/video-closure/native-results.json'),first=json('project/video-foundations/native-results.json'),a=json('project/video-foundations-compiler-results.json'),b=json('project/video-closure-compiler-results.json'),log=read('project/video-closure/node-tests.txt'),routes=json('project/video-closure/ui-route-check.json');
const tests=Number(log.match(/tests (\d+)/)[1]),passed=Number(log.match(/pass (\d+)/)[1]);if(tests!==passed||a.passed!==5||b.passed!==5||first.passed!==58||n.passed!==37)throw Error('Current evidence incomplete');
const count=id=>C.filter(g=>g.subject===id&&w.STUDIO_PROGRESS.gates(g.id).every(Boolean)).length,remaining=C.filter(g=>!w.STUDIO_PROGRESS.gates(g.id).every(Boolean));
if(count('video')!==10||count('gpu')!==24||D.lessons.length!==245||remaining.length!==33)throw Error('Unexpected inventory');
const table=['| Subject | Lessons | Teaching groups complete / planned | Remaining |','|---|---:|---:|---:|',...S.map(s=>{const total=C.filter(g=>g.subject===s.id).length;return `| ${s.title} | ${D.lessons.filter(l=>l.subject===s.id).length} | ${count(s.id)}/${total} | ${total-count(s.id)} |`;})].join('\n');
const scope=`**Video & GStreamer:10/10 declared teaching groups complete, GST-01–10.** This delivery adds ten integrated lessons, ten interactive labs, ten editable C++ models with observed output, worked exercises, interview cards, native C++ pipeline companions, an original local video and a compiled/tested custom transform plugin.

**Twelve subjects have completed teaching scope:** C++34/34, Linux21/21, mathematics6/6, camera14/14, CV13/13, AI36/36, GPU24/24, boards6/6, ROS7/7, tools26/26, system design4/4 and Video10/10. Remaining curriculum: Networks/protocols14 and Testing/V&V19 — **33 groups**. Teaching acceptance is separate from hardware, SDK and whole-product release validation.

Internal baseline remains234 groups/968 gates: **${P.accepted}/${P.total} (${P.percent}%)**, content${P.content.done}/${P.content.total}, features${P.features.done}/${P.features.total}, release${P.release.done}/${P.release.total}. ${D.lessons.length} lessons and${P.checkedGroups} accepted groups. These equal-weight counters are not time estimates or learner mastery; keep them out of the learner UI.`;
const evidence=`**10/10 new portable C++ programs pass host GCC and shipped Clang/Wasm. 95 focused checks pass across the two native batches:90 actual C++ GStreamer API checks,3 media checks and2 tool checks. ${passed}/${tests} integrated Node tests and${routes.renderedViews} VM route/depth checks pass.** All example/source identities, native source hashes, prerequisites and ten interactive listeners are checked.

Runtime: GStreamer1.26.2, Linux x86_64, ${n.environment.compiler}. Matching Debian development files were extracted into an isolated temporary SDK and linked to installed runtime libraries; no system packages/drivers or board software were changed. Headers, third-party libraries and native binaries are not bundled.

GST-01–05: actual object/child finalization, static/request/sometimes pads, current sample caps, RGBA→GRAY8 conversion and pixel mapping, a real not-negotiated streaming error, non-live preroll/pause/resume/EOS/NULL, synthetic live NO_PREROLL, main-loop bus/watchdog, buffer copy-on-write, reference metadata, finite-pool exhaustion/reuse, allocation-query proposal and GstSegment/clock/latency/QoS-field checks. First-stage sample PTS/duration and the original30-frame,2-second,160×96 VP8/WebM clip are verified. A populated allocation query does not prove an upstream producer adopted it; a constructed QoS event is not evidence of a physical late-frame drop.

GST-06–10: actual bounded tee/queue branches preserve40 frames without leaking and discard some old waiting frames with downstream leaking while the fast branch retains40; an actual probe drops odd offsets. Wrapped padded GRAY8 buffers preserve stride, PTS and final-release behavior through appsrc/appsink. The host identifies its memory as system memory and reports factory availability without claiming hardware execution. A real shared fieldworkbias plugin is built/loaded/inspected and checked for saturating pixel output, padding, timestamps, property boundaries, rejected RGB caps and undersized-input error. Actual DOT graphs are retained. Software VP8/RTP baseline replay decodes8 frames; controlled reorder plus one dropped keyframe packet decodes7 with one lost-packet statistic. This is in-process RTP, not UDP/RTSP network validation.

**Instrumentation limitation:** latency and leaks enabled together timed out during both a full-suite attempt and a minimal three-frame pipeline. The uninstrumented native suite passes. tracer-attempt.json preserves this limitation; no completed tracer interval or leak-free result is claimed. The OpenCV adapter is supplied as source-reviewed code, not a compiled/executed OpenCV result.

Not executed: physical camera/GPU/vendor allocator/DMA-BUF/hardware-codec paths, capture-to-display latency, real UDP/RTSP transport, production hot-swapping/stress and complete tracer validation. Prior GPU evidence and its physical-CUDA/Vulkan limits remain intact. Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred as requested; VM checks are not visual-browser/offline certification. No publication, board flashing or cloud spend occurred.`;
const next='Next: Networks & protocols NET-01–14, then Testing & validation VFY-01–19. Preserve the12 completed teaching subjects, all14 subject headings and234 stable topic IDs. After those33 remaining groups, complete four feature items and twelve release checks with actual evidence. Direct-file/offline checks remain deferred until explicitly resumed.';
const policy='Preserve the existing static site, lesson links, fieldwork.v1 learner state, bundled Clang/Wasm compiler and Aditya Kumar Sharma attribution. Work in connected batches without confirmation pauses. Keep project percentages/gates/audit banners out of learner-facing pages. Each topic needs simple intuition and analogy limits, concise revision plus substantive mechanisms, units/assumptions, meaningful code with actual output, changing visuals, worked exercises, failures, interview reasoning and primary references. Distinguish portable models, actual host/API execution and physical target evidence. Never fabricate execution or silently delete scope. No automatic publication, flashing or cloud spend.';
const ledger=['| ID | Subject | Scope | Lesson IDs | Content gates |','|---|---|---|---|---:|',...C.map(g=>`| ${g.id} | ${g.subject} | ${g.scope.replaceAll('|','/')} | ${g.lessons.join(', ')||'None'} | ${w.STUDIO_PROGRESS.gates(g.id).filter(Boolean).length}/4 |`)].join('\n');
const remainingLedger=['protocols','testing'].map(id=>'### '+S.find(s=>s.id===id).title+'\n\n| ID | Scope to finish | Verification goal | Existing lessons |\n|---|---|---|---|\n'+remaining.filter(g=>g.subject===id).map(g=>'| '+g.id+' | '+g.scope.replaceAll('|','/')+' | '+g.verification.replaceAll('|','/')+' | '+(g.lessons.join(', ')||'None')+' |').join('\n')).join('\n\n');
write('PROJECT_STATUS.md',`# Fieldwork — authoritative project status\n\n${scope}\n\n## Subject inventory\n\n${table}\n\n## Evidence and limits\n\n${evidence}\n\n## Continue\n\n${next}\n\n${policy}\n\n[Antigravity guide](ANTIGRAVITY_START_HERE.md) · [Current audit](project/review/AUDIT.md)\n\n## Complete scope ledger\n\n${ledger}\n`);
const audit=`# Video10/10 teaching-scope audit\n\n${scope}\n\n## Evidence and limits\n\n${evidence}\n\nEvidence: project/video-foundations/ and project/video-closure/ native-results.json, native source/output/build logs, compiler fixtures/results, acceptance.json, SOURCES.md; current final Node and VM checks are in project/video-closure/. The clip/media probe are in video-foundations/; custom plugin inspection, DOT and tracer timeout evidence are in video-closure/. Historical snapshots do not override PROJECT_STATUS.md.\n\n## Next\n\n${next}\n`;
write('project/review/AUDIT.md',audit);write('project/video-closure/AUDIT.md',audit);write('project/video-foundations/AUDIT.md',`# Foundations GST-01–05 within completed Video10/10\n\n${scope}\n\n${evidence}\n\nSee ../video-closure/AUDIT.md for the final integrated checkpoint.\n`);
write('project/PROGRESS.md',`# Current internal progress\n\n${scope}\n\nSee [PROJECT_STATUS.md](../PROJECT_STATUS.md).\n`);write('project/SUBJECT_STATUS.md',`# Subject status\n\n${table}\n\nTeaching scope is separate from hardware and release validation.\n`);write('project/NEXT_STEPS.md',`# Continue from this checkpoint\n\n${next}\n\n${policy}\n`);
write('project/progress-snapshot.json',JSON.stringify({baseline:w.STUDIO_PROGRESS.baseline,summary:P,accepted:w.STUDIO_PROGRESS.accepted,features:w.STUDIO_PROGRESS.features,release:w.STUDIO_PROGRESS.release,subjects:S.map(s=>({id:s.id,lessons:D.lessons.filter(l=>l.subject===s.id).length,accepted:count(s.id),total:C.filter(g=>g.subject===s.id).length})),linux:w.STUDIO_LINUX_REVIEW,platforms:w.STUDIO_PLATFORM_REVIEW,tools:w.STUDIO_TOOLS_REVIEW,gpu:w.STUDIO_GPU_REVIEW,video:w.STUDIO_VIDEO_REVIEW,deliveryPolicy:'project/FAST_DELIVERY.md',handover:'ANTIGRAVITY_START_HERE.md'},null,2)+'\n');
const features=w.STUDIO_PROGRESS.features.filter(x=>!x.done).map(x=>'- '+x.title+': '+x.evidence).join('\n'),release=w.STUDIO_PROGRESS.release.map(x=>'- '+x.title).join('\n');
const handover=`# Antigravity — start here

Open the extracted **Fieldwork_Engineering_Studio** folder. Continue this exact website; do not scaffold a replacement. This guide and PROJECT_STATUS.md override historical checkpoint narratives.

## 1. Copy into Antigravity

> Read ANTIGRAVITY_START_HERE.md, PROJECT_STATUS.md and project/FAST_DELIVERY.md. Video & GStreamer is10/10 for teaching scope, joining GPU24/24 and ten other completed subjects in the full inventory below. Start Networks & protocols NET-01–14, then Testing & validation VFY-01–19. Follow the exact remaining ledger. Preserve all245 lessons, stable IDs, author attribution, learner state and the local compiler. Work in connected batches without confirmation pauses. Provide simple intuition, short revision, deep mechanisms, meaningful code with actual output, changing visuals, worked exercises, failure cases, interview reasoning and primary sources. Keep project counters out of the study UI. Separate actual host/API execution from hardware/SDK claims; retain the Video tracer timeout and source-only OpenCV limits. Update this handover and deliver the whole ZIP. Do not publish automatically.

## 2. Completed scope

${scope}

${table}

## 3. Current evidence and limits

${evidence}

The combined Video delivery has95 passing focused checks, not a claim that every target experiment passed. The timeout is retained as uncompleted instrumentation. Physical board/camera, vendor codec and zero-copy work need target evidence. Prior GPU shader compilation is distinct from its failed Vulkan instance creation; physical CUDA execution remains unverified here.

## 4. Next connected subject

${next}

Read every NET scope in assets/coverage.js before authoring. Connect framing/addressing, reliability, timing, host/network byte order and error handling to camera/perception telemetry and embedded links. Include practical C++/Linux/socket or simulated-wire examples as appropriate; name actual execution boundaries. Protocol diagrams should explain bytes/events/time rather than decorate headings. Keep MQTT/FastAPI/WebSocket integration relevant but subordinate to the user's embedded C++/perception priorities.

| Order | Subject | Finish condition |
|---:|---|---|
| 1 | Networks & protocols | All14 declared NET groups, concrete framing/timing/error examples |
| 2 | Testing & validation | All19 VFY groups, retaining V&V/IV&V, UDS, safety and licensed-tool distinctions |
| 3 | Final integration | Four feature items and twelve release checks, each backed by actual evidence |

Do not delete the Testing educational subject to speed up development. The faster-delivery policy reduces redundant development checks; it does not remove essential concepts.

## 5. Codebase and latest batch

| Path | Role |
|---|---|
| index.html | Classic deferred scripts: content before curriculum, status after curriculum and before progress, labs before app |
| assets/coverage.js | Stable234 IDs, original scopes and verification goals |
| assets/curriculum.js | Subject/topic/lesson relationships |
| assets/content-*.js | quick/understand/deep, examples, cards/quizzes, prerequisites/sources and traces |
| assets/app.js | Navigation/editor/notes, labPanel dispatch, updateLab |
| assets/*-labs.js | Independent interactive models with unique globals/data attributes |
| examples/ | Exact downloadable C++ corresponding to lesson/scenario source |
| native/ | Actual host/API and target companions with explicit runtime limits |
| assets/progress.js | Internal acceptance only; do not restore project tracking UI |
| project/review/load.cjs | Inventory and source/example identity |
| project/review/write_report.cjs | Current report entry point → video-closure/report.cjs |
| PROJECT_STATUS.md | Authoritative inventory and complete scope ledger |

Authoring sources: project/video-foundations/build.py + lessons.pyfrag produce GST-01–05; project/video-closure/build.py + lessons.pyfrag produce GST-06–10. Builders embed relevant native source into deep-reading sections. Edit source before regenerating; do not rerun a stale authoring script over manual content changes.

Interactive namespaces: **StudioVideoFoundationLabs / data-vfound-*** and **StudioVideoClosureLabs / data-vclose-***. Preserve previous GPU/AI/etc. modules; workflow-labs.js belongs to AI training. Ten new controls cover ownership, caps, states, pools, timing, queue admission, image-view lifetime, hardware contracts, RTP gaps and stride-aware grayscale transforms.

STUDIO_VIDEO_REVIEW is initialized by content-video-foundations-status.js and appended by content-video-closure-status.js; progress.js aggregates it. Preserve all prior review collections and historical evidence. Do not overwrite a different subject's status while adding the next one.

Native foundations: contract_lab.cpp + verify.py + README.md, actual GStreamer C++ lifecycle/caps/memory/timing. Native closure: stream_lab.cpp, real fieldwork_bias.cpp plugin, verify.py and README.md. opencv_bridge.hpp is source-reviewed but uncompiled. The plugin is built in a temporary directory and loaded by explicit path; its binary is not shipped. The local synthetic WebM is original generated media, not camera footage. Third-party headers/libraries are not bundled.

## 6. Teaching and UI requirements

${policy}

- Keep evergreen subject → topic → lesson navigation, light/dark styling and bounded responsive text. No dated course schedule or project completion banners in learning pages.
- Preserve fieldwork.v1 read markers, notes, revision ratings, source edits and selected standards. Old #/progress bookmarks resolve to the study desk. Personal reading state is distinct from developer completion.
- Portable browser C++17/20 is not native Python, GPU/video SDK calls, threads/syscalls or arbitrary exceptions. Native deep-view source is separately labeled. Visual models do not track arbitrary edited code.
- Keep C++/CV/perception/CNN/ViT and optimization deeper than concise LLM/GenAI coverage. Include mathematical units, assumptions, failure modes and analogy limits.
- PDFs were inspiration, not text to copy or private files assumed present in this archive. Use primary references for changing hardware/API claims.
- Preserve Jetson AGX Orin, Qualcomm Dragonwing IQ-9075 EVK and Renesas R-Car V4H/White Hawk context. Module/carrier/BSP support needs actual target evidence. Renesas HyCo supersedes the discontinued compiler reference.
- Never infer zero-copy from an element name/caps string, successful compilation from source review, physical GPU results from software rendering, or leak freedom from an incomplete tracer run.

## 7. Reproduction

Run from the website root:

\x60\x60\x60bash
npm test
node project/review/load.cjs
node project/ui-cleanup/check.cjs
# Only when changing the corresponding Video batch and with its SDK:
python3 native/video-foundations/verify.py
python3 native/video-closure/verify.py
python3 project/video-foundations/build.py
python3 project/video-closure/build.py
node tests/cpp-compiler.test.cjs video-foundations
node tests/cpp-compiler.test.cjs video-closure
node project/video-foundations/accept.cjs
node project/video-closure/accept.cjs
node project/review/write_report.cjs
\x60\x60\x60

Read both native READMEs for normal pkg-config builds, required plugins, optional isolated-SDK fallback and source-only OpenCV integration. FIELDWORK_GST_TRACE=1 retries the bounded optional combined tracer experiment; the current record is a timeout, not a pass. Existing evidence may be reused for unchanged source. Do not rerun every old AI/native/compiler suite for unrelated edits.

When adding content, update deliberate totals in curriculum/subject tests and project/ui-cleanup/check.cjs from real inventory. Register new compiler suites in both arrays in tests/cpp-compiler.test.cjs. Preserve code/output/source hashes and inspect every failure. Generate reports only after focused evidence passes. The initial multiline diagnostic parser and RTP visual update issues were fixed; final Node/route logs are authoritative.

## 8. Features, release and ZIP

Working features still open:

${features}

Final release checks still open:

${release}

Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred as requested; do not mark them passed. Retain compiler assets/licenses, local source links, learner-state import/export and author credit. Keep personal notes/private PDFs out of any eventual public-hosting package.

Package one top-level Fieldwork_Engineering_Studio/ folder with index.html, assets/compiler payload, examples, native sources, original media, licenses, trackers and this guide. Exclude caches, temporary binaries/dependencies, node_modules, .git and duplicate dist. Check ZIP CRC and byte equality. Deliver the full integrated ZIP, not only new files, and do not publish automatically.

## 9. Exact remaining scope ledger

All${remaining.length} remaining groups are below; no original scope was deleted.

${remainingLedger}
`;
write('ANTIGRAVITY_START_HERE.md',handover);
for(const file of ['CONTINUE_PROJECT.md','Fieldwork_Complete_Project_Handoff.md']){let s=read(file);const start=s.indexOf('## 2.'),end=s.indexOf('## 3.',start);if(start<0||end<0)throw Error('Missing handover markers');write(file,s.slice(0,start)+'## 2. Current verified status and continuation\n\nRead ANTIGRAVITY_START_HERE.md first; it overrides historical sections below.\n\n'+scope+'\n\n'+table+'\n\n'+next+'\n\n'+evidence+'\n\n'+s.slice(end));}
write('project/FAST_DELIVERY.md',read('project/FAST_DELIVERY.md').replace(/## Execution order[\s\S]*?## Completion labels/,'## Execution order\n\n'+next+'\n\n## Completion labels'));
write('README.md',read('README.md').replace(/^\*\*Eleven teaching subjects[^\n]+/m,`**Twelve teaching subjects complete, including Video10/10 and GPU24/24.** ${D.lessons.length} lessons. [Continue in Antigravity](ANTIGRAVITY_START_HERE.md) · [Internal tracker](PROJECT_STATUS.md).`));
console.log(JSON.stringify({lessons:D.lessons.length,video:count('video'),nativeChecks:first.passed+n.passed,wasm:a.passed+b.passed,tests:passed,routes:routes.renderedViews,remainingGroups:remaining.length,summary:P},null,2));
