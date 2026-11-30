window.STUDIO_CV_REVIEW=[
  {
    "id": "CV-01",
    "title": "Pixels, filters and borders",
    "scope": "Image coordinates, channels, convolution/correlation, kernels, borders and separable filtering",
    "lessons": [
      "pixel-neighborhoods"
    ],
    "review": "Coordinates, channels, stride, correlation/convolution, signed depth, borders and separable filtering. Native OpenCV with independent numerical oracles; live arithmetic and editable C++.",
    "change": "Foundational teaching scope checked with synthetic CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Browser layout remains unverified after session refresh; real-camera/ADAS accuracy, detector benchmarking and target-board performance are separate.",
    "sources": [
      [
        "Filtering",
        "https://docs.opencv.org/4.12.0/d4/d86/group__imgproc__filter.html"
      ],
      [
        "Mat layout",
        "https://docs.opencv.org/4.12.0/d3/d63/classcv_1_1Mat.html"
      ],
      [
        "Color conversion",
        "https://docs.opencv.org/4.12.0/d8/d01/group__imgproc__color__conversions.html"
      ]
    ],
    "evidence": [
      "native/cv-foundations/verify.py",
      "project/cv-foundations/native-results.json",
      "project/cv-foundations-fixtures.json",
      "tests/cv-foundations.test.cjs"
    ]
  },
  {
    "id": "CV-02",
    "title": "Edges and morphology",
    "scope": "Gradients, Sobel/Canny, thresholds, erosion/dilation, opening/closing and connected components",
    "lessons": [
      "edges-and-regions"
    ],
    "review": "Gradient/Sobel scale, Canny stages with explicit blur, thresholds, morphology, opening/closing and connectivity. Native library operations and independent binary-mask oracle. Browser does not implement Canny.",
    "change": "Foundational teaching scope checked with synthetic CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Browser layout remains unverified after session refresh; real-camera/ADAS accuracy, detector benchmarking and target-board performance are separate.",
    "sources": [
      [
        "Edge operators",
        "https://docs.opencv.org/4.12.0/dd/d1a/group__imgproc__feature.html"
      ],
      [
        "Canny",
        "https://docs.opencv.org/4.12.0/da/d22/tutorial_py_canny.html"
      ],
      [
        "Morphology",
        "https://docs.opencv.org/4.12.0/d4/d86/group__imgproc__filter.html"
      ],
      [
        "Components",
        "https://docs.opencv.org/4.12.0/d3/dc0/group__imgproc__shape.html"
      ]
    ],
    "evidence": [
      "native/cv-foundations/verify.py",
      "project/cv-foundations/native-results.json",
      "project/cv-foundations-fixtures.json",
      "tests/cv-foundations.test.cjs"
    ]
  },
  {
    "id": "CV-03",
    "title": "Features and matching",
    "scope": "Harris, FAST, ORB, SIFT concepts, descriptors, distance tests, matching and RANSAC",
    "lessons": [
      "features-and-consensus"
    ],
    "review": "Harris/FAST/ORB/SIFT concepts and executed CPU operators, descriptor metrics, ambiguity tests, RANSAC, outliers and degeneracy. Held-out homography geometry and known translation; no detector benchmark.",
    "change": "Foundational teaching scope checked with synthetic CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Browser layout remains unverified after session refresh; real-camera/ADAS accuracy, detector benchmarking and target-board performance are separate.",
    "sources": [
      [
        "Matching",
        "https://docs.opencv.org/4.12.0/dc/dc3/tutorial_py_matcher.html"
      ],
      [
        "SIFT",
        "https://docs.opencv.org/4.12.0/da/df5/tutorial_py_sift_intro.html"
      ],
      [
        "FAST",
        "https://docs.opencv.org/4.12.0/df/d0c/tutorial_py_fast.html"
      ],
      [
        "Homography",
        "https://docs.opencv.org/4.12.0/d9/d0c/group__calib3d.html"
      ]
    ],
    "evidence": [
      "native/cv-foundations/verify.py",
      "project/cv-foundations/native-results.json",
      "project/cv-foundations-fixtures.json",
      "tests/cv-foundations.test.cjs"
    ]
  },
  {
    "id": "CV-04",
    "title": "Image transforms",
    "scope": "Affine/projective transforms, homography, inverse mapping, interpolation and coordinate conventions",
    "lessons": [
      "inverse-image-maps"
    ],
    "review": "Affine/projective geometry, composition, homogeneous division, inverse sampling, interpolation and invalid points. Native translation/affine equivalence, roundtrip, horizon and subpixel oracle.",
    "change": "Foundational teaching scope checked with synthetic CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Browser layout remains unverified after session refresh; real-camera/ADAS accuracy, detector benchmarking and target-board performance are separate.",
    "sources": [
      [
        "Transform API",
        "https://docs.opencv.org/4.12.0/da/d54/group__imgproc__transform.html"
      ],
      [
        "Calibration geometry",
        "https://docs.opencv.org/4.12.0/d9/d0c/group__calib3d.html"
      ],
      [
        "Transform tutorial",
        "https://docs.opencv.org/4.12.0/da/d6e/tutorial_py_geometric_transformations.html"
      ]
    ],
    "evidence": [
      "native/cv-foundations/verify.py",
      "project/cv-foundations/native-results.json",
      "project/cv-foundations-fixtures.json",
      "tests/cv-foundations.test.cjs"
    ]
  }
];
