# GPU foundations — six connected practical exercises

The browser runs portable C++ models. `models.py` and `verify.py` execute CPU reference checks. `main.cu` and `kernels.cuh` are real CUDA sources intended for an installed compatible NVIDIA toolkit/device. They have **not been compiled or run in the recorded authoring environment**, which has no nvcc or NVIDIA device nodes. No device timings are prefilled.

## Host reference checks

From the website root, with Python3 and NumPy available:

```bash
python3 native/gpu-foundations/verify.py
python3 project/gpu-foundations/build.py
node tests/cpp-compiler.test.cjs gpu-foundations
```

The Python script compares grid coverage, pitched rows/padding, reduction/scan/stencil, injected logical faults, ideal timelines, precision and roofline assumptions with independent oracles. It records source hashes and actual capabilities in `project/gpu-foundations/native-results.json`. These checks do not execute CUDA or emulate its memory model. NumPy's SAXPY comparison is CPU correctness evidence, not a cuBLAS benchmark.

## Real CUDA build on a supported target

Use your board's supported toolkit/BSP/driver pairing. The CUDA12.6 guide is the source baseline, not a requirement to upgrade an existing board. CMake3.24+, a supported host compiler, CUDA runtime/development libraries and cuBLAS are required. On a matching Jetson AGX Orin environment the architecture choice is87; use the actual architecture for another device. A Mac Apple M4 does not run NVIDIA CUDA kernels natively.

```bash
cmake -S native/gpu-foundations -B build/gpu-foundations \
  -DCMAKE_CUDA_ARCHITECTURES=87 -DCMAKE_BUILD_TYPE=Release
cmake --build build/gpu-foundations --parallel
ctest --test-dir build/gpu-foundations --output-on-failure
./build/gpu-foundations/gpu_foundations > gpu-target-results.txt
```

The program prints actual device/runtime properties and checks every output. It exits nonzero on CUDA/cuBLAS errors or numerical mismatch. Record the build log and output together. Do not treat these commands as already executed. Destructors perform best-effort cleanup; normal-path completion is explicitly checked before returning.

## What each group exercises

| Group | Executable/source relationship | Deliberate modification |
|---|---|---|
| GPUX-01 | Device-property query plus fictional-resource residency model | Increase registers/thread; then shared memory, and find the limiting resource |
| GPUX-02 | Uneven1003-element SAXPY,5×3 image,5×3×2 volume | Change dimensions and adjust expected CPU values; retain x/y/z guards |
| GPUX-03 | Device/pinned allocations and pitched image copy | Compare returned pitch with active row width; never replace pitch with width blindly |
| GPUX-04 |256-thread shared reduction, double-buffered scan and zero-border stencil on37 values | Add a small non-power-of-two input; compare independent sum/prefix/neighborhood results |
| GPUX-05 | Cross-stream event dependency, event/host completion timing and graph capture/replay | Remove a dependency only in a disposable diagnostic copy; preserve the original passing path |
| GPUX-06 | Custom SAXPY versus cublasSaxpy, same FP32 inputs/output and timing boundary | Sweep n, block size and precision only with updated tolerance/traffic records |

The reduction and scan kernels require **one block of256 threads and n<=256**. They are teaching primitives, not general device-wide replacements for CUB. Neutral zero padding lets every thread reach each barrier. The stencil uses separate input/output allocations. In-place updates would change its contract.

## Memory paths beyond the exercised pair

| Path | What to establish before use | What the result does not imply |
|---|---|---|
| cudaMalloc device memory | Device, context, size, lifetime and copy dependencies | CPU dereference is legal |
| Pinned host staging | Pinned allocation succeeds; copies and reuse are ordered | Infinite pinned capacity or guaranteed overlap |
| Mapped host allocation | canMapHostMemory and documented context setup; obtain appropriate device pointer with cudaHostGetDevicePointer | Access costs equal device-local memory |
| Managed allocation | managedMemory/concurrentManagedAccess and platform-specific access rules; synchronize CPU use as required | No migration, fault or cache-management cost |
| UVA | Supported address-space model and actual pointer attributes | Automatic migration or DMA-BUF import |
| Camera DMA-BUF/EGL import | Supported format/modifier/plane metadata, importer, handle lifetime and fences | A file descriptor itself is a CUDA pointer |

