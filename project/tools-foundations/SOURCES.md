# Primary references

Original lessons and examples. Pin the installed tool and target versions when reproducing a workflow; primary documentation defines its supported behavior.

## DEV-01 — A reset can begin in the power rail.

- [Bench supply CV/CC operation](https://www.keysight.com/pl/en/assets/9018-04576/user-manuals/9018-04576.pdf)
- [Probe and measurement loading](https://www.tek.com/en/documents/whitepaper/abcs-probes-primer)
- [Thermal instrument measurement specifications](https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-279-fc)

## DEV-02 — See the waveform before trusting the decoded byte.

- [Sampling settings and channel tradeoffs](https://www.saleae.com/support/logic-software/capturing-data/what-sample-rate-is-required)
- [Oscilloscope/probe system](https://www.tek.com/en/documents/whitepaper/abcs-probes-primer)
- [I2C analyzer settings](https://www.saleae.com/support/protocol-analyzers/analyzer-user-guides/using-i2c)

## DEV-03 — Keep console, debug access and recovery separate.

- [OpenOCD transport/target guide](https://openocd.org/doc/html/index.html)
- [OpenOCD reset semantics](https://openocd.org/doc/html/Reset-Configuration.html)
- [Jetson recovery and supported flashing](https://docs.nvidia.com/jetson/archives/r36.4/DeveloperGuide/SD/FlashingSupport.html)

## DEV-04 — Build a camera experiment you can reproduce.

- [OpenCV calibration procedure](https://docs.opencv.org/4.x/dc/dbb/tutorial_py_calibration.html)
- [V4L2 image/control contracts](https://docs.kernel.org/userspace-api/media/v4l/v4l2.html)
- [Jetson GMSL virtual-channel framework](https://docs.nvidia.com/jetson/archives/r36.4/DeveloperGuide/SD/CameraDevelopment/JetsonVirtualChannelWithGmslCameraFramework.html)

## DEV-05 — Name the machine that actually runs each step.

- [CMake cross-toolchain model](https://cmake.org/cmake/help/v3.31/manual/cmake-toolchains.7.html)
- [Docker container model](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/)
- [LLVM cross-compilation considerations](https://clang.llvm.org/docs/CrossCompilation.html)

## DEV-06 — Separate GPU development, edge deployment and simulation.

- [NVIDIA tool roles/support](https://developer.nvidia.com/tools-overview)
- [Isaac Sim requirements](https://docs.isaacsim.omniverse.nvidia.com/latest/installation/requirements.html)
- [CUDA memory and execution model](https://docs.nvidia.com/cuda/cuda-programming-guide/)

## DEV-07 — Name what is real in the test loop.

- [HIL and in-the-loop distinctions](https://www.mathworks.com/discovery/hardware-in-the-loop-hil.html)
- [SIL execution role](https://www.mathworks.com/help/ecoder/software-in-the-loop-sil-simulation.html)
- [PIL target execution](https://www.mathworks.com/help/ecoder/processor-in-the-loop.html)

## DEV-08 — Connect frames, control, recording and evaluation.

- [ROS frame conventions](https://raw.githubusercontent.com/ros-infrastructure/rep/master/rep-0103.rst)
- [Mobile frame responsibilities](https://raw.githubusercontent.com/ros-infrastructure/rep/master/rep-0105.rst)
- [CARLA timing and synchronization](https://carla.readthedocs.io/en/0.9.15/adv_synchrony_timestep/)

## TOOL-01 — Treat the build as a dependency graph.

- [Target buildsystem concepts](https://cmake.org/cmake/help/v3.31/manual/cmake-buildsystem.7.html)
- [Cross-toolchains](https://cmake.org/cmake/help/v3.31/manual/cmake-toolchains.7.html)
- [CTest execution](https://cmake.org/cmake/help/v3.31/manual/ctest.1.html)
- [pkg-config guide](https://people.freedesktop.org/~dbn/pkg-config-guide.html)
- [Git documentation](https://git-scm.com/docs)

## TOOL-02 — Turn a crash into a small, checked fix.

- [GDB backtrace semantics](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Backtrace.html)
- [GCC instrumentation checks](https://gcc.gnu.org/onlinedocs/gcc/Instrumentation-Options.html)
- [LLVM AddressSanitizer](https://clang.llvm.org/docs/AddressSanitizer.html)
- [Valgrind Memcheck manual](https://valgrind.org/docs/manual/mc-manual.html)
- [Clang-tidy configuration](https://clang.llvm.org/extra/clang-tidy/)

## TOOL-03 — Measure the missing time before optimizing.

- [Linux ftrace/tracepoints](https://docs.kernel.org/trace/ftrace.html)
- [perf command documentation](https://man7.org/linux/man-pages/man1/perf.1.html)
- [LTTng documentation](https://lttng.org/docs/)
- [Kernel BPF documentation](https://docs.kernel.org/bpf/)
- [Python profiler semantics](https://docs.python.org/3/library/profile.html)

## TOOL-04 — Use a timeline, kernel profile or frame capture for the right question.

- [Nsight tool roles](https://developer.nvidia.com/tools-overview)
- [Compute Sanitizer checks](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/)
- [Vulkan validation overview](https://docs.vulkan.org/guide/latest/validation_overview.html)
- [RenderDoc official project](https://github.com/baldurk/renderdoc)

## TOOL-05 — Inspect video one boundary at a time.

- [V4L2 user API](https://docs.kernel.org/userspace-api/media/v4l/v4l2.html)
- [GStreamer debugging tools](https://gstreamer.freedesktop.org/documentation/tutorials/basic/debugging-tools.html)
- [ffprobe structured inspection](https://ffmpeg.org/ffprobe.html)
- [FFmpeg command documentation](https://ffmpeg.org/ffmpeg.html)
- [OpenCV image operations](https://docs.opencv.org/4.x/d3/df2/tutorial_py_basic_ops.html)