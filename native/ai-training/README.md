# Learning workflows: AI30–32

Pinned reference setup: Python 3.12, PyTorch 2.9.1 CPU, scikit-learn 1.7.2 and pycocotools 2.0.10. One CPU thread. The program records its exact source hash with the results.

```bash
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install torch==2.9.1 --index-url https://download.pytorch.org/whl/cpu
python3 -m pip install scikit-learn==1.7.2 pycocotools==2.0.10
python3 native/ai-training/verify.py
python3 project/training/build.py
node project/review/content-fixes.cjs
npm test
node tests/cpp-compiler.test.cjs ai-training
```

## Experiments

- Real model/AdamW/StepLR/dropout training uses CPU bfloat16 autocast and CPU GradScaler. A checkpoint is written and loaded, restoring RNG, sampler order/cursor and optimizer state. Losses, parameters and continuation state match. Omitting optimizer state deliberately diverges. Separate tests cover unequal microbatch weighting, nonfinite update skipping and frozen-parameter BatchNorm buffers.
- Scikit-learn classification metrics and actual COCO bbox evaluation are compared with independent numeric oracles. Temperature fitting and test partitions are separate. Grouped bootstrap and identity metrics use small explicit teaching fixtures.
- Actual CPU optimizer steps train paired contrastive, masked reconstruction and pseudo-label consistency objectives. A deliberately wrong high-confidence teacher output remains visible in the audit. Active selection and terminal Q-learning are bounded arithmetic exercises, not claims of a trained driving policy.

## Boundaries

No CUDA, distributed-process, target-board, real-ADAS dataset or production safety validation is claimed. Recorded losses demonstrate the declared objectives; they are not downstream accuracy. Browser controls inspect saved data; editable C++ is compiled separately. Exact replay holds for the tested environment, not every software/device configuration.

Evidence: `project/training/native-results.json`, `project/training/node-tests.txt`, `project/review/ai-native-results.json`, `project/ai-training-compiler-results.json`, and `project/training/BROWSER_REVIEW.md`.
