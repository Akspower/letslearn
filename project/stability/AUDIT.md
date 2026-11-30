# Training stability review

**C++ and algorithms: 34/34 planned topics accepted across 40 lessons.** Earlier closure/CMake evidence is retained; the previous 93-check/54-source C++ host run was not rerun in this AI batch. Acceptance covers the declared curriculum, not every possible specialization or target board.

**AI/ML/DL: 19/36 topics fully accepted across 53 lessons.** AI-01–19 are accepted. All 36 topics have lessons, but the remaining 17 retain scope or verification gaps. Lesson presence is not full acceptance.

**Whole website: 264/968 gates (27.3%).** Content: 248/936; features: 16/20; release: 0/12. There are 98 lessons, 234 topic groups and 14 subjects. 704 gates remain. Equal gate counts do not estimate effort, elapsed time or learner mastery.

Direct-file/offline QA remains deferred by user instruction. Real CPU framework execution, host C++, shipped-Wasm execution, recorded explorer data and target-board behavior are separate evidence categories.

## New work

Four companion lessons complete AI-14–17 alongside the base lessons: scheduler-replay, initialization-depth, normalization-axes and generalization-experiment. Each includes concise recall, analogy limits, exact assumptions, code/output, failure diagnosis, exercises with worked answers, revision and primary references. Base text was corrected where it overstated generalization or omitted current verification.

Four explorers inspect actual saved PyTorch experiments: seven scheduler sequences; six initialization families and three seeds; spatial normalization outputs; and four trained model recipes across three seeds. They do not execute Python or infer curves from editor text. Logarithmic chart scales and zero display floors are explicit. C++ remains a separate real compiler path.

Acceptance: [stability/acceptance.json](../stability/acceptance.json). AI-20–36 remain open. Foundation and training-mechanics evidence is retained; full CNN architecture, deployment, accelerator parity and board speed are not claimed here.

## Current verification

| Check | Result | Evidence |
|---|---|---|
| Integrated Node suite | 66/66 pass | ../stability/node-tests.txt |
| AI host C++17 programs | 53/53 pass | ai-native-results.json |
| Existing independent numeric oracles | 38 pass | ai-native-results.json |
| Actual PyTorch CPU assertions | 172/172 pass | ../stability/native-results.json |
| New shipped Clang/Wasm examples under Node | 4/4 pass | ../ai-stability-compiler-results.json |
| Browser observations and limits | Exact scope recorded separately | ../stability/BROWSER_REVIEW.md |

Environment: python 3.12.14; torch 2.9.1+cpu; dtype float64; device CPU. Native evidence includes a source hash. Scheduler replay checks parameters, rates and momentum; initialization checks moments and seed repeatability; normalization checks spatial formulas, wrong axes, running buffers and valid folding; regularization actually trains twelve model runs and freezes first-stop candidates before diagnostic continuation. Test data never selects a checkpoint.

The environment reset before the first stability save. The saved version-3 archive was restored; reconstructed source and experiments were rerun. This report describes those final reconstructed files. Prior unsaved observations do not certify the current browser build.

## Reproduction and boundaries

[Native instructions](../../native/ai-stability/README.md). Order: native experiment → project/stability/build.py → host/compiler/integrated checks → human acceptance → project/review/track.cjs → project/stability/report.cjs. Current project/review/write_report.cjs delegates to this report. Older generators can overwrite later prose; rerun intentionally with integrated checks.

Previous evidence: [mechanics/AUDIT.md](../mechanics/AUDIT.md), [foundations/AUDIT.md](../foundations/AUDIT.md), and [ANTIGRAVITY_IMPORT_AUDIT.md](ANTIGRAVITY_IMPORT_AUDIT.md). Their old counts are historical. Mechanics 119 PyTorch checks and foundation 52 native checks were not rerun in this batch; integrated Node and AI C++ tests include their content.

No universal regularization ranking, cross-platform determinism or safety-critical deployment claim follows from these synthetic CPU experiments. Full responsive/accessibility testing and final release remain open. Direct-file/offline checks remain deferred by user request.
