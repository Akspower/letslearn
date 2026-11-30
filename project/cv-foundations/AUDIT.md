# Current CV foundations audit

**CV/perception: 4/13 planned topic groups accepted across 4 lessons.** CV-01–04 cover pixels/filtering, edges/morphology, features/matching and image transforms. Nine groups remain. Current evidence: 37 native OpenCV checks, four host C++ examples, 4 shipped-Clang/Wasm examples and 100/100 integrated tests. Broad browser/layout QA is deferred; the refreshed preview failed before this rebuilt batch could be inspected.


Whole website: 316/968 gates (32.6%). C++34/34 and AI36/36 remain accepted for their declared teaching scopes.

## Evidence

- project/cv-foundations/native-results.json: 37 current-source OpenCV CPU checks. Synthetic images and point sets; independent border/morphology arithmetic and known geometric truth.
- project/cv-foundations/build-log.txt and project/cv-foundations-fixtures.json: four compiled/executed host C++ examples and source hashes.
- project/cv-foundations-compiler-results.json: four new examples ran with the shipped Clang/Wasm toolchain.
- project/cv-foundations/node-tests.txt: 100 integrated tests; changed engine checked against native outputs and independent boundary oracles.
- project/review/inventory.json: authoritative topic mapping and source consistency.

The session refreshed before an earlier draft was saved. That draft's41/101-check claims are not this delivered evidence; the rebuilt source records37 native and100 integrated checks. Existing AI/C++ native evidence is retained and was not rerun. Browser preview failed after the refresh; no CV browser/layout pass is claimed. Direct-file/offline, full responsive/theme/accessibility and device/release checks remain deferred. No real-camera accuracy, detector ranking or hardware performance claims.

## Continuation

Next: CV-05 optical flow/motion, CV-06 stereo/depth and CV-07 calibration/surround view; then CV-08 spatial data/registration and PER-01–05 detection, tracking, fusion, DMS and scene understanding. After CV, follow the connected 14-subject order already recorded. Reuse AI lessons through prerequisites.

Follow ../FAST_DELIVERY.md. Prior completed AI audit: ../deployment/AUDIT.md.
