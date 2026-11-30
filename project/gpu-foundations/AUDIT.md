# GPU first6 teaching-scope audit

**GPU computing & graphics:6/24 declared teaching groups complete — GPUX-01 through GPUX-06.** Six new lessons cover architecture/residency, CUDA launch/context/build/indexing, memory/pitch/allocation/coherency, access patterns/collectives/synchronization, streams/events/graphs and math libraries/precision/roofline. Eight GPU lessons now include the preserved gpu-indexing and gpu-handoff lessons. Each new group has quick/deeper explanations, analogy limits, a worked exercise, interview cards, an interactive visual, portable C++ and real CUDA companion source.

Ten previously completed subjects remain intact: C++34/34, AI36/36, CV13/13, mathematics6/6, camera14/14, Linux21/21, System Design4/4, Boards6/6, ROS7/7 and Tools26/26. GPU has18 groups still open, followed by Video10, Protocols14 and Testing19: **61 remaining groups**. GPU teaching acceptance is distinct from unexecuted target verification.

Internal baseline remains234 groups/968 gates: 708/968 (73.1%), content692/936, features16/20, release0/12. 217 lessons and173 accepted groups. These are equal-weight scope counters, not time or learner-mastery estimates. Keep them out of the learner UI.

## Evidence and limits

**38/38 host reference checks;6/6 new portable C++ programs compiled/run with host GCC and shipped Clang/Wasm;215/215 integrated Node tests;1128 VM route/depth checks.** Source/example hashes and observed compiler output agree. Existing GPU lessons and earlier subject evidence remain intact.

Executed CPU checks: fictional-resource residency, uneven1D/2D/3D exactly-once coverage, pitched pixel/padding and wrong packed interpretation, aligned/misaligned/strided sector models, shared-bank padding model, reduction/scan/stencil against independent oracles at four sizes, deliberately incorrect reduction/scan rejection, dependency-constrained ideal timeline, roofline units/ceilings, scalar-versus-NumPy SAXPY and FP16 rounding. These are explicit models/reference computations, not CUDA emulation or device benchmarks.

Recorded environment: Python3.12.14; Linux-6.18.57-x86_64-with-glibc2.41; nvcc=null; NVIDIA device nodes=[]. CUDA source main.cu/kernels.cuh and CMake are supplied and source-reviewed, but not compiled/linked or executed here. They implement uneven SAXPY/image/volume kernels, pitched/pinned/device memory, reduction/scan/stencil, an event dependency, graph capture/replay, and a controlled custom-versus-cuBLAS comparison with output checks and separate host/event timing. README documents exact launch assumptions, target setup, error boundaries, mapped/managed-memory extensions and actual sanitizer/timeline procedures.

Not executed: CUDA source compilation/linking and CTest on device; CUDA kernels, pitched/pinned/device allocations, cuBLAS and graph runtime; Actual stream timeline, GPU event times and end-to-end target measurements; Mapped/managed memory, Tegra coherency and camera DMA-BUF interoperability; GPU Compute Sanitizer/profilers and deliberate GPU fault injection; Broad browser/offline/release checks deferred. The original GPU verification goals remain target-validation work; none has been silently deleted or passed by a CPU model. Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred by user policy. No hardware change, driver installation, cloud spend or publication occurred.

Evidence files: project/gpu-foundations/native-results.json, native-log.txt, build-log.txt, wasm-check.txt, node-tests.txt, ui-route-check.json, acceptance.json and SOURCES.md; project/gpu-foundations-fixtures.json and gpu-foundations-compiler-results.json. Previous Tools26/26 evidence remains in project/tools-foundations/ and project/tools-closure/. Historical snapshots do not override PROJECT_STATUS.md.

## Continue

Continue GPUX-07 CUDA compilation/profiling, then GPUX-08–11 OpenCL (preserve gpu-handoff), GPUX-12–16 OpenGL/GLES/EGL, GPUX-17–22 Vulkan and GPUX-23–24 cross-API interoperability/HPC. That closes the remaining18 GPU groups. Then Video/GStreamer10 → Networks/protocols14 → Testing/V&V19. After these61 groups, close the four feature and twelve release checks with actual evidence. Do not redo completed teaching groups; retain explicit GPU device-validation limits.
