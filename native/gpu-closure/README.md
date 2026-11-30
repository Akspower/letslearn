# GPU graphics, Vulkan and HPC practical companion

The browser workbench executes twelve portable C++ contract/calculation models. The interactive diagrams are separate models, not GPU execution. This folder supplies actual API exercises and a target worksheet connecting them to camera/perception systems.

## What ran at this checkpoint

- **11 actual desktop OpenGL checks** on Mesa llvmpipe: odd-width RGB pack/unpack, mipmap generation, FBO output, depth rejection, alpha blending, PBO readback, uneven SSBO compute, compute-to-compute barrier and buffer orphan/update.
- **9 actual EGL/OpenGL ES checks** on Mesa llvmpipe: EGL1.5 pbuffer/context, ES3.2 identity, known clear/readback pixel, actual GLSL ES300 fragment compilation and precision query.
- **3 actual shaderc checks**: valid Vulkan GLSL compilation, SPIR-V magic and deliberate invalid-source rejection. A valid binary does not prove a compatible Vulkan pipeline/descriptor setup.
- **21 host checks**, including numerical/layout boundaries and six independently checked CPU benchmark trials. Python timing is not a GPU benchmark.
- `vulkan_compute.py` was attempted and failed at instance creation with **VkErrorIncompatibleDriver**. No device dispatch or validation-layer success is claimed. Its downstream host API path is source-reviewed, not execution-verified.

All 44 passing checks, implementation identities, source hashes and limits are in `../../project/gpu-closure/native-results.json`. Original GLSL and actual invalid-source diagnostic/SPIR-V are retained. A reported DMA-BUF extension is only a capability observation: no import was attempted.

## Reproduce the observed software APIs

Use an isolated environment. System requirements: EGL with a headless Mesa software renderer, a GLES3-capable implementation and `libshaderc.so.1`. Those system libraries and third-party wheels are not bundled.

```bash
python3 -m venv /tmp/fieldwork-gpu-env
/tmp/fieldwork-gpu-env/bin/pip install moderngl==5.13.0 vulkan==1.3.275.1
/tmp/fieldwork-gpu-env/bin/python native/gpu-closure/verify.py
```

Run from the website root. The verification script refreshes evidence files, so retain old evidence if comparing machines. This run used Python3.12.14, ModernGL5.13.0/glcontext3.1.0, Mesa25.0.7 and LLVM19.1.7 llvmpipe. It does not install system drivers, modify boards or publish anything.

Individual scripts:

```bash
python native/gpu-closure/gl_lab.py
python native/gpu-closure/egl_es_lab.py
python native/gpu-closure/shader_compile.py
# On a machine with a usable Vulkan ICD:
python native/gpu-closure/vulkan_compute.py
# Only if the Khronos validation layer is installed:
python native/gpu-closure/vulkan_compute.py --validation 2>vulkan-validation.log
```

The Vulkan companion deliberately uses Vulkan1.0 compute, a storage buffer, one descriptor binding and coherent host-visible memory. If that memory type is unavailable it rejects the configuration rather than silently treating non-coherent memory as coherent. Extend it using the flush/invalidate lesson. It compiles GLSL at runtime, runs 1003 values and expects `2*i+1` at every position. Cleanup waits for device completion and destroys dependent objects before backing allocations. Add a debug messenger and synchronization-validation configuration for richer target diagnostics; merely requesting a layer is not a clean-log certification.

## Predict → modify → compare

