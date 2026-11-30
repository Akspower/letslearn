window.STUDIO_TESTING_REVIEW.push(...[
  {
    "id": "VFY-10",
    "title": "Dataset splits and model evaluation",
    "scope": "Dataset/model evaluation: leakage/annotation audits, class/condition slices, threshold sweeps, calibration, robustness/OOD and confidence intervals",
    "lessons": [
      "vfy-drive-splits"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Retain split identities, metric definition and uncertainty rather than one headline accuracy. Observed: scene disjoint; injected shared drive caught; validation TP FP FN TN; night miss visible; frozen threshold on shifted test. Limits and setup are stated in the lesson and native companion.",
    "change": "Delivered interactive lesson, worked example and verified portable C++ with focused practical evidence.",
    "next": "Networks NET-01–14. Physical hardware, licensed tools and release checks remain separately tracked.",
    "sources": [
      [
        "scikit-learn: calibration",
        "https://scikit-learn.org/stable/modules/calibration.html"
      ],
      [
        "GroupKFold",
        "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html"
      ]
    ],
    "evidence": [
      "native/testing-closure/README.md",
      "project/testing-closure-fixtures.json",
      "project/testing-closure-compiler-results.json",
      "project/testing-closure/host-results.json",
      "project/testing-closure/browser-results.json",
      "examples/vfy_drive_splits.cpp"
    ]
  },
  {
    "id": "VFY-11",
    "title": "Checking inference backends against a reference",
    "scope": "Export/quantization/backend parity, unsupported-operator fallback, intermediate activations, preprocessing/postprocessing and dynamic shapes",
    "lessons": [
      "vfy-backend-parity"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Localize the first mismatch and compare task-level accuracy as well as tensor error. Observed: dynamic shape 1; center and score 1; dynamic shape 5; center and score 5; threshold flip despite bounded error; double normalization first difference at center. Limits and setup are stated in the lesson and native companion.",
    "change": "Delivered interactive lesson, worked example and verified portable C++ with focused practical evidence.",
    "next": "Networks NET-01–14. Physical hardware, licensed tools and release checks remain separately tracked.",
    "sources": [
      [
        "ONNX Runtime providers",
        "https://onnxruntime.ai/docs/execution-providers/"
      ],
      [
        "Quantization guide",
        "https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html"
      ]
    ],
    "evidence": [
      "native/testing-closure/README.md",
      "project/testing-closure-fixtures.json",
      "project/testing-closure-compiler-results.json",
      "project/testing-closure/host-results.json",
      "project/testing-closure/browser-results.json",
      "examples/vfy_backend_parity.cpp"
    ]
  },
  {
    "id": "VFY-12",
    "title": "GPU/graphics: indexing, synchronization, races",
    "scope": "GPU/graphics: indexing, synchronization, races, precision, resource lifetime, barriers/layouts, image comparisons and validation layers",
    "lessons": [
      "vfy-gpu-oracles"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Require correct output plus available diagnostic checks; a clean tool report alone is insufficient. Observed: two-pass CPU oracle + sentinel 1; two-pass CPU oracle + sentinel 8; two-pass CPU oracle + sentinel 9; two-pass CPU oracle + sentinel 17; odd RGB rows with padding; API diagnostic queried. Limits and setup are stated in the lesson and native companion.",
    "change": "Delivered interactive lesson, worked example and verified portable C++ with focused practical evidence.",
    "next": "Networks NET-01–14. Physical hardware, licensed tools and release checks remain separately tracked.",
    "sources": [
      [
        "OpenGL memory barrier",
        "https://registry.khronos.org/OpenGL-Refpages/gl4/html/glMemoryBarrier.xhtml"
      ],
      [
        "NVIDIA Compute Sanitizer",
        "https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html"
      ]
    ],
    "evidence": [
      "native/testing-closure/README.md",
      "project/testing-closure-fixtures.json",
      "project/testing-closure-compiler-results.json",
      "project/testing-closure/host-results.json",
      "project/testing-closure/browser-results.json",
      "examples/vfy_gpu_oracles.cpp"
    ]
  },
  {
    "id": "VFY-13",
    "title": "Camera and media integrity",
    "scope": "Camera/media: sequence/timestamp continuity, colors/stride/planes, synchronization, black/corrupt frames, disconnect/reconnect and EOS",
    "lessons": [
      "vfy-camera-recovery"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Reproduce the fault with traceable input and verify recovery/shutdown. Observed: injected faults and subsequent valid frame epoch 0; drained EOS epoch 0; injected faults and subsequent valid frame epoch 1; drained EOS epoch 1. Limits and setup are stated in the lesson and native companion.",
    "change": "Delivered interactive lesson, worked example and verified portable C++ with focused practical evidence.",
    "next": "Networks NET-01–14. Physical hardware, licensed tools and release checks remain separately tracked.",
    "sources": [
      [
        "GStreamer appsrc",
        "https://gstreamer.freedesktop.org/documentation/app/appsrc.html"
      ],
      [
        "V4L2 buffer fields",
        "https://docs.kernel.org/userspace-api/media/v4l/buffer.html"
      ]
    ],
    "evidence": [
      "native/testing-closure/README.md",
      "project/testing-closure-fixtures.json",
      "project/testing-closure-compiler-results.json",
      "project/testing-closure/host-results.json",
      "project/testing-closure/browser-results.json",
      "examples/vfy_camera_recovery.cpp"
    ]
  },
  {
    "id": "VFY-14",
    "title": "Measuring latency and throughput",
    "scope": "Timing/performance: warm-up, device versus wall time, p50/p95/p99, throughput/frame age, jitter, allocations/copies, CPU/GPU load",
    "lessons": [
      "vfy-frame-age"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Preserve workload/configuration and compare distributions, not a single fastest measurement. Observed: payload equality and monotonic timing; nearest-rank independent toy oracle. Limits and setup are stated in the lesson and native companion.",
    "change": "Delivered interactive lesson, worked example and verified portable C++ with focused practical evidence.",
    "next": "Networks NET-01–14. Physical hardware, licensed tools and release checks remain separately tracked.",
    "sources": [
      [
        "Python performance counter",
        "https://docs.python.org/3/library/time.html#time.perf_counter_ns"
      ],
      [
        "CUDA event timing",
        "https://docs.nvidia.com/cuda/cuda-runtime-api/group__CUDART__EVENT.html"
      ]
    ],
    "evidence": [
      "native/testing-closure/README.md",
      "project/testing-closure-fixtures.json",
      "project/testing-closure-compiler-results.json",
      "project/testing-closure/host-results.json",
      "project/testing-closure/browser-results.json",
      "examples/vfy_frame_age.cpp"
    ]
  },
  {
    "id": "VFY-15",
    "title": "Stress, soak and resource limits",
    "scope": "Stress/load/soak/thermal/power, resource exhaustion, storage/network delays, clock variation and repeated start/stop",
    "lessons": [
      "vfy-bounded-stress"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Observe bounded memory, latency, recovery and degradation under the declared scenario. Observed: sixteen bounded overload stall drain cycles. Limits and setup are stated in the lesson and native companion.",
    "change": "Delivered interactive lesson, worked example and verified portable C++ with focused practical evidence.",
    "next": "Networks NET-01–14. Physical hardware, licensed tools and release checks remain separately tracked.",
    "sources": [
      [
        "GStreamer queue limits",
        "https://gstreamer.freedesktop.org/documentation/coreelements/queue.html"
      ],
      [
        "Linux thermal framework",
        "https://docs.kernel.org/driver-api/thermal/sysfs-api.html"
      ]
    ],
    "evidence": [
      "native/testing-closure/README.md",
      "project/testing-closure-fixtures.json",
      "project/testing-closure-compiler-results.json",
      "project/testing-closure/host-results.json",
      "project/testing-closure/browser-results.json",
      "examples/vfy_bounded_stress.cpp"
    ]
  },
  {
    "id": "VFY-16",
    "title": "Simulation, fault injection and replay",
    "scope": "MIL/SIL/PIL/HIL/VIL, fault injection, replay, scenario coverage, simulated versus measured signals",
    "lessons": [
      "vfy-replay-boundaries"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "State exactly which component is real and which requirement the setup can support. Observed: fault deadline and recovery trace; same seed/sequence replay. Limits and setup are stated in the lesson and native companion.",
    "change": "Delivered interactive lesson, worked example and verified portable C++ with focused practical evidence.",
    "next": "Networks NET-01–14. Physical hardware, licensed tools and release checks remain separately tracked.",
    "sources": [
      [
        "ROS 2 recording and playback",
        "https://docs.ros.org/en/rolling/Tutorials/Beginner-CLI-Tools/Recording-And-Playing-Back-Data/Recording-And-Playing-Back-Data.html"
      ],
      [
        "CARLA synchronous mode",
        "https://carla.readthedocs.io/en/latest/adv_synchrony_timestep/"
      ]
    ],
    "evidence": [
      "native/testing-closure/README.md",
      "project/testing-closure-fixtures.json",
      "project/testing-closure-compiler-results.json",
      "project/testing-closure/host-results.json",
      "project/testing-closure/browser-results.json",
      "examples/vfy_replay_boundaries.cpp"
    ]
  },
  {
    "id": "VFY-17",
    "title": "Safety analysis and diagnostic coverage",
    "scope": "Functional safety/SOTIF/process context, FMEA/FTA, diagnostic coverage concepts, tool qualification and independent review",
    "lessons": [
      "vfy-safety-evidence"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Explain educational evidence versus a product's actual safety/certification process. Observed: toy fault tree needs stale AND unavailable monitor. Limits and setup are stated in the lesson and native companion.",
    "change": "Delivered interactive lesson, worked example and verified portable C++ with focused practical evidence.",
    "next": "Networks NET-01–14. Physical hardware, licensed tools and release checks remain separately tracked.",
    "sources": [
      [
        "ISO 21448 overview",
        "https://www.iso.org/standard/77490.html"
      ],
      [
        "NASA IV&V",
        "https://www.nasa.gov/ivv/"
      ]
    ],
    "evidence": [
      "native/testing-closure/README.md",
      "project/testing-closure-fixtures.json",
      "project/testing-closure-compiler-results.json",
      "project/testing-closure/host-results.json",
      "project/testing-closure/browser-results.json",
      "examples/vfy_safety_evidence.cpp"
    ]
  },
  {
    "id": "VFY-18",
    "title": "Statistical reasoning: repeated trials, variability, uncertainty",
    "scope": "Statistical reasoning: repeated trials, variability, uncertainty, bootstrapping where appropriate, hypothesis-test assumptions and multiple-comparison caution",
    "lessons": [
      "vfy-paired-statistics"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Avoid claiming a gain from noise or data leakage; report assumptions and effect size. Observed: paired effect and CI sign convention. Limits and setup are stated in the lesson and native companion.",
    "change": "Delivered interactive lesson, worked example and verified portable C++ with focused practical evidence.",
    "next": "Networks NET-01–14. Physical hardware, licensed tools and release checks remain separately tracked.",
    "sources": [
      [
        "SciPy bootstrap",
        "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html"
      ],
      [
        "NIST engineering statistics handbook",
        "https://www.itl.nist.gov/div898/handbook/"
      ]
    ],
    "evidence": [
      "native/testing-closure/README.md",
      "project/testing-closure-fixtures.json",
      "project/testing-closure-compiler-results.json",
      "project/testing-closure/host-results.json",
      "project/testing-closure/browser-results.json",
      "examples/vfy_paired_statistics.cpp"
    ]
  },
  {
    "id": "VFY-19",
    "title": "Testing an interactive learning lab",
    "scope": "Website/lab correctness: navigation, keyboard/zoom/theme, offline assets, storage failures, Stop/Reset, stale run output and source integrity",
    "lessons": [
      "vfy-workbench-truth"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Confirm the lesson interface and numerical/code outputs remain usable and truthful. Observed: nineteen navigable lessons; keyboard opens final lesson; keyboard changes vfy-drive-splits; keyboard changes vfy-backend-parity; keyboard changes vfy-gpu-oracles; keyboard changes vfy-camera-recovery; keyboard changes vfy-frame-age; keyboard changes vfy-bounded-stress; keyboard changes vfy-replay-boundaries; keyboard changes vfy-safety-evidence; keyboard changes vfy-paired-statistics; keyboard changes vfy-workbench-truth; exact editor/download source; theme changes; selected lesson fits at CSS zoom 125%; real browser compiler runs edited source; stdin invalidates displayed result; stop invalidates actual pending run; reset restores original and clears output; late A discarded while B is pending; current controlled callback accepted; standard change invalidates result; session notes survive rejected write with export warning; no unhandled page errors. Limits and setup are stated in the lesson and native companion.",
    "change": "Delivered interactive lesson, worked example and verified portable C++ with focused practical evidence.",
    "next": "Networks NET-01–14. Physical hardware, licensed tools and release checks remain separately tracked.",
    "sources": [
      [
        "MDN Worker termination",
        "https://developer.mozilla.org/en-US/docs/Web/API/Worker/terminate"
      ],
      [
        "W3C WCAG 2.2",
        "https://www.w3.org/TR/WCAG22/"
      ]
    ],
    "evidence": [
      "native/testing-closure/README.md",
      "project/testing-closure-fixtures.json",
      "project/testing-closure-compiler-results.json",
      "project/testing-closure/host-results.json",
      "project/testing-closure/browser-results.json",
      "examples/vfy_workbench_truth.cpp"
    ]
  }
]);
