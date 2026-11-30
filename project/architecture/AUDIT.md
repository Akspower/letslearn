# Perception architecture review

**C++ and algorithms: 34/34 planned topics accepted across 40 lessons.** Earlier closure/CMake evidence is retained; the previous 93-check/54-source C++ host run was not rerun in this AI batch. Acceptance covers the declared curriculum, not every possible specialization or target board.

**AI/ML/DL: 24/36 topics fully accepted across 58 lessons.** AI-01–24 are accepted. All 36 topics have lessons, but the remaining 12 retain scope or verification gaps. Lesson presence is not full acceptance.

**Whole website: 276/968 gates (28.5%).** Content: 260/936; features: 16/20; release: 0/12. There are 103 lessons, 234 topic groups and 14 subjects. 692 gates remain. Equal gate counts do not estimate effort, elapsed time or learner mastery.

Direct-file/offline QA remains deferred by user instruction. Real CPU framework execution, host C++, shipped-Wasm execution, recorded explorer data and target-board behavior are separate evidence categories.

## Completed batch

Five companion lessons finish the declared AI-20–24 teaching scope alongside the base lessons: resize-contracts, block-ablation, tiny-perception-graph, pyramid-paths and detector-contracts. Each includes Quick/Understand/Deep modes, analogy limits, worked calculations, executable C++, a recorded native visual, failure diagnosis, practice with answers, revision and primary references.

The reconstructed current source was rerun after the environment reset. Prior unsaved results are not used as current certification. The native lab runs actual PyTorch 2.9.1 CPU float64 operations. Its exact source hash is retained. Minimal architecture recipes are explicitly bounded; task accuracy, full-paper reproduction and accelerator performance are not claimed.

## Verification

| Check | Result | Evidence |
|---|---|---|
| Integrated Node tests | 73/73 passed | ../architecture/node-tests.txt |
| AI C++17 host programs | 58/58 passed | ai-native-results.json |
| Existing independent numeric oracles | 38 | ai-native-results.json |
| Native architecture assertions | 163/163 passed | ../architecture/native-results.json |
| New shipped Clang/Wasm examples | 5/5 passed | ../ai-architecture-compiler-results.json |
| Browser observations | See exact scope | ../architecture/BROWSER_REVIEW.md |

Native checks include independent interpolation/nearest/scatter/shuffle rules, real block values and gradients, odd/even/singleton multi-task graphs, explicit tensor-lifetime accounting, 2D fusion, assignment and DFL. The memory timeline is a model, not measured device allocation. Zero gradients in the fixed-seed plain block are preserved and explained.

Current sources: project/architecture/build.py, native/ai-architecture/verify.py, assets/architecture-labs.js. Acceptance ledger: project/architecture/acceptance.json. Reports: project/architecture/report.cjs; project/review/write_report.cjs delegates here. Older report generators are historical and can overwrite current prose.

Historical evidence remains in project/stability/AUDIT.md, project/mechanics/AUDIT.md and project/foundations/AUDIT.md. Earlier 172 stability, 119 mechanics and 52 foundation native checks were not rerun in this batch. Integrated content tests and all AI host C++ programs were rerun. Direct-file/offline checks remain deferred at the user’s request. Full responsive/accessibility release QA remains open.
