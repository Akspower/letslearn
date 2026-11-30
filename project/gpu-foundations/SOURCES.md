# Primary references

Original teaching material. CUDA12.6 guide is the source baseline; select a toolkit supported by the actual target BSP. Current docs do not prove old-device compatibility.

## GPUX-01 — GPU architecture: keep useful work ready

- [CUDA programming model](https://docs.nvidia.com/cuda/archive/12.6.3/cuda-c-programming-guide/index.html#hardware-implementation)
- [CUDA performance guide](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/)
- [CUDA for Tegra](https://docs.nvidia.com/cuda/cuda-for-tegra-appnote/)

## GPUX-02 — CUDA launches across uneven domains

- [CUDA programming interface](https://docs.nvidia.com/cuda/archive/12.6.3/cuda-c-programming-guide/index.html#programming-interface)
- [NVCC documentation](https://docs.nvidia.com/cuda/cuda-compiler-driver-nvcc/)
- [Runtime versus driver](https://docs.nvidia.com/cuda/cuda-runtime-api/driver-vs-runtime-api.html)

## GPUX-03 — CUDA memory: location, visibility and lifetime

- [CUDA memory hierarchy](https://docs.nvidia.com/cuda/archive/12.6.3/cuda-c-programming-guide/index.html#memory-hierarchy)
- [CUDA memory optimization](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/)
- [Tegra memory/coherency](https://docs.nvidia.com/cuda/cuda-for-tegra-appnote/)

## GPUX-04 — CUDA access patterns and cooperative work

- [CUDA synchronization and collectives](https://docs.nvidia.com/cuda/archive/12.6.3/cuda-c-programming-guide/index.html#synchronization-functions)
- [Memory access optimization](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/)
- [Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)

## GPUX-05 — CUDA streams: order before overlap

- [CUDA asynchronous execution](https://docs.nvidia.com/cuda/archive/12.6.3/cuda-c-programming-guide/index.html#asynchronous-concurrent-execution)
- [Stream API](https://docs.nvidia.com/cuda/cuda-runtime-api/group__CUDART__STREAM.html)
- [CUDA graph management](https://docs.nvidia.com/cuda/cuda-runtime-api/group__CUDART__GRAPH.html)

## GPUX-06 — Choose libraries, then measure useful throughput

- [cuBLAS reference](https://docs.nvidia.com/cuda/cublas/)
- [cuDNN documentation](https://docs.nvidia.com/deeplearning/cudnn/latest/)
- [CUDA Core Compute Libraries](https://github.com/NVIDIA/cccl)
- [Roofline and performance](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/)