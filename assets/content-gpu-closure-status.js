window.STUDIO_GPU_REVIEW.push(...[
  {
    "id": "GPUX-13",
    "title": "OpenGL images and framebuffers",
    "scope": "OpenGL textures/formats, samplers, filtering/mipmaps, pixel alignment, framebuffer attachments, depth/stencil/blending, sRGB, clipping/culling and offscreen render",
    "lessons": [
      "gl-images-and-framebuffers"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Texture/sampler/format/mipmap, pack/unpack stride, FBO/depth/stencil/blend, sRGB/clipping/culling taught with worked failures. Actual software GL row/readback/FBO/depth/blend checks; target camera formats unexecuted.",
    "change": "GPUX-13–24 teaching scope delivered with explicit execution boundaries",
    "next": "Teaching acceptance only. Actual software GL/ES and shader compilation are distinguished from unexecuted Vulkan device/WSI, external-memory and physical-GPU work. Release checks remain open.",
    "sources": [
      [
        "OpenGL4.6 specification",
        "https://registry.khronos.org/OpenGL/specs/gl/glspec46.core.pdf"
      ],
      [
        "OpenGL reference pages",
        "https://registry.khronos.org/OpenGL-Refpages/gl4/"
      ],
      [
        "Khronos OpenGL wiki",
        "https://wikis.khronos.org/opengl/Main_Page"
      ]
    ],
    "evidence": [
      "project/gpu-closure-fixtures.json",
      "project/gpu-closure-compiler-results.json",
      "project/gpu-closure/native-results.json",
      "native/gpu-closure/README.md",
      "native/gpu-closure/gl_lab.py",
      "native/gpu-closure/egl_es_lab.py",
      "native/gpu-closure/vulkan_compute.py",
      "tests/gpu-closure-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-14",
    "title": "OpenGL streaming and compute",
    "scope": "OpenGL buffer updates, mapping/PBOs, sync objects, readback stalls, multiple contexts, thread affinity, compute shaders/SSBOs where supported",
    "lessons": [
      "gl-streaming-and-compute"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Buffer updates/orphan/map/persistent-map prerequisites, PBO rings/fences, context/thread ownership, compute/SSBO and consumer barriers. Actual software GL PBO, orphan/update and two compute stages checked. Persistent maps/multiple contexts/physical async timing remain target work.",
    "change": "GPUX-13–24 teaching scope delivered with explicit execution boundaries",
    "next": "Teaching acceptance only. Actual software GL/ES and shader compilation are distinguished from unexecuted Vulkan device/WSI, external-memory and physical-GPU work. Release checks remain open.",
    "sources": [
      [
        "OpenGL4.6 specification",
        "https://registry.khronos.org/OpenGL/specs/gl/glspec46.core.pdf"
      ],
      [
        "OpenGL reference pages",
        "https://registry.khronos.org/OpenGL-Refpages/gl4/"
      ],
      [
        "Khronos OpenGL wiki",
        "https://wikis.khronos.org/opengl/Main_Page"
      ]
    ],
    "evidence": [
      "project/gpu-closure-fixtures.json",
      "project/gpu-closure-compiler-results.json",
      "project/gpu-closure/native-results.json",
      "native/gpu-closure/README.md",
      "native/gpu-closure/gl_lab.py",
      "native/gpu-closure/egl_es_lab.py",
      "native/gpu-closure/vulkan_compute.py",
      "tests/gpu-closure-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-15",
    "title": "OpenGL ES and mobile GPUs",
    "scope": "GLES versions/features, GLSL ES precision/qualifiers, extension queries, mobile/tile-based rendering considerations, texture formats, compute support where available",
    "lessons": [
      "gles-mobile-contracts"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "ES versions, precision qualifiers/query, mobile tile traffic, format/extension and compute negotiation taught. Actual ES3.2 software context, ES300 shader compilation and precision/pixel checks; no mobile hardware/performance claim.",
    "change": "GPUX-13–24 teaching scope delivered with explicit execution boundaries",
    "next": "Teaching acceptance only. Actual software GL/ES and shader compilation are distinguished from unexecuted Vulkan device/WSI, external-memory and physical-GPU work. Release checks remain open.",
    "sources": [
      [
        "OpenGL ES3.2 specification",
        "https://registry.khronos.org/OpenGL/specs/es/3.2/es_spec_3.2.pdf"
      ],
      [
        "GLSL ES3.20 specification",
        "https://registry.khronos.org/OpenGL/specs/es/3.2/GLSL_ES_Specification_3.20.pdf"
      ],
      [
        "Arm graphics development",
        "https://developer.arm.com/graphics"
      ]
    ],
    "evidence": [
      "project/gpu-closure-fixtures.json",
      "project/gpu-closure-compiler-results.json",
      "project/gpu-closure/native-results.json",
      "native/gpu-closure/README.md",
      "native/gpu-closure/gl_lab.py",
      "native/gpu-closure/egl_es_lab.py",
      "native/gpu-closure/vulkan_compute.py",
      "tests/gpu-closure-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-16",
    "title": "EGL and display interoperability",
    "scope": "EGL displays/configs/contexts/surfaces, window/pbuffer/surfaceless capability, EGLImage, fence sync, DMA-BUF import attributes/modifiers and supported interop",
    "lessons": [
      "egl-images-and-ownership"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "EGL display/config/context/window/pbuffer/surfaceless, EGLImage/DMA-BUF format/modifier/planes and fence/FD lifetimes taught. Actual EGL pbuffer/context; portable NV12 span model. Image/DMA-BUF/native-fence imports target-only.",
    "change": "GPUX-13–24 teaching scope delivered with explicit execution boundaries",
    "next": "Teaching acceptance only. Actual software GL/ES and shader compilation are distinguished from unexecuted Vulkan device/WSI, external-memory and physical-GPU work. Release checks remain open.",
    "sources": [
      [
        "EGL1.5 specification",
        "https://registry.khronos.org/EGL/specs/eglspec.1.5.pdf"
      ],
      [
        "DMA-BUF import contract",
        "https://registry.khronos.org/EGL/extensions/EXT/EGL_EXT_image_dma_buf_import.txt"
      ],
      [
        "DMA-BUF modifiers",
        "https://registry.khronos.org/EGL/extensions/EXT/EGL_EXT_image_dma_buf_import_modifiers.txt"
      ]
    ],
    "evidence": [
      "project/gpu-closure-fixtures.json",
      "project/gpu-closure-compiler-results.json",
      "project/gpu-closure/native-results.json",
      "native/gpu-closure/README.md",
      "native/gpu-closure/gl_lab.py",
      "native/gpu-closure/egl_es_lab.py",
      "native/gpu-closure/vulkan_compute.py",
      "tests/gpu-closure-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-17",
    "title": "Vulkan devices and commands",
    "scope": "Vulkan instance/devices, queues/families, extensions/features, validation layers, object lifetime, command pools/buffers and submission",
    "lessons": [
      "vulkan-device-and-command-contract"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Vulkan instance/device/capabilities, queue families, command pools/buffers, host synchronization and object lifetime taught. Portable compatibility/state checks and full compute companion supplied; actual Vulkan instance failed with incompatible driver, no device validation claim.",
    "change": "GPUX-13–24 teaching scope delivered with explicit execution boundaries",
    "next": "Teaching acceptance only. Actual software GL/ES and shader compilation are distinguished from unexecuted Vulkan device/WSI, external-memory and physical-GPU work. Release checks remain open.",
    "sources": [
      [
        "Vulkan specification",
        "https://docs.vulkan.org/spec/latest/"
      ],
      [
        "Vulkan Guide",
        "https://docs.vulkan.org/guide/latest/"
      ],
      [
        "Vulkan samples",
        "https://github.com/KhronosGroup/Vulkan-Samples"
      ]
    ],
    "evidence": [
      "project/gpu-closure-fixtures.json",
      "project/gpu-closure-compiler-results.json",
      "project/gpu-closure/native-results.json",
      "native/gpu-closure/README.md",
      "native/gpu-closure/gl_lab.py",
      "native/gpu-closure/egl_es_lab.py",
      "native/gpu-closure/vulkan_compute.py",
      "tests/gpu-closure-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-18",
    "title": "Vulkan memory and images",
    "scope": "Vulkan memory heaps/types, host-visible/coherent/device-local, buffers/images, requirements, binding/suballocation, staging, mapping, flush/invalidate, tiling and layouts",
    "lessons": [
      "vulkan-memory-and-image-contract"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Heaps/types/requirements/binding/suballocation, staging/map/coherency/atom flush/invalidate and image tiling/layout taught. Portable alignment/range exercises; coherent compute companion source-reviewed. Vulkan device-memory execution unavailable.",
    "change": "GPUX-13–24 teaching scope delivered with explicit execution boundaries",
    "next": "Teaching acceptance only. Actual software GL/ES and shader compilation are distinguished from unexecuted Vulkan device/WSI, external-memory and physical-GPU work. Release checks remain open.",
    "sources": [
      [
        "Vulkan specification",
        "https://docs.vulkan.org/spec/latest/"
      ],
      [
        "Vulkan Guide",
        "https://docs.vulkan.org/guide/latest/"
      ],
      [
        "Vulkan samples",
        "https://github.com/KhronosGroup/Vulkan-Samples"
      ]
    ],
    "evidence": [
      "project/gpu-closure-fixtures.json",
      "project/gpu-closure-compiler-results.json",
      "project/gpu-closure/native-results.json",
      "native/gpu-closure/README.md",
      "native/gpu-closure/gl_lab.py",
      "native/gpu-closure/egl_es_lab.py",
      "native/gpu-closure/vulkan_compute.py",
      "tests/gpu-closure-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-19",
    "title": "Vulkan shaders and pipelines",
    "scope": "Vulkan shader/SPIR-V workflow, descriptor sets/layouts, push constants, specialization constants, graphics/compute pipelines, render passes/dynamic rendering where supported",
    "lessons": [
      "vulkan-shaders-and-bindings"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "SPIR-V/interface/descriptor layouts, push/specialization constants, pipeline/render-pass/dynamic-rendering distinctions taught. Actual shaderc successful compilation and intentional invalid diagnostic. Pipeline/descriptor target validation unavailable.",
    "change": "GPUX-13–24 teaching scope delivered with explicit execution boundaries",
    "next": "Teaching acceptance only. Actual software GL/ES and shader compilation are distinguished from unexecuted Vulkan device/WSI, external-memory and physical-GPU work. Release checks remain open.",
    "sources": [
      [
        "Vulkan specification",
        "https://docs.vulkan.org/spec/latest/"
      ],
      [
        "Vulkan Guide",
        "https://docs.vulkan.org/guide/latest/"
      ],
      [
        "Vulkan samples",
        "https://github.com/KhronosGroup/Vulkan-Samples"
      ]
    ],
    "evidence": [
      "project/gpu-closure-fixtures.json",
      "project/gpu-closure-compiler-results.json",
      "project/gpu-closure/native-results.json",
      "native/gpu-closure/README.md",
      "native/gpu-closure/gl_lab.py",
      "native/gpu-closure/egl_es_lab.py",
      "native/gpu-closure/vulkan_compute.py",
      "tests/gpu-closure-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-20",
    "title": "Vulkan synchronization",
    "scope": "Vulkan execution versus memory dependencies, stages/access masks, barriers, image transitions, events, binary/timeline semaphores, fences and queue-family ownership",
    "lessons": [
      "vulkan-dependencies-and-visibility"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Execution versus memory dependency, precise stage/access, buffer/image barriers, binary/timeline/fences/events and queue-family transfer taught. Portable hazard checks and actual GL write/read analogue; Vulkan validation/dispatch unexecuted.",
    "change": "GPUX-13–24 teaching scope delivered with explicit execution boundaries",
    "next": "Teaching acceptance only. Actual software GL/ES and shader compilation are distinguished from unexecuted Vulkan device/WSI, external-memory and physical-GPU work. Release checks remain open.",
    "sources": [
      [
        "Vulkan specification",
        "https://docs.vulkan.org/spec/latest/"
      ],
      [
        "Vulkan Guide",
        "https://docs.vulkan.org/guide/latest/"
      ],
      [
        "Vulkan samples",
        "https://github.com/KhronosGroup/Vulkan-Samples"
      ]
    ],
    "evidence": [
      "project/gpu-closure-fixtures.json",
      "project/gpu-closure-compiler-results.json",
      "project/gpu-closure/native-results.json",
      "native/gpu-closure/README.md",
      "native/gpu-closure/gl_lab.py",
      "native/gpu-closure/egl_es_lab.py",
      "native/gpu-closure/vulkan_compute.py",
      "tests/gpu-closure-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-21",
    "title": "Vulkan presentation and timing",
    "scope": "Vulkan swapchain/acquire/present, frames in flight, resize/recreation, offscreen processing, compute-to-render and timestamp queries",
    "lessons": [
      "vulkan-frames-and-presentation"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Acquire/present, distinct frame/image identities, presentation-semaphore reuse, resize/minimize/fence failure paths, offscreen and timestamps taught. Host state/wrap model tested. Window/swapchain/presentation target run unexecuted.",
    "change": "GPUX-13–24 teaching scope delivered with explicit execution boundaries",
    "next": "Teaching acceptance only. Actual software GL/ES and shader compilation are distinguished from unexecuted Vulkan device/WSI, external-memory and physical-GPU work. Release checks remain open.",
    "sources": [
      [
        "Vulkan specification",
        "https://docs.vulkan.org/spec/latest/"
      ],
      [
        "Vulkan Guide",
        "https://docs.vulkan.org/guide/latest/"
      ],
      [
        "Vulkan samples",
        "https://github.com/KhronosGroup/Vulkan-Samples"
      ],
      [
        "Presentation semaphore reuse",
        "https://docs.vulkan.org/guide/latest/swapchain_semaphore_reuse.html"
      ]
    ],
    "evidence": [
      "project/gpu-closure-fixtures.json",
      "project/gpu-closure-compiler-results.json",
      "project/gpu-closure/native-results.json",
      "native/gpu-closure/README.md",
      "native/gpu-closure/gl_lab.py",
      "native/gpu-closure/egl_es_lab.py",
      "native/gpu-closure/vulkan_compute.py",
      "tests/gpu-closure-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-22",
    "title": "Vulkan performance and portability",
    "scope": "Vulkan pipeline caches, allocation/descriptor strategy, command reuse, synchronization tuning, portability and feature negotiation",
    "lessons": [
      "vulkan-performance-and-portability"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Pipeline cache/setup, allocation/descriptor/command reuse, synchronization tuning, capability fallbacks and controlled benchmarking taught. Amortization and sample statistics verified. No Vulkan performance result claimed.",
    "change": "GPUX-13–24 teaching scope delivered with explicit execution boundaries",
    "next": "Teaching acceptance only. Actual software GL/ES and shader compilation are distinguished from unexecuted Vulkan device/WSI, external-memory and physical-GPU work. Release checks remain open.",
    "sources": [
      [
        "Vulkan specification",
        "https://docs.vulkan.org/spec/latest/"
      ],
      [
        "Vulkan Guide",
        "https://docs.vulkan.org/guide/latest/"
      ],
      [
        "Vulkan samples",
        "https://github.com/KhronosGroup/Vulkan-Samples"
      ]
    ],
    "evidence": [
      "project/gpu-closure-fixtures.json",
      "project/gpu-closure-compiler-results.json",
      "project/gpu-closure/native-results.json",
      "native/gpu-closure/README.md",
      "native/gpu-closure/gl_lab.py",
      "native/gpu-closure/egl_es_lab.py",
      "native/gpu-closure/vulkan_compute.py",
      "tests/gpu-closure-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-23",
    "title": "Cross-API memory and completion",
    "scope": "Cross-API external memory/semaphores, DMA-BUF/EGL/CUDA/OpenCL/graphics interoperability, format/modifier agreement, ownership and completion",
    "lessons": [
      "cross-api-memory-and-fences"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Four interop contracts: capability/identity, format/layout, ownership/lifetime and completion. EGL/CUDA/OpenCL/Vulkan route distinctions, FD semantics and traffic/fallback worksheet supplied. Portable contract/traffic checks; physical cross-API sharing unexecuted.",
    "change": "GPUX-13–24 teaching scope delivered with explicit execution boundaries",
    "next": "Teaching acceptance only. Actual software GL/ES and shader compilation are distinguished from unexecuted Vulkan device/WSI, external-memory and physical-GPU work. Release checks remain open.",
    "sources": [
      [
        "EGL1.5 specification",
        "https://registry.khronos.org/EGL/specs/eglspec.1.5.pdf"
      ],
      [
        "DMA-BUF import contract",
        "https://registry.khronos.org/EGL/extensions/EXT/EGL_EXT_image_dma_buf_import.txt"
      ],
      [
        "DMA-BUF modifiers",
        "https://registry.khronos.org/EGL/extensions/EXT/EGL_EXT_image_dma_buf_import_modifiers.txt"
      ],
      [
        "CUDA runtime graphics interop",
        "https://docs.nvidia.com/cuda/cuda-runtime-api/group__CUDART__INTEROP.html"
      ],
      [
        "Vulkan external memory",
        "https://docs.vulkan.org/guide/latest/extensions/external.html"
      ]
    ],
    "evidence": [
      "project/gpu-closure-fixtures.json",
      "project/gpu-closure-compiler-results.json",
      "project/gpu-closure/native-results.json",
      "native/gpu-closure/README.md",
      "native/gpu-closure/gl_lab.py",
      "native/gpu-closure/egl_es_lab.py",
      "native/gpu-closure/vulkan_compute.py",
      "tests/gpu-closure-labs.test.cjs"
    ]
  },
  {
    "id": "GPUX-24",
    "title": "HPC scaling and efficiency",
    "scope": "HPC arithmetic intensity, Amdahl/Gustafson, roofline, cache/NUMA, vectorization, batching, multi-GPU/distributed context and power efficiency",
    "lessons": [
      "hpc-scaling-and-efficiency"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Roofline, Amdahl/Gustafson, cache/NUMA/vectorization, batching/distributed/collective topology and energy taught. Formula/boundary checks and checksum-protected actual Python CPU benchmark. No physical GPU/NUMA/distributed/power measurements.",
    "change": "GPUX-13–24 teaching scope delivered with explicit execution boundaries",
    "next": "Teaching acceptance only. Actual software GL/ES and shader compilation are distinguished from unexecuted Vulkan device/WSI, external-memory and physical-GPU work. Release checks remain open.",
    "sources": [
      [
        "NERSC roofline performance model",
        "https://docs.nersc.gov/tools/performance/roofline/"
      ],
      [
        "OpenMP specification",
        "https://www.openmp.org/specifications/"
      ],
      [
        "MPI standards",
        "https://www.mpi-forum.org/docs/"
      ],
      [
        "CUDA best practices",
        "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/"
      ]
    ],
    "evidence": [
      "project/gpu-closure-fixtures.json",
      "project/gpu-closure-compiler-results.json",
      "project/gpu-closure/native-results.json",
      "native/gpu-closure/README.md",
      "native/gpu-closure/gl_lab.py",
      "native/gpu-closure/egl_es_lab.py",
      "native/gpu-closure/vulkan_compute.py",
      "tests/gpu-closure-labs.test.cjs"
    ]
  }
]);
