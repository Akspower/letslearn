# Deployment and compact generative workflows: AI33–36

Reference environment: Python 3.12; PyTorch 2.9.1 CPU; ONNX 1.19.1; ONNX Runtime 1.23.2; scikit-learn 1.7.2. Exact source hash and observed checks are recorded in project/deployment/native-results.json. Timing varies by host and load.

```bash
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install torch==2.9.1 --index-url https://download.pytorch.org/whl/cpu
python3 -m pip install onnx==1.19.1 onnxruntime==1.23.2 scikit-learn==1.7.2 cloudpickle==3.1.2
OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 python3 native/ai-deployment/verify.py
python3 project/deployment/build.py
node project/review/content-fixes.cjs
npm test
node tests/cpp-compiler.test.cjs ai-deployment
node project/review/write_report.cjs
```

The builder requires a host C++ compiler. Dependencies install only for development; website learners inspect recorded native results and run separate C++ through the bundled compiler.

## What executes

- A trained 64→32→10 digit model, fixed stratified train/test split, ONNX export with explicit legacy exporter/opset17, intermediate/output CPU parity, bad-input/operator rejection and layout checks.
- Actual QDQ INT8 post-training quantization with training-only calibration and held-out accuracy. An explicit fake-quant training recipe, separately labeled as float fake-quant evaluation rather than deployed INT8 QAT. Rounding/saturation and precision conversion checks.
- A distilled width-eight student, dense zeroed weights and rank-eight matrix factors. Actual accuracy, model size and 30 CPU pipeline latency samples after five warmups; no assumed speedup.
- Synthetic audio FFT/STFT round trip, exhaustive tiny CTC oracle, UTF-8 byte tokenizer, full/cached causal SDPA parity, KV byte arithmetic, seeded sampling, and labeled TF-IDF retrieval/abstention.

## Boundaries and artifacts

No accelerator, DDP, ASR/TTS checkpoint, LLM/VLM checkpoint or complete ADAS pipeline is executed. Cached attention is a component parity test, not a decoder model benchmark. The byte tokenizer is intentionally simple and not BPE. Retrieval scores do not prove factual generation.

Timing covers byte conversion, normalization, explicit input copy, ORT forward and softmax/argmax for one fixed digit, batch1 and one CPU thread. Held-out accuracy uses 450 digits. Camera capture, network, GPU transfer and rendering are excluded.

project/deployment/artifacts contains real ONNX graphs. unsupported.onnx is intentionally invalid for this runtime and verifies missing custom-operator rejection; it is not an inference model to deploy. Recorded browser controls do not retrain frameworks. Earlier evidence is retained separately.
