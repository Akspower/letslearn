window.STUDIO_CAMERA_REVIEW=[
  {
    "id": "SEN-01",
    "title": "Sensor classification",
    "scope": "Sensor classification; physical quantity, transduction, transfer function, sensitivity, resolution, range, accuracy/precision, repeatability, bias, noise, drift, hysteresis, bandwidth and latency",
    "lessons": [
      "measurements-and-datasheets"
    ],
    "review": "Sensor classification and transduction, transfer/sensitivity/range, resolution versus accuracy/precision/repeatability, bias/noise/drift/hysteresis, bandwidth/latency and uncertainty budgets. Synthetic calibration/held-out readings and uncertainty derivatives executed; datasheet exercise clearly separates real reference from invented pressure fixture.",
    "change": "Declared sensor teaching scope accepted with bounded numerical and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Physical sensors, unseen real calibration images, device performance and environmental characterization remain separate validation work; broad browser/release audits are deferred.",
    "sources": [
      [
        "Example inertial datasheet",
        "https://www.analog.com/media/en/technical-documentation/data-sheets/adxl354_adxl355.pdf"
      ],
      [
        "Camera characterization framework",
        "https://www.emva.org/standards-technology/emva-1288/"
      ]
    ],
    "evidence": [
      "native/camera-foundations/verify.py",
      "project/camera-foundations/native-results.json",
      "project/camera-foundations-fixtures.json",
      "tests/camera-foundations.test.cjs"
    ]
  },
  {
    "id": "SEN-02",
    "title": "ADC/DAC concepts, quantization, analog conditioning",
    "scope": "ADC/DAC concepts, quantization, analog conditioning, antialiasing, sampling rate versus bandwidth, calibration and clock/trigger synchronization",
    "lessons": [
      "conversion-and-sensor-clocks"
    ],
    "review": "ADC/DAC concepts, bin/coding conventions, quantization, conditioning/reference, anti-aliasing, sample rate/bandwidth, calibration and clocks/triggers. Executed quantizer bounds/variance, alias identity and clock/motion timing calculations. No physical ADC or trigger hardware verified.",
    "change": "Declared sensor teaching scope accepted with bounded numerical and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Physical sensors, unseen real calibration images, device performance and environmental characterization remain separate validation work; broad browser/release audits are deferred.",
    "sources": [
      [
        "ADC quantization derivation",
        "https://www.analog.com/media/en/training-seminars/tutorials/MT-229.pdf"
      ],
      [
        "Sampling and Fourier conventions",
        "https://numpy.org/doc/stable/reference/routines.fft.html"
      ]
    ],
    "evidence": [
      "native/camera-foundations/verify.py",
      "project/camera-foundations/native-results.json",
      "project/camera-foundations-fixtures.json",
      "tests/camera-foundations.test.cjs"
    ]
  },
  {
    "id": "SEN-03",
    "title": "CMOS/CCD, photodiodes/readout, rolling/global shutter",
    "scope": "CMOS/CCD, photodiodes/readout, rolling/global shutter, Bayer/RGB-IR/mono, HDR, event cameras, thermal/NIR, optical filters and illumination",
    "lessons": [
      "photons-shutters-and-spectrum"
    ],
    "review": "Photodiodes and CMOS/CCD readout, photon/read noise, exposure/gain/saturation, rolling/global timing, Bayer/RGB-IR/mono, HDR, NIR/thermal/filters/illumination and event concepts. Synthetic charge/timing/mosaic/event arithmetic executed; no sensor/HDR performance claim.",
    "change": "Declared sensor teaching scope accepted with bounded numerical and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Physical sensors, unseen real calibration images, device performance and environmental characterization remain separate validation work; broad browser/release audits are deferred.",
    "sources": [
      [
        "EMVA linear measurement model",
        "https://www.emva.org/wp-content/uploads/EMVA1288Linear_4.0Release.pdf"
      ],
      [
        "Shutter timing overview",
        "https://www.baslerweb.com/en-us/learning/cmos-rolling-shutter-cameras/"
      ],
      [
        "CMOS and CCD architecture context",
        "https://www.baslerweb.com/en/learning/ccd-cmos/"
      ]
    ],
    "evidence": [
      "native/camera-foundations/verify.py",
      "project/camera-foundations/native-results.json",
      "project/camera-foundations-fixtures.json",
      "tests/camera-foundations.test.cjs"
    ]
  },
  {
    "id": "SEN-04",
    "title": "Monocular/stereo/fisheye, lenses/projection models, FOV/DOF/MTF",
    "scope": "Monocular/stereo/fisheye, lenses/projection models, FOV/DOF/MTF, distortion, intrinsics/extrinsics, calibration targets and reprojection error",
    "lessons": [
      "camera",
      "optics-focus-and-calibration"
    ],
    "review": "Monocular/stereo/fisheye context, lens/projection/FOV/DOF/MTF, distortion, intrinsics/extrinsics, targets and held-out residual review. Existing focal-length lesson retained and expanded by a companion. Synthetic intrinsics fit and held-out image-grid reprojection executed; no unseen physical images, real lens calibration or MTF measurement claimed.",
    "change": "Declared sensor teaching scope accepted with bounded numerical and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Physical sensors, unseen real calibration images, device performance and environmental characterization remain separate validation work; broad browser/release audits are deferred.",
    "sources": [
      [
        "OpenCV camera calibration and 3D reconstruction",
        "https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html"
      ],
      [
        "OpenCV fisheye model",
        "https://docs.opencv.org/4.x/db/d58/group__calib3d__fisheye.html"
      ],
      [
        "FOV and focal length",
        "https://www.edmundoptics.eu/knowledge-center/application-notes/imaging/understanding-focal-length-and-field-of-view/"
      ],
      [
        "MTF concepts",
        "https://www.edmundoptics.com/knowledge-center/application-notes/optics/introduction-to-modulation-transfer-function"
      ],
      [
        "Calibration models",
        "https://docs.opencv.org/4.12.0/d9/d0c/group__calib3d.html"
      ]
    ],
    "evidence": [
      "native/camera-foundations/verify.py",
      "project/camera-foundations/native-results.json",
      "project/camera-foundations-fixtures.json",
      "tests/camera-foundations.test.cjs"
    ]
  },
  {
    "id": "SEN-05",
    "title": "LiDAR time-of-flight/scanning/returns/intensity, radar range/Doppler/angle, ultrasonic time-of-flight",
    "scope": "LiDAR time-of-flight/scanning/returns/intensity, radar range/Doppler/angle, ultrasonic time-of-flight, structured-light/ToF depth",
    "lessons": [
      "range-return-and-doppler"
    ],
    "review": "LiDAR timing/scanning/returns/intensity; radar range/Doppler/angle; ultrasonic timing; structured light/iToF; ambiguity, resolution/accuracy, weather/occlusion/interference. Executed synthetic FMCW beatFFT, range/Doppler/phase-wrap equations; no full hardware radar or range benchmark.",
    "change": "Declared sensor teaching scope accepted with bounded numerical and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Physical sensors, unseen real calibration images, device performance and environmental characterization remain separate validation work; broad browser/release audits are deferred.",
    "sources": [
      [
        "TI radar fundamentals",
        "https://www.ti.com/lit/wp/spyy005a/spyy005a.pdf"
      ],
      [
        "Radar measurement terminology",
        "https://dev.ti.com/tirex/explore/content/radar_academy_2_10_00_2/_build_radar_academy_2_10_00_2/source/introduction/terminology.html"
      ],
      [
        "ToF architecture and ambiguity",
        "https://www.analog.com/en/resources/analog-dialogue/articles/time-of-flight-system-design-part-1-system-overview.html"
      ]
    ],
    "evidence": [
      "native/camera-foundations/verify.py",
      "project/camera-foundations/native-results.json",
      "project/camera-foundations-fixtures.json",
      "tests/camera-foundations.test.cjs"
    ]
  },
  {
    "id": "SEN-06",
    "title": "Accelerometer/gyroscope/magnetometer, IMU biases/noise and integration drift, GNSS/RTK context",
    "scope": "Accelerometer/gyroscope/magnetometer, IMU biases/noise and integration drift, GNSS/RTK context, encoders, wheel odometry and time alignment",
    "lessons": [
      "inertial-motion-and-drift"
    ],
    "review": "Accelerometer specific force, gyro/magnetometer, biases/noise/gravity leakage/integration, GNSS/RTK limitations, encoders/wheel odometry and timing/reference points. Executed bias integration, gravity convention, wheel/count and differential-drive fixtures; no real receiver/IMU/vehicle validation.",
    "change": "Declared sensor teaching scope accepted with bounded numerical and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Teaching scope accepted. Physical sensors, unseen real calibration images, device performance and environmental characterization remain separate validation work; broad browser/release audits are deferred.",
    "sources": [
      [
        "IMU error mechanisms",
        "https://www.analog.com/en/resources/analog-dialogue/raqs/raq-issue-139.html"
      ],
      [
        "Example acceleration datasheet",
        "https://www.analog.com/media/en/technical-documentation/data-sheets/adxl354_adxl355.pdf"
      ],
      [
        "GNSS/RTK receiver concepts",
        "https://content.u-blox.com/sites/default/files/products/documents/u-blox8-M8_ReceiverDescrProtSpec_UBX-13003221.pdf"
      ]
    ],
    "evidence": [
      "native/camera-foundations/verify.py",
      "project/camera-foundations/native-results.json",
      "project/camera-foundations-fixtures.json",
      "tests/camera-foundations.test.cjs"
    ]
  }
];
