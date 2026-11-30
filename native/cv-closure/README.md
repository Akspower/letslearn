# Fusion, driver monitoring, scene understanding and vector foundations

These CPU reference experiments use Python 3 and NumPy (execution recorded with NumPy 2.3.5). They create synthetic data locally; no dataset or neural weights are required. C++ examples use C++17 and the bundled compiler, or host g++.

```bash
python3 -m pip install numpy==2.3.5
python3 native/cv-closure/verify.py
python3 project/cv-closure/build.py
node --test tests/cv-closure.test.cjs
node tests/cpp-compiler.test.cjs cv-closure
```

The builder compiles all four editable examples with g++, captures output and hashes source. The independent NumPy reference verifies weighted least squares, covariance transformation, time alignment, correlation/CI, EAR geometry, duration-weighted closure with missing intervals, event accounting, segmentation metrics, occupancy arithmetic, masked loss and vector/frame invariants. No physical sensor, trained fusion model, landmark network, solvePnP execution, full panoptic evaluator, real-driver diagnosis, road accuracy or target-board performance is claimed.

## Change and predict

- Fusion: change sensor variance from1 to9. Predict which measurement dominates. Add a shared bias: smaller variance does not remove bias.
- Monitoring: replace the unknown interval by closed and compute the new longest run. Then set every interval unknown; the fraction must become undefined, not0.
- Scene: make every prediction class0. Compare pixel accuracy with class IoUs; keep zero-union classes explicitly undefined.
- Math: reverse a cross product; negate one axis of a rotation and check determinant. A reflection is not a proper rotation.

Live UI controls recompute the small equations only. Recorded native outputs do not change with sliders. Focused checks are development evidence; broad browser/release and direct-file/offline checks remain deferred under project/FAST_DELIVERY.md.
