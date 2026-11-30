# CV foundations: reproducible CPU reference

Python 3.12, opencv-python-headless 4.12.0.88 (OpenCV 4.12.0), NumPy2.2.6; one OpenCV CPU thread. Synthetic fixtures are generated locally, requiring no downloaded image dataset.

```bash
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install opencv-python-headless==4.12.0.88 numpy==2.2.6
python3 native/cv-foundations/verify.py
python3 project/cv-foundations/build.py
node --test tests/cv-foundations.test.cjs
node tests/cpp-compiler.test.cjs cv-foundations
```

The builder needs g++ for the independent C++ examples. The browser does not need Python or OpenCV installed; it computes small JS visualizations, shows labeled recorded reference evidence and compiles editable C++ separately.

The 37 native checks cover correlation borders, separable equality, signed derivatives, channel order/ROI stride; morphology and connectivity; threshold/Sobel/Canny behavior; actual ORB/SIFT/FAST/Harris execution; robust homography with held-out geometric points and collinear rejection; homogeneous invariance, inverse mapping, affine equivalence and bilinear sampling.

These are bounded numerical/library checks, not real-camera/ADAS validation, detector ranking, GPU latency or target-board measurements. C++/JS visualizations do not claim to reimplement full ORB/SIFT/Canny. Homography residuals and ORB translation residuals use known synthetic truth. OpenCV interpolation can use coefficient quantization; JS defines explicit floating weights and nearest floor(x+.5).

Evidence: project/cv-foundations/native-results.json, node-tests.txt, build-log.txt and wasm-check.txt. Source hashes bind the native/C++ evidence. Do not reuse evidence after changing the source without checking affected behavior.
