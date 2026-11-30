# AI curriculum closure review

**C++ and algorithms: 34/34 planned topics accepted across 40 lessons.** Earlier closure/CMake evidence is retained; the previous 93-check/54-source C++ host run was not rerun in this AI batch. Acceptance covers the declared curriculum, not every possible specialization or target board.

**AI/ML/DL: 36/36 topics fully accepted across 70 lessons.** AI-01–36 are accepted for the declared teaching scope across base and companion lessons. This is curriculum completion, not exhaustive AI expertise, deployed QAT, a complete speech/LLM application or target-board validation.

**Whole website: 300/968 gates (31.0%).** Content: 284/936; features: 16/20; release: 0/12. There are 115 lessons, 234 topic groups and 14 subjects. 668 gates remain. Equal gate counts do not estimate effort, elapsed time or learner mastery.

Direct-file/offline QA remains deferred by user instruction. Real CPU framework execution, host C++, shipped-Wasm execution, recorded explorer data and target-board behavior are separate evidence categories.

## Completed scope

All 36 AI topic groups have base/companion teaching material and four accepted gates. The final companions are runtime-parity, quantization-evidence, compression-measurements and voice-token-workflows. They include layered explanations, analogy limits, exact assumptions, executable C++, recorded native explorers, failure diagnosis, worked practice, revision cards and primary sources.

## Current verification

| Check | Result | Evidence |
|---|---|---|
| Integrated Node tests | 91/91 passed | ../deployment/node-tests.txt |
| All AI host C++ examples | 70/70 passed | ai-native-results.json |
| Existing independent numeric oracles | 38 | ai-native-results.json |
| New deployment native assertions | 44/44 passed | ../deployment/native-results.json |
| New shipped Clang/Wasm examples | 4/4 passed | ../ai-deployment-compiler-results.json |
| Focused browser controls/layout | Passed within recorded scope | ../deployment/BROWSER_REVIEW.md |

The full AI inventory contains 70 lessons; integrated checks cover lesson structure, prerequisites, source/fixture integrity and existing numeric engines. The host run recompiles all 70 AI examples. Earlier native framework experiments are retained evidence; their source/data regression checks run in the integrated suite, but all framework experiments were not rerun in this closure batch.

## Deployment evidence and limits

An actually trained digit MLP exports to ONNX opset 17 and executes through ONNX Runtime CPU. Output/intermediate parity is checked for batches 1, 7 and 64, optimized/unoptimized execution, layout round trips and rejected bad shapes/operators. Export uses an explicitly pinned legacy path, not a claim about every exporter/backend.

Actual QDQ INT8 PTQ reaches 98.89% held-out digit accuracy versus 99.11% FP32. Training-only calibration, rounding, clipping and FP16/BF16 representation are checked. The QAT recipe really optimizes fake-quant operations and reaches 99.11%, but executes in fake-quant float; it is not lowered INT8 deployment.

Distillation, zeroed dense weights and rank-eight factors have measured accuracy, parameters, nonzeros, serialized size and 30 CPU pipeline latency samples. The student reaches 93.78%; low-rank reaches 74.89%, exposing the quality cost. No speedup is forced. Measurements exclude camera capture, GPU transfer and networking.

Audio/token components run actual STFT/inverse, exhaustive CTC probability comparison, multilingual UTF-8 round trip, full/cached causal attention parity, sampling and labeled TF-IDF retrieval. No trained ASR/TTS/LLM/VLM checkpoint or factual generated-answer evaluation is claimed. DDP, accelerator partitioning and target-board measurements remain outside the executed evidence.

Current authoring: project/deployment/build.py and native/ai-deployment/verify.py. UI/data: assets/deployment-labs.js and assets/content-deployment-results.js. Report: project/deployment/report.cjs; project/review/write_report.cjs delegates here. Acceptance ledgers remain in foundations/mechanics/stability/architecture/models/training/deployment. Exact subject/topic scope is in PROJECT_STATUS.md.

Previous AI30–32 workflow audit is preserved in project/training/AUDIT.md; AI25–29 reconstructed evidence is in project/models/AUDIT.md (72 native checks, not the earlier unsaved 104 claim). Earlier C++ closure/CMake evidence is retained, not rerun. Direct-file/offline QA remains deferred by user instruction. Full mobile, theme, accessibility and release validation remain open. AI acceptance is a teaching contract, not production safety certification.
