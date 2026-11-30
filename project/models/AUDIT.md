# Detection, dense heads, CNN, attention and temporal review

**C++ and algorithms: 34/34 planned topics accepted across 40 lessons.** Earlier closure/CMake evidence is retained; the previous 93-check/54-source C++ host run was not rerun in this AI batch. Acceptance covers the declared curriculum, not every possible specialization or target board.

**AI/ML/DL: 29/36 topics fully accepted across 63 lessons.** AI-01–29 are accepted. All 36 topics have lessons, but the remaining 7 retain scope or verification gaps. Lesson presence is not full acceptance.

**Whole website: 286/968 gates (29.5%).** Content: 270/936; features: 16/20; release: 0/12. There are 108 lessons, 234 topic groups and 14 subjects. 682 gates remain. Equal gate counts do not estimate effort, elapsed time or learner mastery.

Direct-file/offline QA remains deferred by user instruction. Real CPU framework execution, host C++, shipped-Wasm execution, recorded explorer data and target-board behavior are separate evidence categories.

## Current reconstructed batch

AI25–29 pair the base lessons with detection-operators, dense-task-heads, cnn-family-contracts, attention-contracts and sequence-state. These contain short recall, analogy limits, exact equations, technical explanations, executable C++, recorded native explorers, failure diagnosis, worked exercises and primary references.

The previously unsaved implementation was unavailable after a workspace reset. This source was reconstructed and executed again; old unsaved numbers are not used as current evidence. Current native execution uses PyTorch 2.9.1 and torchvision 0.24.1 CPU, one thread, seed 37. Classifier benchmarks use float32; most numerical contracts use float64.

| Check | Result | Evidence |
|---|---|---|
| Integrated Node tests | 80/80 passed | ../models/node-tests.txt |
| AI host C++ programs | 63/63 passed | ai-native-results.json |
| Existing independent numeric checks | 38 | ai-native-results.json |
| Native model assertions | 72/72 passed | ../models/native-results.json |
| New shipped Clang/Wasm examples | 5/5 passed | ../ai-models-compiler-results.json |
| Browser review | Scope recorded separately | ../models/BROWSER_REVIEW.md |

The native program checks independent NMS and RoI coordinate results, dense-head forward/backward shapes, nine complete random-weight classifiers, SDPA/MHA/patch decomposition, window connectivity, recurrent gate equations, chunk parity and timestamp gaps. Classifier MACs count Conv/Linear only. Five CPU samples are not a target-device ranking or useful learned accuracy. Recorded browser controls do not retrain models.

Authoring: project/models/build.py. Native: native/ai-models/verify.py. UI: assets/model-labs.js. Ledger: project/models/acceptance.json. Current report generator: project/models/report.cjs. The review/write_report.cjs entry delegates here. Historical generators can overwrite current prose and should not be run as current reports.

Historical evidence remains in project/architecture/AUDIT.md, project/stability/AUDIT.md, project/mechanics/AUDIT.md and project/foundations/AUDIT.md. Their native runs were not repeated in this model batch; integrated regression checks and all AI host examples were rerun. Direct-file/offline QA is deferred by the user. Responsive, accessibility and release-wide validation remain open.
