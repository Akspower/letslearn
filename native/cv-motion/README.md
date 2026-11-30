# CV geometry and perception: six-topic CPU reference

Reference execution: OpenCV4.12.0 (opencv-python-headless4.12.0.88), NumPy2.2.6, SciPy1.17.0. CPU only, one OpenCV thread. All data is generated locally from fixed seeds; no camera images or model weights are downloaded.

```bash
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install opencv-python-headless==4.12.0.88 numpy==2.2.6 scipy==1.17.0
python3 native/cv-motion/verify.py
python3 project/cv-motion/build.py
node --test tests/cv-motion.test.cjs
node tests/cpp-compiler.test.cjs cv-motion
```

The builder needs g++. Studying the site does not require those native dependencies. Small live JavaScript models, editable bundled C++ execution and recorded Python-library results are separate mechanisms.

## What ran

- Sparse pyramidal LK with forward/backward checks and dense Farneback on known translation; independent normal equations and aperture rank test.
- OpenCV stereo rectification, metric triangulation and actual SGBM on known shifted texture, including fixed-point disparity conversion and depth sensitivity.
- Ten-view synthetic pinhole calibration with known intrinsics; fisheye point distortion/inversion; explicitly declared downward-camera surface sampling and feather/gain arithmetic.
- NumPy point-to-point ICP with SVD rigid updates, known transform recovery, floor-based voxel indices, synthetic plane RANSAC, radius clustering and axis-aligned bounds.
- Synthetic letterbox recovery, distance-distribution expectation and actual OpenCV class-agnostic/per-class NMS.
- OpenCV Kalman prediction/correction against independent matrix equations, Joseph covariance, SciPy optimal assignment, a finite-difference EKF range Jacobian, a scalar unscented transform and explicit lifecycle/ID-switch fixtures.

## Limits

No physical stereo/fisheye rig, four-camera panorama, road dataset, complete LiDAR localization, YOLO weights/training/mAP, production EKF/UKF tracker, or full HOTA evaluator is executed. Neural head/assignment/loss explanations are scoped to named detector families and linked to AI prerequisites; export tensors must be inspected for the exact deployed revision. Current vendor references can evolve.

The six C++ examples independently demonstrate core calculations. The registration C++ example is translation-only with known correspondences; the Python companion runs full rigid point-to-point ICP. The browser's sliders change small illustrative arithmetic, not saved library experiments. Synthetic residuals are not field accuracy or device latency.

Source hashes and observations live in project/cv-motion/native-results.json; fixtures, host build log and shipped compiler results are stored alongside it. Follow project/FAST_DELIVERY.md: reuse unchanged evidence and defer broad release/browser checks.
