# Equipment and tools: practical companion

Original exercises for Fieldwork Engineering Studio by Aditya Kumar Sharma. This batch covers **DEV-01–08 and TOOL-01–05**. The fourteen-subject scope and existing lessons are retained.

The in-page compiler runs portable C++ models. This folder supplies a real small CMake project, an isolated defective diagnostic specimen, a measured equivalent-workload comparison, synthetic signal fixtures and a host video exercise. It never connects to a board, instrument, robot, cloud account or flashing interface. Physical and GPU instructions below require their named environment.

## Host requirements and verification

Use a supported Linux host for the GCC/binutils/sanitizer exercises. The CMake project itself is portable C++17. Install dependencies through your normal environment manager; the runner does not install anything. The recorded run used GCC 14.2, CMake 3.31.6, Ninja 1.11.1, NumPy 2.3.5, OpenCV 4.11 and the system FFmpeg/ffprobe 7.1.5. These are reproducibility pins, not latest-version recommendations. Full observed versions are recorded with the results. An imageio-ffmpeg fallback is supported when a system FFmpeg is absent; that fallback was not the executable selected for the recorded run.

Required: Python 3, GCC, readelf/nm/addr2line/objdump, CMake/CTest/CPack, Ninja, NumPy, OpenCV, and FFmpeg or imageio-ffmpeg. Optional explicit executable overrides are `FIELDWORK_CMAKE`, `FIELDWORK_NINJA` and `FIELDWORK_FFMPEG`. CTest/CPack must reside beside the selected CMake executable. Do not put account credentials in any environment manifest saved with this project.

From the website project root:

```bash
python3 native/tools-foundations/verify.py
node --test tests/tools-labs.test.cjs
node tests/cpp-compiler.test.cjs tools-foundations
```

The native runner uses temporary build/output directories, records commands and versions, then removes its temporary binaries. Its JSON evidence lives at `project/tools-foundations/native-results.json`. The intentional ASan failure is executed only as a child process with a known invalid index; a valid input and the fixed library are checked separately. A failed prerequisite or experiment stops the runner rather than fabricating a pass. The browser models do not execute sanitizers, OS tracing or a GPU driver.

## TOOL-01: configure, build, test, install and consume

From this directory, choose a fresh disposable build/output location:

```bash
cmake -S build-lab -B build-host -G Ninja \
  -DCMAKE_BUILD_TYPE=Debug -DCMAKE_EXPORT_COMPILE_COMMANDS=ON
cmake --build build-host --parallel 2
ctest --test-dir build-host --output-on-failure
cmake --install build-host --prefix "$PWD/install-host"
cpack --config build-host/CPackConfig.cmake -B package-host
./install-host/bin/frame_budget 12
./install-host/bin/frame_budget 8
```

Expected CLI output for 12: `required=21 allocation=24`. Stride 8 is invalid for a three-pixel RGB8 row and returns nonzero. CTest verifies normal layout, overflow/access boundaries and invalid CLI behavior; its tests do not disappear in Release due to disabled `assert` macros. CPack packages the install rules. The runner also builds a separate consumer using `find_package(FieldworkMetrics)` and `Fieldwork::metrics`, checking that exported includes/features resolve.

Exercise: add a second executable depending on the library, change `metrics.cpp`, then inspect verbose incremental build commands. Do not infer rebuilds from timestamps alone. Configure a fresh second tree with `-G "Unix Makefiles"` if Make is installed; never switch generators inside the original tree. This alternate generator is an exercise, not part of the recorded Ninja run.

`build-lab/cmake/aarch64-example.cmake` is a **fail-closed template**, not an SDK. It expects a verified compiler/sysroot layout supplied through `FIELDWORK_SDK`; adapt names to the actual vendor SDK. The runner verifies rejection when the SDK is absent. It does not cross-build or run an AArch64 binary. For pkg-config, inspect `--cflags/--libs`, target `.pc` search roots and sysroot handling; never allow host metadata to silently select cross-target libraries.

A minimal CI job runs the same configure/build/CTest commands in a fresh tree, then retains logs and a package hash. Pin dependencies/build image, keep secrets out of source/artifacts and preserve failing exit codes. No CI service is configured or published by this folder.

## TOOL-02: a deliberate defect, a symbol and a fix

On the Linux/GCC host:

```bash
g++ -std=c++17 -g -O1 -fno-omit-frame-pointer -fsanitize=address \
  bad_bounds.cpp -o bad-bounds
ASAN_OPTIONS=detect_leaks=0:halt_on_error=1 ./bad-bounds 4
# The preceding run should fail with an out-of-bounds diagnostic.
ASAN_OPTIONS=detect_leaks=0:halt_on_error=1 ./bad-bounds 3
```

Index 4 reads one past a four-element allocation; index 3 prints 40. The safe accessor is `fieldwork::checked` in the build project, which rejects negative/one-past-end inputs before access. Leak detection is disabled in the recorded isolated run and is not credited as tested.

For symbolic inspection, build `symbol_probe.cpp` with debug information and inspect the exact artifact:

```bash
g++ -g -O0 -fno-pie -no-pie symbol_probe.cpp -o symbol-probe
readelf -h symbol-probe
nm -n symbol-probe
objdump -d --disassemble=fieldwork_marker symbol-probe
# Copy the actual symbol address from nm; do not use a guessed address:
addr2line -f -e symbol-probe ACTUAL_SYMBOL_ADDRESS
```

The no-PIE flag is an intentional Linux teaching simplification for this one symbol exercise, not a production hardening recommendation. For PIE/shared objects or crash addresses, preserve load mappings and the correct module/build identity.

