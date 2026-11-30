window.STUDIO_PLATFORM_REVIEW = [
  {
    "id": "BOARD-01",
    "title": "Jetson hardware and bring-up",
    "scope": "AGX Orin CPU/GPU/DLA/ISP/memory, carrier, boot, power, storage and documented capabilities",
    "lessons": [
      "orin-platform-contract"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "AGX Orin module/carrier/SKU and CPU/GPU/DLA/ISP roles; versioned BSP and recoverable bring-up; portable camera traffic/capacity budget. No hardware observation or thermal benchmark is claimed.",
    "change": "Declared board/robotics teaching scope delivered",
    "next": "Optional real board, SDK, ROS and simulator execution requires the specified environment. Teaching acceptance does not imply target or whole-product release validation.",
    "sources": [
      [
        "AGX Orin family and SKU specifications",
        "https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-orin/"
      ],
      [
        "Pinned JetPack 6.1 baseline",
        "https://developer.nvidia.com/embedded/jetpack-sdk-61"
      ],
      [
        "Jetson platform guide",
        "https://docs.nvidia.com/jetson/archives/r36.4/DeveloperGuide/"
      ]
    ],
    "evidence": [
      "project/platforms-robotics-fixtures.json",
      "project/platforms-robotics-compiler-results.json",
      "project/platforms-robotics/native-results.json",
      "native/platforms-robotics/README.md",
      "native/platforms-robotics/board-contracts.md",
      "native/platforms-robotics/simulation-contract.md",
      "tests/platform-labs.test.cjs"
    ]
  },
  {
    "id": "BOARD-02",
    "title": "Jetson camera and inference",
    "scope": "JetPack/BSP compatibility, V4L2/Argus paths, DMA-BUF/EGL/CUDA, TensorRT, profiling and thermal validation",
    "lessons": [
      "orin-camera-to-inference"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Argus/V4L2 camera selection, preprocessing/layout, DMA-BUF/EGL/CUDA ownership, TensorRT/DLA compatibility, timing/queue/thermal workflow. Portable pipeline and completion model, not device interop.",
    "change": "Declared board/robotics teaching scope delivered",
    "next": "Optional real board, SDK, ROS and simulator execution requires the specified environment. Teaching acceptance does not imply target or whole-product release validation.",
    "sources": [
      [
        "Jetson camera API matrix",
        "https://docs.nvidia.com/jetson/archives/r36.4/DeveloperGuide/SD/CameraDevelopment/CameraSoftwareDevelopmentSolution.html"
      ],
      [
        "DMA-BUF ownership and synchronization",
        "https://docs.kernel.org/driver-api/dma-buf.html"
      ],
      [
        "TensorRT developer documentation",
        "https://docs.nvidia.com/deeplearning/tensorrt/latest/"
      ]
    ],
    "evidence": [
      "project/platforms-robotics-fixtures.json",
      "project/platforms-robotics-compiler-results.json",
      "project/platforms-robotics/native-results.json",
      "native/platforms-robotics/README.md",
      "native/platforms-robotics/board-contracts.md",
      "native/platforms-robotics/simulation-contract.md",
      "tests/platform-labs.test.cjs"
    ]
  },
  {
    "id": "BOARD-03",
    "title": "Qualcomm identity and architecture",
    "scope": "Confirm exact IQ-9075 EVK/SoC/carrier identity, CPU/GPU/DSP/NPU/ISP roles, BSP and documentation access",
    "lessons": [
      "iq9075-identity-and-engines"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Authoritative Dragonwing IQ-9075 EVK identity, SoM/carrier/SoC distinctions, compute engines and BSP/interface support. Host manifest schema checks; actual user board revision remains unobserved.",
    "change": "Declared board/robotics teaching scope delivered",
    "next": "Optional real board, SDK, ROS and simulator execution requires the specified environment. Teaching acceptance does not imply target or whole-product release validation.",
    "sources": [
      [
        "IQ-9075 EVK device overview",
        "https://dragonwingdocs.qualcomm.com/Linux/devices/iq9075-evk/device-overview"
      ],
      [
        "Official EVK identification",
        "https://www.qualcomm.com/developer/hardware/qualcomm-iq-9075-evaluation-kit-evk"
      ],
      [
        "Qualcomm Linux documentation",
        "https://dragonwingdocs.qualcomm.com/Linux"
      ]
    ],
    "evidence": [
      "project/platforms-robotics-fixtures.json",
      "project/platforms-robotics-compiler-results.json",
      "project/platforms-robotics/native-results.json",
      "native/platforms-robotics/README.md",
      "native/platforms-robotics/board-contracts.md",
      "native/platforms-robotics/simulation-contract.md",
      "tests/platform-labs.test.cjs"
    ]
  },
  {
    "id": "BOARD-04",
    "title": "Qualcomm deployment workflow",
    "scope": "Supported camera/runtime/QAIRT-QNN paths, formats, operator support, tools, build and target evidence",
    "lessons": [
      "qualcomm-inference-contract"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "QAIRT/QNN deployment contract, graph/operator/backend compatibility, quantization/calibration, partition overhead, tensor-to-camera validation. Original portable numeric exercises; no licensed SDK execution.",
    "change": "Declared board/robotics teaching scope delivered",
    "next": "Optional real board, SDK, ROS and simulator execution requires the specified environment. Teaching acceptance does not imply target or whole-product release validation.",
    "sources": [
      [
        "IQ-9075 target and BSP entry point",
        "https://dragonwingdocs.qualcomm.com/Linux/devices/iq9075-evk/device-overview"
      ],
      [
        "QAIRT Linux setup and versioned SDK docs",
        "https://docs.qualcomm.com/bundle/publicresource/topics/80-63442-10/linux_setup.html"
      ],
      [
        "Qualcomm developer documentation index",
        "https://dragonwingdocs.qualcomm.com/llms.txt"
      ]
    ],
    "evidence": [
      "project/platforms-robotics-fixtures.json",
      "project/platforms-robotics-compiler-results.json",
      "project/platforms-robotics/native-results.json",
      "native/platforms-robotics/README.md",
      "native/platforms-robotics/board-contracts.md",
      "native/platforms-robotics/simulation-contract.md",
      "tests/platform-labs.test.cjs"
    ]
  },
  {
    "id": "BOARD-05",
    "title": "Renesas R-Car V4H architecture",
    "scope": "CPU/accelerators/ISP/memory, board/carrier, BSP/toolchain, supported camera and documented interfaces",
    "lessons": [
      "v4h-hardware-responsibilities"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "R-Car V4H and White Hawk identity, application/lockstep/ISP/IMR/CNN roles, memory and camera integration, safety responsibility boundaries. Original bandwidth model; no target certification.",
    "change": "Declared board/robotics teaching scope delivered",
    "next": "Optional real board, SDK, ROS and simulator execution requires the specified environment. Teaching acceptance does not imply target or whole-product release validation.",
    "sources": [
      [
        "R-Car V4H architecture",
        "https://www.renesas.com/en/products/r-car-v4h"
      ],
      [
        "White Hawk board identity",
        "https://www.renesas.com/en/design-resources/boards-kits/rtp8a779g0askb0fs0sa000"
      ],
      [
        "RoX SDK components and licensing",
        "https://www.renesas.com/en/software-tool/rox-software-development-kit"
      ]
    ],
    "evidence": [
      "project/platforms-robotics-fixtures.json",
      "project/platforms-robotics-compiler-results.json",
      "project/platforms-robotics/native-results.json",
      "native/platforms-robotics/README.md",
      "native/platforms-robotics/board-contracts.md",
      "native/platforms-robotics/simulation-contract.md",
      "tests/platform-labs.test.cjs"
    ]
  },
  {
    "id": "BOARD-06",
    "title": "Renesas deployment workflow",
    "scope": "Supported DNN runtime/compiler, graph conversion, preprocessing, profiling, recovery and target evidence",
    "lessons": [
      "v4h-graph-to-target"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "HyCo tool lifecycle and V4H frontend/backend mapping, conversion/quantization, SRAM tiling limits, reference/target metrics and recovery. Original tile calculation; no vendor compile or target execution.",
    "change": "Declared board/robotics teaching scope delivered",
    "next": "Optional real board, SDK, ROS and simulator execution requires the specified environment. Teaching acceptance does not imply target or whole-product release validation.",
    "sources": [
      [
        "HyCo architecture and V4H target",
        "https://www.renesas.com/en/software-tool/hybrid-compiler-hyco"
      ],
      [
        "Historical DNN compiler lifecycle",
        "https://www.renesas.com/en/software-tool/r-car-dnn-compiler"
      ],
      [
        "RoX SDK and licensing",
        "https://www.renesas.com/en/software-tool/rox-software-development-kit"
      ]
    ],
    "evidence": [
      "project/platforms-robotics-fixtures.json",
      "project/platforms-robotics-compiler-results.json",
      "project/platforms-robotics/native-results.json",
      "native/platforms-robotics/README.md",
      "native/platforms-robotics/board-contracts.md",
      "native/platforms-robotics/simulation-contract.md",
      "tests/platform-labs.test.cjs"
    ]
  },
  {
    "id": "ROS-01",
    "title": "Nodes and communication",
    "scope": "ROS 1 context, ROS 2 nodes/discovery, topics/services/actions, parameters and launch",
    "lessons": [
      "ros-communication-contracts"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "ROS 1 context, ROS 2 node/RMW/discovery, topics/services/actions, parameters and launch. Original source-reviewed rclcpp package with synthetic image endpoints and enable service; portable queue code executed.",
    "change": "Declared board/robotics teaching scope delivered",
    "next": "Optional real board, SDK, ROS and simulator execution requires the specified environment. Teaching acceptance does not imply target or whole-product release validation.",
    "sources": [
      [
        "ROS 2 Jazzy concepts",
        "https://raw.githubusercontent.com/ros2/ros2_documentation/jazzy/source/Concepts.rst"
      ],
      [
        "ROS 2 source examples",
        "https://github.com/ros2/examples/tree/jazzy/rclcpp"
      ],
      [
        "ROS middleware abstraction",
        "https://github.com/ros2/rmw"
      ]
    ],
    "evidence": [
      "project/platforms-robotics-fixtures.json",
      "project/platforms-robotics-compiler-results.json",
      "project/platforms-robotics/native-results.json",
      "native/platforms-robotics/README.md",
      "native/platforms-robotics/board-contracts.md",
      "native/platforms-robotics/simulation-contract.md",
      "tests/platform-labs.test.cjs"
    ]
  },
  {
    "id": "ROS-02",
    "title": "Frames and robot description",
    "scope": "TF2, timestamps, coordinate conventions, URDF, sensor messages and calibration",
    "lessons": [
      "ros-frames-and-time"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "REP103/105 frames, optical rotation, TF history/time, URDF/joints and sensor calibration contracts. Host verifies supplied URDF rotation and numeric point transform; no TF2 runtime claim.",
    "change": "Declared board/robotics teaching scope delivered",
    "next": "Optional real board, SDK, ROS and simulator execution requires the specified environment. Teaching acceptance does not imply target or whole-product release validation.",
    "sources": [
      [
        "REP 103 units and axes",
        "https://raw.githubusercontent.com/ros-infrastructure/rep/master/rep-0103.rst"
      ],
      [
        "REP 105 mobile frames",
        "https://raw.githubusercontent.com/ros-infrastructure/rep/master/rep-0105.rst"
      ],
      [
        "Robot state publisher",
        "https://github.com/ros/robot_state_publisher/tree/jazzy"
      ],
      [
        "TF2 source and documentation",
        "https://github.com/ros2/geometry2/tree/jazzy"
      ]
    ],
    "evidence": [
      "project/platforms-robotics-fixtures.json",
      "project/platforms-robotics-compiler-results.json",
      "project/platforms-robotics/native-results.json",
      "native/platforms-robotics/README.md",
      "native/platforms-robotics/board-contracts.md",
      "native/platforms-robotics/simulation-contract.md",
      "tests/platform-labs.test.cjs"
    ]
  },
  {
    "id": "ROS-03",
    "title": "Execution and QoS",
    "scope": "Executors, callback groups, lifecycle, composition, DDS QoS and qualified zero-copy claims",
    "lessons": [
      "ros-qos-and-execution"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "QoS offer/request, history/deadline/lifespan/liveliness, executor/callback groups, lifecycle/composition and qualified zero-copy. Portable matching and workload checks; not a full DDS simulator.",
    "change": "Declared board/robotics teaching scope delivered",
    "next": "Optional real board, SDK, ROS and simulator execution requires the specified environment. Teaching acceptance does not imply target or whole-product release validation.",
    "sources": [
      [
        "Jazzy QoS contracts",
        "https://raw.githubusercontent.com/ros2/ros2_documentation/jazzy/source/Concepts/Intermediate/About-Quality-of-Service-Settings.rst"
      ],
      [
        "Jazzy executors",
        "https://raw.githubusercontent.com/ros2/ros2_documentation/jazzy/source/Concepts/Intermediate/About-Executors.rst"
      ],
      [
        "ROS 2 managed node design",
        "https://design.ros2.org/articles/node_lifecycle.html"
      ]
    ],
    "evidence": [
      "project/platforms-robotics-fixtures.json",
      "project/platforms-robotics-compiler-results.json",
      "project/platforms-robotics/native-results.json",
      "native/platforms-robotics/README.md",
      "native/platforms-robotics/board-contracts.md",
      "native/platforms-robotics/simulation-contract.md",
      "tests/platform-labs.test.cjs"
    ]
  },
  {
    "id": "ROS-04",
    "title": "Observe, record and replay",
    "scope": "RViz, rosbag/MCAP, C++ integration, logging, tracing, replay and reproducible testing",
    "lessons": [
      "ros-record-replay-evidence"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "RViz/rosbag2/MCAP workflow, recording context, clock/replay policy, logging/tracing and reproducible regression. Original CSV gap/epoch checker executed; no bag or ROS trace fabricated.",
    "change": "Declared board/robotics teaching scope delivered",
    "next": "Optional real board, SDK, ROS and simulator execution requires the specified environment. Teaching acceptance does not imply target or whole-product release validation.",
    "sources": [
      [
        "rosbag2 storage and playback",
        "https://github.com/ros2/rosbag2/tree/jazzy"
      ],
      [
        "ROS 2 tracing",
        "https://github.com/ros2/ros2_tracing/tree/jazzy"
      ],
      [
        "RViz source and documentation",
        "https://github.com/ros2/rviz/tree/jazzy"
      ]
    ],
    "evidence": [
      "project/platforms-robotics-fixtures.json",
      "project/platforms-robotics-compiler-results.json",
      "project/platforms-robotics/native-results.json",
      "native/platforms-robotics/README.md",
      "native/platforms-robotics/board-contracts.md",
      "native/platforms-robotics/simulation-contract.md",
      "tests/platform-labs.test.cjs"
    ]
  },
  {
    "id": "SIM-01",
    "title": "Simulation foundations",
    "scope": "Ground truth, models, synchronization, determinism, replay, domain randomization and sim-to-real gaps",
    "lessons": [
      "simulation-truth-and-step"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Ground truth versus observation, integration and multirate clocks, seed/repeatability, noise/randomization and sim-to-real. Portable integration and seeded host exercises; not physical simulator validation.",
    "change": "Declared board/robotics teaching scope delivered",
    "next": "Optional real board, SDK, ROS and simulator execution requires the specified environment. Teaching acceptance does not imply target or whole-product release validation.",
    "sources": [
      [
        "CARLA synchrony and fixed time step",
        "https://carla.readthedocs.io/en/0.9.15/adv_synchrony_timestep/"
      ],
      [
        "Gazebo simulation documentation",
        "https://gazebosim.org/docs/harmonic/"
      ],
      [
        "Isaac Lab learning environments",
        "https://isaac-sim.github.io/IsaacLab/main/index.html"
      ]
    ],
    "evidence": [
      "project/platforms-robotics-fixtures.json",
      "project/platforms-robotics-compiler-results.json",
      "project/platforms-robotics/native-results.json",
      "native/platforms-robotics/README.md",
      "native/platforms-robotics/board-contracts.md",
      "native/platforms-robotics/simulation-contract.md",
      "tests/platform-labs.test.cjs"
    ]
  },
  {
    "id": "SIM-02",
    "title": "Robot and driving simulators",
    "scope": "Gazebo, CARLA, scenarios, virtual sensors, ROS integration and metric evaluation",
    "lessons": [
      "gazebo-carla-frame-contract"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Pinned Jazzy/Harmonic, SDF/bridge/clock and CARLA0.9.15 sensor frame matching, bounded waits/cleanup/scenario metrics. Optional source supplied and parsed; original frame-buffer host checks executed.",
    "change": "Declared board/robotics teaching scope delivered",
    "next": "Optional real board, SDK, ROS and simulator execution requires the specified environment. Teaching acceptance does not imply target or whole-product release validation.",
    "sources": [
      [
        "Supported ROS/Gazebo pairs",
        "https://gazebosim.org/docs/harmonic/ros_installation/"
      ],
      [
        "Gazebo/ROS bridge",
        "https://github.com/gazebosim/ros_gz/tree/jazzy/ros_gz_bridge"
      ],
      [
        "CARLA synchronization rules",
        "https://carla.readthedocs.io/en/0.9.15/adv_synchrony_timestep/"
      ],
      [
        "CARLA sensor reference",
        "https://carla.readthedocs.io/en/0.9.15/ref_sensors/"
      ]
    ],
    "evidence": [
      "project/platforms-robotics-fixtures.json",
      "project/platforms-robotics-compiler-results.json",
      "project/platforms-robotics/native-results.json",
      "native/platforms-robotics/README.md",
      "native/platforms-robotics/board-contracts.md",
      "native/platforms-robotics/simulation-contract.md",
      "tests/platform-labs.test.cjs"
    ]
  },
  {
    "id": "SIM-03",
    "title": "NVIDIA and vehicle simulation",
    "scope": "Isaac Sim/ROS/Lab roles, requirements, workflows; MATLAB/Simulink/CarSim context and licensed boundaries",
    "lessons": [
      "isaac-and-vehicle-workflows"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Isaac Sim/Lab/ROS roles, supported-host requirements, sensor/policy interface, vehicle/control tool boundaries, licenses and co-simulation. Original delay/distance model and workflow manifest; no engine execution.",
    "change": "Declared board/robotics teaching scope delivered",
    "next": "Optional real board, SDK, ROS and simulator execution requires the specified environment. Teaching acceptance does not imply target or whole-product release validation.",
    "sources": [
      [
        "Isaac Sim requirements and release selection",
        "https://docs.isaacsim.omniverse.nvidia.com/latest/installation/requirements.html"
      ],
      [
        "Isaac Lab documentation",
        "https://isaac-sim.github.io/IsaacLab/main/index.html"
      ],
      [
        "Isaac ROS role",
        "https://developer.nvidia.com/isaac/ros"
      ],
      [
        "Simulink product capabilities",
        "https://www.mathworks.com/products/simulink.html"
      ],
      [
        "CarSim vehicle simulation",
        "https://www.carsim.com/products/carsim/"
      ]
    ],
    "evidence": [
      "project/platforms-robotics-fixtures.json",
      "project/platforms-robotics-compiler-results.json",
      "project/platforms-robotics/native-results.json",
      "native/platforms-robotics/README.md",
      "native/platforms-robotics/board-contracts.md",
      "native/platforms-robotics/simulation-contract.md",
      "tests/platform-labs.test.cjs"
    ]
  }
];
