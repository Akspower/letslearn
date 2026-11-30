window.STUDIO_COVERAGE = [
  {
    id: "CPP-01",
    scope:
      "Source, translation units, preprocessing, compiling, assembling, linking, loading",
    verification:
      "Break and repair compile versus link errors; inspect artifacts",
    status: "Planned",
  },
  {
    id: "CPP-02",
    scope:
      "Binary/hex, signedness, promotions, conversions, overflow, bit operations",
    verification: "Predict types as well as values; decode a sensor field",
    status: "Planned",
  },
  {
    id: "CPP-03",
    scope:
      "Fundamental types, qualifiers, initialization, narrowing, auto, decltype",
    verification: "Compare initialization forms and deduced types",
    status: "Planned",
  },
  {
    id: "CPP-04",
    scope: "Scope, names, linkage, storage duration and lifetime",
    verification: "Trace which objects exist at each point",
    status: "Planned",
  },
  {
    id: "CPP-05",
    scope: "Pointers, references, arrays, decay, spans and const combinations",
    verification:
      "Draw ownership/aliasing; distinguish a pointer from its pointee",
    status: "Planned",
  },
  {
    id: "CPP-06",
    scope: "Expressions, sequencing, evaluation order and value categories",
    verification:
      "Classify lvalues/xvalues/prvalues; reject invalid output questions",
    status: "Planned",
  },
  {
    id: "CPP-07",
    scope: "Functions, overload resolution, conversions, defaults and lambdas",
    verification: "Explain which overload wins and what a capture owns",
    status: "Planned",
  },
  {
    id: "CPP-08",
    scope:
      "Classes, access, invariants, construction, delegation and destruction",
    verification: "Trace member/base initialization and cleanup on failure",
    status: "Planned",
  },
  {
    id: "CPP-09",
    scope: "Copy/move operations, rule of zero/five, elision and noexcept",
    verification: "Instrument copies/moves; explain that std::move is a cast",
    status: "Planned",
  },
  {
    id: "CPP-10",
    scope: "RAII, unique/shared/weak ownership, custom deleters and cycles",
    verification: "Implement an fd wrapper and a frame-buffer owner",
    status: "Planned",
  },
  {
    id: "CPP-11",
    scope: "Allocation, alignment, object representation, padding and pools",
    verification: "Inspect layout without treating one layout as universal",
    status: "Planned",
  },
  {
    id: "CPP-12",
    scope: "Inheritance, overriding/hiding, dynamic dispatch and slicing",
    verification: "Modify virtual qualifiers and pointer/reference use",
    status: "Planned",
  },
  {
    id: "CPP-13",
    scope:
      "Virtual destruction, pure virtual functions, abstract types and constructor dispatch",
    verification: "Predict legal traces; detect unsafe deletion patterns",
    status: "Planned",
  },
  {
    id: "CPP-14",
    scope:
      "Multiple/virtual inheritance, casts, RTTI and typical ABI structures",
    verification:
      "Explain adjustments; label vptr/vtable visualizations as ABI models",
    status: "Planned",
  },
  {
    id: "CPP-15",
    scope: "Error handling, exceptions, stack unwinding and guarantees",
    verification: "Test partial construction and strong/basic guarantees",
    status: "Planned",
  },
  {
    id: "CPP-16",
    scope:
      "Templates, deduction, specialization, dependent names and instantiation",
    verification: "Read a diagnostic from cause to template context",
    status: "Planned",
  },
  {
    id: "CPP-17",
    scope: "SFINAE, constraints/concepts, traits, constexpr and consteval",
    verification: "Express requirements without accidental overload ambiguity",
    status: "Planned",
  },
  {
    id: "CPP-18",
    scope: "Vector/string/deque/list/associative containers and invalidation",
    verification: "Trigger then fix a dangling reference; measure allocations",
    status: "Planned",
  },
  {
    id: "CPP-19",
    scope: "Iterators, algorithms, comparators, ranges and views",
    verification:
      "Contrast lazy evaluation with materialization and lifetime hazards",
    status: "Planned",
  },
  {
    id: "CPP-20",
    scope:
      "Optional, variant, expected, span, string_view, chrono and utility types",
    verification: "Model missing data and time units explicitly",
    status: "Planned",
  },
  {
    id: "CPP-21",
    scope:
      "Threads, jthread, cancellation, mutexes, condition variables and deadlock",
    verification: "Build and stop a producer-consumer pipeline correctly",
    status: "Planned",
  },
  {
    id: "CPP-22",
    scope: "Atomics, happens-before, acquire/release, relaxed order and fences",
    verification: "Explain a bounded SPSC queue before measuring it",
    status: "Planned",
  },
  {
    id: "CPP-23",
    scope: "False sharing, contention, lock-free progress and reclamation",
    verification:
      "Distinguish thread safety from scalability and lifetime safety",
    status: "Planned",
  },
  {
    id: "CPP-24",
    scope: "Futures, async, thread pools, executors and coroutines",
    verification:
      "Trace suspension, cancellation and ownership across asynchronous work",
    status: "Planned",
  },
  {
    id: "CPP-25",
    scope:
      "ODR, symbols, ELF, static/shared libraries, ABI and C interoperability",
    verification: "Diagnose unresolved symbols and ABI mismatches",
    status: "Planned",
  },
  {
    id: "CPP-26",
    scope: "Optimizer model, inlining, vectorization, LTO/PGO and assembly",
    verification: "Explain generated code with exact build settings",
    status: "Planned",
  },
  {
    id: "CPP-27",
    scope:
      "CMake targets, dependency boundaries, cross compilation and packaging",
    verification: "Build portable host logic with board-specific adapters",
    status: "Planned",
  },
  {
    id: "CPP-28",
    scope: "Design patterns, API design and testability",
    verification:
      "Compare strategy, adapter, factory, observer and state designs in a camera service",
    status: "Planned",
  },
  {
    id: "CPP-29",
    scope:
      "High-performance C++: layouts, allocation policy and data-oriented design",
    verification: "Compare AoS/SoA and pooling with workload-specific evidence",
    status: "Planned",
  },
  {
    id: "CPP-30",
    scope: "Code review, refactoring, debugging and output prediction",
    verification: "Diagnose a realistic bug; provide a minimal regression",
    status: "Planned",
  },
  {
    id: "AI-01",
    scope:
      "Scalars/vectors/matrices/tensors; batch/channel/spatial/time axes; shape/rank/size; dtype/device; contiguous storage; strides; views/reshape/transpose; broadcasting; NCHW/NHWC",
    verification:
      "Inspect storage and shape changes; detect an incorrect broadcast and an unintended copy",
    status: "Planned",
  },
  {
    id: "AI-02",
    scope:
      "Features/labels/parameters/hyperparameters; train/validation/test; epoch/batch/iteration; task versus architecture versus training method",
    verification:
      "Follow one sample through a complete miniature training/inference workflow",
    status: "Planned",
  },
  {
    id: "AI-03",
    scope:
      "Probability, likelihood/log-likelihood, Bayes, expectation/variance/covariance, entropy/cross-entropy/KL, sampling distributions",
    verification:
      "Compute a tiny likelihood and loss numerically; declare dimensions and conventions",
    status: "Planned",
  },
  {
    id: "AI-04",
    scope:
      "Data collection, annotation formats, label ambiguity, imbalance, missing/corrupt data, dataset statistics, leakage, group/time splits, stratification, cross-validation",
    verification:
      "Detect duplicate scenes/subjects across splits and document a repaired split",
    status: "Planned",
  },
  {
    id: "AI-05",
    scope:
      "Dataset samplers, shuffling, weighting, replacement, mini-batches, collate, variable shapes, padding, loader workers and prefetch",
    verification:
      "Compare sampling frequencies and throughput without changing the declared evaluation set",
    status: "Planned",
  },
  {
    id: "AI-06",
    scope:
      "Standardization/normalization, color order/range, resize/letterbox, geometric and photometric augmentation, mixup/CutMix/mosaic concepts, augmentation-label consistency",
    verification:
      "Transform images and annotations together; demonstrate a coordinate mismatch",
    status: "Planned",
  },
  {
    id: "AI-07",
    scope:
      "Linear/logistic regression, kNN, SVM/kernels, decision trees, forests/boosting, k-means/DBSCAN, PCA, model assumptions and bias/variance",
    verification:
      "Compare appropriate baseline models on a small controlled problem",
    status: "Planned",
  },
  {
    id: "AI-08",
    scope:
      "Neuron, weights/bias, affine transform, linear/dense layers, nonlinear composition, forward graph and parameter sharing",
    verification: "Hand-calculate a tiny network and reproduce it in code",
    status: "Planned",
  },
  {
    id: "AI-09",
    scope:
      "Derivative/partial derivative, gradient/Jacobian, chain rule, computational graphs, reverse-mode autodiff, gradient accumulation, leaf tensors, detach and no-grad contexts",
    verification:
      "Trace each derivative; compare finite differences away from nondifferentiable points",
    status: "Planned",
  },
  {
    id: "AI-10",
    scope:
      "Backpropagation through affine/activation/convolution/pooling/branches; vanishing/exploding gradients; zero gradients; nonfinite values; gradient clipping",
    verification:
      "Inspect layerwise gradient norms and debug a disconnected graph",
    status: "Planned",
  },
  {
    id: "AI-11",
    scope:
      "Sigmoid, tanh, ReLU, LeakyReLU, PReLU, ELU/SELU, GELU, SiLU/Swish, Mish, softplus, hard variants; softmax/log-softmax as appropriate output/normalization operations",
    verification:
      "Plot values/derivatives; show saturation and dead-unit behavior; compare deployment cost and supported operators",
    status: "Planned",
  },
  {
    id: "AI-12",
    scope:
      "MSE/MAE/Huber; BCE and logits variants; cross-entropy/NLL; class weights, label smoothing, focal; Dice; IoU-family losses; contrastive/triplet/angular-margin objectives",
    verification:
      "Match loss to target encoding and output; verify tiny numeric cases and avoid duplicated activation",
    status: "Planned",
  },
  {
    id: "AI-13",
    scope:
      "Batch/stochastic/mini-batch gradient descent; momentum; Nesterov; Adagrad; RMSprop; Adam; AdamW; L-BFGS context; optimizer state, bias correction and epsilon",
    verification:
      "Step through several scalar/vector updates; compare parameter and state trajectories with the reference implementation",
    status: "Planned",
  },
  {
    id: "AI-14",
    scope:
      "Learning rate, parameter groups, weight decay versus loss regularization, warm-up, step/exponential/cosine schedules, plateau scheduling, OneCycle, restarts, EMA/SWA",
    verification:
      "Plot actual learning rates and updates; test checkpoint/resume including optimizer and scheduler state",
    status: "Planned",
  },
  {
    id: "AI-15",
    scope:
      "Initialization, symmetry breaking, Xavier/He concepts, distribution scale, seed control and reproducibility limits",
    verification:
      "Compare activation/gradient distributions across depth and initialization choices",
    status: "Planned",
  },
  {
    id: "AI-16",
    scope:
      "BatchNorm, LayerNorm, GroupNorm, InstanceNorm, RMSNorm; normalization axes; running statistics; affine parameters; train/eval differences; folding where valid",
    verification:
      "Normalize a small tensor manually; demonstrate a wrong-axis and wrong-mode bug",
    status: "Planned",
  },
  {
    id: "AI-17",
    scope:
      "Overfit/underfit, capacity, L1/L2 concepts, dropout/drop-path, early stopping, augmentation and transfer learning/frozen layers",
    verification:
      "Overfit a tiny dataset deliberately, then investigate a realistic generalization gap",
    status: "Planned",
  },
  {
    id: "AI-18",
    scope:
      "Convolution versus correlation; 1D/2D/3D; channels/filter banks; stride/padding/dilation; grouped/depthwise/pointwise/separable convolution; receptive field",
    verification:
      "Animate each multiply-accumulate; verify output dimensions and parameter/MAC counts",
    status: "Planned",
  },
  {
    id: "AI-19",
    scope:
      "Max/average/global/adaptive pooling, min pooling as a comparison operation, indices/unpooling, Lp/stochastic pooling concepts; strided convolution comparison",
    verification:
      "Compute values and backward routing on a tiny grid; inspect ties/padding and information loss",
    status: "Planned",
  },
  {
    id: "AI-20",
    scope:
      "Signal sampling/Nyquist/aliasing; image downsampling/upsampling; nearest/bilinear/bicubic/area; antialiasing; transposed convolution; resize-convolution; pixel shuffle; coordinate conventions",
    verification:
      "Resize a checkerboard and a known coordinate grid; inspect artifacts and alignment",
    status: "Planned",
  },
  {
    id: "AI-21",
    scope:
      "Residual/additive and concatenative skips; bottlenecks; inception branches; squeeze-excitation/channel/spatial attention; feature reuse; CSP-style blocks; SPP/SPPF concepts",
    verification:
      "Trace shapes and merge operations; compare ablations rather than attributing gains to names",
    status: "Planned",
  },
  {
    id: "AI-22",
    scope:
      "Backbone, stem/stages, neck, head, encoder/decoder; resolution/semantic/detail tradeoffs; feature taps and multi-task heads",
    verification:
      "Color-code and inspect a small network graph with shapes, strides and activation sizes",
    status: "Planned",
  },
  {
    id: "AI-23",
    scope:
      "Image pyramids versus feature pyramids; FPN top-down/lateral construction; PAN/PANet bottom-up path augmentation; BiFPN-style weighted fusion; add versus concat; scale selection",
    verification:
      "Build small multi-scale tensors; verify resize alignment, channel matching and connection direction",
    status: "Planned",
  },
  {
    id: "AI-24",
    scope:
      "Coupled/decoupled detector heads; class/box/objectness/quality branches where applicable; anchor-based/free formulations; box parameterizations; target assignment; sample matching; distributional box regression",
    verification:
      "Decode a tiny declared detector head and map boxes back to original image coordinates",
    status: "Planned",
  },
  {
    id: "AI-25",
    scope:
      "One/two-stage detection; proposals; RoI pooling/align; NMS/soft-NMS; top-k; class-aware/agnostic processing; set prediction/matching; version-specific YOLO designs",
    verification:
      "Compare duplicate suppression and matching with edge cases; state which architecture needs which operation",
    status: "Planned",
  },
  {
    id: "AI-26",
    scope:
      "Segmentation encoders/decoders, U-Net skip paths, FCN/DeepLab-style ideas, instance/panoptic outputs, depth/pose/keypoint heads, multi-task loss weighting",
    verification:
      "Verify mask sizes, interpolation, task labels and metric definitions",
    status: "Planned",
  },
  {
    id: "AI-27",
    scope:
      "LeNet/AlexNet/VGG/Inception/ResNet/DenseNet; MobileNet/ShuffleNet/EfficientNet; ConvNeXt; FCN/U-Net/DeepLab; representative detector families",
    verification:
      "Architecture cards explain the actual block change, training setup, cost and failure conditions; no “best network” ranking",
    status: "Planned",
  },
  {
    id: "AI-28",
    scope:
      "Tokens/patch embedding, positional encodings, Q/K/V, scaled dot-product attention, softmax axis, multi-head attention, residual/MLP/norm order, masks, ViT/hierarchical-window designs",
    verification:
      "Calculate tiny attention matrices; test tensor layouts, masking and memory scaling",
    status: "Planned",
  },
  {
    id: "AI-29",
    scope:
      "RNN/LSTM/GRU, temporal convolutions, temporal attention, frame sampling, state/reset, temporal leakage, DMS smoothing/hysteresis",
    verification:
      "Compare framewise and sequence decisions on an annotated miniature sequence",
    status: "Planned",
  },
  {
    id: "AI-30",
    scope:
      "Training-loop order, zeroing versus accumulating gradients, mixed precision/loss scaling, gradient accumulation, validation, checkpoints, freezing/fine-tuning, distributed-training concepts",
    verification:
      "Train a tiny task, interrupt/resume correctly, inspect NaN failure and reproducibility limits",
    status: "Planned",
  },
  {
    id: "AI-31",
    scope:
      "Accuracy/precision/recall/F1, confusion matrix, ROC/PR, AP/mAP, IoU/Dice, class/size/slice metrics, tracking IDs and metrics, calibration/reliability, uncertainty, confidence intervals",
    verification:
      "Calculate metrics by hand on a tiny dataset, then compare a reference evaluator and threshold sweeps",
    status: "Planned",
  },
  {
    id: "AI-32",
    scope:
      "Semi/self-supervision, pseudo-labeling, consistency, contrastive/masked pretraining, active learning/domain adaptation; RL state/action/reward/policy/value and exploration",
    verification:
      "Compare labeled/unlabeled roles; identify pseudo-label feedback errors and simulation assumptions",
    status: "Planned",
  },
  {
    id: "AI-33",
    scope:
      "Export/eval parity, ONNX/opsets, shape inference, graph partitioning, CPU fallback, layout conversion, constant folding, operator fusion, backend/plugin support",
    verification:
      "Compare intermediate tensors before/after export; localize the first divergence",
    status: "Planned",
  },
  {
    id: "AI-34",
    scope:
      "FP32/TF32/FP16/BF16/INT8 concepts as supported; quantization ranges, scales/zero points, symmetric/asymmetric, per-tensor/per-channel, PTQ/QAT, calibration, clipping/rounding",
    verification:
      "Quantize a small tensor, measure error and then evaluate task-level accuracy on representative data",
    status: "Planned",
  },
  {
    id: "AI-35",
    scope:
      "Pruning, sparsity, distillation, low-rank ideas, compiler/kernel selection, memory planning, batch/dynamic shapes, latency versus throughput",
    verification:
      "Measure an optimization including conversion/postprocess overhead and any accuracy change",
    status: "Planned",
  },
  {
    id: "AI-36",
    scope:
      "Voice/ASR/TTS and LLM/VLM compact track: spectrogram/tokenization/embedding, encoder-decoder, prefill/decode/KV cache, sampling/temperature/top-k/top-p, RAG/fine-tuning and evaluation",
    verification:
      "Explain generation sampling separately from image/data sampling; inspect a bounded illustrative workflow",
    status: "Planned",
  },
  {
    id: "GPUX-01",
    scope:
      "CPU versus GPU design, SIMD/SIMT, compute units/SMs, lanes/warps/subgroups, issue/latency hiding, occupancy, registers, caches, memory partitions, integrated/discrete paths",
    verification:
      "Draw data/execution flow; distinguish conceptual diagrams from actual measured hardware",
    status: "Planned",
  },
  {
    id: "GPUX-02",
    scope:
      "CUDA host/device split, runtime/driver APIs, contexts, launch syntax, grid/block/thread indices, 1D/2D/3D domains, boundary handling, build/architecture targets",
    verification: "Compile and test vector/image kernels on uneven dimensions",
    status: "Planned",
  },
  {
    id: "GPUX-03",
    scope:
      "CUDA global/shared/local/constant/texture memory, registers/spills, allocation/pitch, pinned/pageable, mapped/managed/UVA, migration/coherency and integrated-GPU caveats",
    verification:
      "Compare allocation/access paths with correctness and transfer accounting",
    status: "Planned",
  },
  {
    id: "GPUX-04",
    scope:
      "CUDA coalescing, shared-memory bank conflicts, tiling, divergence, warp collectives, atomics, memory ordering and block/grid synchronization limits",
    verification:
      "Validate reduction/scan/stencil kernels against CPU references; inject synchronization faults",
    status: "Planned",
  },
  {
    id: "GPUX-05",
    scope:
      "CUDA streams/events, dependencies, default-stream modes, overlap, async copies, memory pools, graph capture/instantiation/replay and host callbacks where supported",
    verification:
      "Plot the actual timeline and compare end-to-end time with device-event time",
    status: "Planned",
  },
  {
    id: "GPUX-06",
    scope:
      "CUDA tensor/matrix operations and precision, cuBLAS/cuDNN/CUB/Thrust roles, custom versus library kernels, occupancy versus useful throughput, roofline",
    verification:
      "Compare a small custom operation with an appropriate library and explain the result",
    status: "Planned",
  },
  {
    id: "GPUX-07",
    scope:
      "CUDA compilation/PTX/SASS, register/resource reports, CUDA-GDB, Compute Sanitizer modes, Nsight Systems/Compute and profiling perturbation",
    verification:
      "Repair an out-of-bounds/race example and investigate one measured bottleneck",
    status: "Planned",
  },
  {
    id: "GPUX-08",
    scope:
      "OpenCL discovery/capabilities, platforms/devices, contexts, queues, source/IL programs, build logs, kernels/arguments, NDRange and local/global sizes",
    verification:
      "Build and run a real minimal program; preserve and explain compiler diagnostics",
    status: "Planned",
  },
  {
    id: "GPUX-09",
    scope:
      "OpenCL address spaces, buffers/images/samplers, transfers/map-unmap, reference counts/lifetimes, alignment, host allocation flags and supported SVM capabilities",
    verification:
      "Verify memory transitions and reject assumptions that host-pointer flags guarantee zero-copy",
    status: "Planned",
  },
  {
    id: "GPUX-10",
    scope:
      "OpenCL in-order/out-of-order queues, event wait lists, profiling, flush/finish, barriers, atomics, memory scopes, subgroups and version-dependent features",
    verification:
      "Construct an explicit dependency graph; compare legal scheduling and measured timing",
    status: "Planned",
  },
  {
    id: "GPUX-11",
    scope:
      "OpenCL local-memory tiling, vector operations, image filters/reduction, native-math accuracy, build options, binary caches and cross-device portability",
    verification:
      "Match a CPU reference and record device-specific support/performance",
    status: "Planned",
  },
  {
    id: "GPUX-12",
    scope:
      "OpenGL context/state, core versus legacy concepts, object lifetime, VAO/VBO/EBO, attributes/uniforms, shaders/linking, drawing and coordinate spaces",
    verification:
      "Render a textured geometry example with a visible transform chain",
    status: "Planned",
  },
  {
    id: "GPUX-13",
    scope:
      "OpenGL textures/formats, samplers, filtering/mipmaps, pixel alignment, framebuffer attachments, depth/stencil/blending, sRGB, clipping/culling and offscreen render",
    verification:
      "Diagnose flipped images, color mistakes, incomplete FBOs and incorrect stride",
    status: "Planned",
  },
  {
    id: "GPUX-14",
    scope:
      "OpenGL buffer updates, mapping/PBOs, sync objects, readback stalls, multiple contexts, thread affinity, compute shaders/SSBOs where supported",
    verification:
      "Compare update/readback paths and locate a stall in a capture",
    status: "Planned",
  },
  {
    id: "GPUX-15",
    scope:
      "GLES versions/features, GLSL ES precision/qualifiers, extension queries, mobile/tile-based rendering considerations, texture formats, compute support where available",
    verification:
      "Port an appropriate example while documenting differences and numerical/image changes",
    status: "Planned",
  },
  {
    id: "GPUX-16",
    scope:
      "EGL displays/configs/contexts/surfaces, window/pbuffer/surfaceless capability, EGLImage, fence sync, DMA-BUF import attributes/modifiers and supported interop",
    verification:
      "Explain handle ownership and synchronize a documented camera-to-render path",
    status: "Planned",
  },
  {
    id: "GPUX-17",
    scope:
      "Vulkan instance/devices, queues/families, extensions/features, validation layers, object lifetime, command pools/buffers and submission",
    verification:
      "Build a minimal verified compute or draw application with clean validation output",
    status: "Planned",
  },
  {
    id: "GPUX-18",
    scope:
      "Vulkan memory heaps/types, host-visible/coherent/device-local, buffers/images, requirements, binding/suballocation, staging, mapping, flush/invalidate, tiling and layouts",
    verification:
      "Move known data across a declared path and validate host/device visibility",
    status: "Planned",
  },
  {
    id: "GPUX-19",
    scope:
      "Vulkan shader/SPIR-V workflow, descriptor sets/layouts, push constants, specialization constants, graphics/compute pipelines, render passes/dynamic rendering where supported",
    verification:
      "Bind resources correctly and debug a deliberate descriptor/format mismatch",
    status: "Planned",
  },
  {
    id: "GPUX-20",
    scope:
      "Vulkan execution versus memory dependencies, stages/access masks, barriers, image transitions, events, binary/timeline semaphores, fences and queue-family ownership",
    verification:
      "Repair a compute-write-to-read dependency; validation plus output correctness are both required",
    status: "Planned",
  },
  {
    id: "GPUX-21",
    scope:
      "Vulkan swapchain/acquire/present, frames in flight, resize/recreation, offscreen processing, compute-to-render and timestamp queries",
    verification:
      "Handle resizing and multiple frames without premature resource reuse",
    status: "Planned",
  },
  {
    id: "GPUX-22",
    scope:
      "Vulkan pipeline caches, allocation/descriptor strategy, command reuse, synchronization tuning, portability and feature negotiation",
    verification:
      "Profile a concrete workload; do not equate explicit control with automatic speedup",
    status: "Planned",
  },
  {
    id: "GPUX-23",
    scope:
      "Cross-API external memory/semaphores, DMA-BUF/EGL/CUDA/OpenCL/graphics interoperability, format/modifier agreement, ownership and completion",
    verification:
      "Produce a per-boundary compatibility matrix and copy/synchronization evidence",
    status: "Planned",
  },
  {
    id: "GPUX-24",
    scope:
      "HPC arithmetic intensity, Amdahl/Gustafson, roofline, cache/NUMA, vectorization, batching, multi-GPU/distributed context and power efficiency",
    verification:
      "Report a benchmark with measurement boundaries, accuracy and hardware/software configuration",
    status: "Planned",
  },
  {
    id: "SYSX-01",
    scope:
      "Gates/Boolean logic, combinational/sequential logic, registers/ALU/control/datapath, binary/hex/signed representations, fixed/floating point and endianness",
    verification: "Trace an instruction and decode a packed sensor value",
    status: "Planned",
  },
  {
    id: "SYSX-02",
    scope:
      "ISA versus microarchitecture, load/store, addressing modes, instruction formats, pipelines/hazards, forwarding, branch prediction, speculative/out-of-order execution and retirement",
    verification:
      "Relate simple C/assembly to a clearly labeled pipeline model",
    status: "Planned",
  },
  {
    id: "SYSX-03",
    scope:
      "Cache levels/lines/associativity/replacement, write policies, misses, false sharing, coherency versus consistency, bandwidth/latency and DRAM basics",
    verification:
      "Compare access patterns with a cache model and a real benchmark",
    status: "Planned",
  },
  {
    id: "SYSX-04",
    scope:
      "Physical/virtual/DMA addresses, MMU/page tables/TLB, page faults, IOMMU, huge pages, pinned/managed/shared/unified memory and cache maintenance",
    verification:
      "Map a buffer's ownership and address spaces without equating pointer values",
    status: "Planned",
  },
  {
    id: "SYSX-05",
    scope:
      "ARM A/R/M profiles, AArch64 registers/calling convention, privilege levels/exceptions, interrupt-controller concepts, barriers/weak ordering, NEON and capability-dependent extensions",
    verification:
      "Read a simple assembly function and identify ABI and ordering assumptions",
    status: "Planned",
  },
  {
    id: "SYSX-06",
    scope:
      "MCU/MPU/SoC, CPU/GPU/DSP/ISP/NPU/accelerator roles, interconnect/DMA, clocks/reset/PMIC, power domains, thermal/DVFS and real-time constraints",
    verification:
      "Explain a complete camera-to-accelerator path on a documented board",
    status: "Planned",
  },
  {
    id: "SYSX-07",
    scope:
      "Processes/threads/tasks, scheduling/preemption, priorities, interrupts, context/mode switch, starvation, priority inversion, deadlock and RTOS concepts",
    verification:
      "Simulate scheduling, then measure a relevant native workload",
    status: "Planned",
  },
  {
    id: "SYSX-08",
    scope:
      "Memory protection, allocation/fragmentation, paging, copy-on-write, virtual mappings, filesystems/VFS, descriptors/open-file descriptions, buffering/page cache and I/O",
    verification:
      "Trace fork/exec and file/mapping behavior with explicit ownership",
    status: "Planned",
  },
  {
    id: "SYSX-09",
    scope:
      "POSIX calls, errno, EINTR/partial I/O, blocking/nonblocking, poll/epoll, signals/masks/async-signal safety, wait/zombies, timerfd/eventfd and IPC",
    verification:
      "Build a bounded process/IPC example with correct cleanup and failure handling",
    status: "Planned",
  },
  {
    id: "SYSX-10",
    scope:
      "Pipes/FIFOs, POSIX/System V messages/shared memory, semaphores, Unix sockets/fd passing, network sockets, serialization and backpressure",
    verification:
      "Compare mechanisms with the same payload and observable timing/ownership",
    status: "Planned",
  },
  {
    id: "SYSX-11",
    scope:
      "Shell tokens/quoting/expansion, env/PATH, redirection/pipelines, exit codes, jobs/signals, Bash arrays/functions/getopts/traps and robust scripts",
    verification:
      "Verify a diagnostics script against filenames with spaces and injected failures",
    status: "Planned",
  },
  {
    id: "SYSX-12",
    scope:
      "Boot ROM/bootloader/kernel/init, device tree/overlays, firmware, rootfs/initramfs, systemd, kernel config/build/modules and cross toolchains",
    verification:
      "Inspect a board boot log and match each step to its responsibility",
    status: "Planned",
  },
  {
    id: "SYSX-13",
    scope:
      "Yocto recipes/layers/tasks/images, SDK/sysroot, Buildroot comparison, package dependencies, reproducible images and update/recovery concepts",
    verification:
      "Explain and reproduce a small versioned image or clearly documented host exercise",
    status: "Planned",
  },
  {
    id: "SYSX-14",
    scope:
      "Kernel context/lifetime, uaccess, char devices/file operations, ioctl ABI, device model/buses/probe/remove, devm, sysfs/debugfs and error paths",
    verification:
      "Implement a small controlled driver exercise with valid cleanup and user ABI",
    status: "Planned",
  },
  {
    id: "SYSX-15",
    scope:
      "Kernel mutex/spinlock/atomic/refcount/RCU concepts, IRQ/threaded IRQ/workqueues, sleeping versus atomic contexts, wait queues and teardown races",
    verification:
      "Identify a context violation and test teardown under activity",
    status: "Planned",
  },
  {
    id: "SYSX-16",
    scope:
      "DMA coherent/streaming APIs, scatter-gather, mapping lifetime, DMA-BUF export/import, dma-fence/reservation, CPU access sync and IOMMU interaction",
    verification:
      "Document the entire sharing and completion contract; source-check target-specific behavior",
    status: "Planned",
  },
  {
    id: "SYSX-17",
    scope:
      "Media controller/subdevices, V4L2 formats/controls/events, videobuf2 concepts, MMAP/USERPTR/DMA-BUF, planes/stride/timestamps and streaming lifecycle",
    verification:
      "Capture/replay with format checks, sequence accounting, timeouts and clean shutdown",
    status: "Planned",
  },
  {
    id: "SYSX-18",
    scope:
      "Kernel/user observability: dmesg, journal, strace, perf, ftrace, tracepoints, eBPF context, lockdep/KASAN/KCSAN/kmemleak where appropriate",
    verification:
      "Use a symptom to choose the tool and explain what the evidence does and does not establish",
    status: "Planned",
  },
  {
    id: "GST-01",
    scope:
      "GStreamer object model, elements/bins/pipelines, pads, links, static/request/sometimes pads, plugins, properties, signals and reference ownership",
    verification:
      "Construct a pipeline and trace every owned/reference-counted object",
    status: "Planned",
  },
  {
    id: "GST-02",
    scope:
      "Caps, features, negotiation versus allocation, capsfilters, transforms, dynamic pads, format/range/framerate/resolution mismatch and renegotiation",
    verification:
      "Diagnose “not negotiated” with actual negotiated caps and a minimal reproduction",
    status: "Planned",
  },
  {
    id: "GST-03",
    scope:
      "NULL/READY/PAUSED/PLAYING, preroll, live sources, bus/messages/errors/EOS, state transitions and main-loop integration",
    verification:
      "Implement start/pause/resume/error/EOS/stop correctly in a C/C++ application",
    status: "Planned",
  },
  {
    id: "GST-04",
    scope:
      "GstBuffer/GstMemory/GstSample/GstMeta, mapping, writability, refcounts, allocators, buffer pools and allocation queries",
    verification:
      "Trace allocation/copy/ownership; account for buffer reuse and CPU mappings",
    status: "Planned",
  },
  {
    id: "GST-05",
    scope:
      "PTS/DTS/duration, clocks/base time/running time/segments, synchronization, latency queries, QoS, jitter and timestamp provenance",
    verification:
      "Explain a late frame and distinguish capture, pipeline and display timing",
    status: "Planned",
  },
  {
    id: "GST-06",
    scope:
      "queue/multiqueue/tee, streaming threads, blocking, leaky/drop behavior, backpressure, pad probes, dynamic pipeline changes and shutdown",
    verification:
      "Slow one branch and observe effects; repair an accumulating-latency or deadlock case",
    status: "Planned",
  },
  {
    id: "GST-07",
    scope:
      "appsrc/appsink, callbacks/pull modes, timestamps, caps, blocking/queue limits and C++/OpenCV ownership integration",
    verification:
      "Pass images both ways with bounded latency and correct lifetime",
    status: "Planned",
  },
  {
    id: "GST-08",
    scope:
      "Hardware codecs/plugins, DMA-BUF/capability-specific memory, GPU/ISP transforms, zero-copy evidence, pitch/planes and supported display/inference interoperability",
    verification:
      "Identify copies and sync boundaries rather than inferring zero-copy from a pipeline string",
    status: "Planned",
  },
  {
    id: "GST-09",
    scope:
      "Video encode/decode/parser/container roles, intra/inter frames, GOP/keyframes, latency/buffering, RTP/RTCP/RTSP and jitter buffers",
    verification:
      "Compare local/replayed network video with deliberate packet delay/loss",
    status: "Planned",
  },
  {
    id: "GST-10",
    scope:
      "gst-inspect, gst-launch, GST_DEBUG categories, DOT graphs, tracers, latency/leak analysis, minimal custom transform plugin and packaging",
    verification:
      "Repair a negotiation/lifetime/timing fault; explain when a plugin is preferable to application callbacks",
    status: "Planned",
  },
  {
    id: "NET-01",
    scope:
      "Layering/encapsulation, frames/packets/segments, MAC versus IP, MTU, throughput/goodput/latency/jitter/loss, bandwidth-delay product and queues",
    verification:
      "Follow one payload through headers and estimate end-to-end timing",
    status: "Planned",
  },
  {
    id: "NET-02",
    scope:
      "Ethernet PHY/MAC, switching, broadcast/multicast, VLANs, ARP/neighbor discovery, IPv4/IPv6, CIDR/subnets, routing, NAT, DHCP and DNS",
    verification:
      "Diagnose a controlled connectivity failure using addresses, routes and captures",
    status: "Planned",
  },
  {
    id: "NET-03",
    scope:
      "UDP datagrams versus TCP byte streams, handshake/close, sequence/acknowledgment, retransmission, flow/congestion control, socket buffering, framing and partial I/O",
    verification:
      "Implement a small client/server pair that handles split/coalesced reads and disconnects",
    status: "Planned",
  },
  {
    id: "NET-04",
    scope:
      "Socket lifecycle/options, nonblocking connect/I/O, poll/epoll, timeouts/retries, endian conversion, serialization, checksums, CRC and protocol versioning",
    verification:
      "Test malformed/truncated messages, bounded buffers and orderly resource cleanup",
    status: "Planned",
  },
  {
    id: "NET-05",
    scope:
      "HTTP/REST, TLS/certificates concepts, WebSockets, MQTT QoS/retained/session behavior, pub-sub versus request-response and reconnect policies",
    verification:
      "Stream synthetic telemetry with duplicates/drop/reconnect and declared delivery semantics",
    status: "Planned",
  },
  {
    id: "NET-06",
    scope:
      "RTP/RTCP/RTSP, codec payloads, packetization, timestamps, jitter buffers, buffering versus latency and network-video synchronization",
    verification:
      "Correlate capture timestamps, packet timing and decoded frame age",
    status: "Planned",
  },
  {
    id: "NET-07",
    scope:
      "UART framing/baud/parity/voltage, SPI modes/chip select, I2C addressing/pull-ups/ACK/clock stretching, GPIO/interrupts and logic levels",
    verification:
      "Decode a trace and diagnose framing, clock or missing-ACK failures",
    status: "Planned",
  },
  {
    id: "NET-08",
    scope:
      "CAN/CAN FD identifiers/arbitration, bit timing, stuffing, ACK/error frames, bus states/termination, acceptance filters, signals/DBC concepts and LIN context",
    verification:
      "Parse/replay a known trace; calculate an explicitly assumed load budget",
    status: "Planned",
  },
  {
    id: "NET-09",
    scope:
      "UDS sessions/services, DTCs, positive/negative responses, timing, addressing, ISO-TP segmentation/flow control, DoIP and OBD context",
    verification:
      "Exercise a simulated diagnostic state machine including timeout and negative-response handling",
    status: "Planned",
  },
  {
    id: "NET-10",
    scope:
      "Automotive Ethernet, SOME/IP/service discovery, DDS discovery/QoS, ROS 2 transport relationship, PTP clock synchronization and TSN concepts",
    verification:
      "Separate clock alignment, delivery reliability and application freshness in a design exercise",
    status: "Planned",
  },
  {
    id: "NET-11",
    scope:
      "MIPI CSI-2 packet/virtual-channel/lane concepts, D-PHY/C-PHY awareness, I2C/CCI control, GMSL/FPD-Link SerDes and trigger/frame synchronization",
    verification:
      "Diagnose missing frames using sensor, link and receiver evidence",
    status: "Planned",
  },
  {
    id: "NET-12",
    scope:
      "USB enumeration/endpoints/transfer types/UVC, PCIe lanes/link/enumeration/BAR/DMA/MSI concepts, I2S/audio basics, Wi-Fi/BLE roles",
    verification:
      "Explain how the selected peripheral becomes usable by an application and which layer failed",
    status: "Planned",
  },
  {
    id: "NET-13",
    scope:
      "Time domains, hardware/software timestamps, clock offset/drift, transport delay, buffering, packet/frame sequence and freshness",
    verification:
      "Align two streams and show why arrival order alone does not establish capture synchronization",
    status: "Planned",
  },
  {
    id: "NET-14",
    scope:
      "Wireshark/tshark, tcpdump, ip/ss/ethtool, ping/traceroute concepts, iperf, controlled loss/delay, SocketCAN/can-utils and protocol decoders",
    verification:
      "Choose the shortest diagnostic sequence that distinguishes two plausible causes",
    status: "Planned",
  },
  {
    id: "SEN-01",
    scope:
      "Sensor classification; physical quantity, transduction, transfer function, sensitivity, resolution, range, accuracy/precision, repeatability, bias, noise, drift, hysteresis, bandwidth and latency",
    verification: "Read a datasheet and build a units/uncertainty budget",
    status: "Planned",
  },
  {
    id: "SEN-02",
    scope:
      "ADC/DAC concepts, quantization, analog conditioning, antialiasing, sampling rate versus bandwidth, calibration and clock/trigger synchronization",
    verification:
      "Distinguish measurement noise, quantization and aliasing with numerical examples",
    status: "Planned",
  },
  {
    id: "SEN-03",
    scope:
      "CMOS/CCD, photodiodes/readout, rolling/global shutter, Bayer/RGB-IR/mono, HDR, event cameras, thermal/NIR, optical filters and illumination",
    verification:
      "Choose camera properties for a declared scene and explain failure conditions",
    status: "Planned",
  },
  {
    id: "SEN-04",
    scope:
      "Monocular/stereo/fisheye, lenses/projection models, FOV/DOF/MTF, distortion, intrinsics/extrinsics, calibration targets and reprojection error",
    verification:
      "Verify calibration/projection on known points and unseen images",
    status: "Planned",
  },
  {
    id: "SEN-05",
    scope:
      "LiDAR time-of-flight/scanning/returns/intensity, radar range/Doppler/angle, ultrasonic time-of-flight, structured-light/ToF depth",
    verification:
      "Compare range/resolution/occlusion/weather/interference tradeoffs under explicit assumptions",
    status: "Planned",
  },
  {
    id: "SEN-06",
    scope:
      "Accelerometer/gyroscope/magnetometer, IMU biases/noise and integration drift, GNSS/RTK context, encoders, wheel odometry and time alignment",
    verification:
      "Propagate a small motion example with noise and show what another sensor can constrain",
    status: "Planned",
  },
  {
    id: "SEN-07",
    scope:
      "Temperature/pressure/Hall/current/proximity/touch/force sensors, microphones and supporting machine-health measurements",
    verification:
      "Relate peripheral measurements to board diagnostics and embedded use cases",
    status: "Planned",
  },
  {
    id: "SEN-08",
    scope:
      "Sensor electrical interfaces, power/reset/clock, trigger polarity, grounding/levels, cable/link budget, EMI context and environmental constraints",
    verification:
      "Trace a bring-up failure from measurement to driver/application symptom",
    status: "Planned",
  },
  {
    id: "SEN-09",
    scope:
      "Sensor characterization: noise/dark/flat-field images, color charts, distortion/focus/MTF test concepts, synchronization and thermal drift",
    verification:
      "Produce a repeatable measurement protocol and label equipment-limited conclusions",
    status: "Planned",
  },
  {
    id: "SEN-10",
    scope:
      "Sensor fusion contracts: frame/unit/timestamp, calibration version, confidence/covariance, validity, missing data and degraded behavior",
    verification:
      "Validate a mixed-sensor message schema and fault-replay dataset",
    status: "Planned",
  },
  {
    id: "DEV-01",
    scope:
      "Digital multimeter, bench power supply, current/power analyzer and thermal measurement",
    verification:
      "Choose a measurement, understand units/bandwidth/limitations and distinguish power problems from software symptoms",
    status: "Planned",
  },
  {
    id: "DEV-02",
    scope: "Oscilloscope, logic analyzer and protocol decoding",
    verification:
      "Select relevant timing/trigger/sample settings; interpret reset, clock, UART/I2C/SPI or synchronization traces",
    status: "Planned",
  },
  {
    id: "DEV-03",
    scope:
      "UART console, USB serial, JTAG/SWD probe, OpenOCD/vendor debugger, flash/recovery tools",
    verification:
      "Distinguish console, debug and programming paths; explain recovery before changing a target",
    status: "Planned",
  },
  {
    id: "DEV-04",
    scope:
      "Camera test charts, controlled illumination, calibration rigs, capture/SerDes/interface tools",
    verification:
      "Build a repeatable optical/acquisition experiment and document fixtures/calibration",
    status: "Planned",
  },
  {
    id: "DEV-05",
    scope:
      "Host Mac, Linux workstation/VM, embedded development board and remote target",
    verification:
      "Know where portable code, Linux APIs, GPU kernels, cross compilation and target measurement can actually run",
    status: "Planned",
  },
  {
    id: "DEV-06",
    scope: "NVIDIA GPU workstation, edge GPU/NPU board and simulator machine",
    verification:
      "Separate host compute, deployment target and simulator requirements; record the hardware/software capability matrix",
    status: "Planned",
  },
  {
    id: "DEV-07",
    scope: "SIL/HIL/PIL benches, signal injection/DAQ and sensor replay rigs",
    verification:
      "Identify what is simulated, what is real, where timestamps originate and which requirements the setup can test",
    status: "Planned",
  },
  {
    id: "DEV-08",
    scope: "Robot/vehicle test setups and simulation environments",
    verification:
      "Link coordinate frames, sensors, actuators, control loops, recording and evaluation without implying a toy simulation validates a real vehicle",
    status: "Planned",
  },
  {
    id: "TOOL-01",
    scope:
      "GCC/Clang, CMake/Ninja/Make, cross-toolchains/sysroots, pkg-config, Git and CI",
    verification:
      "Configure/build/test/package a small host/target project; diagnose compile/link/ABI/dependency failures",
    status: "Planned",
  },
  {
    id: "TOOL-02",
    scope:
      "GDB/LLDB, core dumps, addr2line/nm/readelf/objdump, sanitizers, cppcheck/clang-tidy and Valgrind where supported",
    verification:
      "Move from symptom to minimal reproducer, diagnostic evidence, fix and regression test",
    status: "Planned",
  },
  {
    id: "TOOL-03",
    scope:
      "perf/ftrace/LTTng/eBPF context, scheduler/I/O/memory tools and flame graphs",
    verification:
      "Measure a real bottleneck and explain sampling/instrumentation limitations",
    status: "Planned",
  },
  {
    id: "TOOL-04",
    scope:
      "Nsight Systems/Compute/Graphics, CUDA-GDB, Compute Sanitizer, RenderDoc and Vulkan validation layers where supported",
    verification:
      "Inspect CPU/GPU overlap, shaders/resources, incorrect synchronization and kernel correctness",
    status: "Planned",
  },
  {
    id: "TOOL-05",
    scope:
      "v4l2-ctl/media-ctl/v4l2-compliance, GStreamer inspection/debug/tracers, FFmpeg/ffprobe and OpenCV",
    verification:
      "Inspect a camera/video pipeline at format, allocation, timing, codec and image levels",
    status: "Planned",
  },
  {
    id: "TOOL-06",
    scope:
      "PyTorch, NumPy, ONNX tools, graph viewers such as Netron, model evaluators and experiment tracking",
    verification:
      "Inspect tensors/graphs, compare checkpoints, reproduce training and isolate conversion errors",
    status: "Planned",
  },
  {
    id: "TOOL-07",
    scope:
      "TensorRT and supported NVIDIA SDK tools; QAIRT/QNN tools; Renesas DNN/RoX tools",
    verification:
      "Convert, deploy, profile and validate a model with the exact SDK/BSP support recorded",
    status: "Planned",
  },
  {
    id: "TOOL-08",
    scope:
      "Wireshark/tshark/tcpdump, SocketCAN/can-utils, CANoe/CANalyzer and related licensed tools where available",
    verification:
      "Decode traffic, reproduce a network/bus fault and distinguish protocol from application errors",
    status: "Planned",
  },
  {
    id: "TOOL-09",
    scope:
      "GoogleTest/Catch2/CTest, pytest, coverage tools, fuzz/property tools, VectorCAST, static-analysis/safety tools",
    verification:
      "Connect a requirement to an executable test, result, coverage and limitation",
    status: "Planned",
  },
  {
    id: "TOOL-10",
    scope:
      "ROS 2 CLI/launch/TF/RViz/bags, Gazebo, CARLA, Isaac Sim/ROS/Lab, MATLAB/Simulink/CarSim where applicable",
    verification:
      "Build one bounded reproducible scenario and explain what each tool owns",
    status: "Planned",
  },
  {
    id: "TOOL-11",
    scope:
      "Docker/containers, package/environment management, artifact/dataset tracking, local object-storage exercises and basic cloud tooling",
    verification:
      "Reproduce an environment and move versioned artifacts without embedding secrets in the website",
    status: "Planned",
  },
  {
    id: "TOOL-12",
    scope:
      "Vendor board provisioning, BSP/kernel build, tracing/profiling, firmware update and recovery tools",
    verification:
      "Follow the documented board version, preserve recovery options and collect diagnostic evidence",
    status: "Planned",
  },
  {
    id: "VFY-01",
    scope:
      "Requirements, acceptance criteria, traceability, verification versus validation, independent V&V, assumptions and test oracles",
    verification:
      "Map one system requirement through design, test, result and unresolved limits",
    status: "Planned",
  },
  {
    id: "VFY-02",
    scope:
      "Unit/component/integration/system/end-to-end; host versus target; mocks/stubs/fakes; deterministic fixtures",
    verification:
      "Test a camera/model boundary with both a fake and an available real implementation",
    status: "Planned",
  },
  {
    id: "VFY-03",
    scope:
      "Equivalence partitions, boundaries, negative cases, state transitions, decision tables, combinatorial and property/metamorphic tests",
    verification:
      "Explain why a chosen case can reveal a specific class of defect",
    status: "Planned",
  },
  {
    id: "VFY-04",
    scope:
      "Static analysis, compiler warnings, coding rules, runtime sanitizers, leak/race/use-after-free/overflow diagnostics",
    verification:
      "Diagnose representative defects while documenting false-positive/coverage limitations",
    status: "Planned",
  },
  {
    id: "VFY-05",
    scope:
      "Statement/branch/condition/MC/DC, mutation testing, coverage exclusions and unreachable code",
    verification:
      "Demonstrate that high coverage can coexist with a wrong assertion or missing requirement",
    status: "Planned",
  },
  {
    id: "VFY-06",
    scope:
      "Fuzzing, malformed inputs, protocol parser robustness, bounded resources and recovery",
    verification: "Minimize one failing input and add a focused regression",
    status: "Planned",
  },
  {
    id: "VFY-07",
    scope:
      "Math/operator testing: shapes/dtypes/strides, padding/borders, gradients, tolerances, overflow/underflow/NaNs",
    verification:
      "Compare against independent small references; handle nondifferentiability and floating-point uncertainty explicitly",
    status: "Planned",
  },
  {
    id: "VFY-08",
    scope:
      "Activation/loss/optimizer tests: values/derivatives, update state, zero gradients, accumulation, parameter freezing and resume",
    verification:
      "Hand-calculated cases plus framework comparison with the declared configuration",
    status: "Planned",
  },
  {
    id: "VFY-09",
    scope:
      "Network tests: one-batch overfit, label shuffle sanity check, gradient/activation inspection, train/eval and checkpoint round-trip",
    verification:
      "Identify a broken training pipeline before spending a large training budget",
    status: "Planned",
  },
  {
    id: "VFY-10",
    scope:
      "Dataset/model evaluation: leakage/annotation audits, class/condition slices, threshold sweeps, calibration, robustness/OOD and confidence intervals",
    verification:
      "Retain split identities, metric definition and uncertainty rather than one headline accuracy",
    status: "Planned",
  },
  {
    id: "VFY-11",
    scope:
      "Export/quantization/backend parity, unsupported-operator fallback, intermediate activations, preprocessing/postprocessing and dynamic shapes",
    verification:
      "Localize the first mismatch and compare task-level accuracy as well as tensor error",
    status: "Planned",
  },
  {
    id: "VFY-12",
    scope:
      "GPU/graphics: indexing, synchronization, races, precision, resource lifetime, barriers/layouts, image comparisons and validation layers",
    verification:
      "Require correct output plus available diagnostic checks; a clean tool report alone is insufficient",
    status: "Planned",
  },
  {
    id: "VFY-13",
    scope:
      "Camera/media: sequence/timestamp continuity, colors/stride/planes, synchronization, black/corrupt frames, disconnect/reconnect and EOS",
    verification:
      "Reproduce the fault with traceable input and verify recovery/shutdown",
    status: "Planned",
  },
  {
    id: "VFY-14",
    scope:
      "Timing/performance: warm-up, device versus wall time, p50/p95/p99, throughput/frame age, jitter, allocations/copies, CPU/GPU load",
    verification:
      "Preserve workload/configuration and compare distributions, not a single fastest measurement",
    status: "Planned",
  },
  {
    id: "VFY-15",
    scope:
      "Stress/load/soak/thermal/power, resource exhaustion, storage/network delays, clock variation and repeated start/stop",
    verification:
      "Observe bounded memory, latency, recovery and degradation under the declared scenario",
    status: "Planned",
  },
  {
    id: "VFY-16",
    scope:
      "MIL/SIL/PIL/HIL/VIL, fault injection, replay, scenario coverage, simulated versus measured signals",
    verification:
      "State exactly which component is real and which requirement the setup can support",
    status: "Planned",
  },
  {
    id: "VFY-17",
    scope:
      "Functional safety/SOTIF/process context, FMEA/FTA, diagnostic coverage concepts, tool qualification and independent review",
    verification:
      "Explain educational evidence versus a product's actual safety/certification process",
    status: "Planned",
  },
  {
    id: "VFY-18",
    scope:
      "Statistical reasoning: repeated trials, variability, uncertainty, bootstrapping where appropriate, hypothesis-test assumptions and multiple-comparison caution",
    verification:
      "Avoid claiming a gain from noise or data leakage; report assumptions and effect size",
    status: "Planned",
  },
  {
    id: "VFY-19",
    scope:
      "Website/lab correctness: navigation, keyboard/zoom/theme, offline assets, storage failures, Stop/Reset, stale run output and source integrity",
    verification:
      "Confirm the lesson interface and numerical/code outputs remain usable and truthful",
    status: "Planned",
  },
];
