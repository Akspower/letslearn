# Schedules, initialization, normalization and regularization

Actual CPU PyTorch experiments for AI-14–17. The static website inspects recorded results; C++ executes independently through the bundled compiler. Python is not required to study the site.

From the project root:

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install torch==2.9.1 --index-url https://download.pytorch.org/whl/cpu
python native/ai-stability/verify.py
python project/stability/build.py
python project/review/check_ai.py
npm test
npm run test:stability:compiler
```

Reference: Python3.12, PyTorch2.9.1+cpu, float64, one CPU thread. Authoring additionally uses g++ C++17 and Node. Framework packages are not bundled. Record changed environments rather than claiming cross-platform bitwise parity.

## Contracts

- Seven actual schedulers; two parameter groups; twelve updates. Rate recorded before update, scheduler afterward. Plateau uses validation. Resume after update5 with optimizer/scheduler state; custom lambda logic reconstructed from source. EMA/SWA copy first snapshot.
- Six initialization families, six width64 ReLU layers, batch128, three seeds. Actual forward moments/variance/zero fraction and gradient RMS. Sum-of-output probe is not a task objective; the C++ recurrence is an idealized estimate, not measured statistics.
- NCHW [2,4,2,2] normalization with explicit affine/epsilon. Biased train variance versus unbiased running update, GN/LN/IN endpoints, RMS, wrong axes/modes, constant/degenerate inputs, frozen buffers and actual Conv–BN folding.
- Four predeclared regularization recipes, three seeds, fixed noisy train/validation/test sets,1000 updates. Curves use eval-mode MSE. First-stop candidate is frozen before diagnostic continuation. Test never selects model state. Fixed-mask C++ arithmetic and actual randomized dropout training are separate evidence.

`project/stability/native-results.json` includes source SHA-256, environment, checks and measured arrays. `assets/content-stability-results.js` is generated from those observations. Four C++ fixtures store hashes and observed output. Changes require regeneration and reruns; old green JSON does not certify edited code.

Current maintenance order: native experiment → authoring builder → host/compiler/integrated checks → human acceptance review → `project/review/track.cjs` → `project/review/write_report.cjs`. Historical generators may overwrite later prose; use only their owned inputs intentionally. Full mixed-precision/distributed training replay, target-board benchmarking and deployment parity are separate topics. Direct-file/offline verification remains deferred by user request.
