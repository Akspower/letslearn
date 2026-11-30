# Mathematics primary references and execution boundaries

The lessons use original explanations, derived examples and synthetic fixtures. Linked primary resources provide deeper follow-up; they are not bundled or reproduced.

- [Modern Robotics: homogeneous transforms](https://modernrobotics.northwestern.edu/nu-gm-book-resource/3-3-1-homogeneous-transformation-matrices/) supports the frame and composition conventions. Local examples independently compare rigid and general inverses.
- [SciPy quaternion conventions](https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.transform.Rotation.from_quat.html) documents scalar-first versus scalar-last conventions. Our explicit scalar-first Hamilton arithmetic is not a claim that SciPy was executed for quaternion tests.
- [NumPy2.3 least squares](https://numpy.org/doc/2.3/reference/generated/numpy.linalg.lstsq.html), [covariance](https://numpy.org/doc/2.3/reference/generated/numpy.cov.html) and [condition number](https://numpy.org/doc/2.3/reference/generated/numpy.linalg.cond.html) document related numerical operations. Actual execution uses NumPy2.3.5 as recorded in native-results.json.
- [Boyd and Vandenberghe](https://web.stanford.edu/~boyd/cvxbook/) is a deeper optimization reference. The exercises derive their own scalar/quadratic solutions and do not reproduce book exercises.
- [MIT probability course](https://ocw.mit.edu/courses/6-041-probabilistic-systems-analysis-and-applied-probability-fall-2010/) supplies further probability study. The alarm population and covariance numbers are original teaching fixtures.
- [NumPy FFT](https://numpy.org/doc/stable/reference/routines.fft.html) documents transform conventions; its moving stable documentation may differ from the recorded installed version.
- [OpenCV4.12 epipolar geometry](https://docs.opencv.org/4.12.0/da/de9/tutorial_py_epipolar_geometry.html) and [calibration](https://docs.opencv.org/4.12.0/d9/d0c/group__calib3d.html) provide camera geometry references. This batch executes independent NumPy SVD/DLT/RANSAC geometry, not new OpenCV library calls.

No paper benchmark, production solver certification, physical calibration or device acceleration is claimed. Browser event-contract tests exercise generated controls without constituting a visual browser audit. Prior MATH-01 evidence remains in the CV-closure batch.
