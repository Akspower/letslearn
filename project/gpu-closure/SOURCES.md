# Primary references

Original explanations and examples. Desktop GL4.3 compute, GLES3.0/3.1 and Vulkan1.0 core are explicit teaching baselines; later features require queries and enablement.

## GPUX-13 — Pixels need a storage contract

- [OpenGL4.6 specification](https://registry.khronos.org/OpenGL/specs/gl/glspec46.core.pdf)
- [OpenGL reference pages](https://registry.khronos.org/OpenGL-Refpages/gl4/)
- [Khronos OpenGL wiki](https://wikis.khronos.org/opengl/Main_Page)

## GPUX-14 — Keep buffers moving without reusing them early

- [OpenGL4.6 specification](https://registry.khronos.org/OpenGL/specs/gl/glspec46.core.pdf)
- [OpenGL reference pages](https://registry.khronos.org/OpenGL-Refpages/gl4/)
- [Khronos OpenGL wiki](https://wikis.khronos.org/opengl/Main_Page)

## GPUX-15 — Port the contract, not just the shader text

- [OpenGL ES3.2 specification](https://registry.khronos.org/OpenGL/specs/es/3.2/es_spec_3.2.pdf)
- [GLSL ES3.20 specification](https://registry.khronos.org/OpenGL/specs/es/3.2/GLSL_ES_Specification_3.20.pdf)
- [Arm graphics development](https://developer.arm.com/graphics)

## GPUX-16 — Connect rendering to surfaces and camera buffers

- [EGL1.5 specification](https://registry.khronos.org/EGL/specs/eglspec.1.5.pdf)
- [DMA-BUF import contract](https://registry.khronos.org/EGL/extensions/EXT/EGL_EXT_image_dma_buf_import.txt)
- [DMA-BUF modifiers](https://registry.khronos.org/EGL/extensions/EXT/EGL_EXT_image_dma_buf_import_modifiers.txt)

## GPUX-17 — Make Vulkan ownership explicit

- [Vulkan specification](https://docs.vulkan.org/spec/latest/)
- [Vulkan Guide](https://docs.vulkan.org/guide/latest/)
- [Vulkan samples](https://github.com/KhronosGroup/Vulkan-Samples)

## GPUX-18 — Separate resource handles from memory

- [Vulkan specification](https://docs.vulkan.org/spec/latest/)
- [Vulkan Guide](https://docs.vulkan.org/guide/latest/)
- [Vulkan samples](https://github.com/KhronosGroup/Vulkan-Samples)

## GPUX-19 — Make shader and host agree byte for byte

- [Vulkan specification](https://docs.vulkan.org/spec/latest/)
- [Vulkan Guide](https://docs.vulkan.org/guide/latest/)
- [Vulkan samples](https://github.com/KhronosGroup/Vulkan-Samples)

## GPUX-20 — Describe the exact producer and consumer

- [Vulkan specification](https://docs.vulkan.org/spec/latest/)
- [Vulkan Guide](https://docs.vulkan.org/guide/latest/)
- [Vulkan samples](https://github.com/KhronosGroup/Vulkan-Samples)

## GPUX-21 — A frame slot is not a swapchain image

- [Vulkan specification](https://docs.vulkan.org/spec/latest/)
- [Vulkan Guide](https://docs.vulkan.org/guide/latest/)
- [Vulkan samples](https://github.com/KhronosGroup/Vulkan-Samples)
- [Presentation semaphore reuse](https://docs.vulkan.org/guide/latest/swapchain_semaphore_reuse.html)

## GPUX-22 — Tune a measured bottleneck

- [Vulkan specification](https://docs.vulkan.org/spec/latest/)
- [Vulkan Guide](https://docs.vulkan.org/guide/latest/)
- [Vulkan samples](https://github.com/KhronosGroup/Vulkan-Samples)

## GPUX-23 — Zero-copy needs four contracts

- [EGL1.5 specification](https://registry.khronos.org/EGL/specs/eglspec.1.5.pdf)
- [DMA-BUF import contract](https://registry.khronos.org/EGL/extensions/EXT/EGL_EXT_image_dma_buf_import.txt)
- [DMA-BUF modifiers](https://registry.khronos.org/EGL/extensions/EXT/EGL_EXT_image_dma_buf_import_modifiers.txt)
- [CUDA runtime graphics interop](https://docs.nvidia.com/cuda/cuda-runtime-api/group__CUDART__INTEROP.html)
- [Vulkan external memory](https://docs.vulkan.org/guide/latest/extensions/external.html)

## GPUX-24 — Scale useful work, not just device count

- [NERSC roofline performance model](https://docs.nersc.gov/tools/performance/roofline/)
- [OpenMP specification](https://www.openmp.org/specifications/)
- [MPI standards](https://www.mpi-forum.org/docs/)
- [CUDA best practices](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/)