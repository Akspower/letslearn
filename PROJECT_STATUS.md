# Fieldwork Engineering Studio — internal status

**Networks & protocols is complete at 14/14.** All 14 subjects have completed their planned teaching scope. The website has 278 published lessons and 234/234 accepted topic groups.

The internal checklist stands at 957/968 (98.9%). Curriculum 936/936, working features 16/20, final validation 5/12.

Begin with F17, native project profiles. Continue with F18 explanatory media and transcripts, F19 glossary and bookmarks, and F20 prerequisite connections. As evidence becomes available, close the outstanding release checks. Keep learner progress and project completion separate.

| Subject | Lessons | Accepted / planned | Remaining |
| --- | --- | --- | --- |
| C++ & algorithms | 40 | 34/34 | 0 |
| Linux & architecture | 21 | 21/21 | 0 |
| Engineering mathematics | 6 | 6/6 | 0 |
| Cameras, sensors & ISP | 15 | 14/14 | 0 |
| Computer vision & perception | 13 | 13/13 | 0 |
| AI & deep learning | 70 | 36/36 | 0 |
| GPU computing & graphics | 26 | 24/24 | 0 |
| Embedded boards | 6 | 6/6 | 0 |
| ROS & simulation | 7 | 7/7 | 0 |
| Networks & protocols | 14 | 14/14 | 0 |
| Video & GStreamer | 10 | 10/10 | 0 |
| Testing & validation | 19 | 19/19 | 0 |
| Tools, Python & data | 26 | 26/26 | 0 |
| System design | 5 | 4/4 | 0 |

[Network practical evidence](project/networks-foundations/AUDIT.md) · [Whole-site verification](project/site-review/AUDIT.md) · [Antigravity handover](ANTIGRAVITY_START_HERE.md)

## Stable scope ledger

