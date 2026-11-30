window.STUDIO_GPU_REVIEW = [
  {
    "id": "GPUX-01",
    "title": "GPU architecture and execution",
    "scope": "CPU versus GPU design, SIMD/SIMT, compute units/SMs, lanes/warps/subgroups, issue/latency hiding, occupancy, registers, caches, memory partitions, integrated/discrete paths",
    "lessons": [
      "gpu-residency-and-latency"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "CPU/GPU and SIMD/SIMT, SM/warp/lane execution, issue/latency hiding, residency/register/shared/cache/memory limits and integrated/discrete paths. Explicit fictional-resource model executed; real device-property query source supplied, not executed.",
    "change": "First6 GPU declared teaching scopes delivered with portable evidence and target companions",
    "next": "Teaching acceptance only. CUDA compile/link/device correctness, actual timeline, library benchmark, memory/coherency and sanitizer results require the named target environment. Original target verification goals remain open as device validation; no release acceptance implied.",
    "sources": [
      [
        "CUDA programming model",
        "https://docs.nvidia.com/cuda/archive/12.6.3/cuda-c-programming-guide/index.html#hardware-implementation"
      ],
      [
        "CUDA performance guide",
        "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/"
      ],
      [
        "CUDA for Tegra",
        "https://docs.nvidia.com/cuda/cuda-for-tegra-appnote/"
      ]
    ],
    "evidence": [
      "project/gpu-foundations-fixtures.json",
      "project/gpu-foundations-compiler-results.json",
      "project/gpu-foundations/native-results.json",
      "native/gpu-foundations/README.md",
      "native/gpu-foundations/kernels.cuh",
      "native/gpu-foundations/main.cu",
      "tests/cuda-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-02",
    "title": "CUDA launches and indexing",
    "scope": "CUDA host/device split, runtime/driver APIs, contexts, launch syntax, grid/block/thread indices, 1D/2D/3D domains, boundary handling, build/architecture targets",
    "lessons": [
      "gpu-indexing",
      "cuda-domains-and-build-contract"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Runtime/driver/context, host/device annotations, launch/build/architecture/error contracts,1D/2D/3D indices and boundary handling. Existing indexing lesson preserved; host uneven coverage checked and actual CUDA source supplied. CUDA compilation and target execution not performed.",
    "change": "First6 GPU declared teaching scopes delivered with portable evidence and target companions",
    "next": "Teaching acceptance only. CUDA compile/link/device correctness, actual timeline, library benchmark, memory/coherency and sanitizer results require the named target environment. Original target verification goals remain open as device validation; no release acceptance implied.",
    "sources": [
      [
        "NVIDIA: writing SIMT kernels",
        "https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/writing-cuda-kernels.html"
      ],
      [
        "NVIDIA: NVCC compiler documentation",
        "https://docs.nvidia.com/cuda/cuda-compiler-driver-nvcc/index.html"
      ],
      [
        "Khronos: work-item functions",
        "https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/get_global_id.html"
      ],
      [
        "Khronos: NDRange launch",
        "https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/clEnqueueNDRangeKernel.html"
      ],
      [
        "NVIDIA: runtime and driver contexts",
        "https://docs.nvidia.com/cuda/cuda-runtime-api/group__CUDART__DRIVER.html"
      ],
      [
        "Khronos: collective synchronization",
        "https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/syncFunctions.html"
      ],
      [
        "CUDA programming interface",
        "https://docs.nvidia.com/cuda/archive/12.6.3/cuda-c-programming-guide/index.html#programming-interface"
      ],
      [
        "NVCC documentation",
        "https://docs.nvidia.com/cuda/cuda-compiler-driver-nvcc/"
      ],
      [
        "Runtime versus driver",
        "https://docs.nvidia.com/cuda/cuda-runtime-api/driver-vs-runtime-api.html"
      ]
    ],
    "evidence": [
      "project/gpu-foundations-fixtures.json",
      "project/gpu-foundations-compiler-results.json",
      "project/gpu-foundations/native-results.json",
      "native/gpu-foundations/README.md",
      "native/gpu-foundations/kernels.cuh",
      "native/gpu-foundations/main.cu",
      "tests/cuda-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-03",
    "title": "CUDA memory and allocation",
    "scope": "CUDA global/shared/local/constant/texture memory, registers/spills, allocation/pitch, pinned/pageable, mapped/managed/UVA, migration/coherency and integrated-GPU caveats",
    "lessons": [
      "cuda-memory-paths-and-pitch"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Memory spaces/register spills, pitch/allocation, pageable/pinned/mapped/managed/UVA, migration/coherency and Tegra camera ownership. Host pitch/padding/copy-accounting checked; CUDA pitched/pinned source and mapped/managed capability recipes supplied, target behavior unverified.",
    "change": "First6 GPU declared teaching scopes delivered with portable evidence and target companions",
    "next": "Teaching acceptance only. CUDA compile/link/device correctness, actual timeline, library benchmark, memory/coherency and sanitizer results require the named target environment. Original target verification goals remain open as device validation; no release acceptance implied.",
    "sources": [
      [
        "CUDA memory hierarchy",
        "https://docs.nvidia.com/cuda/archive/12.6.3/cuda-c-programming-guide/index.html#memory-hierarchy"
      ],
      [
        "CUDA memory optimization",
        "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/"
      ],
      [
        "Tegra memory/coherency",
        "https://docs.nvidia.com/cuda/cuda-for-tegra-appnote/"
      ]
    ],
    "evidence": [
      "project/gpu-foundations-fixtures.json",
      "project/gpu-foundations-compiler-results.json",
      "project/gpu-foundations/native-results.json",
      "native/gpu-foundations/README.md",
      "native/gpu-foundations/kernels.cuh",
      "native/gpu-foundations/main.cu",
      "tests/cuda-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-04",
    "title": "CUDA access patterns and collectives",
    "scope": "CUDA coalescing, shared-memory bank conflicts, tiling, divergence, warp collectives, atomics, memory ordering and block/grid synchronization limits",
    "lessons": [
      "cuda-access-and-collectives"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Coalescing/sectors, shared banks/tiling, divergence/warp participation, atomics/order/fences and block/grid limits. Host reduction/scan/stencil oracles and logical fault injections pass; CUDA correct-kernel source plus device sanitizer workflow supplied, no GPU fault report claimed.",
    "change": "First6 GPU declared teaching scopes delivered with portable evidence and target companions",
    "next": "Teaching acceptance only. CUDA compile/link/device correctness, actual timeline, library benchmark, memory/coherency and sanitizer results require the named target environment. Original target verification goals remain open as device validation; no release acceptance implied.",
    "sources": [
      [
        "CUDA synchronization and collectives",
        "https://docs.nvidia.com/cuda/archive/12.6.3/cuda-c-programming-guide/index.html#synchronization-functions"
      ],
      [
        "Memory access optimization",
        "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/"
      ],
      [
        "Compute Sanitizer",
        "https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html"
      ]
    ],
    "evidence": [
      "project/gpu-foundations-fixtures.json",
      "project/gpu-foundations-compiler-results.json",
      "project/gpu-foundations/native-results.json",
      "native/gpu-foundations/README.md",
      "native/gpu-foundations/kernels.cuh",
      "native/gpu-foundations/main.cu",
      "tests/cuda-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-05",
    "title": "CUDA streams, events and graphs",
    "scope": "CUDA streams/events, dependencies, default-stream modes, overlap, async copies, memory pools, graph capture/instantiation/replay and host callbacks where supported",
    "lessons": [
      "cuda-stream-dependency-timeline"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Stream/event dependencies, default-stream modes, copy overlap, buffer lifetime, async pools, host-function limits and graph capture/replay. Host ideal schedule checked; actual CUDA event/host timing and graph source supplied. Actual GPU timeline/overlap remains target work.",
    "change": "First6 GPU declared teaching scopes delivered with portable evidence and target companions",
    "next": "Teaching acceptance only. CUDA compile/link/device correctness, actual timeline, library benchmark, memory/coherency and sanitizer results require the named target environment. Original target verification goals remain open as device validation; no release acceptance implied.",
    "sources": [
      [
        "CUDA asynchronous execution",
        "https://docs.nvidia.com/cuda/archive/12.6.3/cuda-c-programming-guide/index.html#asynchronous-concurrent-execution"
      ],
      [
        "Stream API",
        "https://docs.nvidia.com/cuda/cuda-runtime-api/group__CUDART__STREAM.html"
      ],
      [
        "CUDA graph management",
        "https://docs.nvidia.com/cuda/cuda-runtime-api/group__CUDART__GRAPH.html"
      ]
    ],
    "evidence": [
      "project/gpu-foundations-fixtures.json",
      "project/gpu-foundations-compiler-results.json",
      "project/gpu-foundations/native-results.json",
      "native/gpu-foundations/README.md",
      "native/gpu-foundations/kernels.cuh",
      "native/gpu-foundations/main.cu",
      "tests/cuda-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-06",
    "title": "CUDA math libraries and throughput",
    "scope": "CUDA tensor/matrix operations and precision, cuBLAS/cuDNN/CUB/Thrust roles, custom versus library kernels, occupancy versus useful throughput, roofline",
    "lessons": [
      "cuda-libraries-and-roofline"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "cuBLAS/cuDNN/CUB/Thrust roles, matrix layout/leading dimensions, Tensor Core support and precision, custom/library comparison, occupancy/throughput and roofline. CPU SAXPY/FP16/roofline references checked; CUDA custom/cuBLAS equal-contract benchmark supplied but unexecuted.",
    "change": "First6 GPU declared teaching scopes delivered with portable evidence and target companions",
    "next": "Teaching acceptance only. CUDA compile/link/device correctness, actual timeline, library benchmark, memory/coherency and sanitizer results require the named target environment. Original target verification goals remain open as device validation; no release acceptance implied.",
    "sources": [
      [
        "cuBLAS reference",
        "https://docs.nvidia.com/cuda/cublas/"
      ],
      [
        "cuDNN documentation",
        "https://docs.nvidia.com/deeplearning/cudnn/latest/"
      ],
      [
        "CUDA Core Compute Libraries",
        "https://github.com/NVIDIA/cccl"
      ],
      [
        "Roofline and performance",
        "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/"
      ]
    ],
    "evidence": [
      "project/gpu-foundations-fixtures.json",
      "project/gpu-foundations-compiler-results.json",
      "project/gpu-foundations/native-results.json",
      "native/gpu-foundations/README.md",
      "native/gpu-foundations/kernels.cuh",
      "native/gpu-foundations/main.cu",
      "tests/cuda-foundation-labs.test.cjs"
    ]
  }
];
