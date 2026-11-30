# Engineering mathematics: five-topic native companion

Python3 with NumPy2.3.5 was used for the recorded CPU run. The examples generate synthetic data locally with seed3406. No board, camera, model weights or network dataset is required. Host example builds use g++ C++17; the website includes its own Clang/Wasm C++ compiler.

```bash
python3 -m pip install numpy==2.3.5
python3 native/math/verify.py
python3 project/math/build.py
node --test tests/math.test.cjs
node tests/cpp-compiler.test.cjs math
```

## Independent experiments

- Rigid inverse versus general NumPy inverse; homogeneous composition, non-axis points and quaternion representation invariants.
- Analytic polynomial/camera Jacobians against finite differences; lstsq line fit and rank; gradient-descent stability and constrained optimum.
- Bayes counts; covariance PSD and linear propagation; seeded100000-sample Monte Carlo comparison with an explicit tolerance.
- Direct DFT versus NumPy FFT, inverse roundtrip, alias pair, FIR DC behavior, Euler stability, finite-difference step sweep and near-singular conditioning.
- SVD stereo triangulation, epipolar rank/residual, normalized DLT homography with degenerate rejection, seeded line RANSAC and consensus refit.

The editable C++ examples implement smaller transparent calculations. The Python reference implements the full SVD/DLT/RANSAC experiments listed above. Live controls calculate the stated small model and do not rerun the recorded native results.

## Exercises and expected changes

1. Compose translation and rotation in reverse order; predict the transformed point before running. An inverse roundtrip can pass with a physically incorrect but internally consistent calibration.
2. Make every regression x identical; the slope becomes unidentifiable. For the quadratic descent set α>1; error grows.
3. Increase the event prior while holding sensitivity/false-positive rate fixed; posterior rises. Add positive covariance; variance of a sum rises.
4. Increase sampling above twice the6 Hz input with guard band; the toy cosine stops folding below Nyquist. Sweep derivative h to observe both truncation and rounding.
5. Fit a homography from collinear points; reject the rank-deficient design. Remove stereo baseline; metric depth is no longer recoverable from that pair alone.

These are numerical correctness and teaching checks. Broad browser, release and direct-file/offline checks remain deferred under project/FAST_DELIVERY.md. Prior subjects' valid native evidence is retained rather than rerun.
