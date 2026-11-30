# Video10/10 teaching-scope audit

**Video & GStreamer:10/10 declared teaching groups complete, GST-01–10.** This delivery adds ten integrated lessons, ten interactive labs, ten editable C++ models with observed output, worked exercises, interview cards, native C++ pipeline companions, an original local video and a compiled/tested custom transform plugin.

**Twelve subjects have completed teaching scope:** C++34/34, Linux21/21, mathematics6/6, camera14/14, CV13/13, AI36/36, GPU24/24, boards6/6, ROS7/7, tools26/26, system design4/4 and Video10/10. Remaining curriculum: Networks/protocols14 and Testing/V&V19 — **33 groups**. Teaching acceptance is separate from hardware, SDK and whole-product release validation.

Internal baseline remains234 groups/968 gates: **820/968 (84.7%)**, content804/936, features16/20, release0/12. 245 lessons and201 accepted groups. These equal-weight counters are not time estimates or learner mastery; keep them out of the learner UI.

## Evidence and limits

**10/10 new portable C++ programs pass host GCC and shipped Clang/Wasm. 95 focused checks pass across the two native batches:90 actual C++ GStreamer API checks,3 media checks and2 tool checks. 250/250 integrated Node tests and1240 VM route/depth checks pass.** All example/source identities, native source hashes, prerequisites and ten interactive listeners are checked.

Runtime: GStreamer1.26.2, Linux x86_64, c++ (Debian 14.2.0-19) 14.2.0. Matching Debian development files were extracted into an isolated temporary SDK and linked to installed runtime libraries; no system packages/drivers or board software were changed. Headers, third-party libraries and native binaries are not bundled.

GST-01–05: actual object/child finalization, static/request/sometimes pads, current sample caps, RGBA→GRAY8 conversion and pixel mapping, a real not-negotiated streaming error, non-live preroll/pause/resume/EOS/NULL, synthetic live NO_PREROLL, main-loop bus/watchdog, buffer copy-on-write, reference metadata, finite-pool exhaustion/reuse, allocation-query proposal and GstSegment/clock/latency/QoS-field checks. First-stage sample PTS/duration and the original30-frame,2-second,160×96 VP8/WebM clip are verified. A populated allocation query does not prove an upstream producer adopted it; a constructed QoS event is not evidence of a physical late-frame drop.

GST-06–10: actual bounded tee/queue branches preserve40 frames without leaking and discard some old waiting frames with downstream leaking while the fast branch retains40; an actual probe drops odd offsets. Wrapped padded GRAY8 buffers preserve stride, PTS and final-release behavior through appsrc/appsink. The host identifies its memory as system memory and reports factory availability without claiming hardware execution. A real shared fieldworkbias plugin is built/loaded/inspected and checked for saturating pixel output, padding, timestamps, property boundaries, rejected RGB caps and undersized-input error. Actual DOT graphs are retained. Software VP8/RTP baseline replay decodes8 frames; controlled reorder plus one dropped keyframe packet decodes7 with one lost-packet statistic. This is in-process RTP, not UDP/RTSP network validation.

**Instrumentation limitation:** latency and leaks enabled together timed out during both a full-suite attempt and a minimal three-frame pipeline. The uninstrumented native suite passes. tracer-attempt.json preserves this limitation; no completed tracer interval or leak-free result is claimed. The OpenCV adapter is supplied as source-reviewed code, not a compiled/executed OpenCV result.

Not executed: physical camera/GPU/vendor allocator/DMA-BUF/hardware-codec paths, capture-to-display latency, real UDP/RTSP transport, production hot-swapping/stress and complete tracer validation. Prior GPU evidence and its physical-CUDA/Vulkan limits remain intact. Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred as requested; VM checks are not visual-browser/offline certification. No publication, board flashing or cloud spend occurred.

Evidence: project/video-foundations/ and project/video-closure/ native-results.json, native source/output/build logs, compiler fixtures/results, acceptance.json, SOURCES.md; current final Node and VM checks are in project/video-closure/. The clip/media probe are in video-foundations/; custom plugin inspection, DOT and tracer timeout evidence are in video-closure/. Historical snapshots do not override PROJECT_STATUS.md.

## Next

Next: Networks & protocols NET-01–14, then Testing & validation VFY-01–19. Preserve the12 completed teaching subjects, all14 subject headings and234 stable topic IDs. After those33 remaining groups, complete four feature items and twelve release checks with actual evidence. Direct-file/offline checks remain deferred until explicitly resumed.
