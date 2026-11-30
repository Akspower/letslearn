# Current foundation review

**C++ and algorithms: 34/34 planned topic groups accepted across 40 lessons.** Previous closure evidence is preserved. Its 93-check/54-source host run was not rerun in this foundation pass. Current integrated navigation/content tests pass. Acceptance covers the declared curriculum, not every C++ specialization or target board.

**AI/ML/DL: 44 lessons across all 36 topics; 10/36 fully accepted.** AI-01 through AI-08 (foundations) and AI-18/19 (convolution/pooling) are accepted. The other 26 topics retain individual scope/verification gaps. Having a lesson is not full acceptance.

**Whole website: 238/968 checks = 24.6%.** Content 222/936; features 16/20; final release 0/12. 89 lessons, 234 topic groups and 14 subjects. 730 checklist entries remain; equal gate counts do not estimate effort, elapsed time or learner mastery.

Offline/direct-file verification remains deferred by user instruction. Host CPU, browser-Wasm and illustrative models are distinguished from actual framework/board/deployment evidence.

## Changes

Seven companion lessons complete AI-02–08 alongside the existing base lessons. They include actual tail-batch training, covariance/support/grouped uncertainty, decoded corrupt/missing/duplicate fixtures and repaired splits, empirical weighted sampling and bounded prefetch, paired image/label transforms, classical-model fits, and all-parameter shared-network gradient checks.

The model explorer switches recorded predictions for seven actual fitted classifiers, with training/validation points. The mask diagram exposes edge/index conventions. Loader cards show measured CPU results without promising faster threading. Original lesson IDs, source files, UI and state compatibility are preserved.

Acceptance: [foundations/acceptance.json](../foundations/acceptance.json). Base and companion scope were reviewed together, with sources and execution limits. This does not close the other 26 AI topics.

## Current verification

| Check | Result | Evidence |
|---|---|---|
| Automated content/navigation/numerical suite | 54/54 pass | ../foundations/node-tests.txt |
| Integrated AI host C++17 programs | 44/44 pass | ai-native-results.json |
| Existing independent numeric expectations | 38 pass | ai-native-results.json |
| New CPU experiment assertions | 52/52 pass | ../foundations/native-results.json |
| New bundled Clang/Wasm examples under Node | 7/7 pass | ../ai-foundations-compiler-results.json |
| Browser observations and limits | See exact scope | ../foundations/BROWSER_REVIEW.md |

Native environment: python: 3.12.14; numpy: 2.3.5; sklearn: 1.8.0; pillow: 13.0.0; device: CPU host; no Torch/ONNX/GPU runtime. Six new Node regression tests add independent expected values and compare C++ gradients with the Python reference. Actual compiler execution remains separate from explained reference traces.

## Continuity and reproduction

The session restarted before the first foundation archive was saved. The original reviewed ZIP was recovered without reverting imported corrections; the seven companions and native experiments were reconstructed from the recorded work, then native, Node and shipped-Wasm checks rerun. Earlier browser observations are labeled separately from checks on the restored files.

The prior import audit is preserved in [ANTIGRAVITY_IMPORT_AUDIT.md](ANTIGRAVITY_IMPORT_AUDIT.md). Its counts (37 AI lessons, 3 accepted AI topics and 222/968 checks) are historical. Earlier C++/CMake evidence is retained, not described as newly rerun.

Rebuild order after intentional edits: native/ai-foundations/verify.py → project/foundations/build.py → project/review/check_ai.py → npm test and compiler suite → human review in foundations/acceptance.json → project/review/track.cjs → project/foundations/report.cjs. Do not blindly run older authoring generators; they can overwrite later prose/traces. The report generator derives counts from the entry-point scripts.

Real framework training, ONNX/backend parity, target-board benchmarking, full responsive/accessibility matrix and final release acceptance remain open in their respective ledgers.
