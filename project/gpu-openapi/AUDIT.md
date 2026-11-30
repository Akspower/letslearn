# GPU12/24 teaching-scope audit

**GPU computing & graphics:12/24 declared teaching groups complete — GPUX-01 through GPUX-12.** The new six groups cover CUDA toolchain/debug/profiling, OpenCL discovery/build, memory/ownership, queues/events, optimization/portability and OpenGL core drawing. Fourteen GPU lessons retain gpu-indexing and gpu-handoff alongside twelve new companions. All new lessons include quick/deep explanations, analogy limits, worked exercises, interview cards, editable C++ and interactive visuals.

Ten completed subjects remain intact: C++34/34, AI36/36, CV13/13, mathematics6/6, camera14/14, Linux21/21, System Design4/4, Boards6/6, ROS7/7 and Tools26/26. GPU has12 groups open, then Video10, Protocols14 and Testing19: **55 remaining groups**. CPU OpenCL/software OpenGL execution and unexecuted physical-GPU work are explicitly distinguished.

Internal baseline remains234 groups/968 gates: 732/968 (75.6%), content716/936, features16/20, release0/12. 223 lessons and179 accepted groups. These equal-weight scope counters are not time or learner mastery; keep them out of the learner UI.

## Evidence and limits

**35/35 focused native checks:7 CPU model checks,18 actual OpenCL checks and10 actual OpenGL checks. Six new portable C++ programs pass host GCC and shipped Clang/Wasm;223/223 integrated Node tests and1152 VM route/depth checks pass.** Source hashes and observed compiler outputs agree; old lessons and first-six GPU evidence remain intact.

Actual OpenCL implementation: Portable Computing Language, pthread-AMD EPYC 9V74 80-Core Processor, typeCPU, OpenCL 3.0 PoCL HSTR: pthread-x86_64-unknown-linux-gnu-znver3, driver3.0-rc2, languageOpenCL C 1.2 PoCL. Executed: intentional compile failure with retained diagnostic, correct CL1.2 program,1003-element affine operation, cross-queue write/kernel/read dependencies and ordered profiling stamps, host map/edit/unmap transition, COPY_HOST_PTR mutation isolation, simple/tiled stencil,64-item partial reduction, same-device binary reload, supported out-of-order queue and queried RGBA integer image sampling. This is real CPU OpenCL, not a GPU simulation or hardware-GPU benchmark.

Actual OpenGL: llvmpipe (LLVM 19.1.7, 256 bits); 4.5 (Core Profile) Mesa 25.0.7-2+deb13u1, EGL headless through ModernGL5.12.0. Executed: intentionally invalid shader diagnostic, valid program, VBO/EBO/VAO indexed textured quad, sampler/uniform setup, identity and translation transforms, readback quadrant/clear-pixel oracles and no outstanding GL error. Actual rendered PNGs are included in the lesson. This is Mesa software rendering, not physical GPU/window/display validation.

Recorded Python3.12.14; numpy=2.5.5; pyopencl=2025.2.7; moderngl=5.12.0. Dependencies/ICD binaries are outside the shipped tree. The isolated PoCL installation uses temporary ICD registration; no system driver was changed. OpenCL timings are single illustrative intervals and make no speed-ranking claim; binary reuse is same-environment only; map/host flags do not establish physical zero-copy.

Not executed: CUDA compilation/PTX/SASS, CUDA-GDB, Compute Sanitizer, Nsight and physical NVIDIA target; OpenCL on Qualcomm/NVIDIA/other physical GPUs; SVM/subgroups/later scoped atomics/fast math/GL sharing; Physical zero-copy traffic and cross-device performance portability; Hardware OpenGL renderer, window/display behavior, GLES and cross-API interoperability; Broad browser/mobile/offline/release checks deferred. cuda_fault.cu is source-reviewed target-only code with a deliberate one-past-end guard and corrected path; no CUDA diagnostic/PTX/SASS/profile output is fabricated. Earlier first-six CUDA target checks remain unexecuted. Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred. No hardware modification, cloud spend or publication occurred.

Evidence files: project/gpu-openapi/native-results.json, native-log.txt, build-log.txt, wasm-check.txt, node-tests.txt, ui-route-check.json, acceptance.json and SOURCES.md; project/gpu-openapi-fixtures.json and gpu-openapi-compiler-results.json. Previous Tools26/26 evidence remains in project/tools-foundations/ and project/tools-closure/. Historical snapshots do not override PROJECT_STATUS.md.

## Continue

Continue GPUX-13 OpenGL images/framebuffers, GPUX-14 streaming/compute, GPUX-15 GLES and GPUX-16 EGL; then GPUX-17–22 Vulkan and GPUX-23–24 cross-API sharing/HPC. Preserve the12 completed GPU teaching groups and their actual execution limits. After the remaining12 GPU groups, finish Video/GStreamer10 → Networks/protocols14 → Testing/V&V19. These55 groups precede the four feature and twelve release checks.
