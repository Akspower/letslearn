window.STUDIO_TOOLS_REVIEW.push(...[
  {
    "id": "TOOL-06",
    "title": "PyTorch, NumPy, ONNX tools",
    "scope": "PyTorch, NumPy, ONNX tools, graph viewers such as Netron, model evaluators and experiment tracking",
    "lessons": [
      "inspect-models-before-deploying"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "PyTorch evaluation/checkpoint/reproducibility workflow, ONNX/Netron/runtime/evaluation/tracking; original ONNX checker and CPU inference compared to NumPy. PyTorch/viewer optional unexecuted.",
    "change": "Remaining13 tools/Python/data teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "PyTorch reproducibility",
        "https://docs.pytorch.org/docs/stable/notes/randomness.html"
      ],
      [
        "ONNX checker",
        "https://onnx.ai/onnx/api/checker.html"
      ],
      [
        "ONNX Runtime Python",
        "https://onnxruntime.ai/docs/api/python/api_summary.html"
      ],
      [
        "Netron",
        "https://github.com/lutzroeder/netron"
      ]
    ],
    "evidence": [
      "project/tools-closure-fixtures.json",
      "project/tools-closure-compiler-results.json",
      "project/tools-closure/native-results.json",
      "native/tools-closure/README.md",
      "native/tools-closure/board-record.md",
      "native/tools-closure/model_lab.py",
      "native/tools-closure/verify.py",
      "tests/data-tools-labs.test.cjs"
    ]
  },
  {
    "id": "TOOL-07",
    "title": "TensorRT and supported NVIDIA SDK tools",
    "scope": "TensorRT and supported NVIDIA SDK tools; QAIRT/QNN tools; Renesas DNN/RoX tools",
    "lessons": [
      "vendor-inference-evidence-chain"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Versioned TensorRT/QAIRT-QNN/HyCo compatibility, graph partitions/calibration/latency/accuracy; actual host metadata/hash preflight and cost models. Vendor SDKs/targets unexecuted.",
    "change": "Remaining13 tools/Python/data teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "TensorRT documentation",
        "https://docs.nvidia.com/deeplearning/tensorrt/latest/"
      ],
      [
        "IQ-9075 overview",
        "https://dragonwingdocs.qualcomm.com/Linux/devices/iq9075-evk/device-overview"
      ],
      [
        "Renesas HyCo",
        "https://www.renesas.com/en/software-tool/hybrid-compiler-hyco"
      ]
    ],
    "evidence": [
      "project/tools-closure-fixtures.json",
      "project/tools-closure-compiler-results.json",
      "project/tools-closure/native-results.json",
      "native/tools-closure/README.md",
      "native/tools-closure/board-record.md",
      "native/tools-closure/model_lab.py",
      "native/tools-closure/verify.py",
      "tests/data-tools-labs.test.cjs"
    ]
  },
  {
    "id": "TOOL-08",
    "title": "Wireshark/tshark/tcpdump, SocketCAN/can-utils, CANoe/CANalyzer and related licensed tools where available",
    "scope": "Wireshark/tshark/tcpdump, SocketCAN/can-utils, CANoe/CANalyzer and related licensed tools where available",
    "lessons": [
      "protocol-tools-by-layer"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Capture/decode layers, Wireshark/tshark/tcpdump, SocketCAN/can-utils and licensed CAN tools; original PCAP generation/parser and malformed frames checked. No live capture/bus or licensed execution.",
    "change": "Remaining13 tools/Python/data teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "SocketCAN",
        "https://docs.kernel.org/networking/can.html"
      ],
      [
        "Wireshark guide",
        "https://www.wireshark.org/docs/wsug_html_chunked/"
      ],
      [
        "can-utils",
        "https://github.com/linux-can/can-utils"
      ],
      [
        "Vector CANoe",
        "https://www.vector.com/int/en/products/products-a-z/software/canoe/"
      ]
    ],
    "evidence": [
      "project/tools-closure-fixtures.json",
      "project/tools-closure-compiler-results.json",
      "project/tools-closure/native-results.json",
      "native/tools-closure/README.md",
      "native/tools-closure/board-record.md",
      "native/tools-closure/model_lab.py",
      "native/tools-closure/verify.py",
      "tests/data-tools-labs.test.cjs"
    ]
  },
  {
    "id": "TOOL-09",
    "title": "GoogleTest/Catch2/CTest, pytest, coverage tools",
    "scope": "GoogleTest/Catch2/CTest, pytest, coverage tools, fuzz/property tools, VectorCAST, static-analysis/safety tools",
    "lessons": [
      "requirements-to-test-evidence"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Requirements/oracles, CTest/framework roles, pytest/property/mutation/coverage/static/safety distinctions and VectorCAST workflow; actual17 pytest cases, JUnit/coverage and detected deliberate mutant. No certification claim.",
    "change": "Remaining13 tools/Python/data teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "Pytest assertions",
        "https://docs.pytest.org/en/stable/how-to/assert.html"
      ],
      [
        "Coverage.py branch measurement",
        "https://coverage.readthedocs.io/en/latest/branch.html"
      ],
      [
        "GoogleTest primer",
        "https://google.github.io/googletest/primer.html"
      ],
      [
        "VectorCAST",
        "https://www.vector.com/int/en/products/products-a-z/software/vectorcast/"
      ]
    ],
    "evidence": [
      "project/tools-closure-fixtures.json",
      "project/tools-closure-compiler-results.json",
      "project/tools-closure/native-results.json",
      "native/tools-closure/README.md",
      "native/tools-closure/board-record.md",
      "native/tools-closure/model_lab.py",
      "native/tools-closure/verify.py",
      "tests/data-tools-labs.test.cjs"
    ]
  },
  {
    "id": "TOOL-10",
    "title": "ROS 2 CLI/launch/TF/RViz/bags, Gazebo, CARLA",
    "scope": "ROS 2 CLI/launch/TF/RViz/bags, Gazebo, CARLA, Isaac Sim/ROS/Lab, MATLAB/Simulink/CarSim where applicable",
    "lessons": [
      "simulation-tools-one-scenario"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "ROS2 CLI/launch/QoS/TF/RViz/bags and simulator ownership, clock/scenario/oracle/faults; bounded host freshness/replay scenario executed, actual middleware/simulators unexecuted.",
    "change": "Remaining13 tools/Python/data teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "ROS2 Jazzy concepts",
        "https://docs.ros.org/en/jazzy/Concepts.html"
      ],
      [
        "CARLA synchrony",
        "https://carla.readthedocs.io/en/0.9.15/adv_synchrony_timestep/"
      ],
      [
        "Isaac Sim requirements",
        "https://docs.isaacsim.omniverse.nvidia.com/latest/installation/requirements.html"
      ],
      [
        "Gazebo Harmonic",
        "https://gazebosim.org/docs/harmonic/"
      ]
    ],
    "evidence": [
      "project/tools-closure-fixtures.json",
      "project/tools-closure-compiler-results.json",
      "project/tools-closure/native-results.json",
      "native/tools-closure/README.md",
      "native/tools-closure/board-record.md",
      "native/tools-closure/model_lab.py",
      "native/tools-closure/verify.py",
      "tests/data-tools-labs.test.cjs"
    ]
  },
  {
    "id": "TOOL-11",
    "title": "Docker/containers, package/environment management, artifact/dataset tracking",
    "scope": "Docker/containers, package/environment management, artifact/dataset tracking, local object-storage exercises and basic cloud tooling",
    "lessons": [
      "reproducible-environment-artifacts"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Venv/container/kernel boundaries, dependency/image/artifact identity, CI/cache/secrets and local delivery; actual package/source/environment record. Dockerfile source-reviewed, Docker/cloud unexecuted.",
    "change": "Remaining13 tools/Python/data teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "Docker build practices",
        "https://docs.docker.com/build/building/best-practices/"
      ],
      [
        "Python venv",
        "https://docs.python.org/3.12/library/venv.html"
      ],
      [
        "pip repeatable installs",
        "https://pip.pypa.io/en/stable/topics/repeatable-installs/"
      ]
    ],
    "evidence": [
      "project/tools-closure-fixtures.json",
      "project/tools-closure-compiler-results.json",
      "project/tools-closure/native-results.json",
      "native/tools-closure/README.md",
      "native/tools-closure/board-record.md",
      "native/tools-closure/model_lab.py",
      "native/tools-closure/verify.py",
      "tests/data-tools-labs.test.cjs"
    ]
  },
  {
    "id": "TOOL-12",
    "title": "Vendor board provisioning, BSP/kernel build, tracing/profiling",
    "scope": "Vendor board provisioning, BSP/kernel build, tracing/profiling, firmware update and recovery tools",
    "lessons": [
      "board-update-recovery-evidence"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Board/BSP/kernel/firmware identity, provisioning/tracing and recovery/update trial contract; host hash/compatibility/rollback models executed. No physical boot/flash/recovery validation.",
    "change": "Remaining13 tools/Python/data teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "Jetson Linux documentation",
        "https://docs.nvidia.com/jetson/archives/r36.4.3/DeveloperGuide/"
      ],
      [
        "IQ-9075 overview",
        "https://dragonwingdocs.qualcomm.com/Linux/devices/iq9075-evk/device-overview"
      ],
      [
        "Yocto documentation",
        "https://docs.yoctoproject.org/"
      ],
      [
        "RAUC update concepts",
        "https://rauc.readthedocs.io/en/latest/basic.html"
      ]
    ],
    "evidence": [
      "project/tools-closure-fixtures.json",
      "project/tools-closure-compiler-results.json",
      "project/tools-closure/native-results.json",
      "native/tools-closure/README.md",
      "native/tools-closure/board-record.md",
      "native/tools-closure/model_lab.py",
      "native/tools-closure/verify.py",
      "tests/data-tools-labs.test.cjs"
    ]
  },
  {
    "id": "DATA-01",
    "title": "Dataset and artifact handling",
    "scope": "Record/replay formats, metadata, checksums, versions, compression and reproducibility",
    "lessons": [
      "datasets-you-can-replay"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Dataset schemas/clock/units, hashes/versions/splits, compression/provenance and replay; actual canonical bytes, SHA256, gzip and corruption/reversal checks.",
    "change": "Remaining13 tools/Python/data teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "Hashlib",
        "https://docs.python.org/3.12/library/hashlib.html"
      ],
      [
        "Gzip",
        "https://docs.python.org/3.12/library/gzip.html"
      ],
      [
        "MCAP specification",
        "https://mcap.dev/spec"
      ]
    ],
    "evidence": [
      "project/tools-closure-fixtures.json",
      "project/tools-closure-compiler-results.json",
      "project/tools-closure/native-results.json",
      "native/tools-closure/README.md",
      "native/tools-closure/board-record.md",
      "native/tools-closure/model_lab.py",
      "native/tools-closure/verify.py",
      "tests/data-tools-labs.test.cjs"
    ]
  },
  {
    "id": "DATA-02",
    "title": "Small cloud workflows",
    "scope": "Object storage, upload retries, authentication, permissions, costs, retention and local substitutes",
    "lessons": [
      "local-object-store-contract"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Object-store identity, idempotency, retry/permission/retention/cost contracts; actual bounded loopback HTTP fixture. No real cloud/provider/durability claim.",
    "change": "Remaining13 tools/Python/data teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "HTTP server limitations",
        "https://docs.python.org/3.12/library/http.server.html"
      ],
      [
        "S3 object keys",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html"
      ],
      [
        "AWS retry behavior",
        "https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html"
      ]
    ],
    "evidence": [
      "project/tools-closure-fixtures.json",
      "project/tools-closure-compiler-results.json",
      "project/tools-closure/native-results.json",
      "native/tools-closure/README.md",
      "native/tools-closure/board-record.md",
      "native/tools-closure/model_lab.py",
      "native/tools-closure/verify.py",
      "tests/data-tools-labs.test.cjs"
    ]
  },
  {
    "id": "DATA-03",
    "title": "Service and delivery basics",
    "scope": "REST, telemetry, containers, CI, deployment observability and secrets separation",
    "lessons": [
      "services-observable-by-contract"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "REST schema, idempotency, telemetry/error semantics, health/readiness, CI/artifact/secrets/rollout; actual local event accept/duplicate/conflict and health requests.",
    "change": "Remaining13 tools/Python/data teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "HTTP semantics",
        "https://www.rfc-editor.org/rfc/rfc9110"
      ],
      [
        "OpenTelemetry concepts",
        "https://opentelemetry.io/docs/concepts/"
      ],
      [
        "Python JSON",
        "https://docs.python.org/3.12/library/json.html"
      ]
    ],
    "evidence": [
      "project/tools-closure-fixtures.json",
      "project/tools-closure-compiler-results.json",
      "project/tools-closure/native-results.json",
      "native/tools-closure/README.md",
      "native/tools-closure/board-record.md",
      "native/tools-closure/model_lab.py",
      "native/tools-closure/verify.py",
      "tests/data-tools-labs.test.cjs"
    ]
  },
  {
    "id": "PY-01",
    "title": "Python for engineering",
    "scope": "Types, iteration, functions, exceptions, files, environments, typing and small reliable scripts",
    "lessons": [
      "python-contracts-not-glue"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Python objects/types, iteration/functions, runtime validation, exceptions, bounded files, atomic output and environments; real CLI acceptance/rejection exercised.",
    "change": "Remaining13 tools/Python/data teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "Python tutorial",
        "https://docs.python.org/3.12/tutorial/"
      ],
      [
        "Typing",
        "https://docs.python.org/3.12/library/typing.html"
      ],
      [
        "Pathlib",
        "https://docs.python.org/3.12/library/pathlib.html"
      ]
    ],
    "evidence": [
      "project/tools-closure-fixtures.json",
      "project/tools-closure-compiler-results.json",
      "project/tools-closure/native-results.json",
      "native/tools-closure/README.md",
      "native/tools-closure/board-record.md",
      "native/tools-closure/model_lab.py",
      "native/tools-closure/verify.py",
      "tests/data-tools-labs.test.cjs"
    ]
  },
  {
    "id": "PY-02",
    "title": "Numerical data work",
    "scope": "NumPy shapes/strides, broadcasting, dtype, vectorization, OpenCV and fixture generation",
    "lessons": [
      "numpy-layout-before-speed"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "NumPy shapes/strides/views, broadcasting/axis errors, dtype overflow, contiguous conversion, vectorization and OpenCV fixture; actual NumPy/OpenCV execution.",
    "change": "Remaining13 tools/Python/data teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "Broadcasting",
        "https://numpy.org/doc/stable/user/basics.broadcasting.html"
      ],
      [
        "Copies and views",
        "https://numpy.org/doc/stable/user/basics.copies.html"
      ],
      [
        "OpenCV color conversion",
        "https://docs.opencv.org/4.x/d8/d01/group__imgproc__color__conversions.html"
      ]
    ],
    "evidence": [
      "project/tools-closure-fixtures.json",
      "project/tools-closure-compiler-results.json",
      "project/tools-closure/native-results.json",
      "native/tools-closure/README.md",
      "native/tools-closure/board-record.md",
      "native/tools-closure/model_lab.py",
      "native/tools-closure/verify.py",
      "tests/data-tools-labs.test.cjs"
    ]
  },
  {
    "id": "PY-03",
    "title": "Automation and testing",
    "scope": "Subprocesses, argparse, logs, pytest, artifacts, performance boundaries and C++ integration",
    "lessons": [
      "bounded-python-automation"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Argparse, subprocess argument arrays/exit/timeout, bounded output/logging, pytest artifacts and C++ integration ownership; actual CLI/process checks.",
    "change": "Remaining13 tools/Python/data teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "Subprocess",
        "https://docs.python.org/3.12/library/subprocess.html"
      ],
      [
        "Argparse",
        "https://docs.python.org/3.12/library/argparse.html"
      ],
      [
        "Pytest temporary directories",
        "https://docs.pytest.org/en/stable/how-to/tmp_path.html"
      ]
    ],
    "evidence": [
      "project/tools-closure-fixtures.json",
      "project/tools-closure-compiler-results.json",
      "project/tools-closure/native-results.json",
      "native/tools-closure/README.md",
      "native/tools-closure/board-record.md",
      "native/tools-closure/model_lab.py",
      "native/tools-closure/verify.py",
      "tests/data-tools-labs.test.cjs"
    ]
  }
]);