Optional GDB/LLDB/core investigation requires those tools and OS permissions. A typical GDB session opens the exact executable, sets `break fieldwork_marker`, runs, then uses `bt`, `frame 0` and `info args`. A saved core can be opened with the matching executable; protect it because memory may contain private data. No core or backtrace is supplied as locally captured evidence here. cppcheck/clang-tidy can use a correct compile database; Valgrind requires a supported platform and unsanitized suitable binary. The executed static analysis in this batch is explicitly GCC `-fanalyzer`, not any of these unavailable tools.

## TOOL-03: measure equivalent work

`profile_workload.cpp` compares a naive 129-wide sum against a sliding sum over 200,000 integers. It first checks complete output equality, warms both paths and records five wall-time observations plus output checksum. It uses bounded integer data to avoid numeric reassociation ambiguity. Compile with the same optimization flags as the recorded experiment:

```bash
g++ -std=c++17 -O2 -g profile_workload.cpp -o profile-workload
./profile-workload
```

Each CSV row is `naive_ms,sliding_ms,checksum`. Values depend on the host and scheduling. Fixed execution order can bias caches/thermal state; repeat with alternating order for a stronger performance study. The recorded speed difference is not a Jetson/GPU claim or a universal benchmark. The runner also collects a real Python cProfile report of the synthetic UART decoder workload.

Optional Linux investigations, when tools/permissions exist:

```bash
perf stat ./profile-workload
perf record -g -- ./profile-workload
perf report
```

Check supported events, unwinding, lost samples and perturbation. ftrace scheduler tracepoints help with wakeup-to-run delay; LTTng supplies structured tracing; eBPF needs its runtime/verifier/permission contract. None was captured in this batch. Do not mount/enable kernel tracing or change security settings blindly. Flame graphs aggregate sample/event weight; horizontal position is not a timeline unless the visualization specifically says so.

## TOOL-04: optional GPU diagnostics

`cuda_bounds.cu` is source for a separate supported CUDA environment. With no extra argument it bounds 256 threads to 255 allocated elements. With an argument it deliberately writes one past the end. It checks launch and completion errors and frees its allocation. It was not compiled or executed on this host.

```bash
nvcc -lineinfo cuda_bounds.cu -o cuda-bounds
compute-sanitizer --tool memcheck ./cuda-bounds
compute-sanitizer --tool memcheck ./cuda-bounds defective
```

Use Nsight Systems for the actual application timeline, Nsight Compute for a selected kernel and Nsight Graphics/RenderDoc for a supported graphics capture. Inspect the installed release's command help and host/target compatibility; report capture/replay overhead. CUDA-GDB and Compute Sanitizer do not cover all possible concurrency errors. Vulkan validation layers and optional synchronization/GPU-assisted checks require their proper configuration. No screenshots or invented outputs substitute for a real capture.

## TOOL-05: synthetic pixels through real image/codec tools

The runner creates eight distinct 8×6 RGB frames with deterministic channel values, checks explicit OpenCV RGB/BGR conversion, encodes FFV1 in Matroska using FFmpeg, decodes back to RGB24 and compares every byte. It records decoded timestamps with FFmpeg `showinfo`; available ffprobe independently checks codec, dimensions and frame count. Both FFmpeg and ffprobe executed in the recorded host run. This uses original synthetic pixels; **GStreamer and physical camera APIs were not executed**.

For an installed camera stack, enumerate before choosing a device:

```bash
v4l2-ctl --list-devices
media-ctl -p
gst-inspect-1.0 v4l2src
gst-inspect-1.0 videoconvert
ffprobe -v error -show_streams -show_format -of json YOUR_EXISTING_VIDEO
```

Inspect returned stride/plane/colorimetry and mode constraints. `v4l2-compliance` and streaming/control changes need a suitable target and explicit device selection. In GStreamer, caps constrain formats while conversion elements transform pixels; queues add buffering/thread boundaries. Narrow GST_DEBUG categories to a question, inspect bus errors/EOS and use installed tracers when available. Debug logs can alter performance. Never label an NVMM/DMABUF path zero-copy without inspecting actual allocation/import/conversion behavior.

## DEV-01–08: bounded bench exercises

| Group | Original local exercise | What needs the real setup |
|---|---|---|
| DEV-01 | Integrate a synthetic voltage/current trace with unequal intervals; vary CV/CC model | Rated meter/probes, supply wiring/current limits, real transient/thermal observations |
| DEV-02 | Generate/decode 8N1 UART, reject bad stop/truncated capture; test all 256 bytes | Analog thresholds, probe loading, trigger/channel/rate selection, actual UART/I2C/SPI traces |
| DEV-03 | Reject an update preflight with missing identity/recovery/backup/artifact facts | Correct console voltage/pinout, debug access policy, probe/target config, documented recovery |
| DEV-04 | Compute held-out 2D reprojection RMS and validate original pixel fixture | Flat/measured charts, stable illumination, fixed geometry, camera/SerDes acquisition metadata |
| DEV-05 | Inspect the real host ELF and distinguish OS/format/dependency contracts | Actual target sysroot/ABI, remote identity, VM device exposure and target execution |
| DEV-06 | Budget concurrently live weights/workspace/buffers/reserve | Supported GPU/NPU/runtime, available memory and sustained power/cooling measurements |
| DEV-07 | Exercise saturating control and serial-loop timing assumptions | DAQ electrical contract, real target processor/controller and real-time plant/interface behavior |
| DEV-08 | Check acquisition→queue→compute→application age ledger | Measured frame tree, actuator authority/timeout/stop design and controlled physical scenarios |

Read [bench-record.md](bench-record.md) before using a hardware workflow. All local signals and plant/control inputs are synthetic. A host replay is not a physical HIL test, and no commands in this companion operate a road vehicle.
