# GPU groups7–12 — real API companions

The website C++ editor runs portable models. This folder also contains actual OpenCL C kernels, a Python OpenCL host, headless OpenGL rendering and a target-only CUDA defect specimen. Recorded execution distinguishes **PoCL CPU OpenCL**, **Mesa llvmpipe software OpenGL**, and **unexecuted NVIDIA CUDA tools**.

## Reproduce the available API exercises

Use a fresh Python3.12 virtual environment and a compatible local graphics/OpenCL installation. Dependencies are not bundled in the website ZIP.

```bash
python3 -m venv .venv-openapi
. .venv-openapi/bin/activate
python -m pip install 'pyopencl[pocl]==2025.2.7' moderngl==5.12.0 numpy==2.5.5
python native/gpu-openapi/verify.py
```

PoCL provides a CPU implementation; your operating system/architecture needs a supported wheel or installed ICD. OpenGL requires a working EGL-backed desktop OpenGL3.3+ implementation. The recorded host used Mesa4.5 core through llvmpipe. These package versions describe the checked environment, not a universal compatibility or security recommendation. Read native-results.json for observed versions and limits.

If `PLATFORM_NOT_FOUND_KHR` appears, the loader has no usable registered implementation. Inspect the chosen environment and installed ICD; do not assume installing headers fixed it. In the authoring workspace, dependencies were isolated with pip --target. PoCL's vendor library was registered through a **temporary** ICD directory and `OCL_ICD_VENDORS`, because merging two --target installs had left its vendor library outside the active package tree. This registration is a local environment detail, not part of the website or a required path on your machine. A clean virtual environment avoids that merge issue.

The verifier is strict: it fails if the requested API exercises cannot run; it does not manufacture passing fallback results. It records capabilities before optional image/out-of-order paths and labels unsupported paths explicitly. No privileged driver installation is performed by these scripts.

## Source and exercise map

| Group | Source | Exercise and independent result |
|---|---|---|
| GPUX-07 | cuda_fault.cu and workflow below | Deliberate i<=n access at33; fixed i<n. CUDA tools require a real supported target |
| GPUX-08 | opencl_lab.py, kernels.cl | Discover device, retain invalid build log, execute1003-element affine transform with explicit scalar ABI |
| GPUX-09 | opencl_lab.py, image.cl | Map/edit/unmap dependency, COPY_HOST_PTR initialization, queried RGBA image nearest sampling |
| GPUX-10 | opencl_lab.py | Cross-queue write→kernel→read event chain; actual profiling stamps, optional out-of-order path |
| GPUX-11 | kernels.cl | Simple/tiled zero-border stencil and64-item partial reduction against CPU references; same-device binary reload |
| GPUX-12 | gl_lab.py | Indexed textured quad, shader compile failure, identity/translation and checked framebuffer pixels |

OpenCL uses an explicit CL1.2 baseline. Local reduction requires64 work-items; tiled stencil allocates(local_size+2) floats. Tail work-items still reach barriers. The image extension runs only when image support and the specific format are advertised. SVM, subgroups, scoped later-version atomics, fast math and graphics sharing are explained but are not claimed as executed.

The host retains buffers and events through completion. COPY_HOST_PTR is tested by changing the original host array afterward and checking that the initialized buffer did not become a live alias. The map test waits before host access and waits on unmap before kernel use. These are correctness results, not proof of physical zero-copy or measured bus traffic.

## Inspect actual artifacts

- `project/gpu-openapi/opencl-invalid-build.txt`: actual intentionally failed compiler log.
- `opencl-valid-build.txt`: actual correct build log, which may be empty.
- `native-results.json`: actual capabilities, checks, event timestamps and source hashes.
- `gl-invalid-build.txt`: actual intentionally failed shader diagnostic.
- `gl-identity.png` and `gl-translated.png`: actual64×64 framebuffer readbacks, flipped vertically for PNG viewing.

Timing records are single illustrative API intervals, not comparative performance claims. OpenCL event timestamps use their device profiling clock. Host pipeline duration includes enqueue/wait and transfers. No direct host/device epoch subtraction is used. Binary cache reuse is verified only on the same selected device/driver/options; binaries themselves are not redistributed in the ZIP.

## CUDA compilation and debugging workflow — target-only

Run on an authorized NVIDIA device with its supported toolkit/driver/BSP. CUDA12-compatible source is supplied, but it has not been compiled or executed here. Example architecture87 is for a matching Orin environment; choose the actual supported architecture elsewhere.

```bash
nvcc -std=c++17 -O2 -lineinfo -arch=sm_87 -Xptxas=-v \
  native/gpu-openapi/cuda_fault.cu -o cuda_fault
compute-sanitizer --tool memcheck ./cuda_fault bad
compute-sanitizer --tool memcheck ./cuda_fault
```

The bad mode deliberately writes one float outside its allocation. Ordinary output checking alone may still say the33 valid elements match. The point is to preserve the actual sanitizer diagnosis, then compare the corrected guard. Run this diagnostic process separately from production workloads. No actual sanitizer report is included for this source.

Inspect resources with the ptxas build log and compatible tools such as `cuobjdump --dump-sass ./cuda_fault`; use `nvcc --ptx` on a suitably configured source compilation when inspecting PTX. Record exact flags/versions. Use `-G` only for a separate debug build when needed; it changes optimization and cannot stand in for a release benchmark. CUDA-GDB commands and available device inspection depend on the installed release.

For useful profiling, use the previous native/gpu-foundations companion or a representative application, not the deliberate fault. Nsight Systems answers whole-pipeline questions; Nsight Compute answers selected-kernel metric questions. Record replay/serialization warnings and power/thermal/load conditions. Do not claim measured GPU bottlenecks from the portable traffic formulas.

## C API relationships behind the Python wrappers

| Host operation here | Corresponding API concept |
|---|---|
| cl.get_platforms / get_devices | clGetPlatformIDs / clGetDeviceIDs |
| cl.Context / CommandQueue | Context and per-device queue creation |
| cl.Program(...).build | Source program plus clBuildProgram and per-device build log |
| cl.Kernel invocation | Set arguments and enqueue NDRange |
| enqueue_map_buffer / mapped.base.release | Map then unmap with explicit event dependency |
| event.profile fields | clGetEventProfilingInfo after completion |
| program.binaries / reload | Query implementation binaries and create/build from binary |
| ModernGL buffer/vertex_array | GL buffer storage and VAO vertex/index state |
| program uniform / texture.use | Uniform values and texture-unit binding |
| fbo.read | Pixel readback after actual drawing |

A wrapper does not change the underlying lifetime, context, layout or synchronization requirements. The GLSL vertex/fragment source and interleaved vertex/index data remain visible in gl_lab.py. Native window creation, macOS profile differences, GLES, real graphics drivers, cross-API sharing and physical display behavior remain separate target work.
