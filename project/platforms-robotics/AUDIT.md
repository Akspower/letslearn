# Current embedded boards and ROS/simulation teaching-scope audit

Embedded Boards now has **6/6 declared teaching groups** and ROS & Simulation **7/7**, with thirteen new lessons, editable C++ programs and interactive panels. Board coverage includes Jetson AGX Orin, Qualcomm Dragonwing IQ-9075 EVK and Renesas R-Car V4H. Robotics coverage includes ROS communication, frames/time, QoS/execution, recording/replay, simulation foundations, Gazebo/CARLA and Isaac/vehicle workflows. Teaching completion does not imply device or middleware execution.

Preserved completed subjects: C++/algorithms34/34, AI/ML/DL36/36, CV/perception13/13, mathematics6/6, cameras/sensors/ISP14/14, Linux/OS/architecture21/21 and System Design4/4. **Nine of fourteen subject scopes are complete.** GPU has two existing lessons but its24 topic groups remain open. Tools, video, protocols and testing are still open. Remaining topic groups: 93.

Internal checklist: 580/968 (59.9%), with content 564/936, features 16/20, release 0/12. 185 lessons; 234 topic groups. These equal-weight gates are not an estimate of time, all possible engineering knowledge or learner mastery. Never render these counters in the learner interface.

## Current verification

50/50 host checks;13/13 portable C++ programs compiled/run with host GCC and shipped Clang/Wasm;188/188 integrated Node tests;1000 VM route/depth render checks. Original example/source pairs match. Source hashes bind the supplied native/ROS/simulator source and instructions to the host evidence.

Executed: manifest-schema rejection cases, quantization/saturation/rounding, optical coordinate transforms, URDF rotation/tree math, CSV replay gap/clock-epoch checks, bounded frame matching/overflow/reset, repeatable seeded noise, Python syntax and XML parsing, and SDF inertia math. Interactive controls are exercised through their actual input callbacks. Thirteen code programs cover bandwidth, lifetime/bottleneck, identity, quantization, memory traffic, SRAM tiles, queues, transforms, QoS, replay, integration error, sensor matching and latency.

Supplied and source-reviewed, but NOT runtime-validated: ROS 2 Jazzy C++ ament package with synthetic image pub/sub, enable service, launch and URDF; Gazebo Harmonic SDF/clock bridge instructions; CARLA0.9.15 client with bounded exact-frame matching and cleanup; board manifests and deployment workflows. This host has no ROS/Gazebo/CARLA/Isaac or board SDK runtime, so ROS C++ compilation, middleware communication, engine execution, model conversion and physical board/camera/accelerator/thermal operation remain unexecuted. Public Qualcomm identity and Renesas HyCo lifecycle were checked against official sources; the user's physical board revision is still unknown.

Earlier Linux teaching evidence remains valid with its explicit limits: the kernel module was not built/loaded and strace was blocked by ptrace policy. Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred by the user's delivery policy. No target safety certification, hosting or publication is claimed.

Sources: project/platforms-robotics/SOURCES.md. Evidence: project/platforms-robotics/native-results.json, build-log.txt, wasm-check.txt, node-tests.txt, ui-route-check.json; project/platforms-robotics-fixtures.json; project/platforms-robotics-compiler-results.json. ROS C++ and engine/board paths are explicitly source-reviewed only.

Earlier foundations evidence remains in project/linux-foundations/; its old14/21 snapshot is historical. UI cleanup remains in project/ui-cleanup/. Old snapshots do not override PROJECT_STATUS.md.

Start with Tools, Python & data: TOOL-01 (compiler/build/sysroot workflow), then TOOL-02 (debugger/ELF/core-dump workflow), then PY-01–03 and DATA-01–03. Finish all26 tools/equipment groups, then GPU/graphics24 → video/GStreamer10 → networks/protocols14 → testing/V&V19. Boards and ROS/simulation teaching scopes are complete; link them into subsequent tool/GPU/video lessons rather than rewriting them. Resolve four feature and twelve final-release items at the final integration milestone. The exact remaining93 IDs, scope and verification goals are in ANTIGRAVITY_START_HERE.md.
