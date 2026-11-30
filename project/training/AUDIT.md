# Learning workflow review

**C++ and algorithms: 34/34 planned topics accepted across 40 lessons.** Earlier closure/CMake evidence is retained; the previous 93-check/54-source C++ host run was not rerun in this AI batch. Acceptance covers the declared curriculum, not every possible specialization or target board.

**AI/ML/DL: 32/36 topics fully accepted across 66 lessons.** AI-01–32 are accepted. All 36 topics have lessons, but the remaining 4 retain scope or verification gaps. Lesson presence is not full acceptance.

**Whole website: 292/968 gates (30.2%).** Content: 276/936; features: 16/20; release: 0/12. There are 111 lessons, 234 topic groups and 14 subjects. 676 gates remain. Equal gate counts do not estimate effort, elapsed time or learner mastery.

Direct-file/offline QA remains deferred by user instruction. Real CPU framework execution, host C++, shipped-Wasm execution, recorded explorer data and target-board behavior are separate evidence categories.

## Completed scope

AI30–32 pair their base lessons with checkpoint-replay, reference-evaluation and learning-signal-lab. Every companion includes Quick/Understand/Deep explanations, analogy limits, technical contracts, executable C++, a native-result explorer, failure diagnosis, worked practice, revision cards and primary sources.

## Verification

| Check | Result | Evidence |
|---|---|---|
| Integrated Node tests | 85/85 passed | ../training/node-tests.txt |
| All AI host C++ examples | 66/66 passed | ai-native-results.json |
| Existing independent host numeric oracles | 38 | ai-native-results.json |
| New workflow native assertions | 38/38 passed | ../training/native-results.json |
| New shipped Clang/Wasm examples | 3/3 passed | ../ai-training-compiler-results.json |
| Focused browser control/layout review | Passed within recorded scope | ../training/BROWSER_REVIEW.md |

The native workflow includes real checkpoint file round trips, exact subsequent losses/parameters and data/scaler state in a fixed CPU environment; an optimizer-omission control; nonfinite skip, accumulation and frozen-buffer checks; real sklearn/COCO evaluation; held-out calibration; and actually optimized contrastive, masked and consistency objectives. Small synthetic fixtures do not establish production accuracy or target-board performance. DDP, active selection and tracking identity examples have explicitly bounded arithmetic scope.

Earlier in this work, AI25–29 were reconstructed after the unsaved workspace was lost. Their 72 native assertions and five Wasm examples passed and were saved separately before this extension. See project/models/AUDIT.md and project/models/BROWSER_REVIEW.md. This replaces any earlier unsaved claim of 104 model checks; current source records 72.

Current authoring: project/training/build.py, native/ai-training/verify.py. Explorer: assets/workflow-labs.js. Report: project/training/report.cjs; project/review/write_report.cjs delegates here. Prose corrections: project/review/content-fixes.cjs. The full curriculum ledger remains PROJECT_STATUS.md.

Earlier architecture/stability/mechanics/foundation native runs are historical evidence retained in their audit directories. Their source/data regressions run in the integrated suite; their framework experiments were not all rerun. Earlier C++ closure is retained, not rerun as part of this AI batch. Direct-file/offline checks remain deferred by user instruction. Full mobile, theme, accessibility and release validation remain open.