For a mapped-memory experiment, follow the installed-runtime requirements for `cudaSetDeviceFlags(cudaDeviceMapHost)` before relevant context initialization, allocate with `cudaHostAllocMapped`, obtain the device pointer and keep the host allocation alive through completion. For managed memory, begin with `cudaMallocManaged`, initialize only when permitted, launch, synchronize before reading on the host and then measure first-touch versus repeated behavior. Prefetch/advice support and signatures vary with toolkit/platform; use the matching reference. These extensions are instructions, **not supplied executed tests**. On Jetson, consult the Tegra memory/coherency table for the exact platform instead of borrowing discrete-GPU assumptions.

## Correctness, faults and actual traces

On the CUDA target, when Compute Sanitizer is installed:

```bash
compute-sanitizer --tool memcheck ./build/gpu-foundations/gpu_foundations
compute-sanitizer --tool racecheck ./build/gpu-foundations/gpu_foundations
compute-sanitizer --tool synccheck ./build/gpu-foundations/gpu_foundations
```

The host intentionally checks two incorrect logical models: omitting the final reduction combine and reading an in-place partially updated scan. Neither is a GPU race report. For a target fault exercise, copy the source to a separate disposable directory, remove the initial reduction barrier, rebuild and preserve any actual racecheck result plus output comparison. Tool detection depends on the fault and executed behavior; a clean report is not a proof of all schedules.

For an actual timeline, use an installed supported Nsight Systems release, for example `nsys profile --trace=cuda,nvtx -o gpu-foundations ./build/gpu-foundations/gpu_foundations`. Open the captured report and identify H2D, kernels, D2H, waits and host submission/completion. Commands/options must be checked against the installed tool. The website timeline is explicitly idealized; it is not a captured Nsight trace. This small companion is a dependency/timing exercise, not a fully overlapped camera pipeline or a GPU performance characterization.

## Timing contract

Custom/cuBLAS paths use3 warmups and11 measured trials. y is reset and synchronized before each trial. CUDA events bracket the operation; a host clock brackets marker submission, operation submission and completion wait. Both exclude input/output transfers, output validation, initial allocation and graph construction. The graph path follows the same reset/warmup/replay approach. Host completion times include host overhead, whereas event intervals describe the ordered device interval. Trials are grouped by implementation, not randomized, so order/cache/power drift remains a limitation. Increase repetitions and report dispersion in a real benchmark. Tiny n=1003 is often dominated by overhead; do not extrapolate to full image workloads.

The program reports payload bytes separately: two input arrays transferred H2D and one result D2H for a fresh SAXPY operation. Its uncached arithmetic-intensity model counts2 FLOPs and12 device bytes per element. Physical bus/DRAM transactions can differ because of cache, staging, writes and platform integration.

## Target evidence record

Store actual target evidence separately from host-model results:

- Board/module, device name/compute capability, BSP/OS/kernel, toolkit/driver and compiler.
- Exact build command, source hash, architecture flags and library versions.
- Output correctness, tolerances, failing fixtures and error/sanitizer logs.
- Workload size/layout, block/grid, warmups/trials and timing boundaries.
- Power mode, clocks, thermal state and contention; do not change power policy merely to make a result faster.
- Event/host timing distributions, trace path and transfer accounting.
- Explicit unexecuted extensions: mapped/managed memory, DMA-BUF, Tensor Core/cuDNN/CUB/Thrust paths when not actually tested.

No flash, kernel load, cloud spend or publication is part of these exercises.
