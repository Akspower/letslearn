# Current CV/perception batch audit

**C++ & algorithms: 34/34 planned topics accepted across 40 lessons. AI/ML/DL: 36/36 across 70 lessons.** Earlier evidence is retained; unrelated native experiments were not rerun.

**CV/perception: 10/13 planned topic groups accepted across 10 lessons.** Completed: CV-01–08 and PER-01–02. Remaining: PER-03 sensor fusion, PER-04 driver monitoring and PER-05 scene understanding. Acceptance is for declared teaching scope, not production/device certification.

**Whole website: 340/968 gates (35.1%).** Content 324/936; features 16/20; release 0/12. 125 lessons, 234 topic groups and 14 subjects. 628 gates remain. Equal gate counts are not an estimate of effort, calendar time or learner mastery.

## Verification scope

Current six-topic batch: 41/41 native CPU assertions;6 host C++ examples;6/6 shipped-Clang/Wasm examples;109/109 integrated Node checks. Native source and C++ fixtures are hash-bound. The inventory has no source/example mismatches.

Actual execution includes OpenCV sparse/dense flow, stereo matching/triangulation, synthetic calibration/fisheye point inversion, NumPy rigid ICP/ground/clustering, synthetic detector I/O plus OpenCV NMS, and OpenCV Kalman plus SciPy assignment. Nonlinear-filter and lifecycle examples are explicitly bounded components. No physical camera rig, YOLO weights/training/mAP, complete EKF/UKF tracker, HOTA benchmark or target-board performance is claimed.

Broad browser/layout, cross-browser, mobile/theme/accessibility and release audits are deferred under the active faster-delivery policy. Direct-file/offline QA remains deferred by explicit instruction. No new browser pass is claimed for this batch.

Evidence files: project/cv-motion/native-results.json, node-tests.txt, build-log.txt, wasm-check.txt; project/cv-motion-fixtures.json and cv-motion-compiler-results.json; project/review/inventory.json. Earlier foundation evidence is retained separately and was not rerun natively.

## Continuation

Next complete PER-03 sensor fusion, PER-04 driver monitoring and PER-05 scene understanding. Then continue engineering mathematics → cameras/sensors/ISP; Linux/OS/architecture → tools/Python/Bash/data; GPU/graphics → video/GStreamer; networks/protocols → embedded boards; ROS/simulation → testing/V&V → system design. Use prerequisites/cross-links to reuse completed C++ and AI material.

Use project/FAST_DELIVERY.md. Build connected batches, check new/changed behavior, reuse valid previous evidence and defer repeated broad audits. The user explicitly requested this six-topic batch to reach10/13. All14 subjects remain; reducing development overhead does not remove testing/V&V lessons. Never count deferred checks as passed. Preserve topic IDs, fieldwork.v1 learner state, author attribution, bundled compiler, local-folder operation and the existing UI. No publication is authorized.
