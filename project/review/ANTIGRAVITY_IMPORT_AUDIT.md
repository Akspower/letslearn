# Review of the uploaded Antigravity website

**C++ and algorithms: 34/34 planned topic groups accepted, 40 lessons.** A fresh host run passed 93 expected-output checks across 54 C++ source files. This preserves the planned content milestone; it is not certification of every C++ specialization or hardware target.

**AI/ML/DL: 37 lessons covering all 36 topic groups; no empty AI topic groups remain.** Only 3/36 topic groups have full four-gate acceptance. Another 27 groups now have reviewed worked-example and practice gates; their broad scope and final verification remain open. A topic having a lesson is not the same as full topic completion.

**Whole website: 222/968 checks = 22.9%.** Content 206/936; features 16/20; final release 0/12. There are 82 lessons, 234 topic groups and 14 subjects; 746 checklist entries remain. Equal gate counts do not estimate time, effort or learner mastery.

Offline/direct-file browser verification remains deferred by user instruction and is not marked passed. Native host, browser-Wasm and numerical-model results are not board/runtime measurements.

## What was actually in the upload

- 72 lessons overall: 40 C++, 27 AI, 2 camera, 2 GPU and 1 system-design lesson.
- AI had lessons in 26/36 topic groups. Empty groups were AI-03,04,05,07,10,22,27,30,32,36.
- Four displayed/downloadable source mismatches: letterbox_alignment.cpp, eval_metrics.cpp, temporal_smoothing.cpp and distillation.cpp. The original curriculum test failed.
- project/SUBJECT_STATUS.md still said C++ 6/34 and 56/968 overall, while live progress and the C++ acceptance ledger recorded 34/34 and 168/968.
- The portable handoff referenced project/MASTER_PLAN.md and CONTINUE_PROJECT.md, which were missing from the uploaded archive. The master plan is restored from the prior saved project without reverting the uploaded application.

## Changes in this reviewed version

1. Added ten original lessons for every empty AI group: probability; dataset integrity; sampling/batches; classical baselines; gradient debugging; network anatomy; CNN families; training/resume; semi/self-supervision and RL; voice/generative AI. Each includes Quick/Understand/Deep text, a code experiment, practice with a worked answer, revision cards and primary references.
2. Corrected and expanded all 17 imported AI lessons, including their quizzes/cards. Preserved the uploaded UI, author attribution, compiler assets and original lesson IDs.
3. Added 27 explained reference traces and 11 adjustable numerical models. The UI explicitly distinguishes these models from actual execution of edited C++ source.
4. Synchronized displayed, downloaded and compiler-fixture source. Added a shared entry-point loader so tests inspect the actual script order rather than an outdated hand-maintained file list.
5. Added per-topic remaining-work descriptions and separated lesson availability from full acceptance in the AI subject/topic pages.

## Technical defects corrected

| Area | Correction |
|---|---|
| Normalization | Correct GroupNorm endpoints (G=1 vs G=C), NCHW reduction axes, spatial batch-size-one behavior, RMSNorm centering exception, running variance conventions and Conv→BN folding conditions. |
| Autodiff | Reset at the start of the accumulation window; correct leaf-gradient caveats; remove the false universal O(n+m) VJP cost; distinguish sigmoid maximum derivative from saturation. |
| Initialization | ReLU second-moment heuristic is not exactly centered variance; truncated sampling is not clamping. |
| Residuals | An identity derivative contribution can be cancelled; it is not a universal nonzero-gradient guarantee. |
| Detector heads | Identify the actual YOLOv5-style decoder; distinguish FCOS distance heads from CenterNet center/size heads; avoid universal score/stride assumptions. |
| FPN/PAN | Explain direction and alignment contracts; scale assignment is architecture-specific. |
| Segmentation | Dice differs from IoU; all-background accuracy differs from BCE loss; discrete masks cannot be resized as continuous IDs. |
| Attention | Positional embeddings versus class tokens; permutation equivariance; key-axis softmax, masks and window assumptions. |
| Quantization | Weight byte ratio is not a guaranteed speedup; calibration/backend conventions and task accuracy remain separate. |
| Export | Scalar BN folding is not ONNX/TensorRT execution; remove assumed kernel counts, universal layouts and traffic percentages. |
| Letterbox | Store integer padding and actual rounded-axis scales under a declared continuous-edge-coordinate contract; include a rounding-sensitive example. |
| Metrics | Label the step-envelope AP toy correctly; separate it from COCO's matching/101-point evaluation; remove physical millimeter claims and universal F1 threshold advice. |
| Temporal filtering | Remove clinical duration claims, zero-overhead assertions and safety guarantees; distinguish hysteresis from a minimum-duration policy. |
| Distillation | Remove guaranteed accuracy recovery and fixed percentage gains; qualify T² gradient scaling. |

## Verification evidence

| Check | Result | Evidence |
|---|---|---|
| Automated engine/content/navigation suite | 48/48 pass | node-tests.txt |
| Integrated AI host C++17 programs | 37/37 compile and run | ai-native-results.json |
| Independent numeric expectations | 38/38 pass | ai-native-results.json |
| Added/corrected AI shipped Clang/Wasm compiler fixtures | 27/27 pass | ../ai-review-compiler-results.json |
| C++ planned-scope host regression | 93 checks, 54 sources, no uncovered examples | ../all-cpp-native-review.json |
| Browser AI lesson rendering | 37/37 Deep routes, editors/labs present, no horizontal document overflow at inspected desktop width | BROWSER_REVIEW.md |
| Live UI controls | Probability updates; invalid GroupNorm count shown clearly; G=C gives zero for the single-spatial-value toy | BROWSER_REVIEW.md |
| Actual browser compiler | Default voice/generation C++ produced expected probabilities and cache bytes | BROWSER_REVIEW.md |

A passing example does not validate an entire framework or architecture. Framework-training, real ONNX/backend execution, device benchmarking, exhaustive content source review, full responsive/accessibility matrix and final release checks remain separately tracked. CMake/native acceptance evidence from the previous C++ closure remains historical unless explicitly rerun in this review.

## Reproduce

Run from the extracted project root:

```sh
npm test
python3 project/review/check_ai.py
node tests/cpp-compiler.test.cjs ai-review
python3 project/check_cpp_examples.py
node project/review/load.cjs
```

The third command executes the bundled Clang/Wasm worker under Node; it is not a browser test. Python native checks need a host C++ compiler. The website itself remains buildless: open index.html; a local HTTP server can also be used for development. Offline verification has not been reintroduced as a content gate.

## Files to continue editing

- assets/content-ai-foundations.js: ten new lessons.
- assets/content-ai-review.js: reviewed overlay for the 17 imported lessons.
- assets/content-ai-evidence.js: scenario/reference-output overlay, produced after host verification.
- assets/content-ai-status.js: explicit remaining work and per-topic gate decisions.
- assets/ai-review-engine.js and ai-review-labs.js: bounded numerical models and controls.
- project/review/build_ai_gaps.py, repair_ai.cjs, build_evidence.cjs, track.cjs: reproducible authoring inputs. Do not overwrite a manually improved generated file without also updating its authoring source.
- project/review/load.cjs: reads data scripts in index.html order; used by curriculum tests and C++ inventory export.

Generator order after an intentional authoring change: build_ai_gaps.py → repair_ai.cjs → check_ai.py → build_evidence.cjs → track.cjs → tests → write_report.cjs. Read each script before running it; track.cjs contains human review decisions, not automated full-scope certification.
