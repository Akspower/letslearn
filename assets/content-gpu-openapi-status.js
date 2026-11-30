window.STUDIO_GPU_REVIEW.push(...[
  {
    "id": "GPUX-07",
    "title": "CUDA compilation and profiling",
    "scope": "CUDA compilation/PTX/SASS, register/resource reports, CUDA-GDB, Compute Sanitizer modes, Nsight Systems/Compute and profiling perturbation",
    "lessons": [
      "cuda-toolchain-evidence"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "NVCC host/device/PTX/SASS, resource reports/spills, CUDA-GDB, sanitizer modes and Nsight system/kernel profiling with perturbation/measurement limits. CPU boundary oracle and real target CUDA defect/fix source supplied. NVIDIA compilation/debug/profile unexecuted.",
    "change": "GPU groups7–12 teaching delivered with actual CPU OpenCL/software OpenGL evidence",
    "next": "Physical GPU and NVIDIA tool validation remain separate. OpenCL CPU/software rendering demonstrate the named API implementation, not target performance or driver portability. No release acceptance implied.",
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
    "evidence": [
      "project/gpu-openapi-fixtures.json",
      "project/gpu-openapi-compiler-results.json",
      "project/gpu-openapi/native-results.json",
      "native/gpu-openapi/README.md",
      "native/gpu-openapi/opencl_lab.py",
      "native/gpu-openapi/gl_lab.py",
      "native/gpu-openapi/cuda_fault.cu",
      "tests/openapi-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-08",
    "title": "OpenCL devices and kernels",
    "scope": "OpenCL discovery/capabilities, platforms/devices, contexts, queues, source/IL programs, build logs, kernels/arguments, NDRange and local/global sizes",
    "lessons": [
      "opencl-discovery-to-kernel"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "OpenCL loader/ICD/platform/device/context/queue, versions/capabilities, source/IL/build logs, arguments/lifetimes and NDRange. Actual PoCL CPU program build, deliberate build failure log and uneven affine output verified.",
    "change": "GPU groups7–12 teaching delivered with actual CPU OpenCL/software OpenGL evidence",
    "next": "Physical GPU and NVIDIA tool validation remain separate. OpenCL CPU/software rendering demonstrate the named API implementation, not target performance or driver portability. No release acceptance implied.",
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
    "evidence": [
      "project/gpu-openapi-fixtures.json",
      "project/gpu-openapi-compiler-results.json",
      "project/gpu-openapi/native-results.json",
      "native/gpu-openapi/README.md",
      "native/gpu-openapi/opencl_lab.py",
      "native/gpu-openapi/gl_lab.py",
      "native/gpu-openapi/cuda_fault.cu",
      "tests/openapi-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-09",
    "title": "OpenCL buffers and sharing",
    "scope": "OpenCL address spaces, buffers/images/samplers, transfers/map-unmap, reference counts/lifetimes, alignment, host allocation flags and supported SVM capabilities",
    "lessons": [
      "opencl-memory-ownership"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "OpenCL address spaces, buffers/images/samplers, host flags, mapping/unmap/lifetimes/alignment and SVM negotiation. Actual map-edit-unmap dependency, COPY_HOST_PTR initialization and queried image format/sampling verified on PoCL CPU. No physical zero-copy or SVM claim.",
    "change": "GPU groups7–12 teaching delivered with actual CPU OpenCL/software OpenGL evidence",
    "next": "Physical GPU and NVIDIA tool validation remain separate. OpenCL CPU/software rendering demonstrate the named API implementation, not target performance or driver portability. No release acceptance implied.",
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
    "evidence": [
      "project/gpu-openapi-fixtures.json",
      "project/gpu-openapi-compiler-results.json",
      "project/gpu-openapi/native-results.json",
      "native/gpu-openapi/README.md",
      "native/gpu-openapi/opencl_lab.py",
      "native/gpu-openapi/gl_lab.py",
      "native/gpu-openapi/cuda_fault.cu",
      "tests/openapi-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-10",
    "title": "OpenCL queues and synchronization",
    "scope": "OpenCL in-order/out-of-order queues, event wait lists, profiling, flush/finish, barriers, atomics, memory scopes, subgroups and version-dependent features",
    "lessons": [
      "gpu-handoff",
      "opencl-events-and-clock"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "In-order/out-of-order/cross-queue dependencies, events/profiling/flush/finish, barriers/atomics/scopes/subgroups. Actual cross-queue chain and timestamps plus supported out-of-order path verified; old gpu-handoff retained. Later atomics/subgroups remain source-grounded capability discussion.",
    "change": "GPU groups7–12 teaching delivered with actual CPU OpenCL/software OpenGL evidence",
    "next": "Physical GPU and NVIDIA tool validation remain separate. OpenCL CPU/software rendering demonstrate the named API implementation, not target performance or driver portability. No release acceptance implied.",
    "sources": [
      [
        "NVIDIA: asynchronous execution",
        "https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html"
      ],
      [
        "Khronos: clFlush",
        "https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/clFlush.html"
      ],
      [
        "Khronos: clFinish",
        "https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/clFinish.html"
      ],
      [
        "Khronos: buffer mapping",
        "https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/clEnqueueMapBuffer.html"
      ],
      [
        "Khronos: buffer unmapping",
        "https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/clEnqueueUnmapMemObject.html"
      ],
      [
        "Khronos: OpenCL C memory model and synchronization",
        "https://registry.khronos.org/OpenCL/specs/unified/html/OpenCL_C.html"
      ],
      [
        "Khronos: event profiling",
        "https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/clGetEventProfilingInfo.html"
      ],
      [
        "Khronos: OpenGL memory barrier",
        "https://registry.khronos.org/OpenGL-Refpages/gl4/html/glMemoryBarrier.xhtml"
      ],
      [
        "Khronos: OpenGL fence sync",
        "https://registry.khronos.org/OpenGL-Refpages/gl4/html/glFenceSync.xhtml"
      ],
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
    "evidence": [
      "project/gpu-openapi-fixtures.json",
      "project/gpu-openapi-compiler-results.json",
      "project/gpu-openapi/native-results.json",
      "native/gpu-openapi/README.md",
      "native/gpu-openapi/opencl_lab.py",
      "native/gpu-openapi/gl_lab.py",
      "native/gpu-openapi/cuda_fault.cu",
      "tests/openapi-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-11",
    "title": "OpenCL optimization and portability",
    "scope": "OpenCL local-memory tiling, vector operations, image filters/reduction, native-math accuracy, build options, binary caches and cross-device portability",
    "lessons": [
      "opencl-portable-optimization"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Local tiling/halo/reduction/vector/image/math-option/binary-cache and portability mechanisms. Actual simple/tiled stencil and reduction match CPU references; actual same-device binary reload succeeds. Single event intervals do not rank GPU performance; fast math/cross-device portability unexecuted.",
    "change": "GPU groups7–12 teaching delivered with actual CPU OpenCL/software OpenGL evidence",
    "next": "Physical GPU and NVIDIA tool validation remain separate. OpenCL CPU/software rendering demonstrate the named API implementation, not target performance or driver portability. No release acceptance implied.",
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
    "evidence": [
      "project/gpu-openapi-fixtures.json",
      "project/gpu-openapi-compiler-results.json",
      "project/gpu-openapi/native-results.json",
      "native/gpu-openapi/README.md",
      "native/gpu-openapi/opencl_lab.py",
      "native/gpu-openapi/gl_lab.py",
      "native/gpu-openapi/cuda_fault.cu",
      "tests/openapi-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-12",
    "title": "OpenGL state and drawing",
    "scope": "OpenGL context/state, core versus legacy concepts, object lifetime, VAO/VBO/EBO, attributes/uniforms, shaders/linking, drawing and coordinate spaces",
    "lessons": [
      "opengl-state-to-pixels"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "OpenGL core context/state/lifetimes, VAO/VBO/EBO attributes/uniforms, shader/link diagnostics, indexed textured drawing and coordinate transforms. Actual Mesa llvmpipe EGL-headless shader rejection, texture draw, identity/translation and framebuffer pixel checks. No hardware GPU/window/display claim.",
    "change": "GPU groups7–12 teaching delivered with actual CPU OpenCL/software OpenGL evidence",
    "next": "Physical GPU and NVIDIA tool validation remain separate. OpenCL CPU/software rendering demonstrate the named API implementation, not target performance or driver portability. No release acceptance implied.",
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
    "evidence": [
      "project/gpu-openapi-fixtures.json",
      "project/gpu-openapi-compiler-results.json",
      "project/gpu-openapi/native-results.json",
      "native/gpu-openapi/README.md",
      "native/gpu-openapi/opencl_lab.py",
      "native/gpu-openapi/gl_lab.py",
      "native/gpu-openapi/cuda_fault.cu",
      "tests/openapi-labs.test.cjs"
    ]
  }
]);
