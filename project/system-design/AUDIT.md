# Current System Design completion audit

**C++ & algorithms: 34/34 planned topics accepted across 40 lessons. AI/ML/DL: 36/36 across 70 lessons.** Earlier evidence is retained; unrelated native experiments were not rerun.

**CV/perception: 13/13 planned topic groups accepted across 13 lessons.** Completed: CV-01–08 and PER-01–05. No planned CV/perception topic group remains empty. **Engineering mathematics: 6/6 planned topics accepted**, covering vectors, transforms/quaternions, calculus/optimization, probability/estimation, signals/numerics and projective geometry. Acceptance is for declared teaching scope, not production/device certification.

**Cameras, sensors & ISP: 14/14 planned topic groups accepted across 15 lessons.** SEN-01–10 and ISP-01–04 are accepted for their declared teaching scopes. Earlier camera evidence is retained without rerunning those native/compiler suites. The original focal-length lesson is preserved alongside its optics/calibration companion. No planned camera topic group remains empty.

**System Design: 4/4 planned topic groups accepted across 5 lessons.** ARCH-01–04 cover pipeline contracts/budgets, component/API patterns, concurrency/service boundaries and reliability/observability. The original queue lesson remains alongside four companions. No planned System Design topic group is empty.

**Whole website: 444/968 gates (45.9%).** Content 428/936; features 16/20; release 0/12. 151 lessons, 234 topic groups and 14 subjects. 524 gates remain. Equal gate counts are not an estimate of effort, calendar time or learner mastery.

## Verification scope

Current System Design batch: 48/48 native/host assertions, including a real bounded thread queue and pipe-connected child process;4 new portable host C++ examples plus1 native-only C++ exception-unwinding probe;4/4 shipped-Clang/Wasm examples;160/160 integrated Node checks. Source hashes bind the native verifier, IPC worker, exception probe and four editable C++ fixtures. The inventory has no lesson/example source mismatches.

Four live panels were exercised through their DOM input callbacks in Node. They model budgets/ownership, component failure/cleanup, configuration snapshots/epochs, and service health/watchdogs. This is not browser visual QA. The existing queueing lesson remains intact. The native exercise checks bounded admission, actual thread transfer/join, child protocol/length/schema rejection, child crash and timeout kill/reap, plus deterministic ownership/configuration/health references.

The initial bundled-compiler check exposed disabled C++ exceptions. The in-page example now uses explicit error returns and RAII cleanup; a separate native C++ probe executes actual exception unwinding. All four final examples pass the shipped compiler with matching stdout. No browser exception-support claim is made.

Acceptance is for the four declared teaching scopes. Pipeline numbers and surround-view/DMS/cloud cases are constructed exercises. No target-board/GPU completion or performance, hard real-time guarantee, cloud deployment, measured production incident or vehicle safety certification is claimed. Earlier native/compiler evidence is retained and not rerun. Broad browser/layout, mobile/theme/accessibility and release audits remain deferred; direct-file/offline QA remains deferred by explicit instruction.

Evidence files: project/system-design/native-results.json, node-tests.txt, build-log.txt, wasm-check.txt; project/system-design-fixtures.json and system-design-compiler-results.json; project/review/inventory.json. Earlier batch evidence is retained separately and was not rerun natively.

## Continuation

System Design is4/4 for its declared teaching scope. Return next to Linux/OS/architecture (21 planned groups) → tools/Python/Bash/data → GPU/graphics → video/GStreamer → networks/protocols → embedded boards → ROS/simulation → testing/V&V. Preserve C++34/34, AI36/36, CV13/13, math6/6, camera14/14 and design4/4. Do not repeat System Design as an unfinished final subject. Begin Linux with process/thread and memory foundations, then syscalls/I/O/IPC, scheduling/synchronization, kernels/drivers and embedded integration; follow the exact ledger and reuse the design prerequisites. Continue under FAST_DELIVERY.md with focused checks and durable checkpoints.

Use project/FAST_DELIVERY.md. Build connected batches, check new/changed behavior, reuse valid previous evidence and defer repeated broad audits. The user requested completing the shorter System Design subject in one run, ahead of Linux. This batch completes all four planned System Design scopes while preserving previous work. All14 subjects remain; reducing development overhead does not remove testing/V&V lessons. Never count deferred checks as passed. Preserve topic IDs, fieldwork.v1 learner state, author attribution, bundled compiler, local-folder operation and the existing UI. No publication is authorized.
