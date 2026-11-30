window.STUDIO_TOOLS_REVIEW = [
  {
    "id": "DEV-01",
    "title": "Digital multimeter, bench power supply, current/power analyzer and thermal measurement",
    "scope": "Digital multimeter, bench power supply, current/power analyzer and thermal measurement",
    "lessons": [
      "measure-power-before-blame"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "DMM voltage/current connections, burden/loading, bench CV/CC, cable loss, remote sense, transient bandwidth, power/energy and thermal measurement limitations. Original power/energy models executed; no physical instrument claim.",
    "change": "First13 tools/equipment teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "Bench supply CV/CC operation",
        "https://www.keysight.com/pl/en/assets/9018-04576/user-manuals/9018-04576.pdf"
      ],
      [
        "Probe and measurement loading",
        "https://www.tek.com/en/documents/whitepaper/abcs-probes-primer"
      ],
      [
        "Thermal instrument measurement specifications",
        "https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-279-fc"
      ]
    ],
    "evidence": [
      "project/tools-foundations-fixtures.json",
      "project/tools-foundations-compiler-results.json",
      "project/tools-foundations/native-results.json",
      "native/tools-foundations/README.md",
      "native/tools-foundations/bench-record.md",
      "native/tools-foundations/build-lab/CMakeLists.txt",
      "native/tools-foundations/verify.py",
      "tests/tools-labs.test.cjs"
    ]
  },
  {
    "id": "DEV-02",
    "title": "Oscilloscope, logic analyzer and protocol decoding",
    "scope": "Oscilloscope, logic analyzer and protocol decoding",
    "lessons": [
      "sample-trigger-decode"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Scope versus logic capture, bandwidth/sample/record/trigger/probe settings and UART/I2C/SPI decoding contracts. Original ideal UART generator/decoder checks all256 bytes plus invalid framing; no physical capture or high-speed link certification.",
    "change": "First13 tools/equipment teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "Sampling settings and channel tradeoffs",
        "https://www.saleae.com/support/logic-software/capturing-data/what-sample-rate-is-required"
      ],
      [
        "Oscilloscope/probe system",
        "https://www.tek.com/en/documents/whitepaper/abcs-probes-primer"
      ],
      [
        "I2C analyzer settings",
        "https://www.saleae.com/support/protocol-analyzers/analyzer-user-guides/using-i2c"
      ]
    ],
    "evidence": [
      "project/tools-foundations-fixtures.json",
      "project/tools-foundations-compiler-results.json",
      "project/tools-foundations/native-results.json",
      "native/tools-foundations/README.md",
      "native/tools-foundations/bench-record.md",
      "native/tools-foundations/build-lab/CMakeLists.txt",
      "native/tools-foundations/verify.py",
      "tests/tools-labs.test.cjs"
    ]
  },
  {
    "id": "DEV-03",
    "title": "UART console, USB serial, JTAG/SWD probe",
    "scope": "UART console, USB serial, JTAG/SWD probe, OpenOCD/vendor debugger, flash/recovery tools",
    "lessons": [
      "console-debug-recovery"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "UART/USB electrical and console settings, JTAG/SWD/OpenOCD/vendor debug, reset/halt side effects, symbol identity and recovery-before-update. Fail-closed preflight model executed; no probe, erase, flash or target reset.",
    "change": "First13 tools/equipment teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "OpenOCD transport/target guide",
        "https://openocd.org/doc/html/index.html"
      ],
      [
        "OpenOCD reset semantics",
        "https://openocd.org/doc/html/Reset-Configuration.html"
      ],
      [
        "Jetson recovery and supported flashing",
        "https://docs.nvidia.com/jetson/archives/r36.4/DeveloperGuide/SD/FlashingSupport.html"
      ]
    ],
    "evidence": [
      "project/tools-foundations-fixtures.json",
      "project/tools-foundations-compiler-results.json",
      "project/tools-foundations/native-results.json",
      "native/tools-foundations/README.md",
      "native/tools-foundations/bench-record.md",
      "native/tools-foundations/build-lab/CMakeLists.txt",
      "native/tools-foundations/verify.py",
      "tests/tools-labs.test.cjs"
    ]
  },
  {
    "id": "DEV-04",
    "title": "Camera test charts, controlled illumination, calibration rigs",
    "scope": "Camera test charts, controlled illumination, calibration rigs, capture/SerDes/interface tools",
    "lessons": [
      "repeatable-camera-bench"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Charts/illumination/geometry/calibration versus held-out validation, camera/SerDes format/time metadata and optical/acquisition error separation. Original residual calculation and real OpenCV pixel checks; no physical rig calibration.",
    "change": "First13 tools/equipment teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "OpenCV calibration procedure",
        "https://docs.opencv.org/4.x/dc/dbb/tutorial_py_calibration.html"
      ],
      [
        "V4L2 image/control contracts",
        "https://docs.kernel.org/userspace-api/media/v4l/v4l2.html"
      ],
      [
        "Jetson GMSL virtual-channel framework",
        "https://docs.nvidia.com/jetson/archives/r36.4/DeveloperGuide/SD/CameraDevelopment/JetsonVirtualChannelWithGmslCameraFramework.html"
      ]
    ],
    "evidence": [
      "project/tools-foundations-fixtures.json",
      "project/tools-foundations-compiler-results.json",
      "project/tools-foundations/native-results.json",
      "native/tools-foundations/README.md",
      "native/tools-foundations/bench-record.md",
      "native/tools-foundations/build-lab/CMakeLists.txt",
      "native/tools-foundations/verify.py",
      "tests/tools-labs.test.cjs"
    ]
  },
  {
    "id": "DEV-05",
    "title": "Host Mac, Linux workstation/VM, embedded development board and remote target",
    "scope": "Host Mac, Linux workstation/VM, embedded development board and remote target",
    "lessons": [
      "choose-the-execution-host"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Mac/Linux/VM/container/remote roles, build host versus execution target, ISA/format/loader/sysroot/dependency compatibility and target evidence. Actual host ELF inspection; no cross-target runtime claim.",
    "change": "First13 tools/equipment teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "CMake cross-toolchain model",
        "https://cmake.org/cmake/help/v3.31/manual/cmake-toolchains.7.html"
      ],
      [
        "Docker container model",
        "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/"
      ],
      [
        "LLVM cross-compilation considerations",
        "https://clang.llvm.org/docs/CrossCompilation.html"
      ]
    ],
    "evidence": [
      "project/tools-foundations-fixtures.json",
      "project/tools-foundations-compiler-results.json",
      "project/tools-foundations/native-results.json",
      "native/tools-foundations/README.md",
      "native/tools-foundations/bench-record.md",
      "native/tools-foundations/build-lab/CMakeLists.txt",
      "native/tools-foundations/verify.py",
      "tests/tools-labs.test.cjs"
    ]
  },
  {
    "id": "DEV-06",
    "title": "NVIDIA GPU workstation, edge GPU/NPU board and simulator machine",
    "scope": "NVIDIA GPU workstation, edge GPU/NPU board and simulator machine",
    "lessons": [
      "compute-target-capability-matrix"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Workstation/edge GPU/NPU/simulator capability matrix, runtime/backend support, peak-live memory and power/thermal envelope. Original memory budget model; no GPU/NPU or simulator queried.",
    "change": "First13 tools/equipment teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "NVIDIA tool roles/support",
        "https://developer.nvidia.com/tools-overview"
      ],
      [
        "Isaac Sim requirements",
        "https://docs.isaacsim.omniverse.nvidia.com/latest/installation/requirements.html"
      ],
      [
        "CUDA memory and execution model",
        "https://docs.nvidia.com/cuda/cuda-programming-guide/"
      ]
    ],
    "evidence": [
      "project/tools-foundations-fixtures.json",
      "project/tools-foundations-compiler-results.json",
      "project/tools-foundations/native-results.json",
      "native/tools-foundations/README.md",
      "native/tools-foundations/bench-record.md",
      "native/tools-foundations/build-lab/CMakeLists.txt",
      "native/tools-foundations/verify.py",
      "tests/tools-labs.test.cjs"
    ]
  },
  {
    "id": "DEV-07",
    "title": "SIL/HIL/PIL benches, signal injection/DAQ and sensor replay rigs",
    "scope": "SIL/HIL/PIL benches, signal injection/DAQ and sensor replay rigs",
    "lessons": [
      "sil-pil-hil-boundaries"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "MIL/SIL/PIL/HIL real-versus-simulated boundaries, DAQ/injection electrical/timing contract, replay injection points, clock/overrun/oracle/fault policy. Synthetic controller and timestamp calculations executed; no physical HIL/PIL.",
    "change": "First13 tools/equipment teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "HIL and in-the-loop distinctions",
        "https://www.mathworks.com/discovery/hardware-in-the-loop-hil.html"
      ],
      [
        "SIL execution role",
        "https://www.mathworks.com/help/ecoder/software-in-the-loop-sil-simulation.html"
      ],
      [
        "PIL target execution",
        "https://www.mathworks.com/help/ecoder/processor-in-the-loop.html"
      ]
    ],
    "evidence": [
      "project/tools-foundations-fixtures.json",
      "project/tools-foundations-compiler-results.json",
      "project/tools-foundations/native-results.json",
      "native/tools-foundations/README.md",
      "native/tools-foundations/bench-record.md",
      "native/tools-foundations/build-lab/CMakeLists.txt",
      "native/tools-foundations/verify.py",
      "tests/tools-labs.test.cjs"
    ]
  },
  {
    "id": "DEV-08",
    "title": "Robot/vehicle test setups and simulation environments",
    "scope": "Robot/vehicle test setups and simulation environments",
    "lessons": [
      "robot-bench-observation-contract"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Robot/vehicle bench data/control chain, frames/units/calibration, command ownership, observation age, scenarios/metrics and bounded stop policy. Original timestamp ledger checked; no actuation or real vehicle validation.",
    "change": "First13 tools/equipment teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "ROS frame conventions",
        "https://raw.githubusercontent.com/ros-infrastructure/rep/master/rep-0103.rst"
      ],
      [
        "Mobile frame responsibilities",
        "https://raw.githubusercontent.com/ros-infrastructure/rep/master/rep-0105.rst"
      ],
      [
        "CARLA timing and synchronization",
        "https://carla.readthedocs.io/en/0.9.15/adv_synchrony_timestep/"
      ]
    ],
    "evidence": [
      "project/tools-foundations-fixtures.json",
      "project/tools-foundations-compiler-results.json",
      "project/tools-foundations/native-results.json",
      "native/tools-foundations/README.md",
      "native/tools-foundations/bench-record.md",
      "native/tools-foundations/build-lab/CMakeLists.txt",
      "native/tools-foundations/verify.py",
      "tests/tools-labs.test.cjs"
    ]
  },
  {
    "id": "TOOL-01",
    "title": "GCC/Clang, CMake/Ninja/Make, cross-toolchains/sysroots",
    "scope": "GCC/Clang, CMake/Ninja/Make, cross-toolchains/sysroots, pkg-config, Git and CI",
    "lessons": [
      "build-targets-and-artifacts"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "GCC/Clang phases, target CMake and Ninja/Make roles, cross-toolchain/sysroot/pkg-config, Git/CI/artifact provenance. Real host configure/build/CTest/install/CPack and separate installed-package consumer succeeded; missing cross SDK rejected.",
    "change": "First13 tools/equipment teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "Target buildsystem concepts",
        "https://cmake.org/cmake/help/v3.31/manual/cmake-buildsystem.7.html"
      ],
      [
        "Cross-toolchains",
        "https://cmake.org/cmake/help/v3.31/manual/cmake-toolchains.7.html"
      ],
      [
        "CTest execution",
        "https://cmake.org/cmake/help/v3.31/manual/ctest.1.html"
      ],
      [
        "pkg-config guide",
        "https://people.freedesktop.org/~dbn/pkg-config-guide.html"
      ],
      [
        "Git documentation",
        "https://git-scm.com/docs"
      ]
    ],
    "evidence": [
      "project/tools-foundations-fixtures.json",
      "project/tools-foundations-compiler-results.json",
      "project/tools-foundations/native-results.json",
      "native/tools-foundations/README.md",
      "native/tools-foundations/bench-record.md",
      "native/tools-foundations/build-lab/CMakeLists.txt",
      "native/tools-foundations/verify.py",
      "tests/tools-labs.test.cjs"
    ]
  },
  {
    "id": "TOOL-02",
    "title": "GDB/LLDB, core dumps, addr2line/nm/readelf/objdump",
    "scope": "GDB/LLDB, core dumps, addr2line/nm/readelf/objdump, sanitizers, cppcheck/clang-tidy and Valgrind where supported",
    "lessons": [
      "debug-with-evidence"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Reproducer-to-fix workflow, GDB/LLDB/core and symbol mapping, readelf/nm/objdump/addr2line, sanitizer/static/Valgrind scope. Actual ELF/source mapping, deliberate ASan error, valid boundary run and fixed-library regression; GCC analyzer executed; other named tools explicitly unexecuted.",
    "change": "First13 tools/equipment teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "GDB backtrace semantics",
        "https://sourceware.org/gdb/current/onlinedocs/gdb.html/Backtrace.html"
      ],
      [
        "GCC instrumentation checks",
        "https://gcc.gnu.org/onlinedocs/gcc/Instrumentation-Options.html"
      ],
      [
        "LLVM AddressSanitizer",
        "https://clang.llvm.org/docs/AddressSanitizer.html"
      ],
      [
        "Valgrind Memcheck manual",
        "https://valgrind.org/docs/manual/mc-manual.html"
      ],
      [
        "Clang-tidy configuration",
        "https://clang.llvm.org/extra/clang-tidy/"
      ]
    ],
    "evidence": [
      "project/tools-foundations-fixtures.json",
      "project/tools-foundations-compiler-results.json",
      "project/tools-foundations/native-results.json",
      "native/tools-foundations/README.md",
      "native/tools-foundations/bench-record.md",
      "native/tools-foundations/build-lab/CMakeLists.txt",
      "native/tools-foundations/verify.py",
      "tests/tools-labs.test.cjs"
    ]
  },
  {
    "id": "TOOL-03",
    "title": "perf/ftrace/LTTng/eBPF context, scheduler/I/O/memory tools and flame graphs",
    "scope": "perf/ftrace/LTTng/eBPF context, scheduler/I/O/memory tools and flame graphs",
    "lessons": [
      "profile-the-bottleneck"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Elapsed/CPU/wait/queue/device distinctions, perf sampling/counters, ftrace/LTTng/eBPF, scheduler/I/O/memory and flame-graph interpretation. Actual equivalent C++ workload timing and cProfile captured; no kernel/perf trace fabricated.",
    "change": "First13 tools/equipment teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "Linux ftrace/tracepoints",
        "https://docs.kernel.org/trace/ftrace.html"
      ],
      [
        "perf command documentation",
        "https://man7.org/linux/man-pages/man1/perf.1.html"
      ],
      [
        "LTTng documentation",
        "https://lttng.org/docs/"
      ],
      [
        "Kernel BPF documentation",
        "https://docs.kernel.org/bpf/"
      ],
      [
        "Python profiler semantics",
        "https://docs.python.org/3/library/profile.html"
      ]
    ],
    "evidence": [
      "project/tools-foundations-fixtures.json",
      "project/tools-foundations-compiler-results.json",
      "project/tools-foundations/native-results.json",
      "native/tools-foundations/README.md",
      "native/tools-foundations/bench-record.md",
      "native/tools-foundations/build-lab/CMakeLists.txt",
      "native/tools-foundations/verify.py",
      "tests/tools-labs.test.cjs"
    ]
  },
  {
    "id": "TOOL-04",
    "title": "Nsight Systems/Compute/Graphics, CUDA-GDB, Compute Sanitizer",
    "scope": "Nsight Systems/Compute/Graphics, CUDA-GDB, Compute Sanitizer, RenderDoc and Vulkan validation layers where supported",
    "lessons": [
      "gpu-tools-by-question"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Nsight Systems/Compute/Graphics, CUDA-GDB, Compute Sanitizer scope, RenderDoc and Vulkan validation roles/support. Ideal copy/compute schedule executed; optional CUDA defect/fix source supplied but no GPU compiler/runtime or profiler execution.",
    "change": "First13 tools/equipment teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "Nsight tool roles",
        "https://developer.nvidia.com/tools-overview"
      ],
      [
        "Compute Sanitizer checks",
        "https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/"
      ],
      [
        "Vulkan validation overview",
        "https://docs.vulkan.org/guide/latest/validation_overview.html"
      ],
      [
        "RenderDoc official project",
        "https://github.com/baldurk/renderdoc"
      ]
    ],
    "evidence": [
      "project/tools-foundations-fixtures.json",
      "project/tools-foundations-compiler-results.json",
      "project/tools-foundations/native-results.json",
      "native/tools-foundations/README.md",
      "native/tools-foundations/bench-record.md",
      "native/tools-foundations/build-lab/CMakeLists.txt",
      "native/tools-foundations/verify.py",
      "tests/tools-labs.test.cjs"
    ]
  },
  {
    "id": "TOOL-05",
    "title": "v4l2-ctl/media-ctl/v4l2-compliance, GStreamer inspection/debug/tracers, FFmpeg/ffprobe and OpenCV",
    "scope": "v4l2-ctl/media-ctl/v4l2-compliance, GStreamer inspection/debug/tracers, FFmpeg/ffprobe and OpenCV",
    "lessons": [
      "camera-video-toolchain"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "V4L2/media/compliance, GStreamer caps/allocation/debug/tracers, FFmpeg/ffprobe timing/container and OpenCV image semantics. Actual OpenCV channel checks plus FFmpeg lossless encode/decode byte equality and decoded timestamps on original pixels; ffprobe metadata/count checked when recorded as available; no device/GStreamer execution.",
    "change": "First13 tools/equipment teaching scopes delivered",
    "next": "Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.",
    "sources": [
      [
        "V4L2 user API",
        "https://docs.kernel.org/userspace-api/media/v4l/v4l2.html"
      ],
      [
        "GStreamer debugging tools",
        "https://gstreamer.freedesktop.org/documentation/tutorials/basic/debugging-tools.html"
      ],
      [
        "ffprobe structured inspection",
        "https://ffmpeg.org/ffprobe.html"
      ],
      [
        "FFmpeg command documentation",
        "https://ffmpeg.org/ffmpeg.html"
      ],
      [
        "OpenCV image operations",
        "https://docs.opencv.org/4.x/d3/df2/tutorial_py_basic_ops.html"
      ]
    ],
    "evidence": [
      "project/tools-foundations-fixtures.json",
      "project/tools-foundations-compiler-results.json",
      "project/tools-foundations/native-results.json",
      "native/tools-foundations/README.md",
      "native/tools-foundations/bench-record.md",
      "native/tools-foundations/build-lab/CMakeLists.txt",
      "native/tools-foundations/verify.py",
      "tests/tools-labs.test.cjs"
    ]
  }
];
