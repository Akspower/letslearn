window.STUDIO_MATH_REVIEW.push(...[
  {
    "id": "MATH-02",
    "title": "Matrices and transformations",
    "scope": "Matrix multiplication, homogeneous transforms, rotations, quaternions, inverse and composition",
    "lessons": [
      "matrices-and-poses"
    ],
    "review": "Matrix shape and multiplication; rigid homogeneous transforms, inverse/composition; rotations, Euler/axis-angle and quaternion conventions/interpolation; rank and solve distinctions. Synthetic4x4 inverse/composition, point roundtrip and quaternion invariants executed.",
    "change": "Declared mathematics teaching scope accepted with focused numerical and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Synthetic numerical examples are not physical calibration, target-board validation or production solver certification. Broad browser/release checks remain deferred.",
    "sources": [
      [
        "Modern Robotics transforms",
        "https://modernrobotics.northwestern.edu/nu-gm-book-resource/3-3-1-homogeneous-transformation-matrices/"
      ],
      [
        "Quaternion conventions",
        "https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.transform.Rotation.from_quat.html"
      ]
    ],
    "evidence": [
      "native/math/verify.py",
      "project/math/native-results.json",
      "project/math-fixtures.json",
      "tests/math.test.cjs"
    ]
  },
  {
    "id": "MATH-03",
    "title": "Calculus and optimization",
    "scope": "Derivatives, partial derivatives, Jacobians, gradients, least squares and constrained optimization intuition",
    "lessons": [
      "derivatives-and-solvers"
    ],
    "review": "Derivatives, partials, chain rule, Jacobian/gradient/Hessian; camera sensitivity, linear/nonlinear/weighted/robust least squares; rank, solver choices, gradient descent, constraints and stopping. NumPy lstsq, finite-difference Jacobians, step regimes and projected scalar optimization executed.",
    "change": "Declared mathematics teaching scope accepted with focused numerical and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Synthetic numerical examples are not physical calibration, target-board validation or production solver certification. Broad browser/release checks remain deferred.",
    "sources": [
      [
        "NumPy least squares",
        "https://numpy.org/doc/2.3/reference/generated/numpy.linalg.lstsq.html"
      ],
      [
        "Convex optimization reference",
        "https://web.stanford.edu/~boyd/cvxbook/"
      ]
    ],
    "evidence": [
      "native/math/verify.py",
      "project/math/native-results.json",
      "project/math-fixtures.json",
      "tests/math.test.cjs"
    ]
  },
  {
    "id": "MATH-04",
    "title": "Probability and estimation",
    "scope": "Random variables, conditional probability, Bayes, covariance, uncertainty propagation and estimation",
    "lessons": [
      "probability-and-estimation"
    ],
    "review": "Random variables, distributions, conditional probability, independence, Bayes counts, likelihood/MLE/MAP, covariance/correlation, linearized propagation and calibration limitations. Bayes, PSD/propagation, estimator arithmetic and seeded Monte Carlo comparison executed.",
    "change": "Declared mathematics teaching scope accepted with focused numerical and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Synthetic numerical examples are not physical calibration, target-board validation or production solver certification. Broad browser/release checks remain deferred.",
    "sources": [
      [
        "MIT probability course",
        "https://ocw.mit.edu/courses/6-041-probabilistic-systems-analysis-and-applied-probability-fall-2010/"
      ],
      [
        "NumPy covariance",
        "https://numpy.org/doc/2.3/reference/generated/numpy.cov.html"
      ]
    ],
    "evidence": [
      "native/math/verify.py",
      "project/math/native-results.json",
      "project/math-fixtures.json",
      "tests/math.test.cjs"
    ]
  },
  {
    "id": "MATH-05",
    "title": "Signals and numerical methods",
    "scope": "Sampling, Fourier intuition, filters, discretization, floating point, conditioning and numerical differentiation",
    "lessons": [
      "sampling-and-numerics"
    ],
    "review": "Sampling/aliasing/Nyquist, DFT/FFT conventions, leakage/window/zero-padding, FIR/IIR/phase concepts, Euler discretization, floating-point conditioning and numerical differentiation. DirectDFT/FFT parity, alias/FIR, stable/unstable integration, derivative sweep and conditioning executed.",
    "change": "Declared mathematics teaching scope accepted with focused numerical and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Synthetic numerical examples are not physical calibration, target-board validation or production solver certification. Broad browser/release checks remain deferred.",
    "sources": [
      [
        "NumPy Fourier conventions",
        "https://numpy.org/doc/stable/reference/routines.fft.html"
      ],
      [
        "NumPy conditioning",
        "https://numpy.org/doc/2.3/reference/generated/numpy.linalg.cond.html"
      ]
    ],
    "evidence": [
      "native/math/verify.py",
      "project/math/native-results.json",
      "project/math-fixtures.json",
      "tests/math.test.cjs"
    ]
  },
  {
    "id": "MATH-06",
    "title": "Geometry for vision",
    "scope": "Projective geometry, epipolar constraints, triangulation, coordinate normalization and robust fitting",
    "lessons": [
      "projective-geometry-and-fitting"
    ],
    "review": "Projective scale, calibrated rays, E/F epipolar constraints, triangulation/scale/cheirality, homographies, DLT normalization/degeneracy, robust sampling and geometric residuals. SVD triangulation, normalized homography, degenerate rejection and seeded lineRANSAC/refit executed.",
    "change": "Declared mathematics teaching scope accepted with focused numerical and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Synthetic numerical examples are not physical calibration, target-board validation or production solver certification. Broad browser/release checks remain deferred.",
    "sources": [
      [
        "OpenCV epipolar geometry",
        "https://docs.opencv.org/4.12.0/da/de9/tutorial_py_epipolar_geometry.html"
      ],
      [
        "Calibration and triangulation",
        "https://docs.opencv.org/4.12.0/d9/d0c/group__calib3d.html"
      ]
    ],
    "evidence": [
      "native/math/verify.py",
      "project/math/native-results.json",
      "project/math-fixtures.json",
      "tests/math.test.cjs"
    ]
  }
]);
