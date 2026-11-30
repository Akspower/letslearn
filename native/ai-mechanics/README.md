# Training-mechanics CPU lab

This is an executable companion to AI-09–13, not a board benchmark or a full model-training pipeline. The website works independently of this Python environment. The interactive curves inspect recorded values; editable C++ uses the separate bundled compiler.

## Reproduce

From the project root, create a Python 3.12 virtual environment and install the pinned CPU reference:

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install torch==2.9.1 --index-url https://download.pytorch.org/whl/cpu
python native/ai-mechanics/verify.py
python project/mechanics/build.py
python project/review/check_ai.py
npm test
npm run test:mechanics:compiler
```

The authoring builder also needs a host g++ supporting C++17. Node tests use Node's built-in test runner. No framework package is bundled into the ZIP. On other platforms, choose a supported matching PyTorch build and record any changed environment; do not silently claim the original CPU evidence.

## What runs

- Shared-node Jacobian, JVP, VJP and finite differences; leaf/nonleaf gradients, accumulation, detach/no-grad and disconnected-versus-zero cases.
- Real Conv1d input/kernel gradients, overlapping pooling, residual/zero/nonfinite derivatives and clipping.
- Fifteen activation functions with saved values/gradients and smooth-point finite differences; learned PReLU, SELU constants, coupled softmax and stable log-softmax.
- Weighted/smoothed/logits losses, focal, Dice, IoU/GIoU/DIoU/CIoU, invalid and ignored inputs, contrastive/triplet/angular arithmetic.
- Seven actual optimizer implementations compared to independently written scalar recurrences; Adam state restoration; actual L-BFGS repeated-closure quadratic solve.

The CIoU recipe differentiates alpha and uses epsilon 1e-12 in its denominator. A detached-alpha recipe has different gradients. Nondifferentiable activation markers use PyTorch's convention; gradient finite differences avoid kinks. JSON cannot preserve signed zero, so the browser-data equality test normalizes both serialized sides.

`project/mechanics/native-results.json` records the exact environment, individual checks and measured arrays. `assets/content-mechanics-results.js` is generated from those observations. Source hashes and observed C++ stdout live in `project/ai-mechanics-fixtures.json`. Host and shipped-Wasm execution are separate evidence files.

Full training checkpoints, scheduler replay, CNN training, quantization, ONNX parity, board timing and deployment behavior remain in their own topics. Offline/direct-file QA is deferred by user request. Changing a recipe requires regenerating data, rerunning checks and reviewing the acceptance ledger; a green old JSON is not proof that edited code passes.
