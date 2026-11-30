window.STUDIO_CV_REVIEW.push(...[
  {
    "id": "CV-05",
    "title": "Optical flow and motion",
    "scope": "Brightness assumptions, Lucas-Kanade, pyramids, dense flow, motion limits and validation",
    "lessons": [
      "motion-and-flow"
    ],
    "review": "Brightness assumptions, LK normal equations/conditioning, pyramids, sparse/dense scope and motion validation. Actual OpenCV LK/Farneback plus controlled displacement and backward checks.",
    "change": "Declared teaching scope accepted with bounded CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching curriculum accepted. Real-camera/device performance, production model/rig validation and broad browser/release checks remain separate or deferred.",
    "sources": [
      [
        "OpenCV flow API",
        "https://docs.opencv.org/4.12.0/dc/d6b/group__video__track.html"
      ],
      [
        "Optical flow tutorial",
        "https://docs.opencv.org/4.12.0/d4/dee/tutorial_optical_flow.html"
      ],
      [
        "Lucas–Kanade original",
        "https://ijcai.org/proceedings/1981/127"
      ]
    ],
    "evidence": [
      "native/cv-motion/verify.py",
      "project/cv-motion/native-results.json",
      "project/cv-motion-fixtures.json",
      "tests/cv-motion.test.cjs"
    ]
  },
  {
    "id": "CV-06",
    "title": "Stereo and depth",
    "scope": "Rectification, disparity, triangulation, uncertainty, occlusion and metric depth",
    "lessons": [
      "stereo-and-depth"
    ],
    "review": "Rectification, matching/SGBM, disparity scaling, triangulation, metric units, uncertainty and occlusion. CPU reference checks known geometry and actual synthetic stereo matching.",
    "change": "Declared teaching scope accepted with bounded CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching curriculum accepted. Real-camera/device performance, production model/rig validation and broad browser/release checks remain separate or deferred.",
    "sources": [
      [
        "Stereo and triangulation",
        "https://docs.opencv.org/4.12.0/d9/d0c/group__calib3d.html"
      ],
      [
        "StereoSGBM",
        "https://docs.opencv.org/4.12.0/d2/d85/classcv_1_1StereoSGBM.html"
      ],
      [
        "Stereo depth tutorial",
        "https://docs.opencv.org/4.12.0/dd/d53/tutorial_py_depthmap.html"
      ]
    ],
    "evidence": [
      "native/cv-motion/verify.py",
      "project/cv-motion/native-results.json",
      "project/cv-motion-fixtures.json",
      "tests/cv-motion.test.cjs"
    ]
  },
  {
    "id": "CV-07",
    "title": "Calibration and surround view",
    "scope": "Camera calibration, distortion correction, bird-eye/bowl projection, seam selection, exposure and blending",
    "lessons": [
      "calibration-and-surround"
    ],
    "review": "Intrinsics/extrinsics, capture/calibration quality, pinhole/fisheye contracts, ground/bowl projection, seams/exposure/blending and synchronization. Actual synthetic calibration and fisheye roundtrip; surface/blend arithmetic only, not physical four-camera stitching.",
    "change": "Declared teaching scope accepted with bounded CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching curriculum accepted. Real-camera/device performance, production model/rig validation and broad browser/release checks remain separate or deferred.",
    "sources": [
      [
        "Calibration",
        "https://docs.opencv.org/4.12.0/d9/d0c/group__calib3d.html"
      ],
      [
        "Fisheye model",
        "https://docs.opencv.org/4.12.0/db/d58/group__calib3d__fisheye.html"
      ],
      [
        "Blenders",
        "https://docs.opencv.org/4.12.0/d9/d46/group__stitching__blend.html"
      ],
      [
        "Exposure compensation",
        "https://docs.opencv.org/4.12.0/dd/dff/group__stitching__exposure.html"
      ]
    ],
    "evidence": [
      "native/cv-motion/verify.py",
      "project/cv-motion/native-results.json",
      "project/cv-motion-fixtures.json",
      "tests/cv-motion.test.cjs"
    ]
  },
  {
    "id": "CV-08",
    "title": "Spatial data and registration",
    "scope": "Point clouds, voxel/pillar/range representations, clustering, ground removal, ICP and 3D boxes",
    "lessons": [
      "clouds-and-registration"
    ],
    "review": "Frames, voxel/pillar/range representations, ground removal/clustering, ICP and boxes. Executed NumPy ICP with recovered rigid pose, synthetic ground RANSAC and clustering; no LiDAR benchmark.",
    "change": "Declared teaching scope accepted with bounded CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching curriculum accepted. Real-camera/device performance, production model/rig validation and broad browser/release checks remain separate or deferred.",
    "sources": [
      [
        "ICP concepts",
        "https://www.open3d.org/docs/release/tutorial/pipelines/icp_registration.html"
      ],
      [
        "Point cloud operations",
        "https://www.open3d.org/docs/release/tutorial/geometry/pointcloud.html"
      ],
      [
        "Voxel representations",
        "https://www.open3d.org/docs/release/tutorial/geometry/voxelization.html"
      ]
    ],
    "evidence": [
      "native/cv-motion/verify.py",
      "project/cv-motion/native-results.json",
      "project/cv-motion-fixtures.json",
      "tests/cv-motion.test.cjs"
    ]
  },
  {
    "id": "PER-01",
    "title": "Detection pipeline contracts",
    "scope": "Preprocess, version-specific YOLO graph/head/assignment/loss, decoding, letterbox inversion and NMS",
    "lessons": [
      "detection-pipeline-contract"
    ],
    "review": "Version-scoped original YOLOv5 versus YOLOv8 detection concepts, head/assignment/loss links, image and score contracts, decoding, inverse letterbox and NMS. Synthetic I/O and actual CPU NMS; no trained detector execution.",
    "change": "Declared teaching scope accepted with bounded CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching curriculum accepted. Real-camera/device performance, production model/rig validation and broad browser/release checks remain separate or deferred.",
    "sources": [
      [
        "YOLOv8 architecture scope",
        "https://docs.ultralytics.com/models/yolov8/"
      ],
      [
        "Ultralytics head reference",
        "https://docs.ultralytics.com/reference/nn/modules/head/"
      ],
      [
        "Ultralytics loss reference",
        "https://docs.ultralytics.com/reference/utils/loss/"
      ],
      [
        "OpenCV NMS",
        "https://docs.opencv.org/4.12.0/d6/d0f/group__dnn.html"
      ]
    ],
    "evidence": [
      "native/cv-motion/verify.py",
      "project/cv-motion/native-results.json",
      "project/cv-motion-fixtures.json",
      "tests/cv-motion.test.cjs"
    ]
  },
  {
    "id": "PER-02",
    "title": "Tracking and association",
    "scope": "Kalman/EKF/UKF, gating, assignment, track lifecycle, occlusion, ID switches and tracking metrics",
    "lessons": [
      "tracking-and-association"
    ],
    "review": "Kalman equations, EKF/UKF differences, gating, assignment/unmatched handling, lifecycle/occlusion and ID metrics. Actual OpenCV Kalman parity and SciPy assignment; Jacobian/sigma-point and lifecycle fixtures. No full EKF/UKF or HOTA benchmark.",
    "change": "Declared teaching scope accepted with bounded CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching curriculum accepted. Real-camera/device performance, production model/rig validation and broad browser/release checks remain separate or deferred.",
    "sources": [
      [
        "OpenCV Kalman filter",
        "https://docs.opencv.org/4.12.0/dd/d6a/classcv_1_1KalmanFilter.html"
      ],
      [
        "Linear assignment",
        "https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.linear_sum_assignment.html"
      ],
      [
        "SORT paper",
        "https://arxiv.org/abs/1602.00763"
      ],
      [
        "HOTA paper",
        "https://arxiv.org/abs/2009.07736"
      ]
    ],
    "evidence": [
      "native/cv-motion/verify.py",
      "project/cv-motion/native-results.json",
      "project/cv-motion-fixtures.json",
      "tests/cv-motion.test.cjs"
    ]
  }
]);
