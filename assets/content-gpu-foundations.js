window.STUDIO_DATA.lessons.push(...[
  {
    "id": "gpu-residency-and-latency",
    "number": "1",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-01",
    "title": "GPU architecture: keep useful work ready",
    "subtitle": "CPU/GPU, SIMD/SIMT, SM resources and occupancy",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-01 gpu-residency-and-latency GPU architecture: keep useful work ready CPU/GPU, SIMD/SIMT, SM resources and occupancy",
    "file": "gpu_residency_and_latency.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int threads=256,registers=64,shared=16384;\nint blocks=std::min({2048/threads,65536/(threads*registers),65536/shared,16});\nint warps=blocks*((threads+31)/32);\nstd::cout<<\"resident_blocks=\"<<blocks<<\" warps=\"<<warps<<\" occupancy_model=\"<<100.0*warps/64<<\"%\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>A CPU emphasizes fast progress through a few complex instruction streams; a GPU schedules many parallel threads. Occupancy measures resident warps relative to a hardware limit, not useful throughput or percent GPU utilization.</p>",
    "understand": "<h3>Workshop analogy and its limit</h3><p>Think of an SM as a workshop with several crews sharing desks and tools. A crew waiting for material can yield an issue opportunity to another ready crew. CUDA calls a32-thread scheduling group a warp; threads still have individual state and addresses. The analogy does not mean a warp always completes one instruction per cycle, all lanes are useful, or crews execute in a guaranteed order. Pipelines, dependencies and architecture determine issue and completion.</p><h3>CPU SIMD versus GPU SIMT</h3><p>CPU SIMD explicitly applies a vector instruction to several data lanes; CUDA SIMT presents scalar threads that hardware groups for execution. Both exploit data parallelism, but neither means every branch is free. Within a warp, differing branch paths can require masked execution of each path. Independent thread scheduling on newer NVIDIA architectures does not remove the need for explicit synchronization or make historical warp-synchronous assumptions safe. OpenCL subgroups and other vendors need queried sizes and capabilities rather than a universal32 assumption.</p><h3>What lives where</h3><p>The host submits work into a device context. Blocks are assigned to SMs; warps within resident blocks are scheduled onto execution resources. A block normally stays on its assigned SM until completion. Registers hold per-thread values, shared memory serves a block, and caches/DRAM service memory traffic. L1/shared organization, L2, memory partitions, issue width and execution pipelines vary by architecture. A conceptual box labeled core is not enough to predict throughput from a marketing core count.</p><h3>Residency is constrained by several budgets</h3><p>Resident blocks are limited by threads, warps, registers, shared memory and the hardware block limit. With an invented SM budget of2048 threads,65536 registers,65536 shared bytes and16 blocks, a256-thread block using64 registers/thread and16384 shared bytes permits min(8,4,4,16)=4 blocks. That is32 resident warps out of64, or50% model occupancy. Real allocation granularity and architecture limits require CUDA occupancy APIs and compiler resource reports; the model is deliberately not an Orin specification.</p><h3>Latency hiding requires ready work</h3><p>A resident warp stalled on data is not an eligible warp. More residency can help hide latency only when independent work and sufficient memory/pipeline capacity exist. Excess registers can reduce residency; forcing fewer registers can spill to memory and slow the kernel. Increasing block size may improve scheduling overhead but reduce available blocks or waste lanes at image edges. Evaluate achieved throughput, eligible warps, stalls and traffic, not occupancy in isolation.</p><h3>Integrated and discrete data paths</h3><p>A discrete GPU commonly has separate device DRAM and a host interconnect path. Jetson integrates CPU and GPU around shared SoC DRAM, but allocation type, caches, coherency and API ownership still matter. Unified physical memory does not turn every host pointer or DMA-BUF file descriptor into a legal CUDA pointer. For a camera pipeline draw producer, allocation, importer, completion fence and consumer lifetime separately. A shared allocation can eliminate a copy while still requiring synchronization and format handling.</p><h3>From architecture to a measurement</h3><p>Start with a known pixel operation, its input/output bytes and independent work. Record device name, compute capability, SM count, resource limits, toolkit/driver and power/thermal state from the actual machine. The CUDA companion prints device properties; the portable model predicts residency under declared fictional budgets. Compare resource reports and measured runtime after changing block size or register pressure. Do not interpret host-model timings as GPU measurements.</p>",
    "deep": "<h3>Workshop analogy and its limit</h3><p>Think of an SM as a workshop with several crews sharing desks and tools. A crew waiting for material can yield an issue opportunity to another ready crew. CUDA calls a32-thread scheduling group a warp; threads still have individual state and addresses. The analogy does not mean a warp always completes one instruction per cycle, all lanes are useful, or crews execute in a guaranteed order. Pipelines, dependencies and architecture determine issue and completion.</p><h3>CPU SIMD versus GPU SIMT</h3><p>CPU SIMD explicitly applies a vector instruction to several data lanes; CUDA SIMT presents scalar threads that hardware groups for execution. Both exploit data parallelism, but neither means every branch is free. Within a warp, differing branch paths can require masked execution of each path. Independent thread scheduling on newer NVIDIA architectures does not remove the need for explicit synchronization or make historical warp-synchronous assumptions safe. OpenCL subgroups and other vendors need queried sizes and capabilities rather than a universal32 assumption.</p><h3>What lives where</h3><p>The host submits work into a device context. Blocks are assigned to SMs; warps within resident blocks are scheduled onto execution resources. A block normally stays on its assigned SM until completion. Registers hold per-thread values, shared memory serves a block, and caches/DRAM service memory traffic. L1/shared organization, L2, memory partitions, issue width and execution pipelines vary by architecture. A conceptual box labeled core is not enough to predict throughput from a marketing core count.</p><h3>Residency is constrained by several budgets</h3><p>Resident blocks are limited by threads, warps, registers, shared memory and the hardware block limit. With an invented SM budget of2048 threads,65536 registers,65536 shared bytes and16 blocks, a256-thread block using64 registers/thread and16384 shared bytes permits min(8,4,4,16)=4 blocks. That is32 resident warps out of64, or50% model occupancy. Real allocation granularity and architecture limits require CUDA occupancy APIs and compiler resource reports; the model is deliberately not an Orin specification.</p><h3>Latency hiding requires ready work</h3><p>A resident warp stalled on data is not an eligible warp. More residency can help hide latency only when independent work and sufficient memory/pipeline capacity exist. Excess registers can reduce residency; forcing fewer registers can spill to memory and slow the kernel. Increasing block size may improve scheduling overhead but reduce available blocks or waste lanes at image edges. Evaluate achieved throughput, eligible warps, stalls and traffic, not occupancy in isolation.</p><h3>Integrated and discrete data paths</h3><p>A discrete GPU commonly has separate device DRAM and a host interconnect path. Jetson integrates CPU and GPU around shared SoC DRAM, but allocation type, caches, coherency and API ownership still matter. Unified physical memory does not turn every host pointer or DMA-BUF file descriptor into a legal CUDA pointer. For a camera pipeline draw producer, allocation, importer, completion fence and consumer lifetime separately. A shared allocation can eliminate a copy while still requiring synchronization and format handling.</p><h3>From architecture to a measurement</h3><p>Start with a known pixel operation, its input/output bytes and independent work. Record device name, compute capability, SM count, resource limits, toolkit/driver and power/thermal state from the actual machine. The CUDA companion prints device properties; the portable model predicts residency under declared fictional budgets. Compare resource reports and measured runtime after changing block size or register pressure. Do not interpret host-model timings as GPU measurements.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-foundations/README.md\">Open the practical companion</a> for CPU reference checks and real CUDA source to run on a supported NVIDIA device. The browser executes portable C++ models; it does not execute CUDA. GPU timings and target validation require the separate CUDA run.</p></div><h3>Predict → modify → verify</h3><p>Change registers/thread from64 to32 while keeping256 threads/block and16KiB shared/block. Then reduce shared memory to8KiB. Predict residency.</p><details><summary>Worked answer</summary><p>Only reducing registers leaves the shared-memory limit at4 blocks, still50%. Reducing shared memory as well permits8 blocks and64 warps,100% in this simplified budget. This does not prove a speedup.</p></details><h3>Run the real CUDA companion</h3><p><a href=\"native/gpu-foundations/kernels.cuh\">Kernel source</a> · <a href=\"native/gpu-foundations/main.cu\">Launch, stream/graph and cuBLAS host source</a> · <a href=\"native/gpu-foundations/README.md\">Build, compare and profile</a>. These sources require an installed supported CUDA toolkit and device; no GPU execution is implied by the portable editor output.</p>",
    "prerequisites": [
      "compute-target-capability-matrix"
    ],
    "cards": [
      [
        "Is100% occupancy always best?",
        "No. Useful work, instruction mix, memory traffic and spills determine throughput."
      ],
      [
        "What is latency hiding?",
        "Issuing independent ready work while other work waits; it does not shorten the original memory latency."
      ],
      [
        "Are32 lanes universal across GPU APIs?",
        "No. CUDA warps use32; query subgroup capabilities in other APIs."
      ],
      [
        "Change registers/thread from64 to32 while keeping256 threads/block and16KiB shared/block. Then reduce shared memory to8KiB. Predict residency.",
        "Only reducing registers leaves the shared-memory limit at4 blocks, still50%. Reducing shared memory as well permits8 blocks and64 warps,100% in this simplified budget. This does not prove a speedup."
      ]
    ],
    "quiz": {
      "q": "What can remain unchanged after halving registers/thread?",
      "options": [
        "Residency, when another resource still limits blocks",
        "Every kernel must double in speed",
        "The SM count doubles"
      ],
      "answer": 0,
      "why": "The minimum resource limit controls residency; occupancy itself is not a speed guarantee."
    },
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
    "scenarios": [
      {
        "id": "gpu-residency-and-latency-trace",
        "title": "Follow the checked calculation",
        "file": "gpu_residency_and_latency.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int threads=256,registers=64,shared=16384;\nint blocks=std::min({2048/threads,65536/(threads*registers),65536/shared,16});\nint warps=blocks*((threads+31)/32);\nstd::cout<<\"resident_blocks=\"<<blocks<<\" warps=\"<<warps<<\" occupancy_model=\"<<100.0*warps/64<<\"%\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "resident_blocks=4 warps=32 occupancy_model=50%\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A CPU emphasizes fast progress through a few complex instruction streams; a GPU schedules many parallel threads. Occupancy measures resident warps relative to a hardware limit, not useful throughput or percent GPU utilization."
          },
          {
            "label": "Change",
            "detail": "Change registers/thread from64 to32 while keeping256 threads/block and16KiB shared/block. Then reduce shared memory to8KiB. Predict residency."
          },
          {
            "label": "Reason",
            "detail": "Only reducing registers leaves the shared-memory limit at4 blocks, still50%. Reducing shared memory as well permits8 blocks and64 warps,100% in this simplified budget. This does not prove a speedup."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A CPU emphasizes fast progress through a few complex instruction streams; a GPU schedules many parallel threads. Occupancy measures resident warps relative to a hardware limit, not useful throughput or percent GPU utilization."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Change registers/thread from64 to32 while keeping256 threads/block and16KiB shared/block. Then reduce shared memory to8KiB. Predict residency."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Only reducing registers leaves the shared-memory limit at4 blocks, still50%. Reducing shared memory as well permits8 blocks and64 warps,100% in this simplified budget. This does not prove a speedup."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "cuda-domains-and-build-contract",
    "number": "2",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-02",
    "title": "CUDA launches across uneven domains",
    "subtitle": "Contexts, runtime/driver APIs,1D/2D/3D indexing and build targets",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-02 cuda-domains-and-build-contract CUDA launches across uneven domains Contexts, runtime/driver APIs,1D/2D/3D indexing and build targets",
    "file": "cuda_domains_and_build_contract.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int width=5,height=3,bx=4,by=2,gx=(width+bx-1)/bx,gy=(height+by-1)/by;std::vector<int>hits(width*height);\nfor(int blockY=0;blockY<gy;blockY++)for(int blockX=0;blockX<gx;blockX++)for(int ty=0;ty<by;ty++)for(int tx=0;tx<bx;tx++){int x=blockX*bx+tx,y=blockY*by+ty;if(x<width&&y<height)++hits[y*width+x];}\nstd::cout<<\"grid=\"<<gx<<'x'<<gy<<\" launched=\"<<gx*gy*bx*by<<\" covered=\"<<std::count(hits.begin(),hits.end(),1)<<\" inactive=\"<<gx*gy*bx*by-width*height<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Launch enough threads to cover the domain, then guard each logical coordinate. A successful launch submission is not completed work. Build for a supported target and check both launch errors and execution completion.</p>",
    "understand": "<h3>Addresses on a delivery grid</h3><p>Think of each thread as a courier assigned a coordinate. blockIdx chooses a neighborhood, threadIdx chooses an address and blockDim gives neighborhood size. A grid may include extra addresses at its edges. The analogy stops at scheduling: couriers are not launched in a promised global order, and a block is not a CPU process. Kernels should be correct for any legal block schedule.</p><h3>Host and device code</h3><p>A __global__ function is a kernel called with launch syntax; __device__ code runs on the GPU and __host__ code on the CPU. Host/device annotations do not make arbitrary libraries or system calls available on the GPU. The runtime API offers allocation, launch, streams and device management; the driver API exposes lower-level contexts, modules and functions. Runtime use normally works with a device primary context. Contexts own execution/resource state; casually mixing contexts or resetting one can invalidate another library user.</p><h3>One-dimensional responsibility</h3><p>For a1D launch, i=blockIdx.x*blockDim.x+threadIdx.x. Guard i&lt;n before access. ceil(n/B) blocks cover an uneven size; compute it without overflowing n+B-1 for unrestricted large sizes. A grid-stride loop advances by blockDim.x*gridDim.x, permitting a bounded launch to cover larger arrays. Use an index type large enough for the product. n=0 should skip a zero-work launch rather than constructing an invalid zero-block grid.</p><h3>Two and three dimensions</h3><p>For an image compute x and y independently and require x&lt;width and y&lt;height. Packed indexing is y*width+x only when the row really is packed. For volume data, packed index is (z*height+y)*width+x, with three independent bounds. A pixel can occupy several bytes/channels; thread coordinates are not automatically byte offsets. The companion uses5×3 images and5×3×2 volumes so edge blocks are exercised rather than hidden by divisible dimensions.</p><h3>Launch shape is a contract</h3><p>A kernel using256-element shared arrays may assume a256-thread1D block. State that assumption beside the launch and test it. Device maximum threads/block is not the only limit: each dimension and kernel resource usage can constrain a valid configuration. A2D block linearizes threadIdx with x fastest. Warp neighbors follow this linear order; selecting block dimensions affects both memory locality and boundary waste.</p><h3>Build and execution errors</h3><p>nvcc separates host and device compilation and targets specified architectures. Native cubin/SASS targets and PTX virtual targets serve different purposes; forward JIT depends on compatible PTX and driver support. Use the toolkit/BSP supported by your board rather than installing the newest toolkit blindly. cudaGetLastError after launch catches launch-related errors; a checked event/stream synchronization can reveal asynchronous execution errors. Error handling must cover allocations, copies, library calls and cleanup, not just the launch.</p><h3>Runnable path and limits</h3><p>The original gpu-indexing lesson remains linked; this companion extends it to real CUDA source and multidimensional contracts. CMake requires an explicit CMAKE_CUDA_ARCHITECTURES choice. main.cu verifies uneven SAXPY, image and volume outputs and exits nonzero on mismatch. No CUDA toolkit or NVIDIA device is present in this authoring environment, so only the portable coverage/reference calculations execute here. The target commands and source are supplied without fabricated device output.</p>",
    "deep": "<h3>Addresses on a delivery grid</h3><p>Think of each thread as a courier assigned a coordinate. blockIdx chooses a neighborhood, threadIdx chooses an address and blockDim gives neighborhood size. A grid may include extra addresses at its edges. The analogy stops at scheduling: couriers are not launched in a promised global order, and a block is not a CPU process. Kernels should be correct for any legal block schedule.</p><h3>Host and device code</h3><p>A __global__ function is a kernel called with launch syntax; __device__ code runs on the GPU and __host__ code on the CPU. Host/device annotations do not make arbitrary libraries or system calls available on the GPU. The runtime API offers allocation, launch, streams and device management; the driver API exposes lower-level contexts, modules and functions. Runtime use normally works with a device primary context. Contexts own execution/resource state; casually mixing contexts or resetting one can invalidate another library user.</p><h3>One-dimensional responsibility</h3><p>For a1D launch, i=blockIdx.x*blockDim.x+threadIdx.x. Guard i&lt;n before access. ceil(n/B) blocks cover an uneven size; compute it without overflowing n+B-1 for unrestricted large sizes. A grid-stride loop advances by blockDim.x*gridDim.x, permitting a bounded launch to cover larger arrays. Use an index type large enough for the product. n=0 should skip a zero-work launch rather than constructing an invalid zero-block grid.</p><h3>Two and three dimensions</h3><p>For an image compute x and y independently and require x&lt;width and y&lt;height. Packed indexing is y*width+x only when the row really is packed. For volume data, packed index is (z*height+y)*width+x, with three independent bounds. A pixel can occupy several bytes/channels; thread coordinates are not automatically byte offsets. The companion uses5×3 images and5×3×2 volumes so edge blocks are exercised rather than hidden by divisible dimensions.</p><h3>Launch shape is a contract</h3><p>A kernel using256-element shared arrays may assume a256-thread1D block. State that assumption beside the launch and test it. Device maximum threads/block is not the only limit: each dimension and kernel resource usage can constrain a valid configuration. A2D block linearizes threadIdx with x fastest. Warp neighbors follow this linear order; selecting block dimensions affects both memory locality and boundary waste.</p><h3>Build and execution errors</h3><p>nvcc separates host and device compilation and targets specified architectures. Native cubin/SASS targets and PTX virtual targets serve different purposes; forward JIT depends on compatible PTX and driver support. Use the toolkit/BSP supported by your board rather than installing the newest toolkit blindly. cudaGetLastError after launch catches launch-related errors; a checked event/stream synchronization can reveal asynchronous execution errors. Error handling must cover allocations, copies, library calls and cleanup, not just the launch.</p><h3>Runnable path and limits</h3><p>The original gpu-indexing lesson remains linked; this companion extends it to real CUDA source and multidimensional contracts. CMake requires an explicit CMAKE_CUDA_ARCHITECTURES choice. main.cu verifies uneven SAXPY, image and volume outputs and exits nonzero on mismatch. No CUDA toolkit or NVIDIA device is present in this authoring environment, so only the portable coverage/reference calculations execute here. The target commands and source are supplied without fabricated device output.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-foundations/README.md\">Open the practical companion</a> for CPU reference checks and real CUDA source to run on a supported NVIDIA device. The browser executes portable C++ models; it does not execute CUDA. GPU timings and target validation require the separate CUDA run.</p></div><h3>Predict → modify → verify</h3><p>For a5×3 image and4×2 block, find grid size, launched threads and unused edge threads. Change width to8.</p><details><summary>Worked answer</summary><p>Grid2×2 launches32 threads for15 pixels, leaving17 inactive. Width8 still launches32 threads, now for24 pixels and8 inactive. Bounds checks remain necessary because height3 is uneven.</p></details><h3>Run the real CUDA companion</h3><p><a href=\"native/gpu-foundations/kernels.cuh\">Kernel source</a> · <a href=\"native/gpu-foundations/main.cu\">Launch, stream/graph and cuBLAS host source</a> · <a href=\"native/gpu-foundations/README.md\">Build, compare and profile</a>. These sources require an installed supported CUDA toolkit and device; no GPU execution is implied by the portable editor output.</p>",
    "prerequisites": [
      "gpu-indexing"
    ],
    "cards": [
      [
        "Does cudaGetLastError wait for the kernel?",
        "No. Use a checked completion boundary to observe asynchronous execution errors."
      ],
      [
        "Why skip n=0?",
        "No work is needed and a zero-block launch is invalid."
      ],
      [
        "Does a block correspond to one image row?",
        "Only if your chosen mapping makes it so; x is the fastest thread coordinate."
      ],
      [
        "For a5×3 image and4×2 block, find grid size, launched threads and unused edge threads. Change width to8.",
        "Grid2×2 launches32 threads for15 pixels, leaving17 inactive. Width8 still launches32 threads, now for24 pixels and8 inactive. Bounds checks remain necessary because height3 is uneven."
      ]
    ],
    "quiz": {
      "q": "Which guard is correct for a pitched2D image?",
      "options": [
        "Assume a full last block",
        "Check x and y, then use row pitch in bytes",
        "Check only a flattened packed index"
      ],
      "answer": 1,
      "why": "Both coordinate bounds and the actual row layout are part of the access contract."
    },
    "sources": [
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
    "scenarios": [
      {
        "id": "cuda-domains-and-build-contract-trace",
        "title": "Follow the checked calculation",
        "file": "cuda_domains_and_build_contract.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int width=5,height=3,bx=4,by=2,gx=(width+bx-1)/bx,gy=(height+by-1)/by;std::vector<int>hits(width*height);\nfor(int blockY=0;blockY<gy;blockY++)for(int blockX=0;blockX<gx;blockX++)for(int ty=0;ty<by;ty++)for(int tx=0;tx<bx;tx++){int x=blockX*bx+tx,y=blockY*by+ty;if(x<width&&y<height)++hits[y*width+x];}\nstd::cout<<\"grid=\"<<gx<<'x'<<gy<<\" launched=\"<<gx*gy*bx*by<<\" covered=\"<<std::count(hits.begin(),hits.end(),1)<<\" inactive=\"<<gx*gy*bx*by-width*height<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "grid=2x2 launched=32 covered=15 inactive=17\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Launch enough threads to cover the domain, then guard each logical coordinate. A successful launch submission is not completed work. Build for a supported target and check both launch errors and execution completion."
          },
          {
            "label": "Change",
            "detail": "For a5×3 image and4×2 block, find grid size, launched threads and unused edge threads. Change width to8."
          },
          {
            "label": "Reason",
            "detail": "Grid2×2 launches32 threads for15 pixels, leaving17 inactive. Width8 still launches32 threads, now for24 pixels and8 inactive. Bounds checks remain necessary because height3 is uneven."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Launch enough threads to cover the domain, then guard each logical coordinate. A successful launch submission is not completed work. Build for a supported target and check both launch errors and execution completion."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "For a5×3 image and4×2 block, find grid size, launched threads and unused edge threads. Change width to8."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Grid2×2 launches32 threads for15 pixels, leaving17 inactive. Width8 still launches32 threads, now for24 pixels and8 inactive. Bounds checks remain necessary because height3 is uneven."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "cuda-memory-paths-and-pitch",
    "number": "3",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-03",
    "title": "CUDA memory: location, visibility and lifetime",
    "subtitle": "Registers, shared/local memory, pitch, pinned/mapped/managed and UVA",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-03 cuda-memory-paths-and-pitch CUDA memory: location, visibility and lifetime Registers, shared/local memory, pitch, pinned/mapped/managed and UVA",
    "file": "cuda_memory_paths_and_pitch.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::size_t width=5,height=3,pitch=32,element=4;std::cout<<\"active=\"<<width*height*element<<\" allocation=\"<<pitch*height<<\" extent=\"<<(height-1)*pitch+width*element<<'\\n';for(std::size_t y=0;y<height;y++)std::cout<<\"row\"<<y<<\" starts=\"<<y*pitch<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Addressability, physical location, cache visibility and completion are different properties. Pinned does not mean device-local; UVA does not mean managed; shared SoC DRAM does not remove synchronization.</p>",
    "understand": "<h3>The address is not the parcel</h3><p>A pointer is like a delivery address, not a statement about which warehouse holds the parcel or who may change it now. Separate allocation, mapping, ownership, visibility and lifetime. A valid pointer can still reference stale data or a recycled camera frame. A DMA-BUF descriptor is an operating-system handle, not a CUDA device pointer; an appropriate import/interoperability path establishes usable access.</p><h3>Memory spaces and actual storage</h3><p>Registers are private per-thread fast state, constrained by allocation and compiler decisions. Local memory is per-thread address space but can reside in device memory through caches, for example after spills or large automatic arrays. Shared memory is block-scoped storage useful for cooperative reuse; global memory is device-addressable storage shared across launches. Constant memory favors appropriate read-only access such as warp-uniform values; texture access adds sampling/addressing/cache semantics for supported resources, not magic speed for every read.</p><h3>Pitch is bytes between row starts</h3><p>cudaMallocPitch returns both a device pointer and a row pitch that can exceed width*sizeof(T). To locate row y, add y*pitch bytes, then index T elements within it. cudaMemcpy2D takes source and destination pitches plus active row width in bytes and height. Do not copy padding as if it were pixels or assume pitched source and destination have the same stride. For5 float pixels and a32-byte pitch,3 rows allocate96 bytes,60 are active and the last active extent is84 bytes.</p><h3>Pageable, pinned and mapped host memory</h3><p>Pageable memory can require runtime staging for transfers. Pinned/page-locked memory supports important asynchronous transfer paths but consumes a constrained host resource. Mapped pinned memory can be addressable from the device when supported, avoiding an explicit copy while GPU accesses still traverse the applicable memory path. Repeated accesses to discrete-GPU mapped host memory can cost more than copying once into device memory. Check device capabilities and completion before host reuse; an Async suffix alone does not guarantee useful overlap.</p><h3>UVA and managed memory</h3><p>Unified Virtual Addressing provides a unified address-space view on supported systems; it does not itself migrate data or make every pointer legal everywhere. Managed allocations provide a managed access model with behavior depending on hardware, OS and runtime capabilities. Placement, migration, faults and prefetch/advice matter. Synchronize before CPU access where required. Oversubscription and alternating CPU/GPU writes can cause expensive movement; never infer zero transfer cost from having one pointer.</p><h3>Jetson caveats and camera buffers</h3><p>On Tegra, host/device/managed allocations can use shared physical DRAM while having different cache and coherency behavior. Use the documentation for the installed JetPack/BSP and query relevant attributes. An imported camera surface can have plane offsets, pitch, formats or tiling modifiers; UYVY-to-RGB is a transformation even if the input is shared. In a DMA-BUF→EGLImage→CUDA path, retain the backing allocation and imported resources until GPU completion and return the frame to capture only afterward.</p><h3>Compare paths fairly</h3><p>Count input bytes, output bytes, conversions, copies, migrations and synchronizations separately. Measure a cold first touch and a steady repeated workload when relevant. The companion exercises actual pitched allocation/copy, pinned input/output and device buffers on a CUDA target; optional allocation recipes discuss mapped/managed paths with capability checks. The host memory model checks padding sentinels and active pixels only; it cannot validate cache coherency or DMA import.</p>",
    "deep": "<h3>The address is not the parcel</h3><p>A pointer is like a delivery address, not a statement about which warehouse holds the parcel or who may change it now. Separate allocation, mapping, ownership, visibility and lifetime. A valid pointer can still reference stale data or a recycled camera frame. A DMA-BUF descriptor is an operating-system handle, not a CUDA device pointer; an appropriate import/interoperability path establishes usable access.</p><h3>Memory spaces and actual storage</h3><p>Registers are private per-thread fast state, constrained by allocation and compiler decisions. Local memory is per-thread address space but can reside in device memory through caches, for example after spills or large automatic arrays. Shared memory is block-scoped storage useful for cooperative reuse; global memory is device-addressable storage shared across launches. Constant memory favors appropriate read-only access such as warp-uniform values; texture access adds sampling/addressing/cache semantics for supported resources, not magic speed for every read.</p><h3>Pitch is bytes between row starts</h3><p>cudaMallocPitch returns both a device pointer and a row pitch that can exceed width*sizeof(T). To locate row y, add y*pitch bytes, then index T elements within it. cudaMemcpy2D takes source and destination pitches plus active row width in bytes and height. Do not copy padding as if it were pixels or assume pitched source and destination have the same stride. For5 float pixels and a32-byte pitch,3 rows allocate96 bytes,60 are active and the last active extent is84 bytes.</p><h3>Pageable, pinned and mapped host memory</h3><p>Pageable memory can require runtime staging for transfers. Pinned/page-locked memory supports important asynchronous transfer paths but consumes a constrained host resource. Mapped pinned memory can be addressable from the device when supported, avoiding an explicit copy while GPU accesses still traverse the applicable memory path. Repeated accesses to discrete-GPU mapped host memory can cost more than copying once into device memory. Check device capabilities and completion before host reuse; an Async suffix alone does not guarantee useful overlap.</p><h3>UVA and managed memory</h3><p>Unified Virtual Addressing provides a unified address-space view on supported systems; it does not itself migrate data or make every pointer legal everywhere. Managed allocations provide a managed access model with behavior depending on hardware, OS and runtime capabilities. Placement, migration, faults and prefetch/advice matter. Synchronize before CPU access where required. Oversubscription and alternating CPU/GPU writes can cause expensive movement; never infer zero transfer cost from having one pointer.</p><h3>Jetson caveats and camera buffers</h3><p>On Tegra, host/device/managed allocations can use shared physical DRAM while having different cache and coherency behavior. Use the documentation for the installed JetPack/BSP and query relevant attributes. An imported camera surface can have plane offsets, pitch, formats or tiling modifiers; UYVY-to-RGB is a transformation even if the input is shared. In a DMA-BUF→EGLImage→CUDA path, retain the backing allocation and imported resources until GPU completion and return the frame to capture only afterward.</p><h3>Compare paths fairly</h3><p>Count input bytes, output bytes, conversions, copies, migrations and synchronizations separately. Measure a cold first touch and a steady repeated workload when relevant. The companion exercises actual pitched allocation/copy, pinned input/output and device buffers on a CUDA target; optional allocation recipes discuss mapped/managed paths with capability checks. The host memory model checks padding sentinels and active pixels only; it cannot validate cache coherency or DMA import.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-foundations/README.md\">Open the practical companion</a> for CPU reference checks and real CUDA source to run on a supported NVIDIA device. The browser executes portable C++ models; it does not execute CUDA. GPU timings and target validation require the separate CUDA run.</p></div><h3>Predict → modify → verify</h3><p>For a5×3 float image with32-byte row pitch, calculate active bytes, allocation and last active extent. Why is60-byte flat copy wrong for this layout?</p><details><summary>Worked answer</summary><p>Active60 bytes, allocation96, extent84. A60-byte contiguous copy includes padding and omits active data in later rows; copy20 active bytes per row using the two pitches.</p></details><h3>Run the real CUDA companion</h3><p><a href=\"native/gpu-foundations/kernels.cuh\">Kernel source</a> · <a href=\"native/gpu-foundations/main.cu\">Launch, stream/graph and cuBLAS host source</a> · <a href=\"native/gpu-foundations/README.md\">Build, compare and profile</a>. These sources require an installed supported CUDA toolkit and device; no GPU execution is implied by the portable editor output.</p>",
    "prerequisites": [
      "cuda-domains-and-build-contract"
    ],
    "cards": [
      [
        "Is CUDA local memory on-chip shared memory?",
        "No. Local describes per-thread address space and can be backed by device memory."
      ],
      [
        "Does UVA imply automatic migration?",
        "No. UVA and managed-memory behavior are separate concepts."
      ],
      [
        "When may capture reuse an imported frame?",
        "After all consumers have completed and the ownership/synchronization contract permits reuse."
      ],
      [
        "For a5×3 float image with32-byte row pitch, calculate active bytes, allocation and last active extent. Why is60-byte flat copy wrong for this layout?",
        "Active60 bytes, allocation96, extent84. A60-byte contiguous copy includes padding and omits active data in later rows; copy20 active bytes per row using the two pitches."
      ]
    ],
    "quiz": {
      "q": "What does one shared physical DRAM pool guarantee?",
      "options": [
        "Every CPU pointer is a device pointer",
        "No synchronization is needed",
        "Neither automatic ownership transfer nor completion"
      ],
      "answer": 2,
      "why": "Physical location does not establish API access, cache visibility or consumer completion."
    },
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
    "scenarios": [
      {
        "id": "cuda-memory-paths-and-pitch-trace",
        "title": "Follow the checked calculation",
        "file": "cuda_memory_paths_and_pitch.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::size_t width=5,height=3,pitch=32,element=4;std::cout<<\"active=\"<<width*height*element<<\" allocation=\"<<pitch*height<<\" extent=\"<<(height-1)*pitch+width*element<<'\\n';for(std::size_t y=0;y<height;y++)std::cout<<\"row\"<<y<<\" starts=\"<<y*pitch<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "active=60 allocation=96 extent=84\nrow0 starts=0\nrow1 starts=32\nrow2 starts=64\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Addressability, physical location, cache visibility and completion are different properties. Pinned does not mean device-local; UVA does not mean managed; shared SoC DRAM does not remove synchronization."
          },
          {
            "label": "Change",
            "detail": "For a5×3 float image with32-byte row pitch, calculate active bytes, allocation and last active extent. Why is60-byte flat copy wrong for this layout?"
          },
          {
            "label": "Reason",
            "detail": "Active60 bytes, allocation96, extent84. A60-byte contiguous copy includes padding and omits active data in later rows; copy20 active bytes per row using the two pitches."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Addressability, physical location, cache visibility and completion are different properties. Pinned does not mean device-local; UVA does not mean managed; shared SoC DRAM does not remove synchronization."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "For a5×3 float image with32-byte row pitch, calculate active bytes, allocation and last active extent. Why is60-byte flat copy wrong for this layout?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Active60 bytes, allocation96, extent84. A60-byte contiguous copy includes padding and omits active data in later rows; copy20 active bytes per row using the two pitches."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "cuda-access-and-collectives",
    "number": "4",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-04",
    "title": "CUDA access patterns and cooperative work",
    "subtitle": "Coalescing, banks, tiles, divergence, reductions, scans and ordering",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-04 cuda-access-and-collectives CUDA access patterns and cooperative work Coalescing, banks, tiles, divergence, reductions, scans and ordering",
    "file": "cuda_access_and_collectives.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<int,8>a{1,2,3,4,5,6,7,8};for(int stride=4;stride>0;stride/=2){for(int i=0;i<stride;i++)a[i]+=a[i+stride];std::cout<<\"stride=\"<<stride<<\" partial=\"<<a[0]<<'\\n';}std::cout<<\"sum=\"<<a[0]<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Arrange neighboring lanes to touch nearby data, reuse tiles only when reuse pays, and synchronize the threads that actually share state. An atomic update is not a general barrier or publication protocol.</p>",
    "understand": "<h3>Road trips and shared desks</h3><p>Coalescing resembles grouping deliveries to nearby houses; shared-memory tiling resembles bringing reusable tools to a common desk. Neither analogy determines the exact hardware transactions. For a simplified32-byte sector model,32 aligned lanes reading consecutive4-byte words touch4 sectors; a stride of32 words touches32. Real caching, alignment, active masks, vector widths and architecture affect observed transactions. Measure actual traffic before assigning a speedup.</p><h3>Shared-memory banks</h3><p>Shared memory is divided into banks. Under a simplified32-bank,4-byte-word model, different lane addresses mapping to the same bank can serialize; identical-address reads may broadcast rather than conflict. A32×32 transpose tile column has a problematic bank pattern, while padding a row to33 words changes the mapping. Padding has storage and occupancy costs, and exact bank behavior depends on access width and architecture. Do not apply a bank formula to global memory.</p><h3>Tiling and barriers</h3><p>Load a tile cooperatively, synchronize, compute using the tile, then synchronize before overwriting data still in use. Boundary threads often load a neutral value and still participate in barriers. Returning early before a required __syncthreads in a partially filled block is a dangerous pattern. A block barrier orders appropriate shared/global accesses among participating block threads; it does not synchronize arbitrary other blocks. Use separate kernel launches with dependencies or a supported cooperative-grid mechanism when global coordination is needed.</p><h3>Reduction, scan and stencil</h3><p>Reduction maps many inputs to one value; a scan produces every prefix; a stencil reads a local neighborhood. A tree reduction changes summation order, so floating results need a stated tolerance and overflow/precision policy. The companion supplies a256-thread shared reduction for up to256 inputs, a double-buffered inclusive scan for up to256 inputs, and a three-point zero-border stencil. Non-power-of-two data lengths are padded with neutral zeros. The host checks independently compare sums, prefixes and border behavior.</p><h3>Warp collectives and divergence</h3><p>Shuffle operations exchange registers among participating lanes without shared memory, but masks are a participation contract. Named lanes must execute the same collective with the required mask; a mask computed in the wrong branch can omit required peers. Read only valid source lanes and account for a partial final warp. Divergent branches can serialize work; predication may avoid a branch but still executes instructions for a masked set. Do not sacrifice clarity for branchless code without measuring.</p><h3>Atomics and memory ordering</h3><p>An atomic operation protects the specified location, not all surrounding writes. A counter increment does not automatically publish an unrelated payload to other threads or devices. Specify memory order and scope with supported atomics/fences and a matching consumer protocol. A fence orders accesses but is not a rendezvous. Cross-block spin waits can deadlock when producers are not resident. Prefer a launch/event boundary for simple producer-consumer stages.</p><h3>Inject a fault without pretending it ran</h3><p>The host verifier simulates a missing reduction stage and a scan that reads partially updated data, then confirms independent oracles reject the results. These are logical fault models, not GPU race-detector findings. On an authorized CUDA target, run the correct companion with Compute Sanitizer; in a disposable copy remove the stated barrier to investigate synccheck/racecheck where applicable. Preserve the failing source and actual report. Absence of a sanitizer report does not prove every synchronization schedule safe.</p>",
    "deep": "<h3>Road trips and shared desks</h3><p>Coalescing resembles grouping deliveries to nearby houses; shared-memory tiling resembles bringing reusable tools to a common desk. Neither analogy determines the exact hardware transactions. For a simplified32-byte sector model,32 aligned lanes reading consecutive4-byte words touch4 sectors; a stride of32 words touches32. Real caching, alignment, active masks, vector widths and architecture affect observed transactions. Measure actual traffic before assigning a speedup.</p><h3>Shared-memory banks</h3><p>Shared memory is divided into banks. Under a simplified32-bank,4-byte-word model, different lane addresses mapping to the same bank can serialize; identical-address reads may broadcast rather than conflict. A32×32 transpose tile column has a problematic bank pattern, while padding a row to33 words changes the mapping. Padding has storage and occupancy costs, and exact bank behavior depends on access width and architecture. Do not apply a bank formula to global memory.</p><h3>Tiling and barriers</h3><p>Load a tile cooperatively, synchronize, compute using the tile, then synchronize before overwriting data still in use. Boundary threads often load a neutral value and still participate in barriers. Returning early before a required __syncthreads in a partially filled block is a dangerous pattern. A block barrier orders appropriate shared/global accesses among participating block threads; it does not synchronize arbitrary other blocks. Use separate kernel launches with dependencies or a supported cooperative-grid mechanism when global coordination is needed.</p><h3>Reduction, scan and stencil</h3><p>Reduction maps many inputs to one value; a scan produces every prefix; a stencil reads a local neighborhood. A tree reduction changes summation order, so floating results need a stated tolerance and overflow/precision policy. The companion supplies a256-thread shared reduction for up to256 inputs, a double-buffered inclusive scan for up to256 inputs, and a three-point zero-border stencil. Non-power-of-two data lengths are padded with neutral zeros. The host checks independently compare sums, prefixes and border behavior.</p><h3>Warp collectives and divergence</h3><p>Shuffle operations exchange registers among participating lanes without shared memory, but masks are a participation contract. Named lanes must execute the same collective with the required mask; a mask computed in the wrong branch can omit required peers. Read only valid source lanes and account for a partial final warp. Divergent branches can serialize work; predication may avoid a branch but still executes instructions for a masked set. Do not sacrifice clarity for branchless code without measuring.</p><h3>Atomics and memory ordering</h3><p>An atomic operation protects the specified location, not all surrounding writes. A counter increment does not automatically publish an unrelated payload to other threads or devices. Specify memory order and scope with supported atomics/fences and a matching consumer protocol. A fence orders accesses but is not a rendezvous. Cross-block spin waits can deadlock when producers are not resident. Prefer a launch/event boundary for simple producer-consumer stages.</p><h3>Inject a fault without pretending it ran</h3><p>The host verifier simulates a missing reduction stage and a scan that reads partially updated data, then confirms independent oracles reject the results. These are logical fault models, not GPU race-detector findings. On an authorized CUDA target, run the correct companion with Compute Sanitizer; in a disposable copy remove the stated barrier to investigate synccheck/racecheck where applicable. Preserve the failing source and actual report. Absence of a sanitizer report does not prove every synchronization schedule safe.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-foundations/README.md\">Open the practical companion</a> for CPU reference checks and real CUDA source to run on a supported NVIDIA device. The browser executes portable C++ models; it does not execute CUDA. GPU timings and target validation require the separate CUDA run.</p></div><h3>Predict → modify → verify</h3><p>An8-element reduction of1…8 omits the final stride1 combine. What wrong result remains in slot0? What should the oracle expect?</p><details><summary>Worked answer</summary><p>After stride4 and stride2, slot0 holds16 and slot1 holds20; omitting stride1 returns16 instead of36. The independent sum exposes the missing stage.</p></details><h3>Run the real CUDA companion</h3><p><a href=\"native/gpu-foundations/kernels.cuh\">Kernel source</a> · <a href=\"native/gpu-foundations/main.cu\">Launch, stream/graph and cuBLAS host source</a> · <a href=\"native/gpu-foundations/README.md\">Build, compare and profile</a>. These sources require an installed supported CUDA toolkit and device; no GPU execution is implied by the portable editor output.</p>",
    "prerequisites": [
      "cuda-memory-paths-and-pitch"
    ],
    "cards": [
      [
        "Does atomicAdd synchronize an entire block?",
        "No. It atomically updates its location; unrelated visibility and rendezvous need their own contract."
      ],
      [
        "Why keep out-of-range threads at a barrier?",
        "The block algorithm may require their participation even when their data contribution is zero."
      ],
      [
        "Are identical shared reads always a bank conflict?",
        "No. Broadcast cases differ from distinct addresses colliding in a bank."
      ],
      [
        "An8-element reduction of1…8 omits the final stride1 combine. What wrong result remains in slot0? What should the oracle expect?",
        "After stride4 and stride2, slot0 holds16 and slot1 holds20; omitting stride1 returns16 instead of36. The independent sum exposes the missing stage."
      ]
    ],
    "quiz": {
      "q": "What is a fence by itself?",
      "options": [
        "An ordering mechanism, not a guarantee all peers arrived",
        "A global block barrier",
        "A replacement for all ownership rules"
      ],
      "answer": 0,
      "why": "Ordering and rendezvous are distinct requirements."
    },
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
    "scenarios": [
      {
        "id": "cuda-access-and-collectives-trace",
        "title": "Follow the checked calculation",
        "file": "cuda_access_and_collectives.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<int,8>a{1,2,3,4,5,6,7,8};for(int stride=4;stride>0;stride/=2){for(int i=0;i<stride;i++)a[i]+=a[i+stride];std::cout<<\"stride=\"<<stride<<\" partial=\"<<a[0]<<'\\n';}std::cout<<\"sum=\"<<a[0]<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "stride=4 partial=6\nstride=2 partial=16\nstride=1 partial=36\nsum=36\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Arrange neighboring lanes to touch nearby data, reuse tiles only when reuse pays, and synchronize the threads that actually share state. An atomic update is not a general barrier or publication protocol."
          },
          {
            "label": "Change",
            "detail": "An8-element reduction of1…8 omits the final stride1 combine. What wrong result remains in slot0? What should the oracle expect?"
          },
          {
            "label": "Reason",
            "detail": "After stride4 and stride2, slot0 holds16 and slot1 holds20; omitting stride1 returns16 instead of36. The independent sum exposes the missing stage."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Arrange neighboring lanes to touch nearby data, reuse tiles only when reuse pays, and synchronize the threads that actually share state. An atomic update is not a general barrier or publication protocol."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "An8-element reduction of1…8 omits the final stride1 combine. What wrong result remains in slot0? What should the oracle expect?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "After stride4 and stride2, slot0 holds16 and slot1 holds20; omitting stride1 returns16 instead of36. The independent sum exposes the missing stage."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "cuda-stream-dependency-timeline",
    "number": "5",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-05",
    "title": "CUDA streams: order before overlap",
    "subtitle": "Events, default modes, async copies, pools, graphs and timing",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-05 cuda-stream-dependency-timeline CUDA streams: order before overlap Events, default modes, async copies, pools, graphs and timing",
    "file": "cuda_stream_dependency_timeline.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int h=3,k=7,d=2,copyEnd=0,computeEnd=0,outEnd=0;for(int frame=0;frame<3;frame++){copyEnd+=h;computeEnd=std::max(copyEnd,computeEnd)+k;outEnd=std::max(computeEnd,outEnd)+d;std::cout<<\"frame=\"<<frame<<\" complete_ms=\"<<outEnd<<'\\n';}std::cout<<\"serial_ms=\"<<3*(h+k+d)<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>A stream orders its submitted operations; different streams need explicit dependencies when sharing data. Overlap requires independent resources and buffers. Graph replay reduces submission work but does not repair a missing dependency.</p>",
    "understand": "<h3>Separate conveyor belts</h3><p>Streams resemble conveyor belts: tasks on one belt are ordered, while two belts may progress independently. An event is a completion marker another belt can wait for. The analogy does not promise parallel hardware engines, priority fairness or overlapping execution. A stream API return usually describes submission, not completion. Keep buffers alive until all dependent operations finish.</p><h3>A complete dependency chain</h3><p>For one frame use H2D→kernel→D2H→host-consume. In a split-stream pipeline, record an event after the producer and make the consumer stream wait before using its output. Record completion after the final consumer before recycling a camera or pinned buffer. A host wait and a device-side stream wait serve different needs. Unrelated streams should not be serialized by a broad device synchronization merely to simplify one buffer lifetime.</p><h3>Default-stream behavior</h3><p>Legacy default-stream behavior can introduce ordering with blocking streams; per-thread default streams have different semantics. Nonblocking stream creation affects interaction with the legacy default stream, not whether every API call is nonblocking to the host. Compile/runtime choices and library stream settings must be recorded. Set the cuBLAS handle stream explicitly when comparing it with custom kernels; otherwise hidden default-stream work can invalidate a timing argument.</p><h3>Necessary conditions for overlap</h3><p>Useful copy/compute overlap needs device support, suitable host memory, independent stream work and nonconflicting buffers. Double or triple buffering can let capture, compute and display work on different frames. More buffering also permits older queued frames, so report observation age as well as throughput. A single reused input buffer creates a dependency even if operations are placed in different streams. Stream priority does not preempt every running kernel or guarantee a deadline.</p><h3>Async allocation and host functions</h3><p>Stream-ordered allocation/free uses a supported memory pool and requires correct ordering for every cross-stream use. Returning a buffer to a pool before another consumer completes is still a lifetime bug. Query support and keep allocation outside timed loops when comparing steady-state kernels. A host function queued with cudaLaunchHostFunc executes after preceding stream work; it must not call CUDA APIs and can delay following work. Keep callbacks short and respect documented restrictions.</p><h3>Graphs have a lifecycle</h3><p>Capture a legal repeated operation sequence, end capture, instantiate a graph executable and launch it repeatedly. Captured pointers/resources must remain valid and updated inputs must be synchronized. Unsupported operations or accidental synchronization can invalidate capture. Instantiation/update costs and first-launch effects belong outside a steady replay interval only if the measurement says so. Graphs can reduce launch overhead for small repeated workloads; they do not fuse arbitrary kernels or remove data movement by themselves.</p><h3>Three timing boundaries</h3><p>A host clock around enqueue calls measures submission cost; a checked wait extends it to completion and host overhead. CUDA events placed in an ordered device stream measure elapsed time between those markers, potentially including operations or waits in that interval. Nsight Systems can show actual overlap and stalls. The companion measures event and host completion intervals for custom SAXPY/cuBLAS and a captured graph; it does not fabricate a timeline here. The visual is an explicitly idealized schedule with independent H2D, compute and D2H engines.</p>",
    "deep": "<h3>Separate conveyor belts</h3><p>Streams resemble conveyor belts: tasks on one belt are ordered, while two belts may progress independently. An event is a completion marker another belt can wait for. The analogy does not promise parallel hardware engines, priority fairness or overlapping execution. A stream API return usually describes submission, not completion. Keep buffers alive until all dependent operations finish.</p><h3>A complete dependency chain</h3><p>For one frame use H2D→kernel→D2H→host-consume. In a split-stream pipeline, record an event after the producer and make the consumer stream wait before using its output. Record completion after the final consumer before recycling a camera or pinned buffer. A host wait and a device-side stream wait serve different needs. Unrelated streams should not be serialized by a broad device synchronization merely to simplify one buffer lifetime.</p><h3>Default-stream behavior</h3><p>Legacy default-stream behavior can introduce ordering with blocking streams; per-thread default streams have different semantics. Nonblocking stream creation affects interaction with the legacy default stream, not whether every API call is nonblocking to the host. Compile/runtime choices and library stream settings must be recorded. Set the cuBLAS handle stream explicitly when comparing it with custom kernels; otherwise hidden default-stream work can invalidate a timing argument.</p><h3>Necessary conditions for overlap</h3><p>Useful copy/compute overlap needs device support, suitable host memory, independent stream work and nonconflicting buffers. Double or triple buffering can let capture, compute and display work on different frames. More buffering also permits older queued frames, so report observation age as well as throughput. A single reused input buffer creates a dependency even if operations are placed in different streams. Stream priority does not preempt every running kernel or guarantee a deadline.</p><h3>Async allocation and host functions</h3><p>Stream-ordered allocation/free uses a supported memory pool and requires correct ordering for every cross-stream use. Returning a buffer to a pool before another consumer completes is still a lifetime bug. Query support and keep allocation outside timed loops when comparing steady-state kernels. A host function queued with cudaLaunchHostFunc executes after preceding stream work; it must not call CUDA APIs and can delay following work. Keep callbacks short and respect documented restrictions.</p><h3>Graphs have a lifecycle</h3><p>Capture a legal repeated operation sequence, end capture, instantiate a graph executable and launch it repeatedly. Captured pointers/resources must remain valid and updated inputs must be synchronized. Unsupported operations or accidental synchronization can invalidate capture. Instantiation/update costs and first-launch effects belong outside a steady replay interval only if the measurement says so. Graphs can reduce launch overhead for small repeated workloads; they do not fuse arbitrary kernels or remove data movement by themselves.</p><h3>Three timing boundaries</h3><p>A host clock around enqueue calls measures submission cost; a checked wait extends it to completion and host overhead. CUDA events placed in an ordered device stream measure elapsed time between those markers, potentially including operations or waits in that interval. Nsight Systems can show actual overlap and stalls. The companion measures event and host completion intervals for custom SAXPY/cuBLAS and a captured graph; it does not fabricate a timeline here. The visual is an explicitly idealized schedule with independent H2D, compute and D2H engines.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-foundations/README.md\">Open the practical companion</a> for CPU reference checks and real CUDA source to run on a supported NVIDIA device. The browser executes portable C++ models; it does not execute CUDA. GPU timings and target validation require the separate CUDA run.</p></div><h3>Predict → modify → verify</h3><p>Three frames need H2D3ms, compute7ms and D2H2ms each. With independent engines and unique buffers, predict the ideal makespan; compare fully serial execution.</p><details><summary>Worked answer</summary><p>Frame completions are12,19,26ms, so ideal makespan26ms versus36ms serial. This assumes full engine independence, no extra overhead and enough buffers; actual hardware may serialize copies or contend for memory.</p></details><h3>Run the real CUDA companion</h3><p><a href=\"native/gpu-foundations/kernels.cuh\">Kernel source</a> · <a href=\"native/gpu-foundations/main.cu\">Launch, stream/graph and cuBLAS host source</a> · <a href=\"native/gpu-foundations/README.md\">Build, compare and profile</a>. These sources require an installed supported CUDA toolkit and device; no GPU execution is implied by the portable editor output.</p>",
    "prerequisites": [
      "cuda-access-and-collectives"
    ],
    "cards": [
      [
        "Does an event wait block the CPU?",
        "A stream wait adds a device dependency; host event synchronization waits on the CPU."
      ],
      [
        "Does Async guarantee overlap?",
        "No. Memory type, device capabilities, dependencies and resources determine overlap."
      ],
      [
        "Can graph replay fix a reused buffer?",
        "No. Resources and ownership must remain correct across every replay."
      ],
      [
        "Three frames need H2D3ms, compute7ms and D2H2ms each. With independent engines and unique buffers, predict the ideal makespan; compare fully serial execution.",
        "Frame completions are12,19,26ms, so ideal makespan26ms versus36ms serial. This assumes full engine independence, no extra overhead and enough buffers; actual hardware may serialize copies or contend for memory."
      ]
    ],
    "quiz": {
      "q": "What must happen before recycling a captured camera buffer?",
      "options": [
        "Only a graph must be instantiated",
        "Every dependent consumer must complete under the ownership contract",
        "Only the kernel launch call must return"
      ],
      "answer": 1,
      "why": "Submission and graph construction do not establish final consumer completion."
    },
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
    "scenarios": [
      {
        "id": "cuda-stream-dependency-timeline-trace",
        "title": "Follow the checked calculation",
        "file": "cuda_stream_dependency_timeline.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int h=3,k=7,d=2,copyEnd=0,computeEnd=0,outEnd=0;for(int frame=0;frame<3;frame++){copyEnd+=h;computeEnd=std::max(copyEnd,computeEnd)+k;outEnd=std::max(computeEnd,outEnd)+d;std::cout<<\"frame=\"<<frame<<\" complete_ms=\"<<outEnd<<'\\n';}std::cout<<\"serial_ms=\"<<3*(h+k+d)<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "frame=0 complete_ms=12\nframe=1 complete_ms=19\nframe=2 complete_ms=26\nserial_ms=36\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A stream orders its submitted operations; different streams need explicit dependencies when sharing data. Overlap requires independent resources and buffers. Graph replay reduces submission work but does not repair a missing dependency."
          },
          {
            "label": "Change",
            "detail": "Three frames need H2D3ms, compute7ms and D2H2ms each. With independent engines and unique buffers, predict the ideal makespan; compare fully serial execution."
          },
          {
            "label": "Reason",
            "detail": "Frame completions are12,19,26ms, so ideal makespan26ms versus36ms serial. This assumes full engine independence, no extra overhead and enough buffers; actual hardware may serialize copies or contend for memory."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A stream orders its submitted operations; different streams need explicit dependencies when sharing data. Overlap requires independent resources and buffers. Graph replay reduces submission work but does not repair a missing dependency."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Three frames need H2D3ms, compute7ms and D2H2ms each. With independent engines and unique buffers, predict the ideal makespan; compare fully serial execution."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Frame completions are12,19,26ms, so ideal makespan26ms versus36ms serial. This assumes full engine independence, no extra overhead and enough buffers; actual hardware may serialize copies or contend for memory."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "cuda-libraries-and-roofline",
    "number": "6",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-06",
    "title": "Choose libraries, then measure useful throughput",
    "subtitle": "Tensor precision, cuBLAS/cuDNN/CUB/Thrust and roofline",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-06 cuda-libraries-and-roofline Choose libraries, then measure useful throughput Tensor precision, cuBLAS/cuDNN/CUB/Thrust and roofline",
    "file": "cuda_libraries_and_roofline.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double bandwidth=200,peak=10000;for(double intensity:{1.0/6,.25,100.0})std::cout<<std::fixed<<std::setprecision(3)<<\"intensity=\"<<intensity<<\" bound_GFLOPs=\"<<std::min(peak,bandwidth*intensity)<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Use the library suited to the operation before writing a replacement. Compare equal math, layouts, precision and timing boundaries. Roofline is a bound from arithmetic intensity and hardware ceilings, not a measured performance result.</p>",
    "understand": "<h3>A workshop tool catalogue</h3><p>cuBLAS serves BLAS linear algebra; cuDNN serves supported neural-network primitives and graph execution workflows; CUB provides CUDA parallel primitives; Thrust provides higher-level parallel algorithms and containers. They are a tool catalogue, not one interchangeable accelerator. A custom kernel can win by fusing a specific operation or exploiting a special layout, but general library kernels have substantial architecture-specific tuning. Begin with a correctness baseline, not a speed assumption.</p><h3>Matrix semantics before tensor acceleration</h3><p>For C=alpha*A*B+beta*C specify dimensions, transposes, row/column layout and leading dimensions. Traditional cuBLAS uses column-major conventions; cuBLASLt supports richer layout/configuration choices. A leading dimension is a storage stride, not always the visible logical size. Tensor Core use depends on architecture, operation, shapes, alignment, types and selected library/kernel path; an FP16 input alone does not prove Tensor Core execution.</p><h3>Precision is a pipeline choice</h3><p>Distinguish storage type, multiplication precision and accumulation precision. FP16/BF16/TF32/FP32/FP64 have different range, mantissa and hardware support. Reduced precision can change threshold decisions, reduction error and convergence. Quantized INT8 needs scale/zero-point and calibration semantics. Compare absolute and relative error with a floor near zero, then task metrics on representative data. Floating addition is not associative, and FMA or reduction order can change low bits without indicating an indexing bug.</p><h3>A SAXPY traffic model</h3><p>SAXPY y=a*x+y performs roughly2 floating operations per element and, under an uncached float32 read/read/write model,12 bytes of DRAM traffic. Arithmetic intensity is1/6 FLOP/byte. With illustrative sustained bandwidth200GB/s and compute ceiling10TFLOP/s, the bandwidth bound is33.33GFLOP/s, well below10000GFLOP/s. Cache reuse, write behavior, fusion and measurement boundaries can change traffic; state exactly which bytes the model counts.</p><h3>Roofline and useful work</h3><p>The simple bound is min(compute ceiling, bandwidth*arithmetic intensity). Use matching precision and units and a meaningful sustained bandwidth, not mismatched marketing peaks. A tiled GEMM can increase reuse and intensity; a vector copy cannot acquire more arithmetic intensity by changing block size. Occupancy is a resource/scheduling metric, not an axis that substitutes for intensity. Useful throughput should count the operation you need, not redundant work added to inflate FLOPs.</p><h3>Fair custom versus library experiment</h3><p>main.cu compares a custom SAXPY with cublasSaxpy using the same input, alpha, output initialization, stream and FP32 result tolerance. It warms both paths, resets output outside the operation event interval, repeats trials and reports median event and host-completion times; host timing includes submission/synchronization but excludes transfers. It also reports transfer volume separately. Because no CUDA device exists here, these target results are pending; the companion produces actual results when run, not prefilled speed claims.</p><h3>Where specialization helps</h3><p>For a camera pipeline, fusing UYVY conversion, resize and normalization can avoid intermediate writes, but must preserve chroma interpretation, interpolation, rounding, stride and output layout. Compare the fused path against a trusted stagewise reference using edge/color fixtures and full output tensors. A library may still win for large standard operations. Measure cold/steady behavior, p50/p95 and thermal/power conditions on the deployed board; a tiny launch-bound example does not predict full ADAS frame latency.</p>",
    "deep": "<h3>A workshop tool catalogue</h3><p>cuBLAS serves BLAS linear algebra; cuDNN serves supported neural-network primitives and graph execution workflows; CUB provides CUDA parallel primitives; Thrust provides higher-level parallel algorithms and containers. They are a tool catalogue, not one interchangeable accelerator. A custom kernel can win by fusing a specific operation or exploiting a special layout, but general library kernels have substantial architecture-specific tuning. Begin with a correctness baseline, not a speed assumption.</p><h3>Matrix semantics before tensor acceleration</h3><p>For C=alpha*A*B+beta*C specify dimensions, transposes, row/column layout and leading dimensions. Traditional cuBLAS uses column-major conventions; cuBLASLt supports richer layout/configuration choices. A leading dimension is a storage stride, not always the visible logical size. Tensor Core use depends on architecture, operation, shapes, alignment, types and selected library/kernel path; an FP16 input alone does not prove Tensor Core execution.</p><h3>Precision is a pipeline choice</h3><p>Distinguish storage type, multiplication precision and accumulation precision. FP16/BF16/TF32/FP32/FP64 have different range, mantissa and hardware support. Reduced precision can change threshold decisions, reduction error and convergence. Quantized INT8 needs scale/zero-point and calibration semantics. Compare absolute and relative error with a floor near zero, then task metrics on representative data. Floating addition is not associative, and FMA or reduction order can change low bits without indicating an indexing bug.</p><h3>A SAXPY traffic model</h3><p>SAXPY y=a*x+y performs roughly2 floating operations per element and, under an uncached float32 read/read/write model,12 bytes of DRAM traffic. Arithmetic intensity is1/6 FLOP/byte. With illustrative sustained bandwidth200GB/s and compute ceiling10TFLOP/s, the bandwidth bound is33.33GFLOP/s, well below10000GFLOP/s. Cache reuse, write behavior, fusion and measurement boundaries can change traffic; state exactly which bytes the model counts.</p><h3>Roofline and useful work</h3><p>The simple bound is min(compute ceiling, bandwidth*arithmetic intensity). Use matching precision and units and a meaningful sustained bandwidth, not mismatched marketing peaks. A tiled GEMM can increase reuse and intensity; a vector copy cannot acquire more arithmetic intensity by changing block size. Occupancy is a resource/scheduling metric, not an axis that substitutes for intensity. Useful throughput should count the operation you need, not redundant work added to inflate FLOPs.</p><h3>Fair custom versus library experiment</h3><p>main.cu compares a custom SAXPY with cublasSaxpy using the same input, alpha, output initialization, stream and FP32 result tolerance. It warms both paths, resets output outside the operation event interval, repeats trials and reports median event and host-completion times; host timing includes submission/synchronization but excludes transfers. It also reports transfer volume separately. Because no CUDA device exists here, these target results are pending; the companion produces actual results when run, not prefilled speed claims.</p><h3>Where specialization helps</h3><p>For a camera pipeline, fusing UYVY conversion, resize and normalization can avoid intermediate writes, but must preserve chroma interpretation, interpolation, rounding, stride and output layout. Compare the fused path against a trusted stagewise reference using edge/color fixtures and full output tensors. A library may still win for large standard operations. Measure cold/steady behavior, p50/p95 and thermal/power conditions on the deployed board; a tiny launch-bound example does not predict full ADAS frame latency.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-foundations/README.md\">Open the practical companion</a> for CPU reference checks and real CUDA source to run on a supported NVIDIA device. The browser executes portable C++ models; it does not execute CUDA. GPU timings and target validation require the separate CUDA run.</p></div><h3>Predict → modify → verify</h3><p>At intensity0.25FLOP/byte, bandwidth200GB/s and compute10000GFLOP/s, what is the bound? What if intensity rises to100?</p><details><summary>Worked answer</summary><p>The first bound is50GFLOP/s. At100FLOP/byte the bandwidth roof is20000GFLOP/s, so compute caps it at10000GFLOP/s. These are ideal limits with stated assumptions, not achieved measurements.</p></details><h3>Run the real CUDA companion</h3><p><a href=\"native/gpu-foundations/kernels.cuh\">Kernel source</a> · <a href=\"native/gpu-foundations/main.cu\">Launch, stream/graph and cuBLAS host source</a> · <a href=\"native/gpu-foundations/README.md\">Build, compare and profile</a>. These sources require an installed supported CUDA toolkit and device; no GPU execution is implied by the portable editor output.</p>",
    "prerequisites": [
      "cuda-stream-dependency-timeline"
    ],
    "cards": [
      [
        "Does FP16 guarantee Tensor Core use?",
        "No. Shape, operation, layout, architecture and chosen implementation matter."
      ],
      [
        "Why reset y before SAXPY trials?",
        "Otherwise repeated trials change the numerical problem and eventually its range."
      ],
      [
        "When is a custom kernel justified?",
        "When measured specialization/fusion gains outweigh maintenance and portability costs while preserving correctness."
      ],
      [
        "At intensity0.25FLOP/byte, bandwidth200GB/s and compute10000GFLOP/s, what is the bound? What if intensity rises to100?",
        "The first bound is50GFLOP/s. At100FLOP/byte the bandwidth roof is20000GFLOP/s, so compute caps it at10000GFLOP/s. These are ideal limits with stated assumptions, not achieved measurements."
      ]
    ],
    "quiz": {
      "q": "Which comparison is meaningful?",
      "options": [
        "Custom kernel time versus library time including all transfers",
        "Different output tolerances without reporting them",
        "Same operation, precision, inputs and timing boundary"
      ],
      "answer": 2,
      "why": "A fair comparison controls numerical and measurement contracts."
    },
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
    "scenarios": [
      {
        "id": "cuda-libraries-and-roofline-trace",
        "title": "Follow the checked calculation",
        "file": "cuda_libraries_and_roofline.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double bandwidth=200,peak=10000;for(double intensity:{1.0/6,.25,100.0})std::cout<<std::fixed<<std::setprecision(3)<<\"intensity=\"<<intensity<<\" bound_GFLOPs=\"<<std::min(peak,bandwidth*intensity)<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "intensity=0.167 bound_GFLOPs=33.333\nintensity=0.250 bound_GFLOPs=50.000\nintensity=100.000 bound_GFLOPs=10000.000\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Use the library suited to the operation before writing a replacement. Compare equal math, layouts, precision and timing boundaries. Roofline is a bound from arithmetic intensity and hardware ceilings, not a measured performance result."
          },
          {
            "label": "Change",
            "detail": "At intensity0.25FLOP/byte, bandwidth200GB/s and compute10000GFLOP/s, what is the bound? What if intensity rises to100?"
          },
          {
            "label": "Reason",
            "detail": "The first bound is50GFLOP/s. At100FLOP/byte the bandwidth roof is20000GFLOP/s, so compute caps it at10000GFLOP/s. These are ideal limits with stated assumptions, not achieved measurements."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Use the library suited to the operation before writing a replacement. Compare equal math, layouts, precision and timing boundaries. Roofline is a bound from arithmetic intensity and hardware ceilings, not a measured performance result."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "At intensity0.25FLOP/byte, bandwidth200GB/s and compute10000GFLOP/s, what is the bound? What if intensity rises to100?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The first bound is50GFLOP/s. At100FLOP/byte the bandwidth roof is20000GFLOP/s, so compute caps it at10000GFLOP/s. These are ideal limits with stated assumptions, not achieved measurements."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  }
]);
