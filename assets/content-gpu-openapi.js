window.STUDIO_DATA.lessons.push(...[
  {
    "id": "cuda-toolchain-evidence",
    "number": "1",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-07",
    "title": "CUDA toolchain: follow evidence to the bottleneck",
    "subtitle": "PTX/SASS, resource reports, sanitizers, debuggers and profilers",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-07 cuda-toolchain-evidence CUDA toolchain: follow evidence to the bottleneck PTX/SASS, resource reports, sanitizers, debuggers and profilers",
    "file": "cuda_toolchain_evidence.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int n=33,bad=0,fixed=0;for(int i=0;i<64;i++){if(i<=n&&i>=n){std::cout<<\"bad_index=\"<<i<<'\\n';++bad;}if(i<n&&i>=n)++fixed;}std::cout<<\"bad_count=\"<<bad<<\" fixed_count=\"<<fixed<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>PTX is a virtual instruction representation; SASS targets a GPU architecture. Debug correctness before interpreting performance. A profiler changes execution and its measurements need a stated scope.</p>",
    "understand": "<h3>A recipe and the actual kitchen</h3><p>CUDA source is the recipe, PTX an intermediate recipe and SASS the architecture-specific instruction stream. The analogy does not imply one source expression maps to one instruction or that PTX instruction counts predict cycles. nvcc coordinates host and device compilation; the driver can JIT compatible PTX when an appropriate native image is unavailable. Record target architectures, toolkit, driver and host compiler before comparing generated code.</p><h3>Inspect the build products</h3><p>Use release optimization with line information for source correlation, and request ptxas resource reporting. Inspect registers, static/dynamic shared memory, stack frame, spills and local loads/stores. A local array may become registers, local memory or disappear after optimization. cuobjdump and nvdisasm answer different binary/disassembly questions. Their output belongs to the exact binary and architecture; never reuse a resource count from a different build as if it described the running kernel.</p><h3>Correctness tools by failure class</h3><p>Compute Sanitizer memcheck detects classes of invalid/misaligned accesses; racecheck focuses on shared-memory hazards; initcheck finds supported uninitialized accesses; synccheck diagnoses invalid synchronization usage. These are complementary scopes, not a proof of race freedom. CUDA-GDB supports source/device debugging with a compatible toolkit and target. Debug builds or device debugging can alter optimization and timing, so keep debugging and performance configurations distinct.</p><h3>A concrete defect and repair</h3><p>cuda_fault.cu contains a bounded deliberate one-past-end store: n=33 is launched with64 threads and the bad guard accepts i&lt;=n. The corrected guard is i&lt;n. First preserve a failing memcheck result on an authorized target, then rebuild the corrected path and compare all33 expected outputs. The host oracle also enumerates offending indices, but is explicitly not a CUDA sanitizer report. Neither nvcc nor a CUDA device is available in the recorded environment.</p><h3>Systems first, kernel details second</h3><p>Use Nsight Systems to locate gaps, copies, synchronization and CPU/GPU dependencies in the whole pipeline. Use Nsight Compute for a selected kernel and its relevant metrics. A long frame can be dominated by queueing rather than the most expensive kernel. Counter collection may replay kernels, serialize execution, affect caches or require permissions. Profile a representative workload and inspect profiler warnings before trusting comparisons.</p><h3>Make one change and compare</h3><p>If a memory-bound kernel has excessive traffic, fix layout/reuse before chasing maximum occupancy. If CPU gaps dominate, reducing kernel arithmetic may not help. Compare the same inputs, numerical tolerance, timing boundary and warmup policy; record power/thermal and competing work. Preserve raw logs and report a measured result only after the corresponding tool actually ran. This lesson extends the supplied first-six CUDA companion instead of inventing target measurements.</p>",
    "deep": "<h3>A recipe and the actual kitchen</h3><p>CUDA source is the recipe, PTX an intermediate recipe and SASS the architecture-specific instruction stream. The analogy does not imply one source expression maps to one instruction or that PTX instruction counts predict cycles. nvcc coordinates host and device compilation; the driver can JIT compatible PTX when an appropriate native image is unavailable. Record target architectures, toolkit, driver and host compiler before comparing generated code.</p><h3>Inspect the build products</h3><p>Use release optimization with line information for source correlation, and request ptxas resource reporting. Inspect registers, static/dynamic shared memory, stack frame, spills and local loads/stores. A local array may become registers, local memory or disappear after optimization. cuobjdump and nvdisasm answer different binary/disassembly questions. Their output belongs to the exact binary and architecture; never reuse a resource count from a different build as if it described the running kernel.</p><h3>Correctness tools by failure class</h3><p>Compute Sanitizer memcheck detects classes of invalid/misaligned accesses; racecheck focuses on shared-memory hazards; initcheck finds supported uninitialized accesses; synccheck diagnoses invalid synchronization usage. These are complementary scopes, not a proof of race freedom. CUDA-GDB supports source/device debugging with a compatible toolkit and target. Debug builds or device debugging can alter optimization and timing, so keep debugging and performance configurations distinct.</p><h3>A concrete defect and repair</h3><p>cuda_fault.cu contains a bounded deliberate one-past-end store: n=33 is launched with64 threads and the bad guard accepts i&lt;=n. The corrected guard is i&lt;n. First preserve a failing memcheck result on an authorized target, then rebuild the corrected path and compare all33 expected outputs. The host oracle also enumerates offending indices, but is explicitly not a CUDA sanitizer report. Neither nvcc nor a CUDA device is available in the recorded environment.</p><h3>Systems first, kernel details second</h3><p>Use Nsight Systems to locate gaps, copies, synchronization and CPU/GPU dependencies in the whole pipeline. Use Nsight Compute for a selected kernel and its relevant metrics. A long frame can be dominated by queueing rather than the most expensive kernel. Counter collection may replay kernels, serialize execution, affect caches or require permissions. Profile a representative workload and inspect profiler warnings before trusting comparisons.</p><h3>Make one change and compare</h3><p>If a memory-bound kernel has excessive traffic, fix layout/reuse before chasing maximum occupancy. If CPU gaps dominate, reducing kernel arithmetic may not help. Compare the same inputs, numerical tolerance, timing boundary and warmup policy; record power/thermal and competing work. Preserve raw logs and report a measured result only after the corresponding tool actually ran. This lesson extends the supplied first-six CUDA companion instead of inventing target measurements.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-openapi/README.md\">Open the practical companion</a> for actual OpenCL/OpenGL companions and a target-only CUDA debugging specimen. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>For n=33 and a64-thread launch, which indices pass i&lt;=n but are invalid? How many are invalid under i&lt;n?</p><details><summary>Worked answer</summary><p>Index33 is the one invalid accepted access. The corrected guard admits0…32 only, so no launched thread accesses outside that output array.</p></details><h3>Run the installed API companions</h3><p><a href=\"native/gpu-openapi/kernels.cl\">OpenCL kernel source</a> · <a href=\"native/gpu-openapi/opencl_lab.py\">OpenCL host source</a> · <a href=\"native/gpu-openapi/README.md\">Build, compare and profile</a>. OpenCL and OpenGL run in their named local environments. CUDA debugging additionally requires a supported NVIDIA target. CPU/software-renderer results are labeled separately from physical GPU results.</p>",
    "prerequisites": [
      "cuda-libraries-and-roofline"
    ],
    "cards": [
      [
        "Does PTX equal final machine code?",
        "No; native code generation/JIT and architecture matter."
      ],
      [
        "Why profile the whole system first?",
        "Queueing, transfers and CPU gaps may dominate the frame."
      ],
      [
        "Does a clean sanitizer report prove correctness?",
        "No. Detection scope and executed inputs limit the claim."
      ],
      [
        "For n=33 and a64-thread launch, which indices pass i<=n but are invalid? How many are invalid under i<n?",
        "Index33 is the one invalid accepted access. The corrected guard admits0…32 only, so no launched thread accesses outside that output array."
      ]
    ],
    "quiz": {
      "q": "A frame is slow while kernels are short. What should you inspect first?",
      "options": [
        "The system timeline, dependencies and queueing",
        "Only PTX instruction count",
        "Only maximum occupancy"
      ],
      "answer": 0,
      "why": "Frame latency includes more than kernel execution."
    },
    "sources": [
      [
        "NVCC",
        "https://docs.nvidia.com/cuda/cuda-compiler-driver-nvcc/"
      ],
      [
        "Compute Sanitizer",
        "https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html"
      ],
      [
        "Nsight Systems",
        "https://docs.nvidia.com/nsight-systems/UserGuide/index.html"
      ],
      [
        "Nsight Compute",
        "https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html"
      ]
    ],
    "scenarios": [
      {
        "id": "cuda-toolchain-evidence-trace",
        "title": "Follow the checked calculation",
        "file": "cuda_toolchain_evidence.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int n=33,bad=0,fixed=0;for(int i=0;i<64;i++){if(i<=n&&i>=n){std::cout<<\"bad_index=\"<<i<<'\\n';++bad;}if(i<n&&i>=n)++fixed;}std::cout<<\"bad_count=\"<<bad<<\" fixed_count=\"<<fixed<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "bad_index=33\nbad_count=1 fixed_count=0\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "PTX is a virtual instruction representation; SASS targets a GPU architecture. Debug correctness before interpreting performance. A profiler changes execution and its measurements need a stated scope."
          },
          {
            "label": "Change",
            "detail": "For n=33 and a64-thread launch, which indices pass i<=n but are invalid? How many are invalid under i<n?"
          },
          {
            "label": "Reason",
            "detail": "Index33 is the one invalid accepted access. The corrected guard admits0…32 only, so no launched thread accesses outside that output array."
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
                "detail": "PTX is a virtual instruction representation; SASS targets a GPU architecture. Debug correctness before interpreting performance. A profiler changes execution and its measurements need a stated scope."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "For n=33 and a64-thread launch, which indices pass i<=n but are invalid? How many are invalid under i<n?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Index33 is the one invalid accepted access. The corrected guard admits0…32 only, so no launched thread accesses outside that output array."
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
    "id": "opencl-discovery-to-kernel",
    "number": "2",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-08",
    "title": "OpenCL: discover, build, launch, verify",
    "subtitle": "Platforms/devices, contexts, queues, arguments and NDRange",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-08 opencl-discovery-to-kernel OpenCL: discover, build, launch, verify Platforms/devices, contexts, queues, arguments and NDRange",
    "file": "opencl_discovery_to_kernel.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int n=1003,local=64,groups=(n+local-1)/local;std::cout<<\"groups=\"<<groups<<\" global=\"<<groups*local<<\" inactive=\"<<groups*local-n<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>The OpenCL loader is not a device implementation. Enumerate actual platforms/devices and query capabilities. Build for the chosen device, retain its compiler log and validate uneven-domain output.</p>",
    "understand": "<h3>A dispatcher and registered workshops</h3><p>The ICD loader resembles a dispatcher connecting an application to registered workshops. Installing headers or libOpenCL alone does not create a device implementation. A platform exposes devices from an implementation; a context groups compatible resources and devices; a command queue targets one device in that context. OpenCL can execute on a CPU, so a successful OpenCL run is not automatically a GPU run.</p><h3>Versions are several contracts</h3><p>Record platform version, device version, driver version, OpenCL C language support and queried optional features. A high API version does not imply every later language/feature capability exists. This companion deliberately builds OpenCL C1.2 kernels, avoiding assumptions about SVM, device enqueue or subgroups. Require only features your code uses and fail with a useful diagnostic when they are unavailable.</p><h3>Program and build log</h3><p>Create a source program for the context, build it with explicit options and inspect the per-device build status/log. The companion intentionally builds an invalid kernel and preserves the real compiler diagnostic, then builds the corrected source. Source and supported IL are different program paths; accepting SPIR-V depends on advertised capabilities and the environment. Never discard build diagnostics and present a generic empty output.</p><h3>Arguments and lifetimes</h3><p>Kernel arguments have ABI sizes and meanings: scalar width, buffer handle, image/sampler and local-memory byte allocation. A Python integer does not automatically mean the same width as an OpenCL uint; the companion passes NumPy uint32 explicitly. A clSetKernelArg call copies argument data, but setting an object argument is not a general lifetime guarantee for all future launches. Keep objects alive through the commands that use them, and do not concurrently mutate one kernel argument set without synchronization.</p><h3>Global and local geometry</h3><p>get_global_id identifies a work-item within the NDRange, while get_local_id and get_group_id identify its group relationship. For a1.2 baseline, round an explicitly supplied global size up to a multiple of local size, then guard logical bounds. Query device and kernel work-group limits as well as per-dimension limits. Local size64 with n=1003 launches1024 work-items and21 do no data work. A global offset changes the IDs and must be included in the kernel contract.</p><h3>Actual minimal workflow</h3><p>opencl_lab.py enumerates implementations, chooses a recorded device, builds kernels.cl and runs a vector operation on1003 elements. It retains the selected device and actual outputs; a CPU implementation is labeled CPU. The portable browser example only models domain rounding. For a Qualcomm or NVIDIA implementation, rerun the same fixture and compare capability/build/output records before optimizing or adding vendor-specific features.</p>",
    "deep": "<h3>A dispatcher and registered workshops</h3><p>The ICD loader resembles a dispatcher connecting an application to registered workshops. Installing headers or libOpenCL alone does not create a device implementation. A platform exposes devices from an implementation; a context groups compatible resources and devices; a command queue targets one device in that context. OpenCL can execute on a CPU, so a successful OpenCL run is not automatically a GPU run.</p><h3>Versions are several contracts</h3><p>Record platform version, device version, driver version, OpenCL C language support and queried optional features. A high API version does not imply every later language/feature capability exists. This companion deliberately builds OpenCL C1.2 kernels, avoiding assumptions about SVM, device enqueue or subgroups. Require only features your code uses and fail with a useful diagnostic when they are unavailable.</p><h3>Program and build log</h3><p>Create a source program for the context, build it with explicit options and inspect the per-device build status/log. The companion intentionally builds an invalid kernel and preserves the real compiler diagnostic, then builds the corrected source. Source and supported IL are different program paths; accepting SPIR-V depends on advertised capabilities and the environment. Never discard build diagnostics and present a generic empty output.</p><h3>Arguments and lifetimes</h3><p>Kernel arguments have ABI sizes and meanings: scalar width, buffer handle, image/sampler and local-memory byte allocation. A Python integer does not automatically mean the same width as an OpenCL uint; the companion passes NumPy uint32 explicitly. A clSetKernelArg call copies argument data, but setting an object argument is not a general lifetime guarantee for all future launches. Keep objects alive through the commands that use them, and do not concurrently mutate one kernel argument set without synchronization.</p><h3>Global and local geometry</h3><p>get_global_id identifies a work-item within the NDRange, while get_local_id and get_group_id identify its group relationship. For a1.2 baseline, round an explicitly supplied global size up to a multiple of local size, then guard logical bounds. Query device and kernel work-group limits as well as per-dimension limits. Local size64 with n=1003 launches1024 work-items and21 do no data work. A global offset changes the IDs and must be included in the kernel contract.</p><h3>Actual minimal workflow</h3><p>opencl_lab.py enumerates implementations, chooses a recorded device, builds kernels.cl and runs a vector operation on1003 elements. It retains the selected device and actual outputs; a CPU implementation is labeled CPU. The portable browser example only models domain rounding. For a Qualcomm or NVIDIA implementation, rerun the same fixture and compare capability/build/output records before optimizing or adding vendor-specific features.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-openapi/README.md\">Open the practical companion</a> for actual OpenCL/OpenGL companions and a target-only CUDA debugging specimen. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>Round n=1003 to local size64. Then change local size to128. Does the active data count change?</p><details><summary>Worked answer</summary><p>Both launch1024 work-items, with21 inactive edge items. Group count changes from16 to8; active data remains1003. This does not predict which local size is faster.</p></details><h3>Run the installed API companions</h3><p><a href=\"native/gpu-openapi/kernels.cl\">OpenCL kernel source</a> · <a href=\"native/gpu-openapi/opencl_lab.py\">OpenCL host source</a> · <a href=\"native/gpu-openapi/README.md\">Build, compare and profile</a>. OpenCL and OpenGL run in their named local environments. CUDA debugging additionally requires a supported NVIDIA target. CPU/software-renderer results are labeled separately from physical GPU results.</p>",
    "prerequisites": [
      "cuda-domains-and-build-contract"
    ],
    "cards": [
      [
        "Why can libOpenCL exist with no devices?",
        "The loader and vendor/device implementation are separate."
      ],
      [
        "Which build log matters?",
        "The log for the exact program, options and selected device."
      ],
      [
        "Is a CPU OpenCL run useful?",
        "Yes for API/kernel correctness on that implementation, not GPU performance portability."
      ],
      [
        "Round n=1003 to local size64. Then change local size to128. Does the active data count change?",
        "Both launch1024 work-items, with21 inactive edge items. Group count changes from16 to8; active data remains1003. This does not predict which local size is faster."
      ]
    ],
    "quiz": {
      "q": "What should be retained when clBuildProgram fails?",
      "options": [
        "A guessed compiler error",
        "Device-specific build log, source and options",
        "Only the output buffer"
      ],
      "answer": 1,
      "why": "Compiler evidence is tied to the selected implementation and source."
    },
    "sources": [
      [
        "OpenCL API specification",
        "https://registry.khronos.org/OpenCL/specs/unified/html/OpenCL_API.html"
      ],
      [
        "OpenCL C language",
        "https://registry.khronos.org/OpenCL/specs/unified/html/OpenCL_C.html"
      ],
      [
        "PyOpenCL runtime programs",
        "https://documen.tician.de/pyopencl/runtime_program.html"
      ]
    ],
    "scenarios": [
      {
        "id": "opencl-discovery-to-kernel-trace",
        "title": "Follow the checked calculation",
        "file": "opencl_discovery_to_kernel.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int n=1003,local=64,groups=(n+local-1)/local;std::cout<<\"groups=\"<<groups<<\" global=\"<<groups*local<<\" inactive=\"<<groups*local-n<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "groups=16 global=1024 inactive=21\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "The OpenCL loader is not a device implementation. Enumerate actual platforms/devices and query capabilities. Build for the chosen device, retain its compiler log and validate uneven-domain output."
          },
          {
            "label": "Change",
            "detail": "Round n=1003 to local size64. Then change local size to128. Does the active data count change?"
          },
          {
            "label": "Reason",
            "detail": "Both launch1024 work-items, with21 inactive edge items. Group count changes from16 to8; active data remains1003. This does not predict which local size is faster."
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
                "detail": "The OpenCL loader is not a device implementation. Enumerate actual platforms/devices and query capabilities. Build for the chosen device, retain its compiler log and validate uneven-domain output."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Round n=1003 to local size64. Then change local size to128. Does the active data count change?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Both launch1024 work-items, with21 inactive edge items. Group count changes from16 to8; active data remains1003. This does not predict which local size is faster."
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
    "id": "opencl-memory-ownership",
    "number": "3",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-09",
    "title": "OpenCL memory: ownership before zero-copy",
    "subtitle": "Address spaces, buffers/images, map/unmap, alignment and SVM",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-09 opencl-memory-ownership OpenCL memory: ownership before zero-copy Address spaces, buffers/images, map/unmap, alignment and SVM",
    "file": "opencl_memory_ownership.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int alignmentBits=128,alignmentBytes=alignmentBits/8;for(int offset:{0,8,16,24})std::cout<<offset<<\": \"<<(offset%alignmentBytes==0?\"aligned\":\"reject\")<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Host-pointer flags describe an allocation/access contract, not a guaranteed physical zero-copy path. Map completion grants the requested host access; unmap completion must precede conflicting device use.</p>",
    "understand": "<h3>A checkout desk</h3><p>Mapping a buffer resembles checking an item out from a shared store. Ownership and completion decide who may use it, even if the physical bytes have not moved. The analogy does not imply map/unmap always copies or never copies. Use returned mapped addresses and pitches, retain object lifetimes and order the transition with events.</p><h3>Address spaces are semantic</h3><p>OpenCL global memory is device-accessible storage, local memory is shared within a work-group, private memory belongs to a work-item and constant memory provides a read-only address space. These are language contracts, not universal promises about physical caches. Generic address-space support is version/capability dependent. Do not translate CUDA local memory terminology directly into OpenCL local memory: the names describe different scopes.</p><h3>Buffer flags and host pointers</h3><p>COPY_HOST_PTR initializes from supplied bytes; it does not keep the host pointer as a live shared view. USE_HOST_PTR lets an implementation use supplied storage under alignment/lifetime/access rules, but can still involve caches or copies. ALLOC_HOST_PTR asks the implementation to allocate host-accessible storage; the actual physical strategy is implementation-specific. READ_ONLY/WRITE_ONLY describe kernel access and are not interchangeable with host-access restriction flags.</p><h3>Map, edit, unmap, consume</h3><p>For a nonblocking map, wait for its event before touching returned memory. After host edits, enqueue unmap and order the consuming kernel after that event. Do not access the old mapped view after unmap; do not launch conflicting device accesses while it is mapped. The companion maps an allocated host buffer, writes known data, unmaps and uses the unmap event as the kernel dependency, then checks a readback. This establishes behavior, not physical no-copy traffic.</p><h3>Images, samplers and alignment</h3><p>Images have channel orders/types, format support and sampling rules distinct from linear buffers. Query supported formats for the intended flags/type. Normalized coordinates, filter mode and addressing mode change results. Row/slice pitch and alignment matter when transferring or mapping images. Sub-buffer origins must satisfy the device alignment requirement, often reported in bits; convert units carefully. A float3 has alignment/storage considerations that differ from three tightly packed scalar floats.</p><h3>SVM and lifetime limits</h3><p>Shared Virtual Memory has coarse-grain, fine-grain buffer/system and atomic capabilities; query the exact advertised bits. A shared pointer does not remove required map/unmap, synchronization or atomic scope rules. Keep backing host storage, memory objects and dependencies alive until use completes, then release references in an orderly lifecycle. The baseline companion avoids requiring SVM; the lesson explains how to negotiate it without pretending that support was tested on an unavailable board.</p>",
    "deep": "<h3>A checkout desk</h3><p>Mapping a buffer resembles checking an item out from a shared store. Ownership and completion decide who may use it, even if the physical bytes have not moved. The analogy does not imply map/unmap always copies or never copies. Use returned mapped addresses and pitches, retain object lifetimes and order the transition with events.</p><h3>Address spaces are semantic</h3><p>OpenCL global memory is device-accessible storage, local memory is shared within a work-group, private memory belongs to a work-item and constant memory provides a read-only address space. These are language contracts, not universal promises about physical caches. Generic address-space support is version/capability dependent. Do not translate CUDA local memory terminology directly into OpenCL local memory: the names describe different scopes.</p><h3>Buffer flags and host pointers</h3><p>COPY_HOST_PTR initializes from supplied bytes; it does not keep the host pointer as a live shared view. USE_HOST_PTR lets an implementation use supplied storage under alignment/lifetime/access rules, but can still involve caches or copies. ALLOC_HOST_PTR asks the implementation to allocate host-accessible storage; the actual physical strategy is implementation-specific. READ_ONLY/WRITE_ONLY describe kernel access and are not interchangeable with host-access restriction flags.</p><h3>Map, edit, unmap, consume</h3><p>For a nonblocking map, wait for its event before touching returned memory. After host edits, enqueue unmap and order the consuming kernel after that event. Do not access the old mapped view after unmap; do not launch conflicting device accesses while it is mapped. The companion maps an allocated host buffer, writes known data, unmaps and uses the unmap event as the kernel dependency, then checks a readback. This establishes behavior, not physical no-copy traffic.</p><h3>Images, samplers and alignment</h3><p>Images have channel orders/types, format support and sampling rules distinct from linear buffers. Query supported formats for the intended flags/type. Normalized coordinates, filter mode and addressing mode change results. Row/slice pitch and alignment matter when transferring or mapping images. Sub-buffer origins must satisfy the device alignment requirement, often reported in bits; convert units carefully. A float3 has alignment/storage considerations that differ from three tightly packed scalar floats.</p><h3>SVM and lifetime limits</h3><p>Shared Virtual Memory has coarse-grain, fine-grain buffer/system and atomic capabilities; query the exact advertised bits. A shared pointer does not remove required map/unmap, synchronization or atomic scope rules. Keep backing host storage, memory objects and dependencies alive until use completes, then release references in an orderly lifecycle. The baseline companion avoids requiring SVM; the lesson explains how to negotiate it without pretending that support was tested on an unavailable board.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-openapi/README.md\">Open the practical companion</a> for actual OpenCL/OpenGL companions and a target-only CUDA debugging specimen. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>A device reports128-bit base-address alignment. Which byte offsets among0,8,16,24 satisfy it?</p><details><summary>Worked answer</summary><p>128 bits is16 bytes, so0 and16 satisfy the alignment multiple. The property and sub-buffer rules must be interpreted for the selected device/context.</p></details><h3>Run the installed API companions</h3><p><a href=\"native/gpu-openapi/kernels.cl\">OpenCL kernel source</a> · <a href=\"native/gpu-openapi/opencl_lab.py\">OpenCL host source</a> · <a href=\"native/gpu-openapi/README.md\">Build, compare and profile</a>. OpenCL and OpenGL run in their named local environments. CUDA debugging additionally requires a supported NVIDIA target. CPU/software-renderer results are labeled separately from physical GPU results.</p>",
    "prerequisites": [
      "opencl-discovery-to-kernel"
    ],
    "cards": [
      [
        "Does USE_HOST_PTR prove zero-copy?",
        "No. It specifies a contract, not a measured transfer path."
      ],
      [
        "When is a nonblocking mapped pointer usable?",
        "After the map event completes successfully."
      ],
      [
        "Does OpenCL local mean CUDA local?",
        "No. OpenCL local is work-group shared; CUDA local is per-thread address space."
      ],
      [
        "A device reports128-bit base-address alignment. Which byte offsets among0,8,16,24 satisfy it?",
        "128 bits is16 bytes, so0 and16 satisfy the alignment multiple. The property and sub-buffer rules must be interpreted for the selected device/context."
      ]
    ],
    "quiz": {
      "q": "What should a kernel consuming host edits wait for?",
      "options": [
        "Only return from a nonblocking map call",
        "No event because the pointer is shared",
        "Completion of the unmap transition"
      ],
      "answer": 2,
      "why": "The unmap dependency establishes the relevant transition before device consumption."
    },
    "sources": [
      [
        "OpenCL memory objects",
        "https://registry.khronos.org/OpenCL/specs/unified/html/OpenCL_API.html#memory-objects"
      ],
      [
        "OpenCL address spaces",
        "https://registry.khronos.org/OpenCL/specs/unified/html/OpenCL_C.html"
      ],
      [
        "PyOpenCL memory mapping",
        "https://documen.tician.de/pyopencl/runtime_memory.html"
      ]
    ],
    "scenarios": [
      {
        "id": "opencl-memory-ownership-trace",
        "title": "Follow the checked calculation",
        "file": "opencl_memory_ownership.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int alignmentBits=128,alignmentBytes=alignmentBits/8;for(int offset:{0,8,16,24})std::cout<<offset<<\": \"<<(offset%alignmentBytes==0?\"aligned\":\"reject\")<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "0: aligned\n8: reject\n16: aligned\n24: reject\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Host-pointer flags describe an allocation/access contract, not a guaranteed physical zero-copy path. Map completion grants the requested host access; unmap completion must precede conflicting device use."
          },
          {
            "label": "Change",
            "detail": "A device reports128-bit base-address alignment. Which byte offsets among0,8,16,24 satisfy it?"
          },
          {
            "label": "Reason",
            "detail": "128 bits is16 bytes, so0 and16 satisfy the alignment multiple. The property and sub-buffer rules must be interpreted for the selected device/context."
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
                "detail": "Host-pointer flags describe an allocation/access contract, not a guaranteed physical zero-copy path. Map completion grants the requested host access; unmap completion must precede conflicting device use."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A device reports128-bit base-address alignment. Which byte offsets among0,8,16,24 satisfy it?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "128 bits is16 bytes, so0 and16 satisfy the alignment multiple. The property and sub-buffer rules must be interpreted for the selected device/context."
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
    "id": "opencl-events-and-clock",
    "number": "4",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-10",
    "title": "OpenCL queues: explicit edges and measured intervals",
    "subtitle": "In-order/out-of-order, profiling, flush/finish and synchronization scopes",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-10 opencl-events-and-clock OpenCL queues: explicit edges and measured intervals In-order/out-of-order, profiling, flush/finish and synchronization scopes",
    "file": "opencl_events_and_clock.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){long queued=100,submit=130,start=200,end=260;std::cout<<\"submit_delay_ns=\"<<submit-queued<<\" queue_delay_ns=\"<<start-queued<<\" execution_ns=\"<<end-start<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Use event wait lists to express producer-consumer edges. In-order applies within a queue; cross-queue work needs explicit ordering. flush submits pending work, while finish waits for prior queue commands to complete.</p>",
    "understand": "<h3>Tickets between assembly lines</h3><p>An event is a completion ticket. A consumer on another assembly line waits for the producer ticket before using its output. The analogy stops at the clock: host time and device profiling time are not automatically one synchronized timeline. A queue can be submitted without being finished, and a nonblocking call can return before its host buffer is safe to reuse.</p><h3>In-order and out-of-order queues</h3><p>An in-order queue orders its commands, but independent queues have no implicit producer-consumer relationship. An out-of-order queue may execute independent commands in an allowed order when supported and requested. Express write→kernel→read edges explicitly rather than relying on the order of host function calls. Events in wait lists must satisfy context and API validity rules. Query queue capability before requesting out-of-order execution.</p><h3>Submission and completion</h3><p>clFlush requests submission of previously queued commands; it does not wait for completion. clFinish waits for previously queued commands in that queue. A wait on the final read event can be narrower than finishing every queue. For cross-queue progress, ensure producer work is submitted; the companion flushes the producer queue before a dependent consumer queue uses its event. Retain host buffers until associated nonblocking transfers complete.</p><h3>Profiling timestamps</h3><p>Create the queue with profiling enabled. After successful event completion, inspect queued, submit, start and end timestamps where available. start→end describes the command interval; queued→start includes scheduling/submission effects. The companion records actual nanosecond values and checks ordering within each event. Do not subtract an unrelated host epoch from a device timestamp or compare different devices as if their clocks were synchronized.</p><h3>Barriers, atomics and scopes</h3><p>An event orders commands; a work-group barrier coordinates work-items within that group. A local-memory fence does not synchronize arbitrary groups. Atomic operations protect specific accesses; memory order and scope control visibility and participants in supported language versions. Subgroup collectives require supported subgroup features and uniform participation under the operation contract. A portable1.2 baseline should not silently use later scoped atomics or subgroup assumptions.</p><h3>Reproduce and diagnose</h3><p>The companion uses separate profiling queues: copy input on one, execute on another waiting for the write event, then read waiting for the kernel. It validates all results and optionally repeats with out-of-order support when available. The existing gpu-handoff lesson remains intact. A missing edge can appear to work because an implementation serializes; a passing run without a required dependency does not establish correctness across devices or future scheduling.</p>",
    "deep": "<h3>Tickets between assembly lines</h3><p>An event is a completion ticket. A consumer on another assembly line waits for the producer ticket before using its output. The analogy stops at the clock: host time and device profiling time are not automatically one synchronized timeline. A queue can be submitted without being finished, and a nonblocking call can return before its host buffer is safe to reuse.</p><h3>In-order and out-of-order queues</h3><p>An in-order queue orders its commands, but independent queues have no implicit producer-consumer relationship. An out-of-order queue may execute independent commands in an allowed order when supported and requested. Express write→kernel→read edges explicitly rather than relying on the order of host function calls. Events in wait lists must satisfy context and API validity rules. Query queue capability before requesting out-of-order execution.</p><h3>Submission and completion</h3><p>clFlush requests submission of previously queued commands; it does not wait for completion. clFinish waits for previously queued commands in that queue. A wait on the final read event can be narrower than finishing every queue. For cross-queue progress, ensure producer work is submitted; the companion flushes the producer queue before a dependent consumer queue uses its event. Retain host buffers until associated nonblocking transfers complete.</p><h3>Profiling timestamps</h3><p>Create the queue with profiling enabled. After successful event completion, inspect queued, submit, start and end timestamps where available. start→end describes the command interval; queued→start includes scheduling/submission effects. The companion records actual nanosecond values and checks ordering within each event. Do not subtract an unrelated host epoch from a device timestamp or compare different devices as if their clocks were synchronized.</p><h3>Barriers, atomics and scopes</h3><p>An event orders commands; a work-group barrier coordinates work-items within that group. A local-memory fence does not synchronize arbitrary groups. Atomic operations protect specific accesses; memory order and scope control visibility and participants in supported language versions. Subgroup collectives require supported subgroup features and uniform participation under the operation contract. A portable1.2 baseline should not silently use later scoped atomics or subgroup assumptions.</p><h3>Reproduce and diagnose</h3><p>The companion uses separate profiling queues: copy input on one, execute on another waiting for the write event, then read waiting for the kernel. It validates all results and optionally repeats with out-of-order support when available. The existing gpu-handoff lesson remains intact. A missing edge can appear to work because an implementation serializes; a passing run without a required dependency does not establish correctness across devices or future scheduling.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-openapi/README.md\">Open the practical companion</a> for actual OpenCL/OpenGL companions and a target-only CUDA debugging specimen. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>An event has queued100, submit130, start200 and end260ns. Calculate execution duration and queued-to-start delay. Can this be directly subtracted from a host wall clock?</p><details><summary>Worked answer</summary><p>Execution is60ns; queued-to-start delay is100ns. These values describe this event clock; host correlation requires a supported timing relationship, not direct epoch subtraction.</p></details><h3>Run the installed API companions</h3><p><a href=\"native/gpu-openapi/kernels.cl\">OpenCL kernel source</a> · <a href=\"native/gpu-openapi/opencl_lab.py\">OpenCL host source</a> · <a href=\"native/gpu-openapi/README.md\">Build, compare and profile</a>. OpenCL and OpenGL run in their named local environments. CUDA debugging additionally requires a supported NVIDIA target. CPU/software-renderer results are labeled separately from physical GPU results.</p>",
    "prerequisites": [
      "gpu-handoff"
    ],
    "cards": [
      [
        "Does flush wait?",
        "No; finish or an appropriate event wait provides a completion boundary."
      ],
      [
        "Do two in-order queues order each other?",
        "No. Use explicit events for cross-queue dependencies."
      ],
      [
        "Can missing dependencies pass a test?",
        "Yes. Incidental serialization may hide the defect."
      ],
      [
        "An event has queued100, submit130, start200 and end260ns. Calculate execution duration and queued-to-start delay. Can this be directly subtracted from a host wall clock?",
        "Execution is60ns; queued-to-start delay is100ns. These values describe this event clock; host correlation requires a supported timing relationship, not direct epoch subtraction."
      ]
    ],
    "quiz": {
      "q": "Two in-order queues share a producer buffer. What orders the consumer?",
      "options": [
        "A valid event dependency from the producer",
        "The order of unrelated host enqueue calls alone",
        "The buffer name"
      ],
      "answer": 0,
      "why": "Queue-local order does not establish cross-queue data dependence."
    },
    "sources": [
      [
        "OpenCL queues/events",
        "https://registry.khronos.org/OpenCL/specs/unified/html/OpenCL_API.html"
      ],
      [
        "OpenCL memory consistency",
        "https://registry.khronos.org/OpenCL/specs/unified/html/OpenCL_C.html"
      ],
      [
        "PyOpenCL queue profiling",
        "https://documen.tician.de/pyopencl/runtime_queue.html"
      ]
    ],
    "scenarios": [
      {
        "id": "opencl-events-and-clock-trace",
        "title": "Follow the checked calculation",
        "file": "opencl_events_and_clock.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){long queued=100,submit=130,start=200,end=260;std::cout<<\"submit_delay_ns=\"<<submit-queued<<\" queue_delay_ns=\"<<start-queued<<\" execution_ns=\"<<end-start<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "submit_delay_ns=30 queue_delay_ns=100 execution_ns=60\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Use event wait lists to express producer-consumer edges. In-order applies within a queue; cross-queue work needs explicit ordering. flush submits pending work, while finish waits for prior queue commands to complete."
          },
          {
            "label": "Change",
            "detail": "An event has queued100, submit130, start200 and end260ns. Calculate execution duration and queued-to-start delay. Can this be directly subtracted from a host wall clock?"
          },
          {
            "label": "Reason",
            "detail": "Execution is60ns; queued-to-start delay is100ns. These values describe this event clock; host correlation requires a supported timing relationship, not direct epoch subtraction."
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
                "detail": "Use event wait lists to express producer-consumer edges. In-order applies within a queue; cross-queue work needs explicit ordering. flush submits pending work, while finish waits for prior queue commands to complete."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "An event has queued100, submit130, start200 and end260ns. Calculate execution duration and queued-to-start delay. Can this be directly subtracted from a host wall clock?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Execution is60ns; queued-to-start delay is100ns. These values describe this event clock; host correlation requires a supported timing relationship, not direct epoch subtraction."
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
    "id": "opencl-portable-optimization",
    "number": "5",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-11",
    "title": "OpenCL optimization with a correctness anchor",
    "subtitle": "Local-memory tiles, reductions, vectors, math options and binary caches",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-11 opencl-portable-optimization OpenCL optimization with a correctness anchor Local-memory tiles, reductions, vectors, math options and binary caches",
    "file": "opencl_portable_optimization.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int n=1003,local=64,groups=(n+local-1)/local;std::cout<<\"partials=\"<<groups<<\" last_valid=\"<<n-(groups-1)*local<<\" last_padding=\"<<groups*local-n<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Optimize a measured operation while retaining an independent reference. Local memory and vector types are tools, not guaranteed speedups. Cache binaries only with enough device/compiler identity to detect incompatibility.</p>",
    "understand": "<h3>A reusable tray</h3><p>A work-group tile resembles a tray shared by a crew: reuse can reduce trips, but loading the tray and coordinating the crew also cost time. On a CPU OpenCL implementation, local memory may not behave like a dedicated GPU scratchpad. A tiled kernel that wins on one GPU can lose on another device. Keep a simple correct implementation as the comparison anchor.</p><h3>A bounded tiled stencil</h3><p>kernels.cl implements a three-point stencil with a local tile and two halo values. Every work-item loads its tile contribution or zero, edge work-items load halos, all participate in the barrier, and only valid global IDs write output. The rounded final group must not read beyond n. The companion compares simple and tiled versions on an uneven1003-element input against independent NumPy neighbors, including zero-border behavior.</p><h3>Reduction and numerical order</h3><p>A local reduction needs an explicit work-group-size contract and enough local storage. This companion reduces fixed64-item tiles to partial sums, then checks their total against a CPU oracle. Partial final groups contribute neutral zeros. Float reduction order can differ; use a justified tolerance, avoid overflow and inspect error distribution. Device-wide synchronization is not obtained by adding a local barrier inside one kernel.</p><h3>Vector operations and images</h3><p>float4 can express vector work, but alignment, tails and implementation mapping determine whether it helps. vload/vstore have their own contracts; casting arbitrary misaligned pointers is not a portability strategy. Image filters depend on supported formats, sampling/addressing and coordinate conventions. Prefer exact small color/edge fixtures before comparing images visually. Do not confuse vector width with subgroup width or assume one vector maps to one physical instruction.</p><h3>Math and build options</h3><p>native math functions and fast-relaxed build options may change precision, special-value handling or algebraic transformations. Preserve the build options and compare error against the strict baseline on representative values, including near-zero and threshold cases. A benchmark with different accuracy contracts is not a fair replacement claim. The companion uses ordinary arithmetic and records its explicit CL1.2 option; it does not claim fast-math validation.</p><h3>Binary caches and cross-device portability</h3><p>A binary cache key should include source hash, build options, device/vendor identity, driver/compiler and relevant specialization parameters. Binaries are not generally transferable across devices or driver revisions. The companion extracts the selected implementation binary, rebuilds a program from it in the same environment and verifies output; this is same-environment reuse only. If a cached load/build fails, rebuild from trusted source and preserve the failure reason.</p><h3>Measure without folklore</h3><p>Capture kernel event durations separately from host enqueue/wait and transfers. Warm the implementation before repeated measurements and report spread rather than one minimum. CPU scheduling, JIT, cache and thermal state affect results. This batch records real event intervals but makes no cross-device speed ranking. A later target run must state the exact GPU, local size, memory path, input distribution and accuracy contract.</p>",
    "deep": "<h3>A reusable tray</h3><p>A work-group tile resembles a tray shared by a crew: reuse can reduce trips, but loading the tray and coordinating the crew also cost time. On a CPU OpenCL implementation, local memory may not behave like a dedicated GPU scratchpad. A tiled kernel that wins on one GPU can lose on another device. Keep a simple correct implementation as the comparison anchor.</p><h3>A bounded tiled stencil</h3><p>kernels.cl implements a three-point stencil with a local tile and two halo values. Every work-item loads its tile contribution or zero, edge work-items load halos, all participate in the barrier, and only valid global IDs write output. The rounded final group must not read beyond n. The companion compares simple and tiled versions on an uneven1003-element input against independent NumPy neighbors, including zero-border behavior.</p><h3>Reduction and numerical order</h3><p>A local reduction needs an explicit work-group-size contract and enough local storage. This companion reduces fixed64-item tiles to partial sums, then checks their total against a CPU oracle. Partial final groups contribute neutral zeros. Float reduction order can differ; use a justified tolerance, avoid overflow and inspect error distribution. Device-wide synchronization is not obtained by adding a local barrier inside one kernel.</p><h3>Vector operations and images</h3><p>float4 can express vector work, but alignment, tails and implementation mapping determine whether it helps. vload/vstore have their own contracts; casting arbitrary misaligned pointers is not a portability strategy. Image filters depend on supported formats, sampling/addressing and coordinate conventions. Prefer exact small color/edge fixtures before comparing images visually. Do not confuse vector width with subgroup width or assume one vector maps to one physical instruction.</p><h3>Math and build options</h3><p>native math functions and fast-relaxed build options may change precision, special-value handling or algebraic transformations. Preserve the build options and compare error against the strict baseline on representative values, including near-zero and threshold cases. A benchmark with different accuracy contracts is not a fair replacement claim. The companion uses ordinary arithmetic and records its explicit CL1.2 option; it does not claim fast-math validation.</p><h3>Binary caches and cross-device portability</h3><p>A binary cache key should include source hash, build options, device/vendor identity, driver/compiler and relevant specialization parameters. Binaries are not generally transferable across devices or driver revisions. The companion extracts the selected implementation binary, rebuilds a program from it in the same environment and verifies output; this is same-environment reuse only. If a cached load/build fails, rebuild from trusted source and preserve the failure reason.</p><h3>Measure without folklore</h3><p>Capture kernel event durations separately from host enqueue/wait and transfers. Warm the implementation before repeated measurements and report spread rather than one minimum. CPU scheduling, JIT, cache and thermal state affect results. This batch records real event intervals but makes no cross-device speed ranking. A later target run must state the exact GPU, local size, memory path, input distribution and accuracy contract.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-openapi/README.md\">Open the practical companion</a> for actual OpenCL/OpenGL companions and a target-only CUDA debugging specimen. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>For local size64 and n=1003, how many partial reduction outputs exist? How many valid items are in the last group?</p><details><summary>Worked answer</summary><p>ceil(1003/64)=16 partial outputs. Fifteen full groups cover960 values, leaving43 valid values and21 neutral padded values in the last group.</p></details><h3>Run the installed API companions</h3><p><a href=\"native/gpu-openapi/kernels.cl\">OpenCL kernel source</a> · <a href=\"native/gpu-openapi/opencl_lab.py\">OpenCL host source</a> · <a href=\"native/gpu-openapi/README.md\">Build, compare and profile</a>. OpenCL and OpenGL run in their named local environments. CUDA debugging additionally requires a supported NVIDIA target. CPU/software-renderer results are labeled separately from physical GPU results.</p>",
    "prerequisites": [
      "opencl-events-and-clock"
    ],
    "cards": [
      [
        "Is local memory always faster?",
        "No. Reuse, synchronization overhead and device implementation matter."
      ],
      [
        "Can a cached binary move to any OpenCL GPU?",
        "No. Validate the specific implementation/device/compiler compatibility."
      ],
      [
        "Why preserve strict math output?",
        "It anchors numerical comparison when optimization changes precision or transformations."
      ],
      [
        "For local size64 and n=1003, how many partial reduction outputs exist? How many valid items are in the last group?",
        "ceil(1003/64)=16 partial outputs. Fifteen full groups cover960 values, leaving43 valid values and21 neutral padded values in the last group."
      ]
    ],
    "quiz": {
      "q": "What makes a binary cache trustworthy for reuse?",
      "options": [
        "Only the file extension",
        "A compatible environment key and output validation",
        "Only the kernel function name"
      ],
      "answer": 1,
      "why": "Compilation outputs depend on source, options and implementation/device identity."
    },
    "sources": [
      [
        "OpenCL language/builtins",
        "https://registry.khronos.org/OpenCL/specs/unified/html/OpenCL_C.html"
      ],
      [
        "OpenCL programs and binaries",
        "https://registry.khronos.org/OpenCL/specs/unified/html/OpenCL_API.html"
      ],
      [
        "PoCL implementation",
        "https://portablecl.org/docs/html/using.html"
      ]
    ],
    "scenarios": [
      {
        "id": "opencl-portable-optimization-trace",
        "title": "Follow the checked calculation",
        "file": "opencl_portable_optimization.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int n=1003,local=64,groups=(n+local-1)/local;std::cout<<\"partials=\"<<groups<<\" last_valid=\"<<n-(groups-1)*local<<\" last_padding=\"<<groups*local-n<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "partials=16 last_valid=43 last_padding=21\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Optimize a measured operation while retaining an independent reference. Local memory and vector types are tools, not guaranteed speedups. Cache binaries only with enough device/compiler identity to detect incompatibility."
          },
          {
            "label": "Change",
            "detail": "For local size64 and n=1003, how many partial reduction outputs exist? How many valid items are in the last group?"
          },
          {
            "label": "Reason",
            "detail": "ceil(1003/64)=16 partial outputs. Fifteen full groups cover960 values, leaving43 valid values and21 neutral padded values in the last group."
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
                "detail": "Optimize a measured operation while retaining an independent reference. Local memory and vector types are tools, not guaranteed speedups. Cache binaries only with enough device/compiler identity to detect incompatibility."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "For local size64 and n=1003, how many partial reduction outputs exist? How many valid items are in the last group?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "ceil(1003/64)=16 partial outputs. Fifteen full groups cover960 values, leaving43 valid values and21 neutral padded values in the last group."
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
    "id": "opengl-state-to-pixels",
    "number": "6",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-12",
    "title": "OpenGL: from state and vertices to pixels",
    "subtitle": "Core context, VAO/VBO/EBO, shaders, uniforms and transforms",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-12 opengl-state-to-pixels OpenGL: from state and vertices to pixels Core context, VAO/VBO/EBO, shaders, uniforms and transforms",
    "file": "opengl_state_to_pixels.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double x=1,scale=2,translation=3;std::cout<<\"scale_then_translate=\"<<scale*x+translation<<\" translate_then_scale=\"<<scale*(x+translation)<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>A draw consumes current context state plus referenced objects. A VAO describes vertex fetch; a VBO stores bytes; an EBO stores indices. Shaders transform positions and produce fragments before framebuffer operations.</p>",
    "understand": "<h3>A stage with stored instructions</h3><p>Think of a draw as a stage performance: buffers hold props, a VAO tells performers where to find attributes, a program defines the transformation and the framebuffer receives the scene. The analogy does not imply objects contain all relevant state. Texture bindings, uniforms, viewport and other context state also affect output. A numeric object name is meaningful only within the relevant context/share-group rules.</p><h3>Core versus legacy and context ownership</h3><p>This lesson uses OpenGL3.3 core concepts and GLSL330, not immediate-mode glBegin or fixed-function matrices. Create a supported context and make it current on the calling thread before issuing operations. Context creation is platform-specific; the companion uses a headless EGL-backed context through ModernGL. Query vendor/renderer/version instead of assuming hardware acceleration. A software renderer still executes OpenGL but does not establish GPU throughput.</p><h3>Vertex and index data</h3><p>The VBO stores interleaved position and texture-coordinate floats. Attribute descriptions specify component count, type, normalization, stride and byte offset. In classic OpenGL, glVertexAttribPointer captures the relevant array-buffer association into VAO state; the element-buffer binding is also VAO state. The EBO chooses which vertices form each triangle. Releasing or reusing storage too early can invalidate the intended draw contract even when the integer handle looks plausible.</p><h3>Compile, link and bind deliberately</h3><p>Compile vertex/fragment shaders and preserve diagnostics, then link a program and inspect link failures. Attributes vary per vertex; uniforms are constant for the relevant draw but can change between draws. A sampler uniform selects a texture unit, not a texture object ID. An optimized-out uniform may not have a live location. The companion deliberately compiles a broken shader to retain a real diagnostic, then renders with a valid program.</p><h3>Transform chain</h3><p>Object coordinates become world, view and clip coordinates through the declared matrices. Perspective division converts clip xyz by clip w to normalized device coordinates; the viewport maps to window pixels. Clipping occurs in homogeneous coordinates before division. Matrix multiplication order matters: translate then scale differs from scale then translate. Data memory layout and mathematical convention are separate; use a tiny known point to verify both before loading a large model.</p><h3>Actual textured geometry fixture</h3><p>gl_lab.py creates a2×2 original RGBA texture, a VBO/EBO/VAO for an indexed quad, nearest filtering and a64×64 framebuffer. It draws with identity and translated transforms, reads pixels and checks expected quadrant colors and clear regions. A generated PNG shows actual rendered output; it is not an image-generation illustration. Renderer/version and shader diagnostics are recorded. Headless readback verifies this path, not a window system, phone layout or physical display.</p><h3>Debug a black image systematically</h3><p>Check context currentness, framebuffer/viewport, program/link status, vertex fetch, index count/type, transform/clip coordinates and texture-unit/sampler setup in that order. Reduce to one known colored primitive before restoring the full camera texture. Keep GL context/thread ownership separate from CUDA/OpenCL synchronization. Later GPUX-13–16 groups deepen texture/FBO/rendering/streaming/GLES/EGL details; this group establishes the draw path.</p>",
    "deep": "<h3>A stage with stored instructions</h3><p>Think of a draw as a stage performance: buffers hold props, a VAO tells performers where to find attributes, a program defines the transformation and the framebuffer receives the scene. The analogy does not imply objects contain all relevant state. Texture bindings, uniforms, viewport and other context state also affect output. A numeric object name is meaningful only within the relevant context/share-group rules.</p><h3>Core versus legacy and context ownership</h3><p>This lesson uses OpenGL3.3 core concepts and GLSL330, not immediate-mode glBegin or fixed-function matrices. Create a supported context and make it current on the calling thread before issuing operations. Context creation is platform-specific; the companion uses a headless EGL-backed context through ModernGL. Query vendor/renderer/version instead of assuming hardware acceleration. A software renderer still executes OpenGL but does not establish GPU throughput.</p><h3>Vertex and index data</h3><p>The VBO stores interleaved position and texture-coordinate floats. Attribute descriptions specify component count, type, normalization, stride and byte offset. In classic OpenGL, glVertexAttribPointer captures the relevant array-buffer association into VAO state; the element-buffer binding is also VAO state. The EBO chooses which vertices form each triangle. Releasing or reusing storage too early can invalidate the intended draw contract even when the integer handle looks plausible.</p><h3>Compile, link and bind deliberately</h3><p>Compile vertex/fragment shaders and preserve diagnostics, then link a program and inspect link failures. Attributes vary per vertex; uniforms are constant for the relevant draw but can change between draws. A sampler uniform selects a texture unit, not a texture object ID. An optimized-out uniform may not have a live location. The companion deliberately compiles a broken shader to retain a real diagnostic, then renders with a valid program.</p><h3>Transform chain</h3><p>Object coordinates become world, view and clip coordinates through the declared matrices. Perspective division converts clip xyz by clip w to normalized device coordinates; the viewport maps to window pixels. Clipping occurs in homogeneous coordinates before division. Matrix multiplication order matters: translate then scale differs from scale then translate. Data memory layout and mathematical convention are separate; use a tiny known point to verify both before loading a large model.</p><h3>Actual textured geometry fixture</h3><p>gl_lab.py creates a2×2 original RGBA texture, a VBO/EBO/VAO for an indexed quad, nearest filtering and a64×64 framebuffer. It draws with identity and translated transforms, reads pixels and checks expected quadrant colors and clear regions. A generated PNG shows actual rendered output; it is not an image-generation illustration. Renderer/version and shader diagnostics are recorded. Headless readback verifies this path, not a window system, phone layout or physical display.</p><h3>Debug a black image systematically</h3><p>Check context currentness, framebuffer/viewport, program/link status, vertex fetch, index count/type, transform/clip coordinates and texture-unit/sampler setup in that order. Reduce to one known colored primitive before restoring the full camera texture. Keep GL context/thread ownership separate from CUDA/OpenCL synchronization. Later GPUX-13–16 groups deepen texture/FBO/rendering/streaming/GLES/EGL details; this group establishes the draw path.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-openapi/README.md\">Open the practical companion</a> for actual OpenCL/OpenGL companions and a target-only CUDA debugging specimen. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>Point(1,0) is scaled by2 and then translated by(3,0). What x results? Reverse the order.</p><details><summary>Worked answer</summary><p>Scale then translate gives5. Translate then scale gives8. With column vectors, the rightmost matrix acts first; storage order alone does not settle the convention.</p></details><h3>Run the installed API companions</h3><p><a href=\"native/gpu-openapi/kernels.cl\">OpenCL kernel source</a> · <a href=\"native/gpu-openapi/opencl_lab.py\">OpenCL host source</a> · <a href=\"native/gpu-openapi/README.md\">Build, compare and profile</a>. OpenCL and OpenGL run in their named local environments. CUDA debugging additionally requires a supported NVIDIA target. CPU/software-renderer results are labeled separately from physical GPU results.</p><h3>Actual software-rendered fixture</h3><p>These small images are framebuffer readbacks from Mesa llvmpipe, not physical GPU measurements. Identity then translated draw:</p><img src=\"project/gpu-openapi/gl-identity.png\" alt=\"Identity textured quad: blue white above red green on black\" width=\"192\" height=\"192\" style=\"image-rendering:pixelated;max-width:100%;height:auto\"><img src=\"project/gpu-openapi/gl-translated.png\" alt=\"The same textured quad translated right\" width=\"192\" height=\"192\" style=\"image-rendering:pixelated;max-width:100%;height:auto\"><p><a href=\"native/gpu-openapi/gl_lab.py\">Open shader, vertex/index and rendering source</a></p>",
    "prerequisites": [
      "opencl-portable-optimization"
    ],
    "cards": [
      [
        "Does a VAO contain vertex bytes?",
        "No. It describes vertex-array state and references buffer storage."
      ],
      [
        "What does a sampler uniform identify?",
        "A texture unit whose bound texture/sampler supplies sampling state."
      ],
      [
        "Does headless OpenGL mean a physical GPU ran?",
        "No. Record the renderer; software implementations can execute the API."
      ],
      [
        "Point(1,0) is scaled by2 and then translated by(3,0). What x results? Reverse the order.",
        "Scale then translate gives5. Translate then scale gives8. With column vectors, the rightmost matrix acts first; storage order alone does not settle the convention."
      ]
    ],
    "quiz": {
      "q": "Which object describes how vertex attributes are fetched?",
      "options": [
        "Only the texture",
        "The framebuffer",
        "VAO"
      ],
      "answer": 2,
      "why": "The VAO holds vertex-array state; buffer objects hold the referenced bytes."
    },
    "sources": [
      [
        "OpenGL3.3 core specification",
        "https://registry.khronos.org/OpenGL/specs/gl/glspec33.core.pdf"
      ],
      [
        "ModernGL context/program API",
        "https://moderngl.readthedocs.io/en/stable/reference/context.html"
      ],
      [
        "GLSL specification",
        "https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.3.30.pdf"
      ]
    ],
    "scenarios": [
      {
        "id": "opengl-state-to-pixels-trace",
        "title": "Follow the checked calculation",
        "file": "opengl_state_to_pixels.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double x=1,scale=2,translation=3;std::cout<<\"scale_then_translate=\"<<scale*x+translation<<\" translate_then_scale=\"<<scale*(x+translation)<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "scale_then_translate=5 translate_then_scale=8\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A draw consumes current context state plus referenced objects. A VAO describes vertex fetch; a VBO stores bytes; an EBO stores indices. Shaders transform positions and produce fragments before framebuffer operations."
          },
          {
            "label": "Change",
            "detail": "Point(1,0) is scaled by2 and then translated by(3,0). What x results? Reverse the order."
          },
          {
            "label": "Reason",
            "detail": "Scale then translate gives5. Translate then scale gives8. With column vectors, the rightmost matrix acts first; storage order alone does not settle the convention."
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
                "detail": "A draw consumes current context state plus referenced objects. A VAO describes vertex fetch; a VBO stores bytes; an EBO stores indices. Shaders transform positions and produce fragments before framebuffer operations."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Point(1,0) is scaled by2 and then translated by(3,0). What x results? Reverse the order."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Scale then translate gives5. Translate then scale gives8. With column vectors, the rightmost matrix acts first; storage order alone does not settle the convention."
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
