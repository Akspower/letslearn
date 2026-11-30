# Current cameras, sensors and ISP completion audit

**C++ & algorithms: 34/34 planned topics accepted across 40 lessons. AI/ML/DL: 36/36 across 70 lessons.** Earlier evidence is retained; unrelated native experiments were not rerun.

**CV/perception: 13/13 planned topic groups accepted across 13 lessons.** Completed: CV-01–08 and PER-01–05. No planned CV/perception topic group remains empty. **Engineering mathematics: 6/6 planned topics accepted**, covering vectors, transforms/quaternions, calculus/optimization, probability/estimation, signals/numerics and projective geometry. Acceptance is for declared teaching scope, not production/device certification.

**Cameras, sensors & ISP: 14/14 planned topic groups accepted across 15 lessons.** SEN-01–10 and ISP-01–04 are accepted for their declared teaching scopes. This batch adds SEN-07–10 and ISP-01–03; earlier sensor and formats/tensors evidence is retained. The original focal-length lesson is preserved alongside its optics/calibration companion. No planned camera topic group remains empty.

**Whole website: 428/968 gates (44.2%).** Content 412/936; features 16/20; release 0/12. 147 lessons, 234 topic groups and 14 subjects. 540 gates remain. Equal gate counts are not an estimate of effort, calendar time or learner mastery.

## Verification scope

Current camera completion batch: 67/67 native CPU assertions;7 host C++ examples;7/7 shipped-Clang/Wasm examples;150/150 integrated Node checks. All12 focused camera-completion tests also passed after prose spacing edits; the C++ fixture hashes stayed unchanged. Native source and C++ fixtures are hash-bound; the inventory has no source/example mismatches.

Executed synthetic references: supporting-sensor shunt/RTD/audio and hysteresis/debounce arithmetic; camera dependency and payload/container budgets; paired-frame temporal noise and photon-transfer slope; flat-field and clock-offset references; message metadata/numeric/time/sequence fault replay; named Bayer10 packing with1000 random round trips and padded rows; black/shading/CFA/defect handling; constant-patch demosaicing, white balance/CCM and sRGB; exposure-normalized HDR validity; spatial noise, edge overshoot, EMA transient/stationary variance and PSNR. Seven live panels were exercised through their DOM input contract in Node; this is not a visual browser review.

Acceptance covers the stated teaching scope. No physical sensor/board, unseen real image dataset, EMVA-compliant characterization, measured lens MTF, real-image SSIM benchmark, production HDR, GPU performance or road validation is claimed. Earlier subjects and the first seven camera topic acceptances retain their existing evidence; their native/compiler suites were not rerun.

Broad browser/layout, mobile/theme/accessibility and release audits remain deferred under the faster-delivery policy. Direct-file/offline QA remains deferred by explicit instruction. No new browser pass is claimed for this batch.

Evidence files: project/camera-closure/native-results.json, node-tests.txt, build-log.txt, wasm-check.txt; project/camera-closure-fixtures.json and camera-closure-compiler-results.json; project/review/inventory.json. Earlier batch evidence is retained separately and was not rerun natively.

## Continuation

Cameras/sensors/ISP is14/14 for the declared teaching scope. No planned camera topic group remains. Next: Linux/OS/architecture → tools/Python/Bash/data → GPU/graphics → video/GStreamer → networks/protocols → embedded boards → ROS/simulation → testing/V&V → system design. Preserve C++34/34, AI36/36, CV13/13, math6/6 and camera14/14; use their prerequisites instead of duplicating content. Start Linux with process/thread and memory foundations, then syscalls/I/O/IPC, scheduling/synchronization, kernels/drivers and embedded integration. Confirm exact outstanding topic scopes in the ledger before marking any new group accepted.

Use project/FAST_DELIVERY.md. Build connected batches, check new/changed behavior, reuse valid previous evidence and defer repeated broad audits. The user requested completion of the camera section. This batch completes its remaining seven topic groups, preserving all earlier subject content and evidence. All14 subjects remain; reducing development overhead does not remove testing/V&V lessons. Never count deferred checks as passed. Preserve topic IDs, fieldwork.v1 learner state, author attribution, bundled compiler, local-folder operation and the existing UI. No publication is authorized.
