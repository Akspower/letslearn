# Native GPU lab: a pitched affine image

These two source programs compute `output = 2 × input + 1` for a 37 × 19 single-channel float image. Both check every visible output against a CPU reference and verify that output-row padding retains its sentinel.

**Execution status: source supplied; native GPU build and execution not yet verified here.** The browser workbench runs the separate portable C++ teaching models. A mathematical model or successful browser C++ run is not a CUDA/OpenCL device result.

## Choose the actual execution environment

- CUDA: an NVIDIA device supported by the installed driver/toolkit, `nvcc`, and its supported host compiler. Select the architecture from the actual device and installed toolkit. Do not assume the same toolkit image works on a Jetson and a desktop GPU.
- OpenCL: Khronos-compatible headers, an OpenCL loader, a device implementation/ICD and a source compiler supporting OpenCL C 1.2. The sample selects the first available compiler-capable device across platforms. It may be a CPU; read the printed device name and type bits. Driver/board SDK setup is target-specific.
- These programs do not establish support on Qualcomm or Renesas boards. Their runtime, image formats, memory-sharing paths and vendor tools require separate board profiles.

## CUDA: explicit row pitch and completion

[pitched_affine.cu](pitched_affine.cu) uses separate input/output pitches from `cudaMallocPitch`, pinned host buffers, one explicitly created nonblocking stream, a bounds-guarded kernel and a stream completion wait before host reads or buffer release. Input upload and output initialization precede the kernel in that stream; readback follows it.

Example native Linux commands, from this folder:

```bash
nvcc --version
# Set this to the actual supported target, for example sm_<capability>.
# Replace the placeholder before running; no default board is assumed.
GPU_TARGET='sm_REPLACE_WITH_ACTUAL_TARGET'
nvcc -std=c++17 -O2 -lineinfo -arch="$GPU_TARGET" pitched_affine.cu -o pitched_affine_cuda
./pitched_affine_cuda
compute-sanitizer --tool memcheck ./pitched_affine_cuda
```

A successful run must exit 0 and report zero value errors and zero padding errors. The code checks launch errors and stream completion errors separately. Cleanup on an error path is best effort; the original failure is printed. The output pitch may equal the visible row size on a device; when it does, there are no padding bytes for that run. Record the pitch.

The event interval surrounds the kernel only. One interval is neither a stable benchmark nor end-to-end latency. This example has no shared-memory barrier, atomics, reduction or inter-stream overlap. Its early bounds return must not be copied blindly into a collective kernel.

## OpenCL: explicit wait lists and an offset origin

[pitched_affine_opencl.cpp](pitched_affine_opencl.cpp) includes the kernel as a source string. It targets the OpenCL 1.2 host API / C language subset, prints build failures, queries device and kernel work-group limits, and falls back from local size 8×4 to 1×1 if required. Rows have 40 float elements, with 37 visible. Global offset is (5,3), and the kernel explicitly subtracts it.

Example native Linux commands, after installing the appropriate headers/loader/vendor ICD:

```bash
g++ -std=c++17 -O2 -Wall -Wextra -pedantic pitched_affine_opencl.cpp -lOpenCL -o pitched_affine_opencl
./pitched_affine_opencl
```

The in-order queue also carries explicit event dependencies: input write and output-sentinel write → kernel → readback. The host waits for readback before examining output. The buffers and nonblocking-transfer host storage survive until completion, including best-effort cleanup on an error path. Kernel access flags `CL_MEM_READ_ONLY` / `CL_MEM_WRITE_ONLY` describe kernel accesses; they do not prohibit the host writes/reads used here.

A successful run must exit 0 and report zero value errors and zero padding errors. Kernel profiling timestamps require the profiling-enabled queue and completed event used in this program. A CPU OpenCL pass is useful evidence for that implementation; it is not a GPU performance result or proof of another board's behavior.

## Correctness matrix to complete on a real target

| Change | Why it matters | Required result |
| --- | --- | --- |
| 1×1 | Smallest nonempty image | Correct element; padding intact |
| 15×7, 16×8, 17×9 for CUDA block 16×8 | Both sides of group boundaries | Every visible element correct |
| 7×3, 8×4, 9×5 for OpenCL local 8×4 | Both sides of local-size boundaries | Every visible element correct |
| 37×19 | Unequal dimensions and a padded tail | Zero value/padding errors |
| OpenCL zero and nonzero offsets | Relative versus absolute origin | Identical logical result |
| Changed output initialization sentinel | Detect unwritten outputs and padding overwrites | Visible output changes; padding does not |

When changing OpenCL width, also choose `pitch >= width` (for example width + 3). Update the C++ constants, then rebuild. For runtime-supplied dimensions, add checked arithmetic and input validation before allocation; these examples use small compile-time constants.

Do not run a deliberately out-of-bounds or synchronization-fault variant on a production pipeline. First use the arithmetic lab to classify the failure; then use a dedicated debug target and the applicable diagnostic tool. There is no recorded native pass, sanitizer result, device name or timing bundled with these files.

## Preserve evidence with each run

Record compiler and runtime/driver versions, actual device name/type and capability queries, source/flags, dimensions, pitches, local/block size, global/grid size, exit status, output comparison and diagnostic results. Keep raw output. A clean diagnostic report alone does not prove algorithmic correctness. Measure warm-up and repeated end-to-end runs only after the correctness matrix passes.

## Primary references

- [NVIDIA SIMT kernels](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/writing-cuda-kernels.html)
- [NVIDIA asynchronous execution](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)
- [NVIDIA compiler driver](https://docs.nvidia.com/cuda/cuda-compiler-driver-nvcc/index.html)
- [Khronos NDRange](https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/clEnqueueNDRangeKernel.html)
- [Khronos event profiling](https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/clGetEventProfilingInfo.html)

Original sample code and explanations use this project's MIT license. SDKs, headers and device drivers retain their own terms and are not bundled here.