| ID | Subject | Scope | Lessons | Accepted gates |
| --- | --- | --- | --- | --- |
| CPP-01 | cpp | Source, translation units, preprocessing, compiling, assembling, linking, loading | build-boundary | 4/4 |
| CPP-02 | cpp | Binary/hex, signedness, promotions, conversions, overflow, bit operations | sensor-bits | 4/4 |
| CPP-03 | cpp | Fundamental types, qualifiers, initialization, narrowing, auto, decltype | initialization-types | 4/4 |
| CPP-04 | cpp | Scope, names, linkage, storage duration and lifetime | lifetime | 4/4 |
| CPP-05 | cpp | Pointers, references, arrays, decay, spans and const combinations | buffer-layout | 4/4 |
| CPP-06 | cpp | Expressions, sequencing, evaluation order and value categories | value-categories | 4/4 |
| CPP-07 | cpp | Functions, overload resolution, conversions, defaults and lambdas | function-choices | 4/4 |
| CPP-08 | cpp | Classes, access, invariants, construction, delegation and destruction | member-construction | 4/4 |
| CPP-09 | cpp | Copy/move operations, rule of zero/five, elision and noexcept | copy-move | 4/4 |
| CPP-10 | cpp | RAII, unique/shared/weak ownership, custom deleters and cycles | ownership, ownership-handles | 4/4 |
| CPP-11 | cpp | Allocation, alignment, object representation, padding and pools | aligned-lifetime | 4/4 |
| CPP-12 | cpp | Inheritance, overriding/hiding, dynamic dispatch and slicing | dispatch | 4/4 |
| CPP-13 | cpp | Virtual destruction, pure virtual functions, abstract types and constructor dispatch | construction | 4/4 |
| CPP-14 | cpp | Multiple/virtual inheritance, casts, RTTI and typical ABI structures | multiple-inheritance | 4/4 |
| CPP-15 | cpp | Error handling, exceptions, stack unwinding and guarantees | validate-commit | 4/4 |
| CPP-16 | cpp | Templates, deduction, specialization, dependent names and instantiation | template-forward | 4/4 |
| CPP-17 | cpp | SFINAE, constraints/concepts, traits, constexpr and consteval | constexpr-traits | 4/4 |
| CPP-18 | cpp | Vector/string/deque/list/associative containers and invalidation | vector-lifetime | 4/4 |
| CPP-19 | cpp | Iterators, algorithms, comparators, ranges and views | iterator-erase | 4/4 |
| CPP-20 | cpp | Optional, variant, expected, span, string_view, chrono and utility types | optional-view | 4/4 |
| CPP-21 | cpp | Threads, jthread, cancellation, mutexes, condition variables and deadlock | queue-shutdown | 4/4 |
| CPP-22 | cpp | Atomics, happens-before, acquire/release, relaxed order and fences | atomic-publication | 4/4 |
| CPP-23 | cpp | False sharing, contention, lock-free progress and reclamation | contention-reclamation | 4/4 |
| CPP-24 | cpp | Futures, async, thread pools, executors and coroutines | async-ownership | 4/4 |
| CPP-25 | cpp | ODR, symbols, ELF, static/shared libraries, ABI and C interoperability | c-linkage | 4/4 |
| CPP-26 | cpp | Optimizer model, inlining, vectorization, LTO/PGO and assembly | optimizer-contract | 4/4 |
| CPP-27 | cpp | CMake targets, dependency boundaries, cross compilation and packaging | build-targets | 4/4 |
| CPP-28 | cpp | Design patterns, API design and testability | strategy-pipeline | 4/4 |
| CPP-29 | cpp | High-performance C++: layouts, allocation policy and data-oriented design | layout-compare | 4/4 |
| CPP-30 | cpp | Code review, refactoring, debugging and output prediction | review-regression | 4/4 |
| AI-01 | ai | Scalars/vectors/matrices/tensors; batch/channel/spatial/time axes; shape/rank/size; dtype/device; contiguous storage; strides; views/reshape/transpose; broadcasting; NCHW/NHWC | tensor-layout | 4/4 |
| AI-02 | ai | Features/labels/parameters/hyperparameters; train/validation/test; epoch/batch/iteration; task versus architecture versus training method | ml-learning-setup, epoch-accumulation | 4/4 |
| AI-03 | ai | Probability, likelihood/log-likelihood, Bayes, expectation/variance/covariance, entropy/cross-entropy/KL, sampling distributions | probability-learning, probability-uncertainty | 4/4 |
| AI-04 | ai | Data collection, annotation formats, label ambiguity, imbalance, missing/corrupt data, dataset statistics, leakage, group/time splits, stratification, cross-validation | dataset-integrity, annotation-audit | 4/4 |
| AI-05 | ai | Dataset samplers, shuffling, weighting, replacement, mini-batches, collate, variable shapes, padding, loader workers and prefetch | sampling-batches, sampler-verification | 4/4 |
| AI-06 | ai | Standardization/normalization, color order/range, resize/letterbox, geometric and photometric augmentation, mixup/CutMix/mosaic concepts, augmentation-label consistency | letterbox-alignment, augmentation-contracts | 4/4 |
| AI-07 | ai | Linear/logistic regression, kNN, SVM/kernels, decision trees, forests/boosting, k-means/DBSCAN, PCA, model assumptions and bias/variance | classical-baselines, classical-model-comparison | 4/4 |
| AI-08 | ai | Neuron, weights/bias, affine transform, linear/dense layers, nonlinear composition, forward graph and parameter sharing | network, shared-parameter-network | 4/4 |
| AI-09 | ai | Derivative/partial derivative, gradient/Jacobian, chain rule, computational graphs, reverse-mode autodiff, gradient accumulation, leaf tensors, detach and no-grad contexts | backprop, autodiff-paths | 4/4 |
| AI-10 | ai | Backpropagation through affine/activation/convolution/pooling/branches; vanishing/exploding gradients; zero gradients; nonfinite values; gradient clipping | gradient-debugging, gradient-route-audit | 4/4 |
| AI-11 | ai | Sigmoid, tanh, ReLU, LeakyReLU, PReLU, ELU/SELU, GELU, SiLU/Swish, Mish, softplus, hard variants; softmax/log-softmax as appropriate output/normalization operations | activations, activation-contracts | 4/4 |
| AI-12 | ai | MSE/MAE/Huber; BCE and logits variants; cross-entropy/NLL; class weights, label smoothing, focal; Dice; IoU-family losses; contrastive/triplet/angular-margin objectives | classification-loss, regression-loss, loss-contract-audit | 4/4 |
| AI-13 | ai | Batch/stochastic/mini-batch gradient descent; momentum; Nesterov; Adagrad; RMSprop; Adam; AdamW; L-BFGS context; optimizer state, bias correction and epsilon | optimizers, optimizer-state-audit | 4/4 |
| AI-14 | ai | Learning rate, parameter groups, weight decay versus loss regularization, warm-up, step/exponential/cosine schedules, plateau scheduling, OneCycle, restarts, EMA/SWA | learning-rate, scheduler-replay | 4/4 |
| AI-15 | ai | Initialization, symmetry breaking, Xavier/He concepts, distribution scale, seed control and reproducibility limits | weight-init, initialization-depth | 4/4 |
| AI-16 | ai | BatchNorm, LayerNorm, GroupNorm, InstanceNorm, RMSNorm; normalization axes; running statistics; affine parameters; train/eval differences; folding where valid | normalization, normalization-axes | 4/4 |
| AI-17 | ai | Overfit/underfit, capacity, L1/L2 concepts, dropout/drop-path, early stopping, augmentation and transfer learning/frozen layers | regularization, generalization-experiment | 4/4 |
| AI-18 | ai | Convolution versus correlation; 1D/2D/3D; channels/filter banks; stride/padding/dilation; grouped/depthwise/pointwise/separable convolution; receptive field | convolution | 4/4 |
| AI-19 | ai | Max/average/global/adaptive pooling, min pooling as a comparison operation, indices/unpooling, Lp/stochastic pooling concepts; strided convolution comparison | pooling | 4/4 |
| AI-20 | ai | Signal sampling/Nyquist/aliasing; image downsampling/upsampling; nearest/bilinear/bicubic/area; antialiasing; transposed convolution; resize-convolution; pixel shuffle; coordinate conventions | resampling, resize-contracts | 4/4 |
| AI-21 | ai | Residual/additive and concatenative skips; bottlenecks; inception branches; squeeze-excitation/channel/spatial attention; feature reuse; CSP-style blocks; SPP/SPPF concepts | residual-blocks, block-ablation | 4/4 |
| AI-22 | ai | Backbone, stem/stages, neck, head, encoder/decoder; resolution/semantic/detail tradeoffs; feature taps and multi-task heads | network-anatomy, tiny-perception-graph | 4/4 |
| AI-23 | ai | Image pyramids versus feature pyramids; FPN top-down/lateral construction; PAN/PANet bottom-up path augmentation; BiFPN-style weighted fusion; add versus concat; scale selection | feature-pyramids, pyramid-paths | 4/4 |
| AI-24 | ai | Coupled/decoupled detector heads; class/box/objectness/quality branches where applicable; anchor-based/free formulations; box parameterizations; target assignment; sample matching; distributional box regression | anchor-decode, detector-contracts | 4/4 |
| AI-25 | ai | One/two-stage detection; proposals; RoI pooling/align; NMS/soft-NMS; top-k; class-aware/agnostic processing; set prediction/matching; version-specific YOLO designs | nms-suppression, detection-operators | 4/4 |
| AI-26 | ai | Segmentation encoders/decoders, U-Net skip paths, FCN/DeepLab-style ideas, instance/panoptic outputs, depth/pose/keypoint heads, multi-task loss weighting | segmentation-unet, dense-task-heads | 4/4 |
| AI-27 | ai | LeNet/AlexNet/VGG/Inception/ResNet/DenseNet; MobileNet/ShuffleNet/EfficientNet; ConvNeXt; FCN/U-Net/DeepLab; representative detector families | cnn-families, cnn-family-contracts | 4/4 |
| AI-28 | ai | Tokens/patch embedding, positional encodings, Q/K/V, scaled dot-product attention, softmax axis, multi-head attention, residual/MLP/norm order, masks, ViT/hierarchical-window designs | vision-attention, attention-contracts | 4/4 |
| AI-29 | ai | RNN/LSTM/GRU, temporal convolutions, temporal attention, frame sampling, state/reset, temporal leakage, DMS smoothing/hysteresis | temporal-smoothing, sequence-state | 4/4 |
| AI-30 | ai | Training-loop order, zeroing versus accumulating gradients, mixed precision/loss scaling, gradient accumulation, validation, checkpoints, freezing/fine-tuning, distributed-training concepts | training-resume, checkpoint-replay | 4/4 |
| AI-31 | ai | Accuracy/precision/recall/F1, confusion matrix, ROC/PR, AP/mAP, IoU/Dice, class/size/slice metrics, tracking IDs and metrics, calibration/reliability, uncertainty, confidence intervals | precision-recall-map, reference-evaluation | 4/4 |
| AI-32 | ai | Semi/self-supervision, pseudo-labeling, consistency, contrastive/masked pretraining, active learning/domain adaptation; RL state/action/reward/policy/value and exploration | learning-without-labels, learning-signal-lab | 4/4 |
| AI-33 | ai | Export/eval parity, ONNX/opsets, shape inference, graph partitioning, CPU fallback, layout conversion, constant folding, operator fusion, backend/plugin support | onnx-export-parity, runtime-parity | 4/4 |
| AI-34 | ai | FP32/TF32/FP16/BF16/INT8 concepts as supported; quantization ranges, scales/zero points, symmetric/asymmetric, per-tensor/per-channel, PTQ/QAT, calibration, clipping/rounding | quantization-int8, quantization-evidence | 4/4 |
| AI-35 | ai | Pruning, sparsity, distillation, low-rank ideas, compiler/kernel selection, memory planning, batch/dynamic shapes, latency versus throughput | knowledge-distillation, compression-measurements | 4/4 |
| AI-36 | ai | Voice/ASR/TTS and LLM/VLM compact track: spectrogram/tokenization/embedding, encoder-decoder, prefill/decode/KV cache, sampling/temperature/top-k/top-p, RAG/fine-tuning and evaluation | voice-generative, voice-token-workflows | 4/4 |
| GPUX-01 | gpu | CPU versus GPU design, SIMD/SIMT, compute units/SMs, lanes/warps/subgroups, issue/latency hiding, occupancy, registers, caches, memory partitions, integrated/discrete paths | gpu-residency-and-latency | 4/4 |
| GPUX-02 | gpu | CUDA host/device split, runtime/driver APIs, contexts, launch syntax, grid/block/thread indices, 1D/2D/3D domains, boundary handling, build/architecture targets | gpu-indexing, cuda-domains-and-build-contract | 4/4 |
| GPUX-03 | gpu | CUDA global/shared/local/constant/texture memory, registers/spills, allocation/pitch, pinned/pageable, mapped/managed/UVA, migration/coherency and integrated-GPU caveats | cuda-memory-paths-and-pitch | 4/4 |
| GPUX-04 | gpu | CUDA coalescing, shared-memory bank conflicts, tiling, divergence, warp collectives, atomics, memory ordering and block/grid synchronization limits | cuda-access-and-collectives | 4/4 |
| GPUX-05 | gpu | CUDA streams/events, dependencies, default-stream modes, overlap, async copies, memory pools, graph capture/instantiation/replay and host callbacks where supported | cuda-stream-dependency-timeline | 4/4 |
| GPUX-06 | gpu | CUDA tensor/matrix operations and precision, cuBLAS/cuDNN/CUB/Thrust roles, custom versus library kernels, occupancy versus useful throughput, roofline | cuda-libraries-and-roofline | 4/4 |
| GPUX-07 | gpu | CUDA compilation/PTX/SASS, register/resource reports, CUDA-GDB, Compute Sanitizer modes, Nsight Systems/Compute and profiling perturbation | cuda-toolchain-evidence | 4/4 |
| GPUX-08 | gpu | OpenCL discovery/capabilities, platforms/devices, contexts, queues, source/IL programs, build logs, kernels/arguments, NDRange and local/global sizes | opencl-discovery-to-kernel | 4/4 |
| GPUX-09 | gpu | OpenCL address spaces, buffers/images/samplers, transfers/map-unmap, reference counts/lifetimes, alignment, host allocation flags and supported SVM capabilities | opencl-memory-ownership | 4/4 |
| GPUX-10 | gpu | OpenCL in-order/out-of-order queues, event wait lists, profiling, flush/finish, barriers, atomics, memory scopes, subgroups and version-dependent features | gpu-handoff, opencl-events-and-clock | 4/4 |
| GPUX-11 | gpu | OpenCL local-memory tiling, vector operations, image filters/reduction, native-math accuracy, build options, binary caches and cross-device portability | opencl-portable-optimization | 4/4 |
| GPUX-12 | gpu | OpenGL context/state, core versus legacy concepts, object lifetime, VAO/VBO/EBO, attributes/uniforms, shaders/linking, drawing and coordinate spaces | opengl-state-to-pixels | 4/4 |
| GPUX-13 | gpu | OpenGL textures/formats, samplers, filtering/mipmaps, pixel alignment, framebuffer attachments, depth/stencil/blending, sRGB, clipping/culling and offscreen render | gl-images-and-framebuffers | 4/4 |
| GPUX-14 | gpu | OpenGL buffer updates, mapping/PBOs, sync objects, readback stalls, multiple contexts, thread affinity, compute shaders/SSBOs where supported | gl-streaming-and-compute | 4/4 |
| GPUX-15 | gpu | GLES versions/features, GLSL ES precision/qualifiers, extension queries, mobile/tile-based rendering considerations, texture formats, compute support where available | gles-mobile-contracts | 4/4 |
| GPUX-16 | gpu | EGL displays/configs/contexts/surfaces, window/pbuffer/surfaceless capability, EGLImage, fence sync, DMA-BUF import attributes/modifiers and supported interop | egl-images-and-ownership | 4/4 |
| GPUX-17 | gpu | Vulkan instance/devices, queues/families, extensions/features, validation layers, object lifetime, command pools/buffers and submission | vulkan-device-and-command-contract | 4/4 |
| GPUX-18 | gpu | Vulkan memory heaps/types, host-visible/coherent/device-local, buffers/images, requirements, binding/suballocation, staging, mapping, flush/invalidate, tiling and layouts | vulkan-memory-and-image-contract | 4/4 |
| GPUX-19 | gpu | Vulkan shader/SPIR-V workflow, descriptor sets/layouts, push constants, specialization constants, graphics/compute pipelines, render passes/dynamic rendering where supported | vulkan-shaders-and-bindings | 4/4 |
| GPUX-20 | gpu | Vulkan execution versus memory dependencies, stages/access masks, barriers, image transitions, events, binary/timeline semaphores, fences and queue-family ownership | vulkan-dependencies-and-visibility | 4/4 |
| GPUX-21 | gpu | Vulkan swapchain/acquire/present, frames in flight, resize/recreation, offscreen processing, compute-to-render and timestamp queries | vulkan-frames-and-presentation | 4/4 |
| GPUX-22 | gpu | Vulkan pipeline caches, allocation/descriptor strategy, command reuse, synchronization tuning, portability and feature negotiation | vulkan-performance-and-portability | 4/4 |
| GPUX-23 | gpu | Cross-API external memory/semaphores, DMA-BUF/EGL/CUDA/OpenCL/graphics interoperability, format/modifier agreement, ownership and completion | cross-api-memory-and-fences | 4/4 |
| GPUX-24 | gpu | HPC arithmetic intensity, Amdahl/Gustafson, roofline, cache/NUMA, vectorization, batching, multi-GPU/distributed context and power efficiency | hpc-scaling-and-efficiency | 4/4 |
| SYSX-01 | systems | Gates/Boolean logic, combinational/sequential logic, registers/ALU/control/datapath, binary/hex/signed representations, fixed/floating point and endianness | bits-gates-and-datapaths | 4/4 |
| SYSX-02 | systems | ISA versus microarchitecture, load/store, addressing modes, instruction formats, pipelines/hazards, forwarding, branch prediction, speculative/out-of-order execution and retirement | instructions-and-pipeline-hazards | 4/4 |
| SYSX-03 | systems | Cache levels/lines/associativity/replacement, write policies, misses, false sharing, coherency versus consistency, bandwidth/latency and DRAM basics | cache-lines-and-access-patterns | 4/4 |
| SYSX-04 | systems | Physical/virtual/DMA addresses, MMU/page tables/TLB, page faults, IOMMU, huge pages, pinned/managed/shared/unified memory and cache maintenance | addresses-translation-and-dma | 4/4 |
| SYSX-05 | systems | ARM A/R/M profiles, AArch64 registers/calling convention, privilege levels/exceptions, interrupt-controller concepts, barriers/weak ordering, NEON and capability-dependent extensions | arm-abi-and-ordering | 4/4 |
| SYSX-06 | systems | MCU/MPU/SoC, CPU/GPU/DSP/ISP/NPU/accelerator roles, interconnect/DMA, clocks/reset/PMIC, power domains, thermal/DVFS and real-time constraints | soc-camera-to-accelerator | 4/4 |
| SYSX-07 | systems | Processes/threads/tasks, scheduling/preemption, priorities, interrupts, context/mode switch, starvation, priority inversion, deadlock and RTOS concepts | tasks-scheduling-and-inversion | 4/4 |
| SYSX-08 | systems | Memory protection, allocation/fragmentation, paging, copy-on-write, virtual mappings, filesystems/VFS, descriptors/open-file descriptions, buffering/page cache and I/O | process-memory-and-open-files | 4/4 |
| SYSX-09 | systems | POSIX calls, errno, EINTR/partial I/O, blocking/nonblocking, poll/epoll, signals/masks/async-signal safety, wait/zombies, timerfd/eventfd and IPC | syscalls-readiness-and-partial-io | 4/4 |
| SYSX-10 | systems | Pipes/FIFOs, POSIX/System V messages/shared memory, semaphores, Unix sockets/fd passing, network sockets, serialization and backpressure | ipc-messages-and-shared-buffers | 4/4 |
| SYSX-11 | systems | Shell tokens/quoting/expansion, env/PATH, redirection/pipelines, exit codes, jobs/signals, Bash arrays/functions/getopts/traps and robust scripts | diagnostics-script-contracts | 4/4 |
| SYSX-12 | systems | Boot ROM/bootloader/kernel/init, device tree/overlays, firmware, rootfs/initramfs, systemd, kernel config/build/modules and cross toolchains | boot-to-userspace | 4/4 |
| SYSX-13 | systems | Yocto recipes/layers/tasks/images, SDK/sysroot, Buildroot comparison, package dependencies, reproducible images and update/recovery concepts | reproducible-image-contracts | 4/4 |
| SYSX-14 | systems | Kernel context/lifetime, uaccess, char devices/file operations, ioctl ABI, device model/buses/probe/remove, devm, sysfs/debugfs and error paths | driver-lifetime-and-uapi | 4/4 |
| SYSX-15 | systems | Kernel mutex/spinlock/atomic/refcount/RCU concepts, IRQ/threaded IRQ/workqueues, sleeping versus atomic contexts, wait queues and teardown races | kernel-context-and-teardown | 4/4 |
| SYSX-16 | systems | DMA coherent/streaming APIs, scatter-gather, mapping lifetime, DMA-BUF export/import, dma-fence/reservation, CPU access sync and IOMMU interaction | dma-sharing-and-completion | 4/4 |
| SYSX-17 | systems | Media controller/subdevices, V4L2 formats/controls/events, videobuf2 concepts, MMAP/USERPTR/DMA-BUF, planes/stride/timestamps and streaming lifecycle | v4l2-buffer-lifecycle | 4/4 |
| SYSX-18 | systems | Kernel/user observability: dmesg, journal, strace, perf, ftrace, tracepoints, eBPF context, lockdep/KASAN/KCSAN/kmemleak where appropriate | linux-evidence-and-diagnostics | 4/4 |
| GST-01 | video | GStreamer object model, elements/bins/pipelines, pads, links, static/request/sometimes pads, plugins, properties, signals and reference ownership | gst-objects-pads-and-ownership | 4/4 |
| GST-02 | video | Caps, features, negotiation versus allocation, capsfilters, transforms, dynamic pads, format/range/framerate/resolution mismatch and renegotiation | gst-caps-and-negotiation | 4/4 |
| GST-03 | video | NULL/READY/PAUSED/PLAYING, preroll, live sources, bus/messages/errors/EOS, state transitions and main-loop integration | gst-states-bus-and-shutdown | 4/4 |
| GST-04 | video | GstBuffer/GstMemory/GstSample/GstMeta, mapping, writability, refcounts, allocators, buffer pools and allocation queries | gst-buffers-memory-and-pools | 4/4 |
| GST-05 | video | PTS/DTS/duration, clocks/base time/running time/segments, synchronization, latency queries, QoS, jitter and timestamp provenance | gst-clocks-segments-and-latency | 4/4 |
| GST-06 | video | queue/multiqueue/tee, streaming threads, blocking, leaky/drop behavior, backpressure, pad probes, dynamic pipeline changes and shutdown | gst-queues-backpressure-and-probes | 4/4 |
| GST-07 | video | appsrc/appsink, callbacks/pull modes, timestamps, caps, blocking/queue limits and C++/OpenCV ownership integration | gst-appsrc-appsink-cpp-bridge | 4/4 |
| GST-08 | video | Hardware codecs/plugins, DMA-BUF/capability-specific memory, GPU/ISP transforms, zero-copy evidence, pitch/planes and supported display/inference interoperability | gst-hardware-memory-paths | 4/4 |
| GST-09 | video | Video encode/decode/parser/container roles, intra/inter frames, GOP/keyframes, latency/buffering, RTP/RTCP/RTSP and jitter buffers | gst-codecs-rtp-and-jitter | 4/4 |
| GST-10 | video | gst-inspect, gst-launch, GST_DEBUG categories, DOT graphs, tracers, latency/leak analysis, minimal custom transform plugin and packaging | gst-debugging-and-custom-transform | 4/4 |
| NET-01 | protocols | Layering/encapsulation, frames/packets/segments, MAC versus IP, MTU, throughput/goodput/latency/jitter/loss, bandwidth-delay product and queues | net-wire-budget | 4/4 |
| NET-02 | protocols | Ethernet PHY/MAC, switching, broadcast/multicast, VLANs, ARP/neighbor discovery, IPv4/IPv6, CIDR/subnets, routing, NAT, DHCP and DNS | net-next-hop | 4/4 |
| NET-03 | protocols | UDP datagrams versus TCP byte streams, handshake/close, sequence/acknowledgment, retransmission, flow/congestion control, socket buffering, framing and partial I/O | net-stream-framing | 4/4 |
| NET-04 | protocols | Socket lifecycle/options, nonblocking connect/I/O, poll/epoll, timeouts/retries, endian conversion, serialization, checksums, CRC and protocol versioning | net-socket-record | 4/4 |
| NET-05 | protocols | HTTP/REST, TLS/certificates concepts, WebSockets, MQTT QoS/retained/session behavior, pub-sub versus request-response and reconnect policies | net-telemetry-events | 4/4 |
| NET-06 | protocols | RTP/RTCP/RTSP, codec payloads, packetization, timestamps, jitter buffers, buffering versus latency and network-video synchronization | net-video-playout | 4/4 |
| NET-07 | protocols | UART framing/baud/parity/voltage, SPI modes/chip select, I2C addressing/pull-ups/ACK/clock stretching, GPIO/interrupts and logic levels | net-serial-traces | 4/4 |
| NET-08 | protocols | CAN/CAN FD identifiers/arbitration, bit timing, stuffing, ACK/error frames, bus states/termination, acceptance filters, signals/DBC concepts and LIN context | net-can-filter | 4/4 |
| NET-09 | protocols | UDS sessions/services, DTCs, positive/negative responses, timing, addressing, ISO-TP segmentation/flow control, DoIP and OBD context | net-uds-reply | 4/4 |
| NET-10 | protocols | Automotive Ethernet, SOME/IP/service discovery, DDS discovery/QoS, ROS 2 transport relationship, PTP clock synchronization and TSN concepts | net-service-age | 4/4 |
| NET-11 | protocols | MIPI CSI-2 packet/virtual-channel/lane concepts, D-PHY/C-PHY awareness, I2C/CCI control, GMSL/FPD-Link SerDes and trigger/frame synchronization | net-csi-counters | 4/4 |
| NET-12 | protocols | USB enumeration/endpoints/transfer types/UVC, PCIe lanes/link/enumeration/BAR/DMA/MSI concepts, I2S/audio basics, Wi-Fi/BLE roles | net-io-boundary | 4/4 |
| NET-13 | protocols | Time domains, hardware/software timestamps, clock offset/drift, transport delay, buffering, packet/frame sequence and freshness | net-clock-pairs | 4/4 |
| NET-14 | protocols | Wireshark/tshark, tcpdump, ip/ss/ethtool, ping/traceroute concepts, iperf, controlled loss/delay, SocketCAN/can-utils and protocol decoders | net-trace-diagnosis | 4/4 |
| SEN-01 | camera | Sensor classification; physical quantity, transduction, transfer function, sensitivity, resolution, range, accuracy/precision, repeatability, bias, noise, drift, hysteresis, bandwidth and latency | measurements-and-datasheets | 4/4 |
| SEN-02 | camera | ADC/DAC concepts, quantization, analog conditioning, antialiasing, sampling rate versus bandwidth, calibration and clock/trigger synchronization | conversion-and-sensor-clocks | 4/4 |
| SEN-03 | camera | CMOS/CCD, photodiodes/readout, rolling/global shutter, Bayer/RGB-IR/mono, HDR, event cameras, thermal/NIR, optical filters and illumination | photons-shutters-and-spectrum | 4/4 |
| SEN-04 | camera | Monocular/stereo/fisheye, lenses/projection models, FOV/DOF/MTF, distortion, intrinsics/extrinsics, calibration targets and reprojection error | camera, optics-focus-and-calibration | 4/4 |
| SEN-05 | camera | LiDAR time-of-flight/scanning/returns/intensity, radar range/Doppler/angle, ultrasonic time-of-flight, structured-light/ToF depth | range-return-and-doppler | 4/4 |
| SEN-06 | camera | Accelerometer/gyroscope/magnetometer, IMU biases/noise and integration drift, GNSS/RTK context, encoders, wheel odometry and time alignment | inertial-motion-and-drift | 4/4 |
| SEN-07 | camera | Temperature/pressure/Hall/current/proximity/touch/force sensors, microphones and supporting machine-health measurements | supporting-sensors-and-health | 4/4 |
| SEN-08 | camera | Sensor electrical interfaces, power/reset/clock, trigger polarity, grounding/levels, cable/link budget, EMI context and environmental constraints | sensor-links-and-bringup | 4/4 |
| SEN-09 | camera | Sensor characterization: noise/dark/flat-field images, color charts, distortion/focus/MTF test concepts, synchronization and thermal drift | characterize-before-tuning | 4/4 |
| SEN-10 | camera | Sensor fusion contracts: frame/unit/timestamp, calibration version, confidence/covariance, validity, missing data and degraded behavior | sensor-message-contracts | 4/4 |
| DEV-01 | tools | Digital multimeter, bench power supply, current/power analyzer and thermal measurement | measure-power-before-blame | 4/4 |
| DEV-02 | tools | Oscilloscope, logic analyzer and protocol decoding | sample-trigger-decode | 4/4 |
| DEV-03 | tools | UART console, USB serial, JTAG/SWD probe, OpenOCD/vendor debugger, flash/recovery tools | console-debug-recovery | 4/4 |
| DEV-04 | tools | Camera test charts, controlled illumination, calibration rigs, capture/SerDes/interface tools | repeatable-camera-bench | 4/4 |
| DEV-05 | tools | Host Mac, Linux workstation/VM, embedded development board and remote target | choose-the-execution-host | 4/4 |
| DEV-06 | tools | NVIDIA GPU workstation, edge GPU/NPU board and simulator machine | compute-target-capability-matrix | 4/4 |
| DEV-07 | tools | SIL/HIL/PIL benches, signal injection/DAQ and sensor replay rigs | sil-pil-hil-boundaries | 4/4 |
| DEV-08 | tools | Robot/vehicle test setups and simulation environments | robot-bench-observation-contract | 4/4 |
| TOOL-01 | tools | GCC/Clang, CMake/Ninja/Make, cross-toolchains/sysroots, pkg-config, Git and CI | build-targets-and-artifacts | 4/4 |
| TOOL-02 | tools | GDB/LLDB, core dumps, addr2line/nm/readelf/objdump, sanitizers, cppcheck/clang-tidy and Valgrind where supported | debug-with-evidence | 4/4 |
| TOOL-03 | tools | perf/ftrace/LTTng/eBPF context, scheduler/I/O/memory tools and flame graphs | profile-the-bottleneck | 4/4 |
| TOOL-04 | tools | Nsight Systems/Compute/Graphics, CUDA-GDB, Compute Sanitizer, RenderDoc and Vulkan validation layers where supported | gpu-tools-by-question | 4/4 |
| TOOL-05 | tools | v4l2-ctl/media-ctl/v4l2-compliance, GStreamer inspection/debug/tracers, FFmpeg/ffprobe and OpenCV | camera-video-toolchain | 4/4 |
| TOOL-06 | tools | PyTorch, NumPy, ONNX tools, graph viewers such as Netron, model evaluators and experiment tracking | inspect-models-before-deploying | 4/4 |
| TOOL-07 | tools | TensorRT and supported NVIDIA SDK tools; QAIRT/QNN tools; Renesas DNN/RoX tools | vendor-inference-evidence-chain | 4/4 |
| TOOL-08 | tools | Wireshark/tshark/tcpdump, SocketCAN/can-utils, CANoe/CANalyzer and related licensed tools where available | protocol-tools-by-layer | 4/4 |
| TOOL-09 | tools | GoogleTest/Catch2/CTest, pytest, coverage tools, fuzz/property tools, VectorCAST, static-analysis/safety tools | requirements-to-test-evidence | 4/4 |
| TOOL-10 | tools | ROS 2 CLI/launch/TF/RViz/bags, Gazebo, CARLA, Isaac Sim/ROS/Lab, MATLAB/Simulink/CarSim where applicable | simulation-tools-one-scenario | 4/4 |
| TOOL-11 | tools | Docker/containers, package/environment management, artifact/dataset tracking, local object-storage exercises and basic cloud tooling | reproducible-environment-artifacts | 4/4 |
| TOOL-12 | tools | Vendor board provisioning, BSP/kernel build, tracing/profiling, firmware update and recovery tools | board-update-recovery-evidence | 4/4 |
| VFY-01 | testing | Requirements, acceptance criteria, traceability, verification versus validation, independent V&V, assumptions and test oracles | vfy-requirements-and-oracles | 4/4 |
| VFY-02 | testing | Unit/component/integration/system/end-to-end; host versus target; mocks/stubs/fakes; deterministic fixtures | vfy-levels-and-test-doubles | 4/4 |
| VFY-03 | testing | Equivalence partitions, boundaries, negative cases, state transitions, decision tables, combinatorial and property/metamorphic tests | vfy-test-design | 4/4 |
| VFY-04 | testing | Static analysis, compiler warnings, coding rules, runtime sanitizers, leak/race/use-after-free/overflow diagnostics | vfy-static-and-runtime-tools | 4/4 |
| VFY-05 | testing | Statement/branch/condition/MC/DC, mutation testing, coverage exclusions and unreachable code | vfy-coverage-and-mutation | 4/4 |
| VFY-06 | testing | Fuzzing, malformed inputs, protocol parser robustness, bounded resources and recovery | vfy-fuzzing-and-recovery | 4/4 |
| VFY-07 | testing | Math/operator testing: shapes/dtypes/strides, padding/borders, gradients, tolerances, overflow/underflow/NaNs | vfy-operator-numerics | 4/4 |
| VFY-08 | testing | Activation/loss/optimizer tests: values/derivatives, update state, zero gradients, accumulation, parameter freezing and resume | vfy-loss-and-optimizer-state | 4/4 |
| VFY-09 | testing | Network tests: one-batch overfit, label shuffle sanity check, gradient/activation inspection, train/eval and checkpoint round-trip | vfy-training-sanity | 4/4 |
| VFY-10 | testing | Dataset/model evaluation: leakage/annotation audits, class/condition slices, threshold sweeps, calibration, robustness/OOD and confidence intervals | vfy-drive-splits | 4/4 |
| VFY-11 | testing | Export/quantization/backend parity, unsupported-operator fallback, intermediate activations, preprocessing/postprocessing and dynamic shapes | vfy-backend-parity | 4/4 |
| VFY-12 | testing | GPU/graphics: indexing, synchronization, races, precision, resource lifetime, barriers/layouts, image comparisons and validation layers | vfy-gpu-oracles | 4/4 |
| VFY-13 | testing | Camera/media: sequence/timestamp continuity, colors/stride/planes, synchronization, black/corrupt frames, disconnect/reconnect and EOS | vfy-camera-recovery | 4/4 |
| VFY-14 | testing | Timing/performance: warm-up, device versus wall time, p50/p95/p99, throughput/frame age, jitter, allocations/copies, CPU/GPU load | vfy-frame-age | 4/4 |
| VFY-15 | testing | Stress/load/soak/thermal/power, resource exhaustion, storage/network delays, clock variation and repeated start/stop | vfy-bounded-stress | 4/4 |
| VFY-16 | testing | MIL/SIL/PIL/HIL/VIL, fault injection, replay, scenario coverage, simulated versus measured signals | vfy-replay-boundaries | 4/4 |
| VFY-17 | testing | Functional safety/SOTIF/process context, FMEA/FTA, diagnostic coverage concepts, tool qualification and independent review | vfy-safety-evidence | 4/4 |
| VFY-18 | testing | Statistical reasoning: repeated trials, variability, uncertainty, bootstrapping where appropriate, hypothesis-test assumptions and multiple-comparison caution | vfy-paired-statistics | 4/4 |
| VFY-19 | testing | Website/lab correctness: navigation, keyboard/zoom/theme, offline assets, storage failures, Stop/Reset, stale run output and source integrity | vfy-workbench-truth | 4/4 |
| MATH-01 | math | Vectors, dot/cross products, bases, handedness, frame conventions and units | vectors-and-frames | 4/4 |
| MATH-02 | math | Matrix multiplication, homogeneous transforms, rotations, quaternions, inverse and composition | matrices-and-poses | 4/4 |
| MATH-03 | math | Derivatives, partial derivatives, Jacobians, gradients, least squares and constrained optimization intuition | derivatives-and-solvers | 4/4 |
| MATH-04 | math | Random variables, conditional probability, Bayes, covariance, uncertainty propagation and estimation | probability-and-estimation | 4/4 |
| MATH-05 | math | Sampling, Fourier intuition, filters, discretization, floating point, conditioning and numerical differentiation | sampling-and-numerics | 4/4 |
| MATH-06 | math | Projective geometry, epipolar constraints, triangulation, coordinate normalization and robust fitting | projective-geometry-and-fitting | 4/4 |
| CV-01 | vision | Image coordinates, channels, convolution/correlation, kernels, borders and separable filtering | pixel-neighborhoods | 4/4 |
| CV-02 | vision | Gradients, Sobel/Canny, thresholds, erosion/dilation, opening/closing and connected components | edges-and-regions | 4/4 |
| CV-03 | vision | Harris, FAST, ORB, SIFT concepts, descriptors, distance tests, matching and RANSAC | features-and-consensus | 4/4 |
| CV-04 | vision | Affine/projective transforms, homography, inverse mapping, interpolation and coordinate conventions | inverse-image-maps | 4/4 |
| CV-05 | vision | Brightness assumptions, Lucas-Kanade, pyramids, dense flow, motion limits and validation | motion-and-flow | 4/4 |
| CV-06 | vision | Rectification, disparity, triangulation, uncertainty, occlusion and metric depth | stereo-and-depth | 4/4 |
| CV-07 | vision | Camera calibration, distortion correction, bird-eye/bowl projection, seam selection, exposure and blending | calibration-and-surround | 4/4 |
| CV-08 | vision | Point clouds, voxel/pillar/range representations, clustering, ground removal, ICP and 3D boxes | clouds-and-registration | 4/4 |
| ISP-01 | camera | Black level, defects, lens shading, linearity, Bayer/RGB-IR and raw packing | raw-packing-and-corrections | 4/4 |
| ISP-02 | camera | Demosaicing, white balance, color matrices, gamma, tone maps, HDR and color spaces | color-tone-and-hdr | 4/4 |
| ISP-03 | camera | Denoising, sharpening, temporal processing, motion artefacts and quality measurement | image-quality-and-temporal-tradeoffs | 4/4 |
| ISP-04 | camera | UYVY/NV12/RGB, planes, pitch/stride, chroma subsampling, range, normalization and NCHW/NHWC | pixel-formats | 4/4 |
| PER-01 | vision | Preprocess, version-specific YOLO graph/head/assignment/loss, decoding, letterbox inversion and NMS | detection-pipeline-contract | 4/4 |
| PER-02 | vision | Kalman/EKF/UKF, gating, assignment, track lifecycle, occlusion, ID switches and tracking metrics | tracking-and-association | 4/4 |
| PER-03 | vision | Early/mid/late fusion, calibration/time alignment, frames, covariance, missing sensors and uncertainty | fusion-with-uncertainty | 4/4 |
| PER-04 | vision | Face/identity, landmarks, head pose/gaze, blink/eye closure, phone use, temporal logic and evaluation | driver-state-over-time | 4/4 |
| PER-05 | vision | Semantic/instance/panoptic segmentation, occupancy, 3D perception, multi-task outputs and real-world failure analysis | scene-labels-and-space | 4/4 |
| BOARD-01 | boards | AGX Orin CPU/GPU/DLA/ISP/memory, carrier, boot, power, storage and documented capabilities | orin-platform-contract | 4/4 |
| BOARD-02 | boards | JetPack/BSP compatibility, V4L2/Argus paths, DMA-BUF/EGL/CUDA, TensorRT, profiling and thermal validation | orin-camera-to-inference | 4/4 |
| BOARD-03 | boards | Confirm exact IQ-9075 EVK/SoC/carrier identity, CPU/GPU/DSP/NPU/ISP roles, BSP and documentation access | iq9075-identity-and-engines | 4/4 |
| BOARD-04 | boards | Supported camera/runtime/QAIRT-QNN paths, formats, operator support, tools, build and target evidence | qualcomm-inference-contract | 4/4 |
| BOARD-05 | boards | CPU/accelerators/ISP/memory, board/carrier, BSP/toolchain, supported camera and documented interfaces | v4h-hardware-responsibilities | 4/4 |
| BOARD-06 | boards | Supported DNN runtime/compiler, graph conversion, preprocessing, profiling, recovery and target evidence | v4h-graph-to-target | 4/4 |
| ROS-01 | robotics | ROS 1 context, ROS 2 nodes/discovery, topics/services/actions, parameters and launch | ros-communication-contracts | 4/4 |
| ROS-02 | robotics | TF2, timestamps, coordinate conventions, URDF, sensor messages and calibration | ros-frames-and-time | 4/4 |
| ROS-03 | robotics | Executors, callback groups, lifecycle, composition, DDS QoS and qualified zero-copy claims | ros-qos-and-execution | 4/4 |
| ROS-04 | robotics | RViz, rosbag/MCAP, C++ integration, logging, tracing, replay and reproducible testing | ros-record-replay-evidence | 4/4 |
| SIM-01 | robotics | Ground truth, models, synchronization, determinism, replay, domain randomization and sim-to-real gaps | simulation-truth-and-step | 4/4 |
| SIM-02 | robotics | Gazebo, CARLA, scenarios, virtual sensors, ROS integration and metric evaluation | gazebo-carla-frame-contract | 4/4 |
| SIM-03 | robotics | Isaac Sim/ROS/Lab roles, requirements, workflows; MATLAB/Simulink/CarSim context and licensed boundaries | isaac-and-vehicle-workflows | 4/4 |
| DSA-01 | cpp | Complexity, arrays/strings, hash maps, two pointers, sliding windows, sorting and binary search | search-boundary, timestamp-window, detection-reduce | 4/4 |
| DSA-02 | cpp | Ring buffers, heaps/top-k, interval merging, timestamp matching and bounded resources | bounded-ring, top-k-selection, merge-intervals | 4/4 |
| DSA-03 | cpp | Trees, spatial structures, BFS/DFS, dependency ordering, grid paths and cache tradeoffs | bfs-distances, dependency-order | 4/4 |
| DSA-04 | cpp | Recursion, memoization/tabulation, bit manipulation, correctness arguments and interview exercises | dp-paths | 4/4 |
| DATA-01 | tools | Record/replay formats, metadata, checksums, versions, compression and reproducibility | datasets-you-can-replay | 4/4 |
| DATA-02 | tools | Object storage, upload retries, authentication, permissions, costs, retention and local substitutes | local-object-store-contract | 4/4 |
| DATA-03 | tools | REST, telemetry, containers, CI, deployment observability and secrets separation | services-observable-by-contract | 4/4 |
| PY-01 | tools | Types, iteration, functions, exceptions, files, environments, typing and small reliable scripts | python-contracts-not-glue | 4/4 |
| PY-02 | tools | NumPy shapes/strides, broadcasting, dtype, vectorization, OpenCV and fixture generation | numpy-layout-before-speed | 4/4 |
| PY-03 | tools | Subprocesses, argparse, logs, pytest, artifacts, performance boundaries and C++ integration | bounded-python-automation | 4/4 |
| ARCH-01 | design | Control/data planes, frame IDs, bounded queues, backpressure, cancellation and latency/memory/power budgets | pipeline, pipeline-contracts-and-budgets | 4/4 |
| ARCH-02 | design | RAII, state/strategy/adapter/factory/observer patterns, dependency injection and testable interfaces | components-with-testable-contracts | 4/4 |
| ARCH-03 | design | Threads/event loops/processes, IPC, shared memory, configuration and failure isolation | concurrency-and-service-contracts | 4/4 |
| ARCH-04 | design | Metrics/traces/logs, watchdogs, degradation, startup/shutdown, recovery and production case studies | reliability-and-observable-recovery | 4/4 |
| SHELL-01 | systems | Command lookup, PATH, quoting, expansion, arguments, environment, globs and POSIX/Bash distinctions | shell-words-and-expansion | 4/4 |
| SHELL-02 | systems | Redirection, pipes, exit status, subshells, jobs, signals, permissions and GNU/BSD differences | pipelines-redirection-and-jobs | 4/4 |
| SHELL-03 | systems | Arrays/functions, loops, error handling, temporary files, traps, retries and repeatable build/log workflows | scripts-with-cleanup-and-bounds | 4/4 |
