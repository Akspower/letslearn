# Perception architecture CPU lab

Run with Python 3.12 and PyTorch 2.9.1 CPU:

```bash
python3 native/ai-architecture/verify.py
python3 project/architecture/build.py
npm test
npm run test:architecture:compiler
```

The native source fixes float64, one CPU thread and seed 23. It checks independent interpolation formulas, filtering, transposed scatter, pixel-shuffle indexing, blocks and gradients, a complete tiny multi-task graph, tensor-lifetime accounting, 2D fusion and detector decoding/assignment/DFL. Results and a source hash are stored in `project/architecture/native-results.json`. The browser displays these actual observations; it does not execute Python. C++ examples are separate compiled arithmetic exercises.

Random-weight graphs do not demonstrate trained accuracy. The memory timeline is an explicit allocation/liveness model, not measured process or device memory. Minimal FPN/PAN/BiFPN-style recipes do not reproduce every named-paper component. The point matcher omits center sampling and level ranges. DFL uses an interior-bin target. No target-board benchmark is claimed.
