# GPU24/24 teaching-scope audit

**GPU computing & graphics: 24/24 declared teaching groups complete.** GPUX-13–24 add twelve integrated lessons, interactive labs, editable C++ models, worked exercises, interview cards and native/target companions. GPU now has26 lessons, preserving gpu-indexing and gpu-handoff plus the24 group companions.

**Eleven subjects have completed teaching scope:** C++34/34, Linux21/21, mathematics6/6, camera14/14, CV13/13, AI36/36, GPU24/24, boards6/6, ROS7/7, tools26/26 and system design4/4. Remaining: Video/GStreamer10, Networks/protocols14 and Testing/V&V19 — **43 groups**. Teaching acceptance does not imply all hardware/SDK/release validation has run.

Internal baseline remains234 groups/968 gates: **780/968 (80.6%)**, content764/936, features16/20, release0/12. 235 lessons and191 accepted groups. These equal-weight scope counters are not elapsed-work estimates or learner mastery. Keep them out of learner-facing pages.

## Evidence

**12/12 new C++ examples pass GCC and shipped Clang/Wasm. 44/44 focused host/API/compiler checks, 234/234 integrated Node tests and 1200 VM route/depth checks pass.** Exact example/source pairs, fixture hashes, observed outputs, prerequisite links and all12 interactive model listeners are checked.

Actual desktop OpenGL: llvmpipe (LLVM 19.1.7, 256 bits), 4.5 (Core Profile) Mesa 25.0.7-2+deb13u1, ModernGL5.13.0. Eleven checks cover RGB row packing, mipmap generation, FBO pixel output, depth rejection, alpha blending, PBO readback, uneven SSBO compute, compute-to-compute visibility and orphan/update. PBO equality does not establish asynchronous speed.

Actual EGL/OpenGL ES: EGL1.5; OpenGL ES 3.2 Mesa 25.0.7-2+deb13u1; llvmpipe (LLVM 19.1.7, 256 bits). Nine checks cover pbuffer/config/context, known pixels, GLSL ES300 fragment compilation and queried mediump precision. EGL DMA-BUF import is advertised but was not exercised. This is real software API execution, not mobile silicon, window/display, external-memory or power validation.

Three shaderc checks compile original Vulkan GLSL to1120 bytes of SPIR-V, inspect the binary magic and retain an actual invalid-source diagnostic. Vulkan compute was attempted and failed at instance creation: **vulkan._vulkan.VkErrorIncompatibleDriver**. No Vulkan device dispatch, clean validation-layer run, swapchain/resize or performance result is claimed. The full target compute companion is source-reviewed; its downstream API path remains unexecuted. Portable models cover allocation alignment, dependency scopes, frame/image reuse, timestamp wrap, interop contracts and scaling.

Twenty-one host checks include six checksum-verified Python CPU benchmark trials. Timings are explicitly CPU results, with no GPU speedup claim. Not executed: Physical GPU and mobile tiler timing; CUDA tools/device execution; DMA-BUF/EGLImage/external-memory/fence import; Vulkan device dispatch/validation layers and WSI resize/presentation; Multi-GPU/distributed/NUMA/power measurements; Broad browser/offline/release checks. Physical CUDA/OpenCL GPU work from earlier batches remains target-only. Prior GPU foundation/OpenCL/GL evidence is preserved in project/gpu-foundations/ and project/gpu-openapi/; current work does not relabel historical results.

Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred as requested. VM checks exercise templates, routes and preserved learner state, not visual browser/offline behavior. No deployment, board flashing, system driver changes or cloud spend occurred.

## Files

Current evidence: project/gpu-closure/native-results.json, native-log.txt, build-log.txt, wasm-check.txt, node-tests.txt, ui-route-check.json, acceptance.json, SOURCES.md, affine.spv, shader-invalid-build.txt and vulkan-attempt.txt; project/gpu-closure-fixtures.json and gpu-closure-compiler-results.json. The portable examples and all native sources are included. Previous GPU/Tools evidence is unchanged. Historical audit snapshots do not override PROJECT_STATUS.md.

## Next

Next: complete Video & GStreamer GST-01–10 as one connected subject, then Networks & protocols NET-01–14, then Testing & validation VFY-01–19. Preserve the11 completed subjects. After those43 groups, finish the four feature items and twelve release checks with actual evidence; direct-file/offline checks remain deferred until explicitly resumed.
