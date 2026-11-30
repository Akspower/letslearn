(function () {
  const C = window.STUDIO_COVERAGE,
    D = window.STUDIO_DATA;
  C.push(
    ...[
      {
        id: "MATH-01",
        title: "Vectors and coordinate frames",
        scope:
          "Vectors, dot/cross products, bases, handedness, frame conventions and units",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "MATH-02",
        title: "Matrices and transformations",
        scope:
          "Matrix multiplication, homogeneous transforms, rotations, quaternions, inverse and composition",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "MATH-03",
        title: "Calculus and optimization",
        scope:
          "Derivatives, partial derivatives, Jacobians, gradients, least squares and constrained optimization intuition",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "MATH-04",
        title: "Probability and estimation",
        scope:
          "Random variables, conditional probability, Bayes, covariance, uncertainty propagation and estimation",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "MATH-05",
        title: "Signals and numerical methods",
        scope:
          "Sampling, Fourier intuition, filters, discretization, floating point, conditioning and numerical differentiation",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "MATH-06",
        title: "Geometry for vision",
        scope:
          "Projective geometry, epipolar constraints, triangulation, coordinate normalization and robust fitting",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "CV-01",
        title: "Pixels, filters and borders",
        scope:
          "Image coordinates, channels, convolution/correlation, kernels, borders and separable filtering",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "CV-02",
        title: "Edges and morphology",
        scope:
          "Gradients, Sobel/Canny, thresholds, erosion/dilation, opening/closing and connected components",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "CV-03",
        title: "Features and matching",
        scope:
          "Harris, FAST, ORB, SIFT concepts, descriptors, distance tests, matching and RANSAC",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "CV-04",
        title: "Image transforms",
        scope:
          "Affine/projective transforms, homography, inverse mapping, interpolation and coordinate conventions",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "CV-05",
        title: "Optical flow and motion",
        scope:
          "Brightness assumptions, Lucas-Kanade, pyramids, dense flow, motion limits and validation",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "CV-06",
        title: "Stereo and depth",
        scope:
          "Rectification, disparity, triangulation, uncertainty, occlusion and metric depth",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "CV-07",
        title: "Calibration and surround view",
        scope:
          "Camera calibration, distortion correction, bird-eye/bowl projection, seam selection, exposure and blending",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "CV-08",
        title: "Spatial data and registration",
        scope:
          "Point clouds, voxel/pillar/range representations, clustering, ground removal, ICP and 3D boxes",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "ISP-01",
        title: "Raw sensing and corrections",
        scope:
          "Black level, defects, lens shading, linearity, Bayer/RGB-IR and raw packing",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "ISP-02",
        title: "Color and tone",
        scope:
          "Demosaicing, white balance, color matrices, gamma, tone maps, HDR and color spaces",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "ISP-03",
        title: "Image quality tradeoffs",
        scope:
          "Denoising, sharpening, temporal processing, motion artefacts and quality measurement",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "ISP-04",
        title: "Formats and tensors",
        scope:
          "UYVY/NV12/RGB, planes, pitch/stride, chroma subsampling, range, normalization and NCHW/NHWC",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "PER-01",
        title: "Detection pipeline contracts",
        scope:
          "Preprocess, version-specific YOLO graph/head/assignment/loss, decoding, letterbox inversion and NMS",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "PER-02",
        title: "Tracking and association",
        scope:
          "Kalman/EKF/UKF, gating, assignment, track lifecycle, occlusion, ID switches and tracking metrics",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "PER-03",
        title: "Sensor fusion",
        scope:
          "Early/mid/late fusion, calibration/time alignment, frames, covariance, missing sensors and uncertainty",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "PER-04",
        title: "Driver monitoring",
        scope:
          "Face/identity, landmarks, head pose/gaze, blink/eye closure, phone use, temporal logic and evaluation",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "PER-05",
        title: "Scene understanding",
        scope:
          "Semantic/instance/panoptic segmentation, occupancy, 3D perception, multi-task outputs and real-world failure analysis",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "BOARD-01",
        title: "Jetson hardware and bring-up",
        scope:
          "AGX Orin CPU/GPU/DLA/ISP/memory, carrier, boot, power, storage and documented capabilities",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "BOARD-02",
        title: "Jetson camera and inference",
        scope:
          "JetPack/BSP compatibility, V4L2/Argus paths, DMA-BUF/EGL/CUDA, TensorRT, profiling and thermal validation",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "BOARD-03",
        title: "Qualcomm identity and architecture",
        scope:
          "Confirm exact IQ-9075 EVK/SoC/carrier identity, CPU/GPU/DSP/NPU/ISP roles, BSP and documentation access",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "BOARD-04",
        title: "Qualcomm deployment workflow",
        scope:
          "Supported camera/runtime/QAIRT-QNN paths, formats, operator support, tools, build and target evidence",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "BOARD-05",
        title: "Renesas R-Car V4H architecture",
        scope:
          "CPU/accelerators/ISP/memory, board/carrier, BSP/toolchain, supported camera and documented interfaces",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "BOARD-06",
        title: "Renesas deployment workflow",
        scope:
          "Supported DNN runtime/compiler, graph conversion, preprocessing, profiling, recovery and target evidence",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "ROS-01",
        title: "Nodes and communication",
        scope:
          "ROS 1 context, ROS 2 nodes/discovery, topics/services/actions, parameters and launch",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "ROS-02",
        title: "Frames and robot description",
        scope:
          "TF2, timestamps, coordinate conventions, URDF, sensor messages and calibration",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "ROS-03",
        title: "Execution and QoS",
        scope:
          "Executors, callback groups, lifecycle, composition, DDS QoS and qualified zero-copy claims",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "ROS-04",
        title: "Observe, record and replay",
        scope:
          "RViz, rosbag/MCAP, C++ integration, logging, tracing, replay and reproducible testing",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "SIM-01",
        title: "Simulation foundations",
        scope:
          "Ground truth, models, synchronization, determinism, replay, domain randomization and sim-to-real gaps",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "SIM-02",
        title: "Robot and driving simulators",
        scope:
          "Gazebo, CARLA, scenarios, virtual sensors, ROS integration and metric evaluation",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "SIM-03",
        title: "NVIDIA and vehicle simulation",
        scope:
          "Isaac Sim/ROS/Lab roles, requirements, workflows; MATLAB/Simulink/CarSim context and licensed boundaries",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "DSA-01",
        title: "Arrays, maps and windows",
        scope:
          "Complexity, arrays/strings, hash maps, two pointers, sliding windows, sorting and binary search",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "DSA-02",
        title: "Queues, heaps and intervals",
        scope:
          "Ring buffers, heaps/top-k, interval merging, timestamp matching and bounded resources",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "DSA-03",
        title: "Trees and graphs",
        scope:
          "Trees, spatial structures, BFS/DFS, dependency ordering, grid paths and cache tradeoffs",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "DSA-04",
        title: "Recursion and dynamic programming",
        scope:
          "Recursion, memoization/tabulation, bit manipulation, correctness arguments and interview exercises",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "DATA-01",
        title: "Dataset and artifact handling",
        scope:
          "Record/replay formats, metadata, checksums, versions, compression and reproducibility",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "DATA-02",
        title: "Small cloud workflows",
        scope:
          "Object storage, upload retries, authentication, permissions, costs, retention and local substitutes",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "DATA-03",
        title: "Service and delivery basics",
        scope:
          "REST, telemetry, containers, CI, deployment observability and secrets separation",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "PY-01",
        title: "Python for engineering",
        scope:
          "Types, iteration, functions, exceptions, files, environments, typing and small reliable scripts",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "PY-02",
        title: "Numerical data work",
        scope:
          "NumPy shapes/strides, broadcasting, dtype, vectorization, OpenCV and fixture generation",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "PY-03",
        title: "Automation and testing",
        scope:
          "Subprocesses, argparse, logs, pytest, artifacts, performance boundaries and C++ integration",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "ARCH-01",
        title: "Pipeline budgets and ownership",
        scope:
          "Control/data planes, frame IDs, bounded queues, backpressure, cancellation and latency/memory/power budgets",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "ARCH-02",
        title: "Component and API design",
        scope:
          "RAII, state/strategy/adapter/factory/observer patterns, dependency injection and testable interfaces",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "ARCH-03",
        title: "Concurrency and service boundaries",
        scope:
          "Threads/event loops/processes, IPC, shared memory, configuration and failure isolation",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "ARCH-04",
        title: "Reliability and observability",
        scope:
          "Metrics/traces/logs, watchdogs, degradation, startup/shutdown, recovery and production case studies",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "SHELL-01",
        title: "Shell language foundations",
        scope:
          "Command lookup, PATH, quoting, expansion, arguments, environment, globs and POSIX/Bash distinctions",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "SHELL-02",
        title: "Pipelines and jobs",
        scope:
          "Redirection, pipes, exit status, subshells, jobs, signals, permissions and GNU/BSD differences",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
      {
        id: "SHELL-03",
        title: "Reliable engineering scripts",
        scope:
          "Arrays/functions, loops, error handling, temporary files, traps, retries and repeatable build/log workflows",
        verification:
          "Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment.",
        status: "Planned",
      },
    ],
  );
  const titles = [
    "From source to executable",
    "Bits, conversions and overflow",
    "Types and initialization",
    "Scope, storage and lifetime",
    "Pointers, references and arrays",
    "Expressions and value categories",
    "Functions, overloads and lambdas",
    "Class invariants and construction",
    "Copy, move and elision",
    "RAII and ownership",
    "Allocation, layout and alignment",
    "Inheritance and virtual dispatch",
    "Destruction and abstract classes",
    "Multiple inheritance and ABI",
    "Errors and exception guarantees",
    "Templates and deduction",
    "Constraints and compile-time code",
    "Containers and invalidation",
    "Iterators, algorithms and ranges",
    "Utility types and views",
    "Threads and cancellation",
    "Atomics and memory ordering",
    "Contention and reclamation",
    "Asynchronous C++",
    "Symbols, linkage and ABI",
    "Compiler optimization",
    "CMake and cross-compilation",
    "API design and patterns",
    "Data-oriented performance",
    "Review, refactor and debug",
  ];
  C.filter((g) => g.id.startsWith("CPP-")).forEach(
    (g, i) => (g.title = titles[i]),
  );
  window.STUDIO_SUBJECTS = [
    {
      id: "cpp",
      title: "C++ & algorithms",
      description:
        "Language rules, object behaviour and efficient problem solving.",
      prefix: ["CPP", "DSA"],
      glyph: "C++",
    },
    {
      id: "systems",
      title: "Linux & architecture",
      description: "Understand the machine, the OS and the kernel boundary.",
      prefix: ["SYSX", "SHELL"],
      glyph: "OS",
    },
    {
      id: "math",
      title: "Engineering mathematics",
      description:
        "Build intuition for the mathematics used in vision and computing.",
      prefix: ["MATH"],
      glyph: "∑",
    },
    {
      id: "camera",
      title: "Cameras, sensors & ISP",
      description: "Connect physical measurements to pixels and tensors.",
      prefix: ["SEN", "ISP"],
      glyph: "◉",
    },
    {
      id: "vision",
      title: "Computer vision & perception",
      description: "Geometry, tracking, fusion and practical ADAS pipelines.",
      prefix: ["CV", "PER"],
      glyph: "CV",
    },
    {
      id: "ai",
      title: "AI & deep learning",
      description: "Work from tensor arithmetic to deployed perception models.",
      prefix: ["AI"],
      glyph: "AI",
    },
    {
      id: "gpu",
      title: "GPU computing & graphics",
      description: "CUDA, OpenCL, GL/GLES/EGL, Vulkan and HPC.",
      prefix: ["GPUX"],
      glyph: "GPU",
    },
    {
      id: "boards",
      title: "Embedded boards",
      description:
        "Understand and develop for NVIDIA, Qualcomm and Renesas targets.",
      prefix: ["BOARD"],
      glyph: "SoC",
    },
    {
      id: "robotics",
      title: "ROS & simulation",
      description: "Connect sensors, robot software and repeatable scenarios.",
      prefix: ["ROS", "SIM"],
      glyph: "ROS",
    },
    {
      id: "protocols",
      title: "Networks & protocols",
      description:
        "From electrical interfaces to automotive and network messages.",
      prefix: ["NET"],
      glyph: "NET",
    },
    {
      id: "video",
      title: "Video & GStreamer",
      description: "Capture, transport, timing, buffering and media pipelines.",
      prefix: ["GST"],
      glyph: "GST",
    },
    {
      id: "testing",
      title: "Testing & validation",
      description:
        "Produce evidence about correctness, reliability and performance.",
      prefix: ["VFY"],
      glyph: "V&V",
    },
    {
      id: "tools",
      title: "Tools, Python & data",
      description:
        "Build, debug, profile, automate and manage engineering data.",
      prefix: ["DEV", "TOOL", "PY", "DATA"],
      glyph: "DEV",
    },
    {
      id: "design",
      title: "System design",
      description:
        "Design ownership, budgets, interfaces and recovery together.",
      prefix: ["ARCH"],
      glyph: "SYS",
    },
  ];
  const gpuTitles = [
    "GPU architecture and execution",
    "CUDA launches and indexing",
    "CUDA memory and allocation",
    "CUDA access patterns and collectives",
    "CUDA streams, events and graphs",
    "CUDA math libraries and throughput",
    "CUDA compilation and profiling",
    "OpenCL devices and kernels",
    "OpenCL buffers and sharing",
    "OpenCL queues and synchronization",
    "OpenCL optimization and portability",
    "OpenGL state and drawing",
    "OpenGL images and framebuffers",
    "OpenGL streaming and compute",
    "OpenGL ES and mobile GPUs",
    "EGL and display interoperability",
    "Vulkan devices and commands",
    "Vulkan memory and images",
    "Vulkan shaders and pipelines",
    "Vulkan synchronization",
    "Vulkan presentation and timing",
    "Vulkan performance and portability",
    "Cross-API memory and completion",
    "HPC scaling and efficiency",
  ];
  for (let i = 0; i < gpuTitles.length; i++)
    C.find((g) => g.id === "GPUX-" + String(i + 1).padStart(2, "0")).title =
      gpuTitles[i];
  const aiTitles = [
    "Tensor shape and storage",
    "Learning tasks and terminology",
    "Probability for learning",
    "Datasets and annotation",
    "Sampling and imbalance",
    "Preprocessing and augmentation",
    "Classical machine learning",
    "Neurons and network arithmetic",
    "Gradients and autodiff",
    "Backpropagation and gradient failures",
    "Activation functions",
    "Loss functions",
    "Optimization algorithms",
    "Learning rates and schedules",
    "Initialization and numerical stability",
    "Normalization layers",
    "Regularization and generalization",
    "Convolution and receptive fields",
    "Pooling and gradient routing",
    "Sampling and resizing",
    "Skip connections and feature fusion",
    "Backbones, necks and heads",
    "Feature pyramids: FPN and PAN",
    "Detector head design",
    "Detection and postprocessing",
    "Segmentation architectures",
    "CNN architecture families",
    "Attention and vision transformers",
    "Temporal models",
    "Training-loop engineering",
    "Metrics and calibration",
    "Semi-supervised and self-supervised learning",
    "Export and inference parity",
    "Precision and quantization",
    "Compression and deployment",
    "Voice and generative AI",
  ];
  aiTitles.forEach((title, i) => {
    C.find((g) => g.id === "AI-" + String(i + 1).padStart(2, "0")).title =
      title;
  });
  const mapping = {
    ownership: ["cpp", "CPP-10"],
    camera: ["camera", "SEN-04"],
    pipeline: ["design", "ARCH-01"],
    network: ["ai", "AI-08"],
  };
  for (const l of D.lessons) {
    if (mapping[l.id]) [l.subject, l.topic] = mapping[l.id];
  }
  const topicTitles = {
    "SYSX-01": "Logic gates and CPU datapaths",
    "SYSX-03": "Cache lines, misses and write policies",
    "SYSX-04": "Virtual memory and device addresses",
    "SYSX-05": "Arm profiles, registers and exception levels",
    "SYSX-06": "Processors and accelerators on a chip",
    "SYSX-07": "Processes, threads and scheduling",
    "SYSX-10": "Interprocess communication",
    "SYSX-11": "Shell expansion, pipes and redirection",
    "SYSX-12": "Boot flow and device trees",
    "SYSX-13": "Building embedded Linux images",
    "SYSX-15": "Kernel locking and interrupt contexts",
    "SYSX-17": "The Linux camera stack",
    "GST-03": "Pipeline states and preroll",
    "GST-04": "Buffers, samples and memory ownership",
    "GST-05": "Clocks, timestamps and synchronization",
    "GST-08": "Hardware codecs and shared video buffers",
    "GST-09": "Codecs, keyframes and containers",
    "NET-01": "Network layers and encapsulation",
    "NET-02": "Ethernet switching and IP routing",
    "NET-03": "TCP streams and UDP datagrams",
    "NET-04": "Sockets and nonblocking I/O",
    "NET-05": "HTTP, WebSocket and MQTT",
    "NET-06": "Video with RTP, RTCP and RTSP",
    "NET-08": "CAN, CAN FD and LIN",
    "NET-09": "UDS diagnostics and ISO-TP",
    "NET-13": "Clock alignment and capture timestamps",
    "NET-07": "UART, SPI and I²C",
    "NET-10": "Automotive Ethernet and service discovery",
    "NET-11": "Camera data and control over MIPI",
    "NET-12": "USB, PCIe and I²S",
    "NET-14": "Capturing and diagnosing network traffic",
    "SEN-03": "Image sensors and shutter timing",
    "SEN-04": "Camera projection and lens properties",
    "SEN-05": "LiDAR, radar and ultrasonic ranging",
    "SEN-06": "Inertial sensors and satellite positioning",
    "SEN-07": "Sensors for machine health",
    "SEN-09": "Measuring sensor and lens performance",
    "SEN-10": "Calibration and sensor fusion",
    "DEV-01": "Measuring voltage, current and temperature",
    "DEV-05": "Host and target development machines",
    "DEV-07": "Simulation benches and sensor replay",
    "TOOL-01": "Compilers, build systems and cross-toolchains",
    "TOOL-02": "Debugging executables and core dumps",
    "TOOL-03": "Profiling Linux workloads",
    "TOOL-05": "Inspecting camera and video pipelines",
    "TOOL-08": "Capturing Ethernet and CAN traffic",
    "TOOL-10": "ROS 2 and vehicle simulation tools",
    "TOOL-11": "Reproducible environments and artifacts",
    "VFY-02": "From unit tests to system tests",
    "VFY-05": "Coverage and mutation testing",
    "VFY-07": "Testing numerical operators and gradients",
    "VFY-08": "Testing activations, losses and optimizers",
    "VFY-09": "Diagnosing a training run",
    "VFY-10": "Dataset splits and model evaluation",
    "VFY-11": "Checking inference backends against a reference",
    "VFY-13": "Camera and media integrity",
    "VFY-14": "Measuring latency and throughput",
    "VFY-15": "Stress, soak and resource limits",
    "VFY-16": "Simulation, fault injection and replay",
    "VFY-17": "Safety analysis and diagnostic coverage",
    "VFY-19": "Testing an interactive learning lab"
  };
  for (const g of C) {
    g.subject = window.STUDIO_SUBJECTS.find((s) =>
      s.prefix.includes(g.id.split("-")[0]),
    ).id;
    g.title ||= topicTitles[g.id] || g.scope.split(";")[0].split(",").slice(0, 3).join(",");
    g.lessons = D.lessons.filter((l) => l.topic === g.id).map((l) => l.id);
    g.status = g.lessons.length ? "In progress" : "Planned";
  }
  D.version = "0.1.4-dev";
})();
