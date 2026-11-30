# Model contracts: AI25–29

Run from the extracted project root using Python 3.12, PyTorch 2.9.1 CPU and torchvision 0.24.1 CPU:

```bash
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install torch==2.9.1 torchvision==0.24.1 --index-url https://download.pytorch.org/whl/cpu
python3 native/ai-models/verify.py
python3 project/models/build.py
npm test
node tests/cpp-compiler.test.cjs ai-models
```

The native program executes real operators and nine complete random-weight classifiers. It uses one CPU thread and seed 37. Most arithmetic checks use float64; classifiers use float32. Assertions compare independently written formulas, shape contracts and failure policies. A source hash binds the JSON evidence to the exact script.

Classifier measurements use batch 1 RGB 64×64, evaluation mode, two warmups and five timed forwards. The stored median is not a device ranking, real-data accuracy, thermal benchmark or complete perception-pipeline timing. Conv/Linear MAC hooks omit other operations. Reruns legitimately change timings.

The browser explorer reads saved native results. It does not execute Python or train networks. The separate C++ workbench executes edited C++ through the bundled compiler. Host and Wasm examples establish their bounded arithmetic, not board behavior.

Current native evidence: `project/models/native-results.json`. Compiler evidence: `project/ai-models-compiler-results.json`. Integrated tests: `project/models/node-tests.txt`. All AI host examples: `project/review/ai-native-results.json`.

No Jetson, Qualcomm or Renesas run is claimed. Direct-file/offline QA is deferred at the user's request. These exercises support learning and debugging; they are not production safety certification.
