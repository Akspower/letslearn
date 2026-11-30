# Current embedded Linux teaching-scope audit

Linux/OS/architecture now has **21/21 declared teaching topic groups**, across 21 lessons. The seven new groups are SYSX-12–18: boot, image builds, drivers/UAPI, kernel concurrency, DMA, V4L2 and diagnostics. This is teaching-scope completion, not target-board or kernel-module certification.

Preserved completed teaching subjects: C++/algorithms34/34, AI/ML/DL36/36, CV/perception13/13, mathematics6/6, cameras/sensors/ISP14/14 and System Design4/4. **Seven of fourteen subject scopes are complete.** GPU has two existing lessons but its24 topic groups remain open. The other six subjects have no lessons yet.

Internal checklist: 528/968 (54.5%), with content 512/936, features 16/20, release 0/12. 172 lessons; 234 topic groups. These equal-weight gates are not an estimate of time, completeness of all possible engineering knowledge or learner mastery. Never render these counters in the learner interface.

## Current verification

48/48 host assertions, including a shared UAPI validator exercised on4,103 inputs;7/7 portable C++ programs compiled/run with host GCC and shipped Clang/Wasm;178/178 integrated Node tests;948 VM route/depth render checks. Original example/source pairs match. Source hashes bind the current native C/Python files to the evidence.

Executed: deterministic rootfs-shaped archives, real host worker teardown under controlled activity, C ABI/layout and value validation, actual ENOENT I/O probe, synthetic UYVY payload/sequence/lease/timeout replay. The device client was compiled but not run. strace was attempted but ptrace permission was denied; no syscall trace is counted.

Not executed: kernel module build/load (no matching build tree), actual board boot, full Yocto/Buildroot image build, camera V4L2 ioctls, device DMA/fences, perf/ftrace/eBPF and kernel sanitizers. Those are explicit optional hardware/VM follow-ups. The published HiKey960 boot log was read and annotated, not fabricated as local output. Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred by the delivery policy.

Sources: project/linux-embedded/SOURCES.md. Evidence: project/linux-embedded/native-results.json, build-log.txt, wasm-check.txt, node-tests.txt, ui-route-check.json; project/linux-embedded-fixtures.json; project/linux-embedded-compiler-results.json. Original kernel module is explicitly source-reviewed only.

Earlier foundations evidence remains in project/linux-foundations/; its old14/21 snapshot is historical. UI cleanup remains in project/ui-cleanup/. Old snapshots do not override PROJECT_STATUS.md.

Start with Tools, Python & data: TOOL-01 (compiler/build/sysroot workflow), then TOOL-02 (debugger/ELF/core-dump workflow), then PY-01–03 and DATA-01–03. Finish the remaining tools/equipment topics, then GPU/graphics → video/GStreamer → networks/protocols → embedded boards → ROS/simulation → testing/V&V. Reuse existing C++/Linux/AI examples through links; do not re-author completed fundamentals. The exact remaining IDs, scope and verification goals are in ANTIGRAVITY_START_HERE.md.
