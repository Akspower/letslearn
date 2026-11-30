window.STUDIO_CAMERA_REVIEW.push(...[
  {
    "id": "SEN-07",
    "title": "Temperature/pressure/Hall/current/proximity/touch/force sensors, microphones and supporting machine-health measurements",
    "scope": "Temperature/pressure/Hall/current/proximity/touch/force sensors, microphones and supporting machine-health measurements",
    "lessons": [
      "supporting-sensors-and-health"
    ],
    "review": "Temperature/pressure references and transducers; Hall/shunt current; proximity/touch/force; microphones/audio/vibration; hysteresis/debounce and diagnostic context. Checked shunt power, linear RTD approximation, audio RMS/dBFS and state history; no physical transducer characterization.",
    "change": "Camera teaching scope completed with bounded native, compiler and live-control evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared teaching scope accepted. Physical characterization, full EMVA compliance, production ISP quality and hardware/road performance remain separate validation; broad browser/release and offline checks are deferred.",
    "sources": [
      [
        "TI sensing overview",
        "https://www.ti.com/technologies/sensing.html"
      ],
      [
        "Current-sensing approaches",
        "https://training-dev.ti.com/en-us/technologies/current-sensing-solutions"
      ]
    ],
    "evidence": [
      "native/camera-closure/verify.py",
      "native/camera-closure/README.md",
      "project/camera-closure/native-results.json",
      "project/camera-closure-fixtures.json",
      "project/camera-closure-compiler-results.json",
      "tests/camera-closure.test.cjs"
    ]
  },
  {
    "id": "SEN-08",
    "title": "Sensor electrical interfaces, power/reset/clock, trigger polarity",
    "scope": "Sensor electrical interfaces, power/reset/clock, trigger polarity, grounding/levels, cable/link budget, EMI context and environmental constraints",
    "lessons": [
      "sensor-links-and-bringup"
    ],
    "review": "Power/reset/clock dependencies, control versus pixel transport, SerDes/CSI/USB/Ethernet context, triggering, cabling/electrical considerations, payload/container traffic and layered fault isolation. Dependency and active-payload arithmetic executed; no undocumented board wiring or receiver throughput claim.",
    "change": "Camera teaching scope completed with bounded native, compiler and live-control evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared teaching scope accepted. Physical characterization, full EMVA compliance, production ISP quality and hardware/road performance remain separate validation; broad browser/release and offline checks are deferred.",
    "sources": [
      [
        "Linux camera-sensor driver responsibilities",
        "https://docs.kernel.org/driver-api/media/camera-sensor.html"
      ],
      [
        "V4L2 media API",
        "https://docs.kernel.org/userspace-api/media/v4l/v4l2.html"
      ]
    ],
    "evidence": [
      "native/camera-closure/verify.py",
      "native/camera-closure/README.md",
      "project/camera-closure/native-results.json",
      "project/camera-closure-fixtures.json",
      "project/camera-closure-compiler-results.json",
      "tests/camera-closure.test.cjs"
    ]
  },
  {
    "id": "SEN-09",
    "title": "Sensor characterization: noise/dark/flat-field images, color charts, distortion/focus/MTF test concepts",
    "scope": "Sensor characterization: noise/dark/flat-field images, color charts, distortion/focus/MTF test concepts, synchronization and thermal drift",
    "lessons": [
      "characterize-before-tuning"
    ],
    "review": "Repeatable dark/flat protocols, fixed versus temporal noise, pair differences, linearity/PTC, color/focus/MTF measurement context, held-out geometry, timestamp offset/jitter/drift and thermal control. Seeded pair-noise/PTC and synthetic flat/synchronization references executed; reusable measurement record supplied. Not an EMVA compliance or real lens MTF result.",
    "change": "Camera teaching scope completed with bounded native, compiler and live-control evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared teaching scope accepted. Physical characterization, full EMVA compliance, production ISP quality and hardware/road performance remain separate validation; broad browser/release and offline checks are deferred.",
    "sources": [
      [
        "EMVA linear characterization",
        "https://www.emva.org/wp-content/uploads/EMVA1288Linear_4.0Release.pdf"
      ],
      [
        "EMVA general characterization",
        "https://www.emva.org/wp-content/uploads/EMVA1288General_4.0Release.pdf"
      ]
    ],
    "evidence": [
      "native/camera-closure/verify.py",
      "native/camera-closure/README.md",
      "project/camera-closure/native-results.json",
      "project/camera-closure-fixtures.json",
      "project/camera-closure-compiler-results.json",
      "tests/camera-closure.test.cjs"
    ]
  },
  {
    "id": "SEN-10",
    "title": "Sensor fusion contracts: frame/unit/timestamp, calibration version, confidence/covariance",
    "scope": "Sensor fusion contracts: frame/unit/timestamp, calibration version, confidence/covariance, validity, missing data and degraded behavior",
    "lessons": [
      "sensor-message-contracts"
    ],
    "review": "Units/frames/capture clocks, calibration revisions, uncertainty, sequence history, invalid/stale/absent data, degraded behavior and fault replay. Checked numeric/metadata/time/sequence rejection including a rejected high sequence that must not poison accepted history. Small declared schema, not a production ROS message or vehicle safety policy.",
    "change": "Camera teaching scope completed with bounded native, compiler and live-control evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared teaching scope accepted. Physical characterization, full EMVA compliance, production ISP quality and hardware/road performance remain separate validation; broad browser/release and offline checks are deferred.",
    "sources": [
      [
        "Frame and unit conventions",
        "https://reps.openrobotics.org/rep-0103/"
      ],
      [
        "Mobile frame semantics",
        "https://reps.openrobotics.org/rep-0105/"
      ]
    ],
    "evidence": [
      "native/camera-closure/verify.py",
      "native/camera-closure/README.md",
      "project/camera-closure/native-results.json",
      "project/camera-closure-fixtures.json",
      "project/camera-closure-compiler-results.json",
      "tests/camera-closure.test.cjs"
    ]
  },
  {
    "id": "ISP-01",
    "title": "Raw sensing and corrections",
    "scope": "Black level, defects, lens shading, linearity, Bayer/RGB-IR and raw packing",
    "lessons": [
      "raw-packing-and-corrections"
    ],
    "review": "Named packed Bayer10 versus container/transport formats, pitch and buffer bounds, black offset, same-CFA defect handling, shading, linearity, correction order and CFA crop phase. Randomized RAW10 round trips, padded row extraction and correction arithmetic executed; no vendor ISP equivalence claim.",
    "change": "Camera teaching scope completed with bounded native, compiler and live-control evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared teaching scope accepted. Physical characterization, full EMVA compliance, production ISP quality and hardware/road performance remain separate validation; broad browser/release and offline checks are deferred.",
    "sources": [
      [
        "V4L2 packed10-bit Bayer layout",
        "https://docs.kernel.org/userspace-api/media/v4l/pixfmt-srggb10p.html"
      ],
      [
        "Camera measurement assumptions",
        "https://www.emva.org/standards-technology/emva-1288/"
      ]
    ],
    "evidence": [
      "native/camera-closure/verify.py",
      "native/camera-closure/README.md",
      "project/camera-closure/native-results.json",
      "project/camera-closure-fixtures.json",
      "project/camera-closure-compiler-results.json",
      "tests/camera-closure.test.cjs"
    ]
  },
  {
    "id": "ISP-02",
    "title": "Color and tone",
    "scope": "Demosaicing, white balance, color matrices, gamma, tone maps, HDR and color spaces",
    "lessons": [
      "color-tone-and-hdr"
    ],
    "review": "Bayer bilinear color reconstruction and boundaries; white balance/CCM order; primaries/white point/transfer functions; piecewise sRGB; clipping, tone mapping and exposure-normalized HDR with validity masks. Constant-patch demosaicing, linear color, sRGB roundtrip and HDR rejection executed. Not measured color calibration or production motion-compensated HDR.",
    "change": "Camera teaching scope completed with bounded native, compiler and live-control evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared teaching scope accepted. Physical characterization, full EMVA compliance, production ISP quality and hardware/road performance remain separate validation; broad browser/release and offline checks are deferred.",
    "sources": [
      [
        "sRGB color conversion reference",
        "https://www.w3.org/TR/css-color-4/#color-conversion-code"
      ],
      [
        "OpenCV color conversions",
        "https://docs.opencv.org/4.12.0/d8/d01/group__imgproc__color__conversions.html"
      ]
    ],
    "evidence": [
      "native/camera-closure/verify.py",
      "native/camera-closure/README.md",
      "project/camera-closure/native-results.json",
      "project/camera-closure-fixtures.json",
      "project/camera-closure-compiler-results.json",
      "tests/camera-closure.test.cjs"
    ]
  },
  {
    "id": "ISP-03",
    "title": "Image quality tradeoffs",
    "scope": "Denoising, sharpening, temporal processing, motion artefacts and quality measurement",
    "lessons": [
      "image-quality-and-temporal-tradeoffs"
    ],
    "review": "Spatial/temporal denoise and border/domain assumptions, unsharp overshoot, EMA lag/noise/reset, MSE/PSNR/SSIM concepts, task metrics and bandwidth/latency trade-offs. Executed synthetic spatial noise, impulse rejection, edge overshoot, EMA step/stationary variance and PSNR references. No SSIM benchmark, GPU timing or road performance claim.",
    "change": "Camera teaching scope completed with bounded native, compiler and live-control evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared teaching scope accepted. Physical characterization, full EMVA compliance, production ISP quality and hardware/road performance remain separate validation; broad browser/release and offline checks are deferred.",
    "sources": [
      [
        "OpenCV smoothing concepts",
        "https://docs.opencv.org/4.12.0/d4/d13/tutorial_py_filtering.html"
      ],
      [
        "Camera measurement framework",
        "https://www.emva.org/standards-technology/emva-1288/"
      ]
    ],
    "evidence": [
      "native/camera-closure/verify.py",
      "native/camera-closure/README.md",
      "project/camera-closure/native-results.json",
      "project/camera-closure-fixtures.json",
      "project/camera-closure-compiler-results.json",
      "tests/camera-closure.test.cjs"
    ]
  }
]);
