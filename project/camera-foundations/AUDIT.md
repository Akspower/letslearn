# Current camera and sensor foundations batch audit

**C++ & algorithms: 34/34 planned topics accepted across 40 lessons. AI/ML/DL: 36/36 across 70 lessons.** Earlier evidence is retained; unrelated native experiments were not rerun.

**CV/perception: 13/13 planned topic groups accepted across 13 lessons.** Completed: CV-01–08 and PER-01–05. No planned CV/perception topic group remains empty. **Engineering mathematics: 6/6 planned topics accepted**, covering vectors, transforms/quaternions, calculus/optimization, probability/estimation, signals/numerics and projective geometry. Acceptance is for declared teaching scope, not production/device certification.

**Cameras, sensors & ISP: 7/14 planned topic groups accepted across 8 lessons.** Newly accepted SEN-01–06; earlier ISP-04 formats/tensors acceptance retained. The original focal-length lesson is preserved alongside its new optics/calibration companion.

**Whole website: 400/968 gates (41.3%).** Content 384/936; features 16/20; release 0/12. 140 lessons, 234 topic groups and 14 subjects. 568 gates remain. Equal gate counts are not an estimate of effort, calendar time or learner mastery.

## Verification scope

Current sensor foundations batch: 52/52 native CPU assertions;6 host C++ examples;6/6 shipped-Clang/Wasm examples;138/138 integrated Node checks. Native source and C++ fixtures are hash-bound; the inventory has no source/example mismatches.

Executed synthetic references: fitted sensor transfer curve and held-out levels, uncertainty Jacobian/budget, ideal ADC quantization bounds/variance, alias and clock drift, photon/read-noise sampling and shutter timing, Bayer/event contracts, synthetic intrinsics fit and held-out projected image grid, FOV/DOF arithmetic, coherent FMCW beat FFT and range recovery, optical/ultrasonic/Doppler/phase ambiguity, specific force, bias integration and wheel odometry. Six live visual panels were exercised through their DOM input contract in Node; this is not a visual browser review.

Acceptance covers the stated teaching scope. No physical ADC/camera/radar/LiDAR/IMU/GNSS receiver, unseen real calibration images, measured lens MTF, environment qualification or board performance is claimed. The hypothetical pressure sensor is not the linked accelerometer datasheet. Existing ISP-04 and earlier subject evidence remains retained and was not rerun natively.

Broad browser/layout, mobile/theme/accessibility and release audits remain deferred under the faster-delivery policy. Direct-file/offline QA remains deferred by explicit instruction. No new browser pass is claimed for this batch.

Evidence files: project/camera-foundations/native-results.json, node-tests.txt, build-log.txt, wasm-check.txt; project/camera-foundations-fixtures.json and math-compiler-results.json; project/review/inventory.json. Earlier foundation evidence is retained separately and was not rerun natively.

## Continuation

Cameras/sensors/ISP is7/14 for the declared teaching scope. Remaining in order: SEN-07 supporting measurements (temperature/pressure/Hall/current/proximity/touch/force/microphones), SEN-08 electrical interfaces/power/reset/clocks/triggers/cabling, SEN-09 characterization and repeatable measurements, SEN-10 sensor message/fusion contracts, ISP-01 raw corrections/packing, ISP-02 color/tone/HDR, ISP-03 quality/temporal trade-offs. ISP-04 formats/tensors is already accepted. After camera14/14 continue Linux/OS/architecture → tools/Python/Bash/data → GPU/graphics → video/GStreamer → networks/protocols → embedded boards → ROS/simulation → testing/V&V → system design. Preserve C++34/34, AI36/36, CV13/13 and math6/6; use their prerequisites instead of duplicating content.

Use project/FAST_DELIVERY.md. Build connected batches, check new/changed behavior, reuse valid previous evidence and defer repeated broad audits. The user requested cameras/sensors7/14. This batch completes six sensor topics while retaining accepted ISP-04 and all prior subjects. All14 subjects remain; reducing development overhead does not remove testing/V&V lessons. Never count deferred checks as passed. Preserve topic IDs, fieldwork.v1 learner state, author attribution, bundled compiler, local-folder operation and the existing UI. No publication is authorized.
