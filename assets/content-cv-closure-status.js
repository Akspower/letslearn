window.STUDIO_CV_REVIEW.push(...[
  {
    "id": "PER-03",
    "title": "Sensor fusion",
    "scope": "Early/mid/late fusion, calibration/time alignment, frames, covariance, missing sensors and uncertainty",
    "lessons": [
      "fusion-with-uncertainty"
    ],
    "review": "Early/middle/late fusion; measurement/frame/time contracts; covariance, independence and correlation; association, dropout and uncertainty. CPU weighted least-squares, covariance transforms, temporal propagation and CI arithmetic.",
    "change": "Declared teaching scope accepted with focused synthetic CPU and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Real sensor/model/driver/device validation is not claimed. Broad browser/release checks remain deferred under the active policy.",
    "sources": [
      [
        "ROS frame conventions",
        "https://reps.openrobotics.org/rep-0103/"
      ],
      [
        "Mobile frames",
        "https://reps.openrobotics.org/rep-0105/"
      ],
      [
        "BEVFusion paper",
        "https://arxiv.org/abs/2205.13542"
      ]
    ],
    "evidence": [
      "native/cv-closure/verify.py",
      "project/cv-closure/native-results.json",
      "project/cv-closure-fixtures.json",
      "tests/cv-closure.test.cjs"
    ]
  },
  {
    "id": "PER-04",
    "title": "Driver monitoring",
    "scope": "Face/identity, landmarks, head pose/gaze, blink/eye closure, phone use, temporal logic and evaluation",
    "lessons": [
      "driver-state-over-time"
    ],
    "review": "Face/track/biometric identity distinction; landmarks/EAR; head-pose/gaze concepts; eye closure, phone cues, temporal logic and event evaluation. Synthetic landmark/time/event calculations; no trained DMS, PnP execution or driver validation.",
    "change": "Declared teaching scope accepted with focused synthetic CPU and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Real sensor/model/driver/device validation is not claimed. Broad browser/release checks remain deferred under the active policy.",
    "sources": [
      [
        "Landmark blink research",
        "https://cmp.felk.cvut.cz/ftp/articles/cech/Soukupova-TR-2016-05.pdf"
      ],
      [
        "PnP model-to-camera pose",
        "https://docs.opencv.org/4.12.0/d5/d1f/calib3d_solvePnP.html"
      ]
    ],
    "evidence": [
      "native/cv-closure/verify.py",
      "project/cv-closure/native-results.json",
      "project/cv-closure-fixtures.json",
      "tests/cv-closure.test.cjs"
    ]
  },
  {
    "id": "PER-05",
    "title": "Scene understanding",
    "scope": "Semantic/instance/panoptic segmentation, occupancy, 3D perception, multi-task outputs and real-world failure analysis",
    "lessons": [
      "scene-labels-and-space"
    ],
    "review": "Semantic/instance/panoptic contracts; mask recovery; confusion/IoU/PQ; occupancy and unknown space; 3D/BEV representations; multi-task losses and failure analysis. Synthetic metric, occupancy and masked-loss calculations; no full panoptic benchmark or learned scene model.",
    "change": "Declared teaching scope accepted with focused synthetic CPU and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Real sensor/model/driver/device validation is not claimed. Broad browser/release checks remain deferred under the active policy.",
    "sources": [
      [
        "Panoptic segmentation paper",
        "https://arxiv.org/abs/1801.00868"
      ],
      [
        "BEV feature fusion",
        "https://arxiv.org/abs/2205.13542"
      ]
    ],
    "evidence": [
      "native/cv-closure/verify.py",
      "project/cv-closure/native-results.json",
      "project/cv-closure-fixtures.json",
      "tests/cv-closure.test.cjs"
    ]
  }
]);
window.STUDIO_MATH_REVIEW=[
  {
    "id": "MATH-01",
    "title": "Vectors and coordinate frames",
    "scope": "Vectors, dot/cross products, bases, handedness, frame conventions and units",
    "lessons": [
      "vectors-and-frames"
    ],
    "review": "Vector meanings, orthonormal bases, dot/cross/projection, norms, handedness, point/direction distinctions, frame conventions and units. Executed arithmetic, proper-rotation, covariance-unit explanation and inverse/frame invariants.",
    "change": "Declared teaching scope accepted with focused synthetic CPU and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Real sensor/model/driver/device validation is not claimed. Broad browser/release checks remain deferred under the active policy.",
    "sources": [
      [
        "Coordinate conventions",
        "https://reps.openrobotics.org/rep-0103/"
      ],
      [
        "Frame meaning",
        "https://reps.openrobotics.org/rep-0105/"
      ]
    ],
    "evidence": [
      "native/cv-closure/verify.py",
      "project/cv-closure/native-results.json",
      "project/cv-closure-fixtures.json",
      "tests/cv-closure.test.cjs"
    ]
  }
];