| Group | Meaningful change | Independent observation | Boundary |
|---|---|---|---|
| GPUX-13 | RGB width5→6, alignment1→4; reverse a row intentionally | Expected row bytes15/16 versus18/20; compare colored corners | Actual desktop GL pack/readback; no camera import |
| GPUX-14 | Dispatch1003 values with64 invocations/group; chain two writes | Every output equals the CPU formula; final padding cannot write | GL SSBO/barrier executed; no async-readback speed claim |
| GPUX-15 | Port a shader to ES300 and query mediump | Compile log plus reported range/precision; compare pixel error on mobile later | Actual software ES shader compile; no mobile power result |
| GPUX-16 | Change NV12 plane pitch and offset in the model | Span must fit producer allocation; log actual attributes on a target | EGL pbuffer executed; image/native fence import not executed |
| GPUX-17 | Request a missing queue capability or unavailable layer | Explicit rejection; retain validation messages on a usable ICD | Current Vulkan instance creation failed |
| GPUX-18 | Use a nonzero aligned binding; add non-coherent fallback | Correct first/last values and sentinels after flush/wait/invalidate | Target Vulkan required |
| GPUX-19 | Deliberately change storage descriptor to uniform in isolated run | Validation/interface diagnostic; restore and check all outputs | Shaderc valid/invalid compilation actually checked |
| GPUX-20 | Add a second compute consumer and required write→read barrier | Synchronization validation plus independent final output | GL analogue executed; Vulkan target required |
| GPUX-21 | Resize/minimize with2 frame slots and3 swapchain images | No stranded reset fence; no pending semaphore/resource reuse | Host state model only; WSI target required |
| GPUX-22 | Separate cold pipeline creation from warm frames | Accuracy first, then median/tail wall and device intervals | Cost model plus CPU benchmark, no Vulkan speed claim |
| GPUX-23 | Introduce a missing completion edge or wrong modifier | Reject handoff; record each import and ownership result | Four-contract model only; board/driver needed |
| GPUX-24 | Vary workers/batch/NUMA placement and precision | Speedup, bytes, accuracy and joules/result under same boundary | CPU benchmark executed; distributed/power work target-only |

Do not execute deliberately invalid Vulkan code in a production workload. A missing synchronization edge is undefined behavior; apparently correct output is not proof that it is safe. Keep the known-correct path for comparison.

## Target worksheet: camera → GPU → display/inference

Fill with observed values, not assumed board marketing specifications.

1. Record board/module/carrier, OS/BSP, GPU/driver/toolkit, API and shader versions, enabled extensions/features and exact source revision.
2. Record camera width/height, fourcc, color matrix/range/chroma siting and timestamps with clock domain.
3. For every plane record exporter, owned FD, offset, pitch, allocation size and modifier. Keep buffer-slot generation separate from the numeric FD.
4. Query the consumer's supported handle type, usage, format and modifiers. Keep a known-correct copy fallback.
5. Record FD ownership before/after each import and the exact specification rule. EGL DMA-BUF import retains caller FD ownership; other API handle imports can differ.
6. Name the producer completion object and the consumer wait. An import success is not a wait.
7. Record EGLImage siblings, CUDA mapped-frame representation or Vulkan image layout/queue ownership, as applicable.
8. Keep all resources alive until every consumer completes. Identify the last-use signal permitting V4L2 requeue.
9. Check a four-corner pattern and known YUV colors before running live perception. Compare stride/origin/range conversions.
10. Compare every numerical output against a CPU reference or accepted tolerance, including odd sizes, borders, empty work and final partial groups.
11. Run validation/debug tooling for the actual APIs; retain diagnostic identifiers and zero-error logs after fixes. A log-free run is separate from algorithm correctness.
12. For WSI, exercise resize/minimize/out-of-date acquisition, two frame slots and a different swapchain image count. Keep submit fences separate from presentation completion.
13. Measure cold setup, warm CPU submission, device interval, copies/conversions and capture-to-result/display latency separately.
14. Record repeated median/tail, dropped frames, memory use, accuracy and thermal state. Add measured energy only with a named instrument/source and interval.
15. For HPC, record affinity/NUMA placement, operation/byte definitions, network/device topology and communication boundaries; compare fixed and scaled workloads separately.
16. Replace each outstanding target item with actual evidence or retain it as unexecuted. Do not convert software-renderer results into physical GPU, zero-copy, mobile or distributed-performance claims.
