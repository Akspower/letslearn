# Training-mechanics batch review

**C++ and algorithms: 34/34 planned topics accepted across 40 lessons.** Earlier closure/CMake evidence is retained; the previous 93-check/54-source C++ host run was not rerun in this AI batch. Acceptance covers the declared curriculum, not every possible specialization or target board.

**AI/ML/DL: 15/36 topics fully accepted across 49 lessons.** AI-01–13 and AI-18/19 are accepted. All 36 topics have lessons, but the remaining 21 retain scope or verification gaps. Lesson presence is not full acceptance.

**Whole website: 254/968 gates (26.2%).** Content: 238/936; features: 16/20; release: 0/12. There are 94 lessons, 234 topic groups and 14 subjects. 714 gates remain. Equal gate counts do not estimate effort, elapsed time or learner mastery.

Direct-file/offline QA remains deferred by user instruction. Real CPU framework execution, host C++, shipped-Wasm execution, recorded explorer data and target-board behavior are separate evidence categories.

## Delivered work

Five companions complete AI-09–13 alongside their base lessons: autodiff-paths, gradient-route-audit, activation-contracts, loss-contract-audit and optimizer-state-audit. They contain short recall, simple analogy with limits, exact formulas, worked exercises, failure cases, quizzes, revision and versioned primary references. Five editable C++ programs include observed stdout and source hashes.

The activation explorer inspects 15 recorded PyTorch value/derivative curves. The optimizer explorer compares seven update rules, two coordinates and three supplied gradient updates. A labelled shared-node graph explains branch accumulation. These controls inspect saved calculations; the separate bundled compiler executes edited C++.

Acceptance decisions are recorded in [mechanics/acceptance.json](../mechanics/acceptance.json). AI-14–17 and AI-20–36 remain open. This batch does not claim full CNN training, ONNX parity, quantization accuracy or target-board speed.

## Verification

| Check | Result | Evidence |
|---|---|---|
| Integrated Node content/navigation/numeric tests | 60/60 pass | ../mechanics/node-tests.txt |
| AI host C++17 programs | 49/49 pass | ai-native-results.json |
| Existing independent numeric oracles | 38 pass | ai-native-results.json |
| Actual PyTorch CPU assertions | 119/119 pass | ../mechanics/native-results.json |
| New bundled Clang/Wasm programs under Node | 5/5 pass | ../ai-mechanics-compiler-results.json |
| Browser observations | Exact scope recorded separately | ../mechanics/BROWSER_REVIEW.md |

Environment: python 3.12.14; torch 2.9.1+cpu; device CPU; dtype float64. Native tests include full shared Jacobian/JVP/VJP, finite differences, accumulation/leaf/detach/no-grad, actual convolution/pooling gradients, nonfinite handling, 15 activation derivatives, weighted losses and invalid/empty cases, optimizer recurrences/state restore, and an actual L-BFGS closure solve.

Convolution fixture: x=[1,2,3], k=[2,−1], upstream=[3,5] gives y=[0,1], dx=[6,7,−5], dk=[13,21]. Native and C++ results agree. CIoU differentiates alpha with epsilon 1e−12. Float comparisons use declared tolerances; a linspace sample near zero need not be exactly zero. JSON normalizes signed zero; both sides of serialized curve equality are normalized.

## Recovery and continuity

The work environment reset before the first mechanics archive was saved. The saved version-2 foundation archive was restored, and the five companions, source, native tests and explorers were reconstructed and rerun. This report covers the reconstructed files only; earlier unsaved check counts are not treated as current evidence.

Foundation evidence is preserved in [foundations/AUDIT.md](../foundations/AUDIT.md), including 52 native checks and seven compiler examples, not newly rerun here. Current integrated Node and AI host tests include those lessons. The previous import audit remains in [ANTIGRAVITY_IMPORT_AUDIT.md](ANTIGRAVITY_IMPORT_AUDIT.md).

Reproduction: [native instructions](../../native/ai-mechanics/README.md). Intentional edit order: native/ai-mechanics/verify.py → project/mechanics/build.py → project/review/check_ai.py → npm test and npm run test:mechanics:compiler → human acceptance review → project/review/track.cjs → project/mechanics/report.cjs. Older generators may overwrite later content; use them only for their owned source and rerun integrated checks. The current report entry point project/review/write_report.cjs delegates here.
