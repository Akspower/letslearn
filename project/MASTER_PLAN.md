# Active delivery update

Follow [FAST_DELIVERY.md](FAST_DELIVERY.md) for focused verification and larger connected batches. It overrides older process requirements; no subject has been removed.

> Current status: ../PROJECT_STATUS.md and review/AUDIT.md supersede historical checkpoint counts in this plan. This curriculum plan was restored because the uploaded handoff referenced it but the uploaded archive omitted it.

> **Current milestone: C++ and algorithms complete — 34/34 planned topic groups, 136/136 content gates, 40 lessons.** The current package includes the topic-by-topic audit, 93 native example checks across 54 sources, 14 acceptance cases, 41 automated tests and final browser verification. Whole-project progress: **168/968 (17.4%)**. Offline verification is deferred at the user's instruction and does not block content acceptance. Next: AI/ML/DL, then CV/perception.

> The detailed plan and earlier checkpoint history below retain the original scope. Earlier counts describe historical stages; `project/CPP_ACCEPTANCE.md` and `project/PROGRESS.md` in the website ZIP are the current authority.

# Embedded & Perception Engineering Studio
## Master plan for Aditya Kumar Sharma

**Version:** 1.6 · **Date:** 3 November 2026 · **Stage:** internal development checkpoint; one complete final delivery

**Current boundary:** The target is one complete, connected website delivered as one final package. Intermediate builds are internal checkpoints, not releases the user must collect or merge. The working project has seventeen lessons and a real packaged C++ compiler. Baseline 1 progress is 56/968 acceptance checks (5.8%): 40 content checks, 16 feature checks, no final whole-product acceptance yet. Public learning pages are timeless, general-purpose and organized as subject → topic → lesson. No public deployment or target-board execution is claimed.

**Revision history:** Version 1.6 records the five-lesson image-to-model block, shared visual engine and 56/968 accepted checks (section 37). Version 1.5 records expression/sequencing and copy/move/elision lessons with actual compiler evidence (section 36). Version 1.4 adds C++ buffer/view coverage, GPU indexing and handoff models, native source projects and verification evidence (section 35). Version 1.3 records the one-final-delivery contract, timeless subject navigation, public reuse license, auditable progress baseline and next C++ implementation evidence (section 34). Version 1.2 adds the build checkpoint, validation boundary and two-source intake in section 33. Version 1.1 added a detailed coverage checklist in sections 23–32 for AI operators/architectures, GPU APIs, OS/COA/ARM/Linux, GStreamer, networks, sensors, development tools and testing. These sections govern depth where the earlier overview was too broad.

**Working product name:** Fieldwork — Engineering Studio. Preserve the established technical workspace design and navigation.

## 1. Purpose and priorities

Build a durable personal engineering reference and interactive learning environment that connects C++, embedded Linux, camera systems, computer vision, perception, AI deployment and heterogeneous computing. It should help Aditya understand a concept from first principles, change a small example, inspect the outcome, diagnose a production failure, and revise the same topic before an interview.

The center of gravity is production C++ and embedded perception. Existing experience with Jetson, V4L2, DMA-BUF/EGL/CUDA, multi-camera surround view, DMS, TensorRT and testing supplies motivating examples. Coverage must still explain prerequisites rather than assume that practical familiarity means every underlying concept is clear.

The home Mac is useful for portable C++, mathematics, browser experiments and some host tools. Target Linux and board labs need their own environments. Access to Qualcomm and Renesas hardware is not assumed. Their exact board/carrier, BSP, SDK and documentation access will be recorded before runnable board-specific instructions are written.

### Depth priorities

| Depth | Areas | Intended outcome |
|---|---|---|
| Highest | C++ semantics and internals; ownership; concurrency; Linux/camera memory flow; CV/perception; inference optimization; GPU kernels | Explain the mechanism, implement it, debug it, measure it and defend a design choice |
| Substantial | Camera physics and ISP; embedded Linux/drivers; Jetson, IQ-9075 and R-Car V4H; graphics/compute interop; protocols; testing; system design | Build and troubleshoot realistic subsystems using documented platform constraints |
| Supporting | ROS 2; robotics mathematics; simulation; DSA; cloud/data handling | Connect surrounding systems without turning the site into unrelated courses |
| Compact but accurate | Voice pipelines; LLMs, VLMs and generative AI | Understand architecture, deployment costs and links to perception; avoid displacing the core tracks |

The 5–7-year usefulness goal means stable fundamentals, reproducible examples and maintainable version notes. It does not mean freezing today's SDK commands or claiming a finished encyclopedia of every technology.

## 2. Requirements that will govern the build

| ID | Requirement | Acceptance evidence |
|---|---|---|
| R01 | Open the core product by double-clicking index.html | Test the release through file URLs with network disabled; lessons, navigation, search and core visualizations work |
| R02 | Publish the same core later on GitHub Pages | Test a repository subpath, relative assets, hash routes and reloads; no required server application |
| R03 | Simple explanation plus real technical depth | Every substantial lesson has intuition, mechanism, assumptions, a worked example and failure cases |
| R04 | Immediate revision | Each completed lesson has a short recall card and a five-minute review; neither replaces the deep lesson |
| R05 | Editable code and honest output | Show real compiler output where supported; identify walkthroughs, simulations and recorded output explicitly |
| R06 | Strong C++ coverage | Use the chapter checklist in section 6 and a versioned compiler/standard matrix |
| R07 | Visual understanding | Use a diagram or interactive experiment where it explains behavior; include a static explanation/fallback |
| R08 | Coherent navigation | Persistent place in the path, breadcrumbs, prerequisites, previous/next and search; links preserve orientation |
| R09 | Day/night and responsive layouts | Light/dark/system modes, keyboard access, zoom checks, contained code/table scrolling |
| R10 | Real systems and board relevance | Connect concepts to the three board tracks and to end-to-end projects |
| R11 | Source reliability | Distinguish language guarantees, implementation behavior, measured observations and explanatory models |
| R12 | Reproducible examples | Retain source, dependency versions, compiler flags, test commands and evidence |
| R13 | No required account, API key or cloud bill | Core study experience is local; optional integrations are clearly separate |
| R14 | Continuity across sessions | Persist a project checkpoint, decisions, completed work, unresolved issues and the exact next task |
| R15 | Maintainability | Stable topic IDs, dependency links, source records, migrations and tested release packages |
| R16 | Breadth without empty placeholders | Mark planned material as planned; a topic is not complete because it has a card or a definition |
| R17 | Original teaching and reusable assets | Write fresh explanations and examples; record licenses for third-party code, media and datasets |
| R18 | Exportable personal state | Export/import notes, bookmarks and progress; browser storage is convenience, not the only copy |
| R19 | Explicit subtopic coverage | Map the leaf concepts in sections 24–29 to explanations, comparisons, examples and checks; a broad title does not establish completion |
| R20 | Independent GPU and multimedia depth | Provide full CUDA/OpenCL/GL/GLES/EGL/Vulkan and GStreamer sequences with supported native labs, not just API comparisons |

## 3. Initial reference review

The ten supplied PDFs total **663 physical pages**. Text was extracted from all ten; contents/opening sections and representative body sections were inspected. Three representative pages were also rendered to inspect presentation. This is a structural planning review, not a line-by-line technical audit or certification of all examples.

| Reference | Physical pages | Use in planning |
|---|---:|---|
| [CameraSystems_Handbook.pdf](https://chatgpt.com/library?file_id=libfile_cceba2eaece081918d0dbd5b3ee4654f&account_id=personal) | 196 | Camera pipeline, optics, sensor interfaces, kernel and platform coverage |
| [LiDAR_Object_Detection_Book.pdf](https://chatgpt.com/library?file_id=libfile_85e3fc12a8e08191a37075ade91f2fec&account_id=personal) | 66 | Point-cloud representations, detection, geometry and approachable visual explanation |
| [perception_book.pdf](https://chatgpt.com/library?file_id=libfile_e2b16d53105c8191ac64435aacd26e73&account_id=personal) | 105 | Cross-domain perception, DMS, tracking and deployment connections |
| [AIML 3.pdf](https://chatgpt.com/library?file_id=libfile_7697e099cad88191a3cc8c762543891b&account_id=personal) | 20 | AI/ML topic checklist and formula/revision patterns |
| [Computer Vision 2.pdf](https://chatgpt.com/library?file_id=libfile_240196ddc46c8191b868f0a99220a6a5&account_id=personal) | 21 | Optics, ISP, image processing and platform-related topic inventory |
| [CPP + EXTRA BOOK PART 2(1).pdf](https://chatgpt.com/library?file_id=libfile_26dec45202d08191a99d4d9fb6d1c06a&account_id=personal) | 93 | Modern library, concurrency, compiler/runtime and embedded C++ coverage |
| [CPP BOOK PART 1(1).pdf](https://chatgpt.com/library?file_id=libfile_80b383f4a64c8191aa6b2749cd167f61&account_id=personal) | 105 | C++ foundations, lifetime, object model and standard-library progression |
| [Embedded 4.pdf](https://chatgpt.com/library?file_id=libfile_ea0d57dac97881919c820edbf99d988d&account_id=personal) | 24 | Architecture, memory, boot, Linux and driver topic checklist |
| [Maths,Physics and camera 1.pdf](https://chatgpt.com/library?file_id=libfile_afa994a770b08191add26630afa1788c&account_id=personal) | 16 | Mathematics/physics prerequisites and intuition-first teaching |
| [Miscellaneous 5.pdf](https://chatgpt.com/library?file_id=libfile_5917c65e867c8191996ac4eefecb625d&account_id=personal) | 17 | DSA, graphics, GPU and systems connections |

### What should improve beyond the PDFs

- Convert broad, compressed reference coverage into prerequisite-aware lessons with observable experiments.
- Replace encoding damage, cramped examples and ambiguous diagrams with consistent typography and tested responsive components.
- Add a common vocabulary across camera geometry, tensor layouts, memory layouts, concurrency and deployment.
- Add diagnosis: symptoms, plausible causes, a discriminating measurement, the fix and a regression test.
- Verify technical details independently instead of copying assertions because they appear in a reference.
- Connect formulas to units, physical assumptions, valid ranges, a numerical example and a counterexample.
- Distinguish approximate educational timings from actual benchmark measurements.

One sampled issue illustrates the need for an audit: physical page 9 of C++ Part 1 labels `int8_t x = 127; x = x + 1;` simply as signed-overflow undefined behavior. The addition uses integer promotion, so the addition itself does not overflow int; conversion back to the narrow signed type is a separate, standard-version-sensitive question. The current C++ draft specifies integral conversion using congruence modulo the destination width. The new site must distinguish this from actual arithmetic overflow in `int`. This is an example of a correction needed, not a judgment on every page. See source S10.

### Intake method

The additional intake is recorded in section 20. For each new reference: record filename and page count; inspect structure and samples; map topics to existing IDs; record useful examples, gaps and questionable claims; then update the plan. Repeated coverage should improve one canonical lesson rather than create duplicate chapters. New books are reference inputs, not the limit of the curriculum.

## 4. One connected learning model

Use a recurring system: a vehicle or robot receives sensor measurements, transforms them, decides what they mean, and delivers a time-bounded result.

The journey is: physical scene → sensing and timestamps → transport → memory and ownership → preprocessing → inference/algorithms → tracking/fusion → application decision → output and observability. Reliability, timing and tests apply across the journey.

Examples return to the same ideas:

- A buffer lifetime bug connects RAII, asynchronous GPU execution, DMA-BUF ownership and corrupt frames.
- A wrong detection location connects letterboxing, coordinate transforms, tensor decoding and rendering.
- A stuttering display connects queue depth, backpressure, fences, synchronization and frame age.
- A low-light failure connects exposure, motion blur, ISP processing, dataset distribution and confidence calibration.
- A model port connects operator support, quantization, tensor layouts, compiler lowering and backend fallback.

Teach in clear English, with short familiar analogies. A small Hinglish intuition note can be useful when it clarifies an idea, but code, terms, units and mathematical notation remain consistent. Every analogy must state where it stops matching the real mechanism.

## 5. Lesson contract: short to deep, in the same place

Each substantial lesson has these parts. Small lessons can combine adjacent parts without padding.

| Layer | Contents | Reader's question |
|---|---|---|
| Recall | One sentence, key rule, formula or code pattern, common trap | What do I need to remember immediately? |
| Intuition | Concrete analogy and diagram | Why does this exist? |
| Mechanism | Precise definitions, state/data flow and assumptions | What actually happens? |
| Worked example | Tiny numbers or a complete small program | Can I follow every step? |
| Experiment | Editable code or sliders; reset, compare and stop | What changes when I change this? |
| Production connection | Camera, GPU, robotics or systems example | Where does this matter in my work? |
| Debugging | Deliberate fault, observed symptom, investigation and repair | How do I recognize and fix failure? |
| Deeper details | ABI, math derivation, complexity, memory order or hardware conditions | What does an experienced engineer need to know? |
| Practice | Prediction, implementation, diagnosis and design questions | Can I use it independently? |
| Interview | Concise answer, follow-ups, misconception and tradeoff | Can I explain it under pressure? |
| Evidence | Sources, versions, execution mode, validation date and limitations | What is guaranteed and what was observed? |

A formula card must include symbols and units, assumptions, a worked substitution, sensitivity to one input, a memory aid derived from the meaning, and a case where the formula does not apply. An example is focal length/FOV: the rectilinear model must not be silently applied to every fisheye projection.

A code card must include a complete executable example or explicitly identify an excerpt; compiler/standard/target; explanation of important lines; output conditions; modifications to try; tests; and a link to the relevant real system. Undefined behavior examples must say that there is no portable expected output. Unspecified ordering must not be taught as one guaranteed trace.

## 6. C++: the deepest curriculum

C++17 is the initial production baseline. C++20/23 additions get explicit badges and compiler/library support notes. Later standards are a maintained extension track, with availability verified before claims are made. Explain standard semantics separately from typical ABI implementation.

| Unit | Scope | Required experiment or engineering connection |
|---|---|---|
| CPP-01 | Source, translation units, preprocessing, compiling, assembling, linking, loading | Break and repair compile versus link errors; inspect artifacts |
| CPP-02 | Binary/hex, signedness, promotions, conversions, overflow, bit operations | Predict types as well as values; decode a sensor field |
| CPP-03 | Fundamental types, qualifiers, initialization, narrowing, auto, decltype | Compare initialization forms and deduced types |
| CPP-04 | Scope, names, linkage, storage duration and lifetime | Trace which objects exist at each point |
| CPP-05 | Pointers, references, arrays, decay, spans and const combinations | Draw ownership/aliasing; distinguish a pointer from its pointee |
| CPP-06 | Expressions, sequencing, evaluation order and value categories | Classify lvalues/xvalues/prvalues; reject invalid output questions |
| CPP-07 | Functions, overload resolution, conversions, defaults and lambdas | Explain which overload wins and what a capture owns |
| CPP-08 | Classes, access, invariants, construction, delegation and destruction | Trace member/base initialization and cleanup on failure |
| CPP-09 | Copy/move operations, rule of zero/five, elision and noexcept | Instrument copies/moves; explain that std::move is a cast |
| CPP-10 | RAII, unique/shared/weak ownership, custom deleters and cycles | Implement an fd wrapper and a frame-buffer owner |
| CPP-11 | Allocation, alignment, object representation, padding and pools | Inspect layout without treating one layout as universal |
| CPP-12 | Inheritance, overriding/hiding, dynamic dispatch and slicing | Modify virtual qualifiers and pointer/reference use |
| CPP-13 | Virtual destruction, pure virtual functions, abstract types and constructor dispatch | Predict legal traces; detect unsafe deletion patterns |
| CPP-14 | Multiple/virtual inheritance, casts, RTTI and typical ABI structures | Explain adjustments; label vptr/vtable visualizations as ABI models |
| CPP-15 | Error handling, exceptions, stack unwinding and guarantees | Test partial construction and strong/basic guarantees |
| CPP-16 | Templates, deduction, specialization, dependent names and instantiation | Read a diagnostic from cause to template context |
| CPP-17 | SFINAE, constraints/concepts, traits, constexpr and consteval | Express requirements without accidental overload ambiguity |
| CPP-18 | Vector/string/deque/list/associative containers and invalidation | Trigger then fix a dangling reference; measure allocations |
| CPP-19 | Iterators, algorithms, comparators, ranges and views | Contrast lazy evaluation with materialization and lifetime hazards |
| CPP-20 | Optional, variant, expected, span, string_view, chrono and utility types | Model missing data and time units explicitly |
| CPP-21 | Threads, jthread, cancellation, mutexes, condition variables and deadlock | Build and stop a producer-consumer pipeline correctly |
| CPP-22 | Atomics, happens-before, acquire/release, relaxed order and fences | Explain a bounded SPSC queue before measuring it |
| CPP-23 | False sharing, contention, lock-free progress and reclamation | Distinguish thread safety from scalability and lifetime safety |
| CPP-24 | Futures, async, thread pools, executors and coroutines | Trace suspension, cancellation and ownership across asynchronous work |
| CPP-25 | ODR, symbols, ELF, static/shared libraries, ABI and C interoperability | Diagnose unresolved symbols and ABI mismatches |
| CPP-26 | Optimizer model, inlining, vectorization, LTO/PGO and assembly | Explain generated code with exact build settings |
| CPP-27 | CMake targets, dependency boundaries, cross compilation and packaging | Build portable host logic with board-specific adapters |
| CPP-28 | Design patterns, API design and testability | Compare strategy, adapter, factory, observer and state designs in a camera service |
| CPP-29 | High-performance C++: layouts, allocation policy and data-oriented design | Compare AoS/SoA and pooling with workload-specific evidence |
| CPP-30 | Code review, refactoring, debugging and output prediction | Diagnose a realistic bug; provide a minimal regression |

Additional specialist lessons belong under these units: perfect forwarding, reference collapsing, initializer_list behavior, aggregate rules, friendship, ADL, name lookup, alignment-aware allocation, placement construction, strict aliasing, provenance/lifetime caveats, type erasure, CRTP, pImpl, polymorphic allocators, iterator categories, allocator propagation, exception ABI, static initialization order and shared-library boundaries. They must not disappear into one summary paragraph.

The object-model sequence deserves several separate lessons: ordinary base/derived objects; pointers/references; slicing; virtual and nonvirtual calls; construction/destruction; pure virtual/abstract behavior; stack/heap ownership; arrays; multiple inheritance; and undefined behavior. Each changes one variable at a time.

## 7. Connected curriculum beyond C++

These are curriculum groups, not promises that one short page can cover an entire group.

### SYS — computer architecture and embedded foundations

Binary representation, floating point, endianness, alignment, CPU pipelines, branches, out-of-order execution, SIMD/NEON, caches, coherency, virtual memory, MMU/TLB, IOMMU, DDR bandwidth, interrupts, timers, DMA, MMIO, barriers, power and thermal constraints. Differentiate MCU/MPU/SoC, CPU/GPU/DSP/ISP/NPU/DLA and programmable versus fixed-function acceleration. Include basic electronics needed to reason about voltage levels, pull-ups, termination, clocks and reset.

Outcome: inspect a data path, estimate its memory traffic, and distinguish an address, a physical buffer, a mapping and ownership.

### LNX — Linux user space, kernel and embedded Linux

Processes/threads, file descriptors, syscalls, signals, virtual memory, mmap, blocking/nonblocking I/O, poll/epoll, eventfd/timerfd, pipes, Unix sockets, shared memory, permissions, scheduling, priority inversion and real-time constraints. Explain syscall versus function call, context switch versus mode switch and why averages are insufficient for deadlines.

Boot chain, device tree, kernel configuration/modules, driver probe/lifetime, platform and character drivers, sysfs/debugfs, DMA APIs, interrupts/workqueues, synchronization contexts, suspend/resume, clocks/regulators and error unwinding. Add Yocto/BitBake/Buildroot concepts, root filesystem, cross toolchains, systemd, tracing and firmware deployment. Separate upstream kernel behavior from vendor BSP behavior; historical mechanisms get an explicit historical label.

Outcome: build a small user-space acquisition tool, trace a failing syscall, then understand how a driver and device description enable it.

### MATH — engineering mathematics and numerical methods

Units, vectors, dot/cross products, matrices, basis changes, rank, determinants, eigenvectors/SVD, least squares, conditioning, derivatives, gradients, Jacobians/Hessians, chain rule, integration, optimization, probability/Bayes, distributions, covariance, entropy and uncertainty propagation. Sampling, aliasing, convolution/correlation, Fourier concepts and basic filtering.

Use image coordinates, calibration, pose, gradients, tracking and performance models as applications. Teach rotations, homogeneous transforms, quaternions and SE(3) with declared frame direction and conventions. Add numerical stability, float precision and accumulation error rather than relying on symbolic formulas alone.

### CAM — camera physics, optics and sensor families

Light, exposure, photodiodes, CMOS/CCD distinctions, sensor readout, rolling/global shutter, focal length, FOV, aperture, depth of field, diffraction, MTF, distortion, vignetting, chief ray angle, noise, SNR, saturation, HDR and dynamic range. Monocular/stereo/fisheye/RGB-IR/thermal/event/depth cameras; structured light and ToF depth principles.

Camera selection is a tradeoff involving illumination, motion, working distance, resolution, shutter, optics, interface, power and compute. Include calibration targets, intrinsics/extrinsics, reprojection error, fisheye models and uncertainty. Cover major sensor families relevant to embedded perception; do not claim an exhaustive catalog of every commercial sensor.

### ISP — image signal processing and color

RAW packing and bit depth; black-level and defect correction; lens shading; demosaicing; denoising; HDR merge; white balance; color correction; tone/gamma; sharpening; AE/AWB/AF control loops. Explain that actual stage order and available blocks vary by sensor and ISP.

RGB/BGR/YUV/YCbCr, UYVY/YUYV/NV12/I420, chroma subsampling and siting, range, color matrices, stride/pitch, planes and padding. Show how a valid buffer can still be misinterpreted. Connect ISP tuning and exposure to training/inference distribution shift.

### CAP — camera interfaces and acquisition pipelines

I2C/CCI control, MIPI CSI-2 and PHY concepts, virtual channels, GMSL/FPD-Link serializers/deserializers, synchronization/triggering and timestamps. Media controller graph, subdevices, V4L2 formats/controls, MMAP/USERPTR/DMA-BUF, import/export roles, allocator selection, buffer lifetime and fences. GStreamer caps negotiation, queues, timestamps, appsink/appsrc and plugin-induced copies.

Use the user's four-fisheye pipeline as a running example. Define buffer state transitions; track ownership and device completion; handle hot-unplug, timeout, partial stream failure and shutdown. Zero-copy claims require evidence at every boundary and do not imply zero processing or zero memory traffic.

### CV — classical computer vision

Image memory, neighborhood operations, convolution, interpolation, resizing, gradients, morphology, connected components, histograms/CLAHE, pyramids, corners, ORB/SIFT-style descriptors, matching, RANSAC, homography, optical flow, stereo geometry/disparity, PnP, rectification, calibration and pose estimation. Include robustness to illumination and degeneracy.

Implement a small version to understand the algorithm, then compare a library implementation and its border/precision/layout choices. Surround view covers ground-plane mappings, bowl projections, seams/blending, exposure mismatch and parallax limits.

### ML — machine-learning foundations

Supervised/unsupervised/semi-supervised/self-supervised learning, regression/classification/clustering, trees/ensembles, SVM, kNN, PCA, bias/variance, regularization, optimization and probabilistic interpretation. Training/validation/test separation by drive/person/device; leakage, imbalance, labeling quality, augmentation, active learning, domain adaptation and uncertainty/calibration.

Reinforcement learning is a focused adjacent unit: MDPs, state/action/reward, policy/value, exploration, credit assignment and simulation-to-real limitations. Keep its role distinct from ordinary supervised perception.

### DL — deep learning, CNNs and vision transformers

Tensors, broadcasting/layout, autograd, forward/backward graphs, losses, activations, initialization, optimizers, schedules, normalization, residual connections, dropout and numerical stability. Convolution shapes, padding/stride/dilation/groups/depthwise convolution, pooling, receptive field and parameter/FLOP/memory cost.

CNN architecture families explain the problem each introduced technique solves. Vision transformers cover patches/tokens, positional information, attention/QKV, heads, residual/normalization structure, computational cost, hierarchical/window variants and CNN comparisons. Include detection/segmentation/depth/pose heads, training/inference mode, reproducibility and ablations.

### PER — perception, tracking and fusion

Detection/classification/semantic-instance-panoptic segmentation, depth, optical flow, keypoints, 3D perception and occupancy. YOLO-family lessons are version-specific: head structure, loss, assignment, decode, anchor-based/free distinctions, letterboxing, thresholds, NMS or its absence, metrics and deployment. Never assume all releases share one graph.

Tracking covers association, gating, Kalman/EKF/UKF principles, track lifecycle, occlusion and ID switches. Multi-camera/ LiDAR/radar/IMU/GNSS fusion covers coordinates, calibration, time alignment, measurement models, covariance, early/mid/late fusion and missing-sensor behavior. DMS covers face detection/recognition, landmarks, head pose, gaze, temporal eye closure, phone detection, confidence and alert logic. Evaluate false alerts and failure conditions rather than giving thresholds universal safety meaning.

### LID — LiDAR, radar and spatial data

Time-of-flight, scanning patterns, point-cloud coordinates/intensity/timestamps, density, deskew, ground removal, RANSAC, clustering, voxel/pillar/range representations, spatial indices, registration/ICP and 3D boxes. Explain PointNet/PointPillars/voxel/sparse-convolution families through input representation and cost.

Radar covers range/Doppler/angle intuition, ambiguity/resolution, clutter and sensor-fusion relevance. IMU/GNSS/ultrasonic fundamentals complete a sensor comparison atlas. Each sensor entry includes physics, output, timing, strengths, failure modes and interface.

### DEP — model export and accelerated inference

PyTorch training reference → export → ONNX graph/opset → target conversion/compilation → engine/runtime → preprocessing/postprocessing parity. Dynamic shapes, unsupported operators, graph partitioning/fallback, layout conversion, FP32/FP16/INT8, PTQ/QAT, representative calibration data, pruning/distillation, sparsity and accuracy regression.

Use TensorRT for the applicable NVIDIA track; documented Qualcomm and Renesas paths for their tracks. Explain why a model file, compiled engine and deployable application are different. Include memory planning, startup time, batching, stream scheduling, warm-up and long-run thermal behavior.

### GPU — GPU programming and HPC

Execution hierarchy, SIMT/SIMD, occupancy, latency hiding, divergence, coalescing, shared memory, bank conflicts, registers, atomics, reductions, scans, tiling, stencil/image kernels, synchronization and numerical error. CUDA streams/events, transfer overlap, pinned/managed/device allocations, profiling and sanitization. Contrast discrete and integrated memory systems without equating shared physical memory with zero overhead.

OpenCL contexts/devices/queues/buffers/kernels/events, work-group/local memory, API/version capability checks and interoperability. Add portable-compute concepts and SYCL as an extension. HPC covers Amdahl/Gustafson reasoning, roofline, arithmetic intensity, throughput versus latency, CPU vectorization, NUMA and a compact multi-GPU/distributed-compute overview.

### GFX — OpenGL, GLES, EGL, Vulkan and rendering interop

Coordinate spaces, vertex/fragment stages, rasterization, textures, sampling, FBOs, shaders, color, clipping, depth and blending. OpenGL/GLES/EGL roles, context/thread rules, offscreen render, image import/export and fence synchronization. Relate camera textures, CUDA/OpenCL interop and display ownership.

Use WebGL for browser visual teaching where appropriate; explicitly distinguish it from native desktop GL/GLES capabilities. Vulkan receives a complete foundations-to-project sequence covering resource management, synchronization, compute and graphics (section 25). WebGPU remains a browser-oriented comparison/extension; neither is treated as equivalent to CUDA.

### PRO — protocols and communications

UART, SPI, I2C, CAN/CAN FD, LIN, Ethernet, TCP/UDP, automotive Ethernet, timestamps/PTP/TSN concepts, SOME/IP/DDS, MQTT, PCIe/USB and camera links. Teach physical versus link versus transport/application responsibilities.

UDS is a diagnostic protocol topic: sessions, addressing, services, DTCs, negative responses, timing, ISO-TP/DoIP transport and a simulated ECU. OBD-related concepts are contextual. Electrical assumptions, endianness, serialization, CRC, framing, retries and bus/load debugging connect protocol theory to observed traffic.

### ROS — robotics middleware and robot software

ROS 1 concepts for legacy recognition/migration; ROS 2 as the principal new-project track. Nodes, discovery, topics/services/actions, parameters, launch, TF2, URDF, QoS, executors/callback groups, lifecycle, composable nodes, bags, RViz and tracing. Include timestamps, frame conventions, sensor_msgs image/point-cloud structure, custom messages and interoperability costs.

Use minimal C++ nodes before introducing larger packages. Intra-process and loaned-message/zero-copy claims must be qualified by middleware, message type and configuration. ROS release choice follows the board OS and package compatibility matrix.

### SIM — simulation and vehicle/robot experiments

Browser mathematical models for immediate understanding; Gazebo/ROS workflows for robot integration; CARLA for driving scenarios; NVIDIA Isaac Sim/Isaac ROS/Isaac Lab roles; MATLAB/Simulink and vehicle dynamics tools such as CarSim as optional licensed workflows.

Teach sensor models, ground truth, synchronization, scenario generation, deterministic replay, domain randomization, simulation-to-real gaps and evaluation. A local webpage is a guide and small simulation surface; it does not contain a full CARLA or Isaac Sim installation. Provide recorded/replayable examples where heavy simulation hardware is unavailable.

### TEST — testing, verification, validation and observability

Requirements-to-test traceability; unit/integration/component/system tests; regression, boundary, property-based, fuzz and fault-injection tests; coverage versus correctness; statement/branch/MC/DC concepts. Verification, validation and independent V&V are separately explained.

GoogleTest/Catch2/CTest, cppcheck/clang-tidy, compiler warnings, ASan/UBSan/TSan/LSan where supported, Valgrind where supported, GDB/LLDB, perf/ftrace/LTTng, NVIDIA Compute Sanitizer/Nsight, gcov/llvm-cov, VectorCAST workflows and automotive bus/simulation tools. Each tool entry explains what evidence it produces and what it cannot prove.

MIL/SIL/PIL/HIL/VIL, recorded-sensor replay, timing/latency, soak/thermal, resource limits and shutdown recovery. Functional-safety and SOTIF concepts, FMEA/FTA, process/traceability and cybersecurity awareness are educational; tools and example tests do not themselves establish certification or production safety.

### ARCH — software architecture and system design

Frame/data ownership, control/data planes, bounded queues, backpressure/drop policies, time synchronization, configuration, logging, metrics, tracing, watchdogs, fault isolation, graceful degradation and shutdown. Use explicit latency/memory/power budgets and operational scenarios.

Design patterns through concrete needs: state machine for camera lifecycle; strategy for backend selection; adapter for board APIs; RAII for resources; observer/pub-sub for telemetry; dependency injection for testing. Compare single-process/multi-process, shared memory/message passing, threads/event loops and deployment/service boundaries.

### DSA — targeted algorithm brush-up

Arrays/strings, hash maps, two pointers, sliding windows, binary search, sorting, heaps, queues/ring buffers, linked structures, trees/graphs, BFS/DFS, recursion, basic dynamic programming and bit manipulation. Add spatial structures and complexity/cache tradeoffs relevant to perception.

Use practical exercises: nearest-timestamp matching, maximum-confidence-per-ID filtering, interval merging, bounded producer-consumer queues, top-k detections, graph dependency ordering and grid path search. Maintain interview-style exercises without making competitive programming the center of the product.

### DATA — data engineering and compact cloud workflows

Record/replay formats, ROS bags/MCAP concepts, image/video/point-cloud datasets, metadata schemas, dataset/model versions, reproducible configurations, object storage, checksums, compression, upload retries, experiment tracking and artifact catalogs. Basic REST, MQTT/WebSockets, Docker, CI and deployment observability connect to the user's FastAPI/React work.

Use a local-first data exercise; optional cloud recipes explain authentication, permissions, data cost and retention. No secrets in a public static site. Cloud content remains focused on managing perception data and model artifacts.

### GEN — voice, LLMs, VLMs and generative AI

Audio sampling/spectrograms, VAD, ASR and TTS; tokens, embeddings, transformer basics, attention, context/KV cache, prefill/decode, quantization and deployment costs. Brief RAG/fine-tuning distinctions and evaluation. Vision-language models connect image representations to language; diffusion is a short conceptual extension.

Use small educational examples and explicit hardware budgets. Large local inference and conversational AI services are optional; the core learning website does not depend on either.

### SHELL — terminal, Bash and engineering automation

Treat the shell as a real foundation, not an appendix of commands. Cover terminal versus shell, command lookup/PATH, working directories, permissions, environment variables, arguments, quoting, expansion, globs, redirection, pipelines, exit status, subshells, job control and signals. Distinguish POSIX sh, Bash and the user's Mac shell; examples declare the interpreter and any GNU/BSD differences.

Progress to conditionals, loops, functions, arrays, getopts, traps/cleanup, temporary directories, pipeline status, bounded retries and timeouts. Explain the limitations of set -e rather than presenting it as a universal error-handling fix. Teach grep/rg, sed, awk, find, xargs with safe filename handling, sort/uniq, jq, tar, ssh/scp/rsync, curl, ps/top, lsof, ss and journal inspection through actual engineering tasks.

Labs: batch-build C++ examples; parse frame-timing logs; detect missing frames; collect board diagnostics; compare benchmark runs; start/stop a multi-process experiment cleanly. Use ShellCheck and fixture-driven tests. Browser shell walkthroughs must never impersonate a real Linux system.

### PY — Python as an engineering support language

Data types, references/mutability, comprehensions, functions, iterators/generators, exceptions, context managers, classes, typing, virtual environments, packages, pathlib, subprocess and testing. Progress to NumPy shape/dtype/stride/vectorization, OpenCV scripting, dataset tools, plotting and PyTorch fundamentals.

Use Python for calibration, preprocessing reference implementations, dataset checks, measurements and model work. Teach where a vectorized library call is faster than a Python loop, and distinguish Python threading/multiprocessing behavior by interpreter/version. Keep this useful to C++/embedded engineering rather than reproducing a general-purpose Python course.

### OS/COA/ARM expansion checkpoints

The SYS and LNX tracks must explicitly include instruction-set architecture versus microarchitecture; AArch64 registers and calling conventions; ARM A/R/M profiles; privilege/exception levels; interrupt-controller concepts; cache lines and barriers; weak memory ordering; NEON and capability-specific extensions. Link C++ source to assembly, system calls, page translation and device I/O.

Teach OS scheduling, synchronization, deadlock, memory management, paging, filesystems, storage, process isolation and IPC with small state diagrams and controlled examples. Linux-specific system calls follow OS concepts, not the other way around. Introduce RTOS scheduling and RTOS-versus-Linux tradeoffs without implying that all embedded work uses one model.

The memory atlas must separate: unified physical memory, unified virtual addressing, managed memory, pinned memory, shared mappings, coherent DMA, DMA-BUF and application ownership. A shared address or shared RAM does not by itself prove absence of copies, cache work, synchronization or page migration.

## 8. A simple interface over a deep curriculum

The curriculum map above is an authoring and coverage checklist. It is **not** the visible home-page navigation.

### Primary subject navigation

The sidebar is organized by subject, then topic/chapter, then individual lessons/subtopics. Selecting C++ opens its chapter tree. The current subject/topic remains visible through highlighting and breadcrumbs; prerequisites, section links and same-subject previous/next steps make orientation explicit. Fourteen subject areas organize the current scope. Search can jump directly to a concept. Small screens use an accessible drawer and a full-width subject outline.

### Secondary study modes

| Destination | What appears first | Deeper access |
|---|---|---|
| Study desk | Continue current lesson; subjects and prerequisites | Lessons, concept links, sources and board examples |
| Experiment | Current lesson's lab and a small set of recommended experiments | Filters by concept, execution mode and available hardware |
| Build | A few connected projects with clear stages | Design, implementation, measurement, tests and extensions |
| Revise | Due recall cards; interview mode; weak areas | Formula sheets, code predictions, debugging drills and personal notes |

Search is global. Boards are a context filter and dedicated guides inside the paths, not three duplicate curricula. A glossary opens in place and provides a link to the full concept only when needed. Tool references open from the problem they help solve.

### Six learning paths

1. **Understand the machine:** shell/Bash, C essentials, Python support, COA, ARM, OS and Linux foundations.
2. **Write robust C++:** language depth, ownership, object model, STL, concurrency, compiler behavior and targeted DSA.
3. **Understand sensors and images:** math/physics, sensors, camera electronics, ISP, acquisition and classical CV.
4. **Build perception and AI:** ML/DL, CNN/ViT, detection, DMS, LiDAR/radar, tracking, fusion and model evaluation.
5. **Accelerate and deploy:** CPU/GPU/HPC, CUDA/OpenCL, GL/GLES/EGL, inference engines and the three board tracks.
6. **Engineer the complete system:** architecture, protocols, ROS 2, simulation, testing/V&V and data operations.

Paths share canonical lessons. For example, ownership is taught once and linked from DMA-BUF, asynchronous inference and ROS. Prerequisite recommendations are helpful links, not artificial locks that prevent interview revision.

### Reading screen

A narrow, collapsible path outline on the left; comfortable reading column in the center; optional experiment/notes panel on the right. On smaller screens, the experiment becomes a full-width tab beneath the lesson controls. Do not squeeze code and prose into three unreadable columns.

At the top: breadcrumb, lesson title, purpose and expected prerequisites. A compact depth control selects Quick / Understand / Deep while retaining the same lesson URL and place. At the bottom: one suggested next lesson, a short self-check and useful related links.

The user should always be able to answer: Where am I? What is this useful for? What should I do now? What comes next?

### Visual direction

A precise technical workspace: neutral light surfaces, deep blue-black dark surfaces, restrained blue accents, system sans typography, readable code and clear diagrams. A stable typography system serves body text, math, code and labels. Avoid decorative dashboard statistics, giant hero sections, endless cards, scrolling marquees and animated backgrounds.

Target readable lines around 65–80 characters; user-adjustable font size; body text approximately 17–18 px by default; code comfortably readable rather than squeezed to fit. Code and wide tables scroll inside their own containers. Long identifiers wrap where appropriate; the document itself does not gain accidental horizontal scrolling.

Light / Dark / System themes apply to diagrams, editor, equations and charts. Maintain keyboard focus, semantic controls, meaningful alt text, reduced-motion support, captions/transcripts and a normal-text contrast target of at least 4.5:1. Test at 200% zoom and representative widths of 360, 768, 1280 and 1920 px.

## 9. The execution model: be precise about what runs where

Opening index.html must remain useful without a server or network. That requirement constrains the implementation; a generic framework template is not sufficient.

| Capability | Double-click offline core | Hosted static site | Optional native/board environment |
|---|---|---|---|
| Lessons, search, revision, diagrams | Required | Required | Not needed |
| Math, algorithm and timing simulations | Required where browser capability permits | Required | Not needed |
| Editing C++ source | Required | Required | Can export the same source |
| Actual portable C++ compile/run | Feasibility gate for packaged browser compiler | Feasibility gate for browser compiler | Supported through a real installed compiler |
| Linux syscalls, fork/epoll, drivers | Explained and simulated; cannot be native Linux execution | Same limitation | Real Linux VM/host/board |
| Native CUDA, OpenCL, GL/EGL and vendor inference | Models/replays, not board execution | Models/replays, optional external integration | Real supported device and SDK |
| True thread/atomic target behavior | Explain limitations; browser threading needs additional checks | Depends on runtime/isolation/support | Native test and instrumentation |
| Full CARLA/Isaac/vehicle simulation | Lessons, small models and replay | Same core | External supported simulator installation |
| Cross-device progress synchronization | Export/import | Export/import initially | Optional future sync service |

GitHub Pages serves static site files and does not supply a native compiler or arbitrary server process (S05). Browser module/fetch origin restrictions affect direct file loading (S06). Emscripten documentation describes single-file bundling as one way to avoid local-file fetches; its pthread support requires suitable isolation headers (S07–S08). These sources explain the constraints; they do not prove that a selected browser compiler will meet all project requirements.

### Real C++ workbench

Proposed controls: editor, standard/target indicator, stdin, Run, Stop, Reset, compare-to-original and source download. Output contains stdout, stderr, compiler diagnostics, exit status and timing labeled by meaning. The complete code remains visible. Keyboard navigation and mobile usability are tested before committing to a heavy editor library.

Execution badges use unambiguous language:

- **Compiled here:** edited source was compiled and executed by the displayed compiler/runtime.
- **Run on your machine:** source is executed by an explicitly installed local runner or user command.
- **Simulated concept:** an educational model visualizes a concept; it is not running arbitrary C++ or a target board.
- **Recorded run:** output was captured previously with a stated toolchain and target.

A precompiled WebAssembly program is not an editable C++ compiler. The proof must cover a compiler frontend, standard-library headers, required libraries, linker/runtime and execution sandbox. It must support fresh source changes, stdin/output, compilation failure and termination of runaway execution. Candidate runtimes are not chosen merely because they advertise C++.

### Compiler feasibility gate before large-scale content production

Test a small complete workbench in Chrome and Safari on the target Mac workflow, with an additional browser where practical. Run through both file URLs and static HTTPS, offline after packaging where applicable. Record download/disk size, startup time, peak memory and warm execution latency.

The acceptance corpus includes arithmetic, iostream/string/vector, templates, ownership, virtual dispatch, exception behavior if enabled, deliberate compile errors, stdin, infinite-loop cancellation, source reset, repeated runs and version selection. Multi-file linking, sanitizers, assembly/IR and native POSIX/thread features are separately classified; do not assume they come with basic execution.

If an offline full compiler is too large or incompatible, report that finding and provide an explicit alternative: an optional local runner for actual unrestricted host C++ while all study content continues to open directly. Do not quietly replace the user's requested real code execution with hard-coded output. Integration of a local runner is a future implementation decision to resolve with concrete prototype evidence.

Execution should use a separate worker/runtime with bounded memory/output/time, isolated virtual files and a narrow host API. User source must not be evaluated as JavaScript in the main app. Stopping a run terminates its worker; stale output cannot attach to a newer run. A native helper, if adopted, must bind only to loopback, authenticate requests, validate origin where meaningful and sandbox compilation/execution; it must never expose a general shell service to the internet.

## 10. Browser labs and visual assets

Use visual media according to what it explains. SVG/Canvas for precise math and diagrams; WebGL when 3D helps; controllable timeline animations for state changes; short original videos for tools and hardware procedures; GIF only for compact, useful loops. Every moving visual has pause/replay and an equivalent static explanation. Avoid heavyweight videos just to make a page look impressive.

| Lab | Change | Observe | Important teaching boundary |
|---|---|---|---|
| C++ lifetime explorer | Scope, ownership and early return | Construction/destruction and lifetime regions | Abstract trace versus actual compiler execution is labeled |
| Polymorphism explorer | Virtual qualifier, object/pointer/reference, slicing | Selected function and legal dispatch sequence | ABI diagrams are implementation examples |
| Vector growth | Size, reserve, moves and allocation | Capacity, addresses and invalidation events | Capacity growth factor is library-dependent |
| Cache/layout model | AoS/SoA, stride and working set | Estimated touched cache lines | Model estimates are not target benchmarks |
| Pipeline queue | Stage times, jitter and drop policy | Frame age, queue depth and throughput | Time is an explicitly defined simulated clock |
| Shared-buffer ownership | Reuse and completion timing | Correct reuse versus early overwrite | Simulation does not prove hardware coherency |
| Shell quoting | Quotes, spaces, wildcard and variables | Token/argument boundaries | Bash/POSIX/zsh behavior is not conflated |
| Process/IPC model | Fork, close, read/write and wait | fd ownership, blocking and EOF | Actual Linux labs are separate |
| Camera FOV | Focal length, sensor size and projection type | Angular coverage and projected scene | Rectilinear and fisheye models differ |
| Exposure/noise | Exposure, gain, motion and light | Blur, brightness, noise and saturation | Simplified sensor model stated |
| Rolling shutter | Readout and motion | Geometric distortion | Controlled motion model, not a sensor emulator |
| ISP/color lab | Bayer pattern, matrix, range and subsampling | Stage images and color artifacts | Vendor ISP stage order is platform-specific |
| Coordinate transforms | Rotation, translation and frame direction | 3D axes and projected points | Units and handedness remain visible |
| Stereo depth | Baseline, focal length, disparity error | Depth and uncertainty | Assumes the declared stereo model |
| Convolution | Kernel, padding, stride and dilation | Window, output shape and numeric result | Correlation/convolution convention stated |
| Gradient descent | Learning rate, initialization and loss surface | Update path and divergence | Toy surface is not a training benchmark |
| CNN shapes/cost | Channels, groups and spatial dimensions | Parameters, activations and operation estimates | FLOP convention declared |
| Attention model | Tokens, heads and input size | Attention weights and cost estimates | Weights are not guaranteed explanations |
| IoU/NMS | Boxes, confidence and thresholds | Kept/suppressed detections | Version-specific detector postprocessing |
| Tracking/Kalman | Noise, missing observations and motion | Prediction, update and uncertainty | Model assumptions exposed |
| LiDAR/voxel lab | Voxel size, point density and ground threshold | Quantization, clusters and memory | Educational dataset and limits recorded |
| Quantization | Scale, zero point and bit depth | Clipping/error and reconstructed values | Real accuracy requires representative validation |
| GPU memory model | Block/tile size and access pattern | Transactions, reuse and synchronization | CUDA timings require real hardware |
| Shader/texture lab | UV, interpolation and transform | Rendered effect in browser | WebGL capability is labeled |
| Protocol/state lab | Frames, timing, response and faults | CAN/UDS-style sequence and state | Simulated ECU, not a diagnostic interface |
| Coverage lab | Inputs and Boolean conditions | Statement/branch/MC/DC distinctions | Coverage is not a correctness guarantee |

The first vertical slice needs four excellent representative labs, including the tiny-network lesson added in section 30. Expand this catalog after the content and interaction pattern is proven.

## 11. Three board tracks with one shared comparison method

Correct product naming for the Qualcomm target is **Dragonwing IQ-9075 EVK** (S01). R-Car V4H is a SoC family; the exact evaluation board/carrier still needs identification. NVIDIA module memory size, carrier and JetPack/BSP version also matter. No platform commands are to be copied across boards just because their high-level diagrams look similar.

Each board guide follows the same sequence:

1. Identify board, SoC SKU, memory, carrier, boot media and interfaces.
2. Map CPU/GPU/ISP/DSP/NPU or other accelerators and shared/interconnect memory paths.
3. Record OS, kernel, BSP, compiler, SDK and runtime compatibility.
4. Explain boot, host setup, device connection, recovery and basic observability.
5. Capture one input and inspect its timestamp/format/stride.
6. Deploy a known reference algorithm/model with correct input/output parity.
7. Profile whole-pipeline latency, memory, CPU/accelerator load, power and thermal behavior.
8. Remove a measured bottleneck, retest accuracy and compare reproducible results.
9. Add a controlled failure, recovery behavior and tests.

| Platform | Depth focus | Items that must be verified on the actual setup |
|---|---|---|
| Jetson AGX Orin | Jetson Linux/JetPack; CPU/Ampere GPU and accelerators; camera capture; supported buffer APIs; EGL/CUDA interop; TensorRT; profiling and thermal/power behavior | Module/carrier, BSP/runtime versions, sensor drivers, supported memory/interoperability path, clocks/power state |
| Qualcomm Dragonwing IQ-9075 EVK | Heterogeneous architecture; CPU/Adreno/Hexagon roles; camera and multimedia path; Qualcomm Linux/Ubuntu stack; QAIRT/QNN workflow; deployment/quantization/profiling | Exact SKU and BSP, documented accelerator backend, camera stack, OpenCL/GLES availability/extensions, SDK licenses and access |
| Renesas R-Car V4H | Application/real-time cores and acceleration; camera path; memory/bandwidth; supported BSP; DNN compiler/runtime and model conversion; target profiling | Evaluation board/carrier, RoX/R-Car package compatibility, compiler/runtime access, operator support, connected sensors and tools |

Qualcomm documentation groups AI runtime tools under QAIRT and describes QNN/AI Engine Direct and other SDK roles (S02). Renesas lists DNN compilation/simulation and RoX software tools (S04). These names provide starting points; the project must still validate support for the selected board/version.

A cross-platform worksheet compares the **same workload**: model hash, input dimensions, preprocessing, batch, precision, postprocessing, warm-up, measured runs, clocks/power mode, thermals, memory and p50/p95/p99 latency. TOPS figures alone are not a fair application benchmark. Measured, vendor-published and estimated results must never be mixed without labels.

## 12. End-to-end projects

| Project | Stages | Evidence required |
|---|---|---|
| P01 C++ frame-processing core | RAII resources → bounded queue → cancellation → error handling → tests | Defined ownership; no shutdown hang; tested failure paths |
| P02 Camera acquisition and inspection | File replay → V4L2 capture → pixel layouts → timestamps → dropped-frame diagnosis | Correct formats/stride; timestamp accounting; reproducible sample |
| P03 Four-camera surround view | Calibration → transforms → blending → synchronization → rendering | Declared geometric assumptions; alignment/latency assessment |
| P04 DMS pipeline | Face/pose/eyes → temporal logic → fused alerts → degraded conditions | Dataset/task metrics; false-alert analysis; versioned thresholds |
| P05 Detector deployment | Reference model → ONNX → target backend → decode/NMS → evaluation | Accuracy parity and complete latency breakdown |
| P06 Kernel optimization clinic | CPU reference → baseline kernel → profile → optimize → compare | Numerical tolerance, adversarial dimensions and timing method |
| P07 LiDAR detection/tracking | Parse/replay → preprocessing → representation → detection → association | Frame conventions; metric definitions; error cases |
| P08 ROS 2 perception service | C++ node → QoS/TF → bags → lifecycle → diagnostics | Message/timestamp correctness; replay and controlled faults |
| P09 Platform-portability study | Portable core → target adapters → same dataset → profiling | Evidence for each available target; explicit untested ports |
| P10 System verification pack | Requirements → tests → coverage → fault injection → soak | Traceability and reproducible reports, with qualification limits |
| P11 Data/automation utility | Bash diagnostics → Python analysis → artifact manifest → optional upload | Robust quoting, checksums, failure recovery and repeatability |

Each project is a guided progression, then a challenge version. Record design alternatives and why one was chosen. Sample data and algorithms should be original or openly licensed. No company code, private datasets or proprietary board documents should be copied into a public release.

## 13. Research-paper insights without a paper dump

Research belongs alongside a working concept. Start with a small canonical paper set, then add important newer papers only when they clarify a design decision. Candidate topics include residual learning, efficient CNNs, attention/ViT, detection families, ArcFace, tracking, PointNet/PointPillars, sparse convolution and multi-sensor BEV fusion. Exact papers, versions and claims must be retrieved and checked during lesson authoring; this document does not claim those papers have all been reviewed.

Every research note answers: what problem existed; what changed; what is the core diagram/equation; what assumptions and data were used; what did the experiments actually establish; what does it cost to implement; where can it fail; what matters on an embedded target? Link the original paper and official code where available, distinguish paper claims from independent reproduction, and give one small experiment instead of reproducing pages of text.

## 14. Interview and revision system

The same lesson supports three revisit lengths: 30–60-second recall, roughly five-minute review and full depth. A learner can filter by role: C++ systems, embedded Linux/camera, CV/perception, GPU/inference optimization or robotics.

Question types: explain the concept; predict a legal program output; classify UB/unspecified behavior; find a bug; implement a small function; interpret a trace; estimate a budget; compare designs. Answers include the reasoning and common follow-ups. DSA is a focused supplement.

Record Read, Practiced and Demonstrated separately. Reading a page does not establish mastery. Revision uses explicit self-ratings and practice outcomes; estimates are not presented as objective competence scores. Notes and bookmarks stay attached to stable lesson IDs. Interview packs assemble existing validated cards, avoiding duplicate explanations that drift apart.

## 15. Implementation architecture to validate

### Runtime and authoring are different

The user-facing release is a static folder opened through index.html. Authoring can use build scripts and structured content internally; users should not need Node, npm or a development server to read the material. Default to a small buildless HTML/CSS/classic-JavaScript runtime or a build that emits equivalent portable files. The final tool choice follows the file-URL prototype, not framework preference.

Core lessons and search data use bundled classic scripts or embedded data so the site does not depend on fetching local JSON or importing local ES modules. Hash-based routes preserve direct links without server rewrites. Use relative paths and test GitHub project-subpath hosting. Vendor runtime assets locally where licensing permits. Fonts, math rendering, syntax highlighting and icons must not silently require a CDN.

Only render the current lesson and needed nearby structure. Do not insert the entire curriculum into the DOM. Split larger content into versioned packs while preserving direct-file compatibility; validate the pack loader in real browsers. Expensive editors, compiler runtimes, 3D scenes and media load only when requested. A missing optional pack produces a clear state rather than a broken lesson.

Service-worker caching is a hosted enhancement, not a requirement for local-file use. Large browser-compiler/media packs are optional, separately described downloads if needed. File-URL storage behavior varies; notes and progress need explicit JSON export/import, storage-failure handling, schema versions and migration tests. Moving to GitHub Pages will not automatically move local browser state.

### Proposed source organization

| Area | Purpose |
|---|---|
| app | Navigation, lesson renderer, accessibility, theme, search and persistence |
| content | Versioned lesson data, prerequisites, glossary, questions and source records |
| labs | Isolated, reusable experiment implementations and deterministic fixtures |
| examples | Complete C/C++/Python/Bash projects with manifests and tests |
| boards | Version-specific guides, compatibility matrices and target adapters |
| media | Original/licensed diagrams, animations, small datasets and transcripts |
| research | Verified paper notes and links |
| tests | Content integrity, functional behavior and required regression checks |
| project | Requirements, plan, decisions, source inventory, status and continuation notes |
| dist | Packaged index.html, local assets, content packs and downloadable exercises |

Public releases exclude private uploads, personal notes, credentials, build caches, proprietary materials and board logs containing private information. Source references can be cited without redistributing entire source PDFs. A privacy and license check is part of packaging, not an extra obstacle to ordinary learning.

### Content record

Each lesson record has: stable ID; title/path; prerequisites; learning outcomes; quick card; full content blocks; code/lab IDs; exercise/answer IDs; relevant boards; source IDs; applicable language/API/BSP versions; last reviewed date; review status; and accessible media alternatives.

Each executable example has: source files; entry point; language/standard; compiler/runtime; target; build/run commands; input fixtures; expected result or allowed-result conditions; output classification; limits; and validation evidence. Numerical examples specify tolerances. Concurrency examples avoid assuming deterministic scheduling.

Each benchmark has: workload/data/model identity; hardware and software; power/thermal state; measurement boundary; warm-up; repetitions; summary statistics; accuracy/error checks; and raw or downloadable evidence where appropriate.

## 16. Definition of done

### A lesson is complete when

- Its stated outcomes and prerequisites are accurate and the short explanation agrees with the detailed one.
- Important terms are defined, symbols have units/shapes and analogies state their limits.
- Code marked executable was actually validated with the recorded toolchain; intentionally broken code is labeled and checked for the intended failure where practical.
- A visual exists when it materially explains the mechanism; its state agrees with the numbers/code and its fallback is understandable.
- There is at least one worked example, one meaningful practice activity, one failure case and one production connection where appropriate.
- Sources and version constraints are recorded; uncertain or target-untested claims are visible.
- Light/dark/responsive presentation, links, controls and accessibility checks pass.

### A release is complete when

- Core opening, lesson navigation, global search, themes, revision, export/import and included labs work offline through index.html.
- A static-server test under a repository subpath passes. GitHub publication itself waits for the user's later hosting request.
- Browser execution labels are truthful; Stop/Reset and unsupported-feature states work.
- No blank placeholder is counted as complete content; planned topics are clearly separated from finished lessons.
- No clipping, whole-page horizontal scrolling, inaccessible controls or unreadable diagrams remain in tested layouts.
- Required code/math checks pass; existing relevant tests are rerun after dependent changes.
- The release includes source, readable setup notes, a changelog, known limitations, license information and a current progress checkpoint.

Initial performance targets, to tune with measurements: offline lesson transitions feel immediate; search over the local index should normally return within about 150 ms on the development Mac; no heavy media/compiler download on the home screen; animations pause when hidden. These are proposed acceptance targets, not measured results from a built app.

## 17. Internal stages and review gates

These are internal work stages. They do not authorize presenting each partial build as a final release. The user wants one complete integrated website package after the agreed scope and acceptance checks.

This is a multi-session build. A large token budget or a week of elapsed time is not evidence of correctness. Progress should be measured by finished, checked increments rather than inflated page counts. No automatic work is scheduled between messages by this plan.

| Stage | Deliverable | Completion gate |
|---|---|---|
| 0 — Requirements and intake | This plan, 25-file inventory, deduplication, coverage priorities and feasibility questions | Current planning deliverable; detailed content audits remain later work |
| 1 — Feasibility and design | File-open shell; representative lesson layout; real C++ compiler prototype; three representative labs | Offline/hosted tests and honest execution-mode decision |
| 2 — Complete learning slice | C++ ownership, camera projection, pipeline timing and a tiny neural-network lesson, each with code/visual/revision | Four fully finished lessons that establish a reusable quality standard |
| 3 — Machine and C++ foundations | Shell/OS/COA/ARM foundations; first C++ sequence; initial DSA drills | Executable examples and clean navigation across prerequisites |
| 4 — C++ depth and Linux | Object model, templates, concurrency, compiler/runtime, syscalls/IPC/drivers | Native behavior checked where necessary; ABI/runtime limits explicit |
| 5 — Cameras and CV | Math/physics, sensor/ISP/acquisition/classical CV and surround-view foundations | Visuals agree with numerical/reference tests; real pipeline cases included |
| 6 — ML and perception | Training fundamentals, CNN/ViT, detector/DMS/LiDAR/tracking/fusion | Correct shapes, metrics, dataset separation and implementation examples |
| 7 — Acceleration and boards | GPU/HPC/graphics/interop; inference deployment; versioned board guides | Accuracy-plus-performance evidence for available targets; others marked untested |
| 8 — Complete-system engineering | ROS 2, simulation, protocols, architecture, testing/V&V and data workflows | Projects connect the paths and include failure/recovery evaluation |
| 9 — Consolidation | Interview packs, paper insights, compact voice/GenAI material, cross-links and missing topics | Coverage ledger reviewed; no superficial filler used to close gaps |
| 10 — Release hardening | Offline package, source, migration/export docs and later hosting instructions | Acceptance checklist passes and known limits are documented |

The sequence can ship usable increments. It does not make the initial slice the final scope. Each continuation should complete a coherent batch, update the checkpoint and leave a usable state. Earlier lessons may be refined when later projects expose a missing prerequisite.

### First prototype lesson briefs

**A. Who owns a camera frame?** Begin with an everyday lending analogy, show its limits, then explain ownership versus access versus device completion. Use a small C++ RAII owner with logging and a simulated capture/inference timeline. Modify early return, copying, moving and premature reuse. Finish with the actual DMA-BUF/fence questions that a board implementation must answer.

**B. Why does changing focal length change what I see?** Use a rectilinear pinhole scene with sensor-size/focal-length sliders, one numeric example, clear units and an explicit switch to a different fisheye model. Include a short projection exercise and a calibration/system-design connection.

**C. Why can a 30-FPS pipeline still feel delayed?** Use a discrete-event simulation with capture, processing, queues and display. Adjust service times, jitter and drop policy. Distinguish throughput from frame age and show how to measure the corresponding real system. Simulated results are visibly labeled.

These briefs test code execution, mathematical visuals and systems reasoning. Version 1.1 adds the tiny-network brief in section 30 to validate AI teaching early.

## 18. Risks and decisions to resolve through evidence

| Issue | Response |
|---|---|
| Full native compiler expectations conflict with browser/file restrictions | Validate a real browser compiler early; retain an optional native route for unsupported features |
| High visual ambition produces slow pages | Use purposeful visuals, local lightweight assets and on-demand heavy packs |
| Broad scope turns into a confusing catalog | Four destinations, six paths, shared canonical concepts and one recommended next step |
| Shallow coverage hides behind many topic names | Apply the lesson definition of done and track absent/deep/validated coverage separately |
| Old PDFs contain outdated APIs or incorrect generalizations | Treat them as inputs; check modern primary documentation and test examples |
| Board manuals/SDKs are unavailable or restricted | Teach public architecture and portable principles; label target gaps rather than invent commands |
| Compiler output differs across standards/ABIs | Record versions; teach guarantees versus observed behavior; test representative configurations |
| Browser data disappears or does not follow devices | Export/import, schema migrations and a visible backup workflow |
| “Optimization” changes correctness or accuracy | Maintain reference outputs/tolerances and workload-specific accuracy regression |
| Long-running projects lose continuity | Persist a concise machine-readable status and human-readable next-action note |
| Tool/vendor changes reduce long-term value | Separate fundamentals from version-specific recipes; record reviewed dates and deprecations |

No board purchase, paid software subscription, cloud service, public deployment or external account connection is required for the planning stage. The exact boards/SDK access and the supported compiler modes can be resolved when their first concrete lab is prepared.

## 19. Maintenance and continuation protocol

Keep MASTER_PLAN, REQUIREMENTS, CONTENT_MAP, SOURCES, DECISIONS, PROGRESS and NEXT_STEPS in the project when implementation begins. The progress record contains the current release, completed lesson IDs, current batch, untested claims, failed checks, known UI issues and next concrete actions. Keep validated source and release packages recoverable rather than relying on conversational memory.

A new “continue” should resume the recorded batch. It should not redesign navigation or restart the curriculum unless a new requirement warrants it. Report what became usable, what was tested and what remains uncertain. No lesson is silently promoted from draft to validated.

For longevity, review fast-moving SDK/API content when it is used or upgraded, and periodically audit source links and support matrices. Preserve older recipes only with explicit version labels. The site does not need a live API call to be informative; versioned static releases are sufficient for its core purpose.

## 20. Additional intake and deduplication

After the initial ten-file review, fifteen additional PDFs arrived. All were text-extracted, counted and sampled. SHA-256 byte comparison identified three exact duplicate uploads. The complete intake therefore has **25 uploaded files, 1,660 physical pages counting duplicates, and 22 distinct documents totaling 1,446 pages**. This remains a planning review, not a complete technical audit of those pages.

| Additional reference | Pages | Planning contribution/status |
|---|---:|---|
| [CPP + EXTRA BOOK PART 2(2).pdf](https://chatgpt.com/library?file_id=libfile_375c980934f881918ddb4da1858b2822&account_id=personal) | 93 | Exact duplicate of Part 2 already listed; no extra curriculum |
| [CPP BOOK PART 1(2).pdf](https://chatgpt.com/library?file_id=libfile_d70e5173f460819183c0a5e51bfb47a5&account_id=personal) | 105 | Exact duplicate of Part 1 already listed |
| [easyldd_v2-1_edited(1).pdf](https://chatgpt.com/library?file_id=libfile_fbb2289922a48191a3007f530441a872&account_id=personal) | 302 | Driver/kernel topic inventory; historical examples require current-kernel review |
| [EdgeAI_ADAS_Handbook.pdf](https://chatgpt.com/library?file_id=libfile_28de24aa7180819185c535cab6b51ad7&account_id=personal) | 106 | COA/ARM and cross-domain deployment connections |
| [GPU_Programming_Book(1).pdf](https://chatgpt.com/library?file_id=libfile_dbc0a49ee05881919bf0e40aa57fba03&account_id=personal) | 157 | GPU programming, memory, kernel/runtime and performance topic inventory |
| [Maths,Physics and camera 1(1).pdf](https://chatgpt.com/library?file_id=libfile_054cc311d64c8191a64a42a956eb6ccc&account_id=personal) | 16 | Exact duplicate of mathematics reference already listed |
| [cuda.pdf](https://chatgpt.com/library?file_id=libfile_f41bdcd41f808191a2c269d74f11027e&account_id=personal) | 41 | ADAS-oriented CUDA examples for later compilation and numerical review |
| [openGL.pdf](https://chatgpt.com/library?file_id=libfile_d09058a1dc908191b4bf77fb3e2abe17&account_id=personal) | 25 | Rendering/environment/interoperability topic inventory |
| [python_revision.pdf](https://chatgpt.com/library?file_id=libfile_d8ca70bff62481918e82d397449b20f1&account_id=personal) | 70 | Compact Python foundations; author new engineering-focused exercises |
| [Networking_Guide.pdf](https://chatgpt.com/library?file_id=libfile_cf538e1f825481918e00b06c10b86752&account_id=personal) | 14 | Networking/socket prerequisites; separate historical classful explanations from CIDR practice |
| [IPC_pipe_fifo.pdf](https://chatgpt.com/library?file_id=libfile_b935aa88089c8191b36eef868bffbfa0&account_id=personal) | 13 | Pipes/FIFOs, descriptor lifetime and blocking experiments |
| [IPC_shared_msg.pdf](https://chatgpt.com/library?file_id=libfile_0db597b2a5f88191a24c0d7f28a71aa2&account_id=personal) | 14 | Shared memory/message queues; replace sleep-based assumptions with synchronization |
| [linux theory.pdf](https://chatgpt.com/library?file_id=libfile_148cd5861b308191b035987d68a68a08&account_id=personal) | 13 | OS/process/signal/resource-limit checklist |
| [process mgmt..pdf](https://chatgpt.com/library?file_id=libfile_868f27e63dd88191998fb4077aca1f87&account_id=personal) | 10 | Fork/wait/process exercises; modernize signatures, cleanup and error paths |
| [uart_password.pdf](https://chatgpt.com/library?file_id=libfile_4e3f087217bc8191a8d20674fe7d96b9&account_id=personal) | 18 | UART/timers/register-level embedded example; educational authentication is not a production security design |

The latest user direction closes reference intake for now. Shell/Bash, OS, ARM and COA are explicitly added to the foundation path. No further upload is required before moving from this plan to implementation.

## 21. Primary sources checked for the planning constraints

Reviewed on 1 November 2026. These sources support feasibility and platform naming; individual lesson authoring will require additional primary sources and version-specific checks. Links to moving documentation are entry points, not locked dependency versions.

| ID | Source | Planning use |
|---|---|---|
| S01 | [Qualcomm IQ-9075 EVK](https://www.qualcomm.com/developer/hardware/qualcomm-iq-9075-evaluation-kit-evk) | Correct board name and distinction between EVK and processor |
| S02 | [Qualcomm AI Runtime overview](https://docs.qualcomm.com/bundle/publicresource/topics/80-63442-10/general_overview.html) | QAIRT/QNN workflow terminology and backend separation |
| S03 | [NVIDIA Jetson AGX Orin guide](https://docs.nvidia.com/jetson/agx-orin-devkit/user-guide/latest/index.html) and [JetPack downloads](https://developer.nvidia.com/embedded/jetpack/downloads) | Board/BSP/software-version awareness |
| S04 | [Renesas R-Car V4H tools](https://www.renesas.com/en/products/r-car-v4h?page=1&tab=software-tools) | DNN compiler, simulator and RoX tool entry points |
| S05 | [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) and [creating a Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) | Static-hosting constraints |
| S06 | [MDN JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) and [file-origin CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS/Errors/CORSRequestNotHttp) | Direct-file compatibility and local-resource restrictions |
| S07 | [Emscripten FAQ source](https://github.com/emscripten-core/emscripten/blob/main/site/source/docs/getting_started/FAQ.rst) | Single-file packaging as a possible local-file technique |
| S08 | [Emscripten pthreads](https://emscripten.org/docs/porting/pthreads.html) | Threading/isolation constraints |
| S09 | [Linux V4L2 DMA-BUF importing](https://docs.kernel.org/userspace-api/media/v4l/dmabuf.html) | Import/export roles and buffer ownership questions |
| S10 | [C++ draft integral conversions](https://eel.is/c%2B%2Bdraft/conv.integral) and [conversions](https://eel.is/c%2B%2Bdraft/conv) | Separating promotion/arithmetic from conversion |
| S11 | [VectorCAST C/C++](https://www.vector.com/en/product/vectorcast/vectorcast-c/) | Testing and coverage workflow scope |
| S12 | [ROS 2 distributions source](https://github.com/ros2/ros2_documentation/blob/rolling/source/Releases.rst) | Version-support and compatibility planning |
| S13 | [Isaac Sim workstation installation](https://docs.isaacsim.omniverse.nvidia.com/latest/installation/install_workstation.html) | Simulator as a separate supported installation |
| S14 | [GNU Bash quoting](https://www.gnu.org/software/bash/manual/html_node/Quoting.html) and [expansions](https://www.gnu.org/s/bash/manual/html_node/Shell-Expansions.html) | Shell semantics and interpreter-specific teaching |
| S15 | [Khronos OpenCL references](https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/intro.html), [EGL](https://www.khronos.org/egl), [OpenGL ES](https://www.khronos.org/opengles/) | Separating compute, rendering and platform/context interfaces |

## 22. Original implementation entry point

Begin Stage 1 only when the conversation moves from planning to building. Use this plan as the current baseline; do not ask the user to re-enter requirements. Start with the file-open shell, one readable lesson layout and the compiler feasibility prototype. Record the outcome before committing to a runtime or generating large amounts of lesson content.

**Planning outcome:** a focused four-area interface, six connected learning paths, explicit C++ depth, board-aware projects, honest execution modes, purposeful visual labs and measurable completion criteria. Full content writing and website implementation remain the next phase.

## 23. Version 1.1: detailed coverage contract

**Reason for revision:** The user correctly identified that several v1.0 paragraphs did not specify enough detail to guarantee coverage. Vulkan was treated only as a comparison; GStreamer, tools and neural-network internals were compressed. This revision makes their depth explicit. All original requirements, paths, projects and C++ units remain in force.

Sections 24–30 are the detailed coverage checklist. If an earlier overview sounds narrower, this checklist defines the intended depth. The four visible destinations and six learning paths remain unchanged. Detailed topic groups belong within those paths, with prerequisites and progressive disclosure.

A checklist row is a **coverage group**, not a single lesson and not a completed topic. Each listed subtopic must receive a stable concept ID and a mapped explanation, worked example, appropriate experiment, comparison, verification method and source before its group is called complete. Closely related concepts can share an experiment; incidental mention in a paragraph is insufficient.

All new groups begin with status **Planned**. Later states are Outlined, Drafted, Source-checked, Example-checked, UI-checked and Complete. Target-dependent examples additionally record Tested on target, Tested on host, Simulated or Not yet tested. No content-count target substitutes for this evidence.

Every concept card answers: what it means; why it exists; the simplest useful analogy and its limit; mechanism; inputs/outputs and units/shapes; a small example; what changes when an input changes; alternatives; common failure; diagnosis; practical use; revision cue; and deeper sources. A short arithmetic or terminology concept need not be padded into a long page.

### Required comparison format

Compare definition/purpose, assumptions, data shape, mechanism, numerical behavior, compute/memory cost, platform support, failure cases and suitable use cases. A comparison must explain how to choose, not assign an unconditional winner. Include a counterexample whenever a common rule of thumb has an important limit.

### Four especially important separations

- **Kernel** can mean an OS kernel, a GPU compute function or an image-processing filter. Teach each and connect them explicitly.
- **Optimization** can mean a training optimizer, a graph/compiler transformation or measured system/kernel performance work. They require different evidence.
- **Sampling** can mean physical signal sampling, dataset sampling, image resampling or model generation. Each needs its own assumptions.
- **Unified/shared memory** terms describe different physical/addressing/allocation/coherency mechanisms. They do not automatically imply zero-copy access or race-free ownership.

## 24. AI, deep learning and model architecture: detailed checklist

Use Python/NumPy and a tiny numerical reference for mathematical understanding; use a verified framework implementation for practical training; connect resulting operators to C++/GPU deployment. Formula, graph, tensor shape and executable behavior must agree.

| ID | Required subtopics | Required experiment or verification |
|---|---|---|
| AI-01 | Scalars/vectors/matrices/tensors; batch/channel/spatial/time axes; shape/rank/size; dtype/device; contiguous storage; strides; views/reshape/transpose; broadcasting; NCHW/NHWC | Inspect storage and shape changes; detect an incorrect broadcast and an unintended copy |
| AI-02 | Features/labels/parameters/hyperparameters; train/validation/test; epoch/batch/iteration; task versus architecture versus training method | Follow one sample through a complete miniature training/inference workflow |
| AI-03 | Probability, likelihood/log-likelihood, Bayes, expectation/variance/covariance, entropy/cross-entropy/KL, sampling distributions | Compute a tiny likelihood and loss numerically; declare dimensions and conventions |
| AI-04 | Data collection, annotation formats, label ambiguity, imbalance, missing/corrupt data, dataset statistics, leakage, group/time splits, stratification, cross-validation | Detect duplicate scenes/subjects across splits and document a repaired split |
| AI-05 | Dataset samplers, shuffling, weighting, replacement, mini-batches, collate, variable shapes, padding, loader workers and prefetch | Compare sampling frequencies and throughput without changing the declared evaluation set |
| AI-06 | Standardization/normalization, color order/range, resize/letterbox, geometric and photometric augmentation, mixup/CutMix/mosaic concepts, augmentation-label consistency | Transform images and annotations together; demonstrate a coordinate mismatch |
| AI-07 | Linear/logistic regression, kNN, SVM/kernels, decision trees, forests/boosting, k-means/DBSCAN, PCA, model assumptions and bias/variance | Compare appropriate baseline models on a small controlled problem |
| AI-08 | Neuron, weights/bias, affine transform, linear/dense layers, nonlinear composition, forward graph and parameter sharing | Hand-calculate a tiny network and reproduce it in code |
| AI-09 | Derivative/partial derivative, gradient/Jacobian, chain rule, computational graphs, reverse-mode autodiff, gradient accumulation, leaf tensors, detach and no-grad contexts | Trace each derivative; compare finite differences away from nondifferentiable points |
| AI-10 | Backpropagation through affine/activation/convolution/pooling/branches; vanishing/exploding gradients; zero gradients; nonfinite values; gradient clipping | Inspect layerwise gradient norms and debug a disconnected graph |
| AI-11 | Sigmoid, tanh, ReLU, LeakyReLU, PReLU, ELU/SELU, GELU, SiLU/Swish, Mish, softplus, hard variants; softmax/log-softmax as appropriate output/normalization operations | Plot values/derivatives; show saturation and dead-unit behavior; compare deployment cost and supported operators |
| AI-12 | MSE/MAE/Huber; BCE and logits variants; cross-entropy/NLL; class weights, label smoothing, focal; Dice; IoU-family losses; contrastive/triplet/angular-margin objectives | Match loss to target encoding and output; verify tiny numeric cases and avoid duplicated activation |
| AI-13 | Batch/stochastic/mini-batch gradient descent; momentum; Nesterov; Adagrad; RMSprop; Adam; AdamW; L-BFGS context; optimizer state, bias correction and epsilon | Step through several scalar/vector updates; compare parameter and state trajectories with the reference implementation |
| AI-14 | Learning rate, parameter groups, weight decay versus loss regularization, warm-up, step/exponential/cosine schedules, plateau scheduling, OneCycle, restarts, EMA/SWA | Plot actual learning rates and updates; test checkpoint/resume including optimizer and scheduler state |
| AI-15 | Initialization, symmetry breaking, Xavier/He concepts, distribution scale, seed control and reproducibility limits | Compare activation/gradient distributions across depth and initialization choices |
| AI-16 | BatchNorm, LayerNorm, GroupNorm, InstanceNorm, RMSNorm; normalization axes; running statistics; affine parameters; train/eval differences; folding where valid | Normalize a small tensor manually; demonstrate a wrong-axis and wrong-mode bug |
| AI-17 | Overfit/underfit, capacity, L1/L2 concepts, dropout/drop-path, early stopping, augmentation and transfer learning/frozen layers | Overfit a tiny dataset deliberately, then investigate a realistic generalization gap |
| AI-18 | Convolution versus correlation; 1D/2D/3D; channels/filter banks; stride/padding/dilation; grouped/depthwise/pointwise/separable convolution; receptive field | Animate each multiply-accumulate; verify output dimensions and parameter/MAC counts |
| AI-19 | Max/average/global/adaptive pooling, min pooling as a comparison operation, indices/unpooling, Lp/stochastic pooling concepts; strided convolution comparison | Compute values and backward routing on a tiny grid; inspect ties/padding and information loss |
| AI-20 | Signal sampling/Nyquist/aliasing; image downsampling/upsampling; nearest/bilinear/bicubic/area; antialiasing; transposed convolution; resize-convolution; pixel shuffle; coordinate conventions | Resize a checkerboard and a known coordinate grid; inspect artifacts and alignment |
| AI-21 | Residual/additive and concatenative skips; bottlenecks; inception branches; squeeze-excitation/channel/spatial attention; feature reuse; CSP-style blocks; SPP/SPPF concepts | Trace shapes and merge operations; compare ablations rather than attributing gains to names |
| AI-22 | Backbone, stem/stages, neck, head, encoder/decoder; resolution/semantic/detail tradeoffs; feature taps and multi-task heads | Color-code and inspect a small network graph with shapes, strides and activation sizes |
| AI-23 | Image pyramids versus feature pyramids; FPN top-down/lateral construction; PAN/PANet bottom-up path augmentation; BiFPN-style weighted fusion; add versus concat; scale selection | Build small multi-scale tensors; verify resize alignment, channel matching and connection direction |
| AI-24 | Coupled/decoupled detector heads; class/box/objectness/quality branches where applicable; anchor-based/free formulations; box parameterizations; target assignment; sample matching; distributional box regression | Decode a tiny declared detector head and map boxes back to original image coordinates |
| AI-25 | One/two-stage detection; proposals; RoI pooling/align; NMS/soft-NMS; top-k; class-aware/agnostic processing; set prediction/matching; version-specific YOLO designs | Compare duplicate suppression and matching with edge cases; state which architecture needs which operation |
| AI-26 | Segmentation encoders/decoders, U-Net skip paths, FCN/DeepLab-style ideas, instance/panoptic outputs, depth/pose/keypoint heads, multi-task loss weighting | Verify mask sizes, interpolation, task labels and metric definitions |
| AI-27 | LeNet/AlexNet/VGG/Inception/ResNet/DenseNet; MobileNet/ShuffleNet/EfficientNet; ConvNeXt; FCN/U-Net/DeepLab; representative detector families | Architecture cards explain the actual block change, training setup, cost and failure conditions; no “best network” ranking |
| AI-28 | Tokens/patch embedding, positional encodings, Q/K/V, scaled dot-product attention, softmax axis, multi-head attention, residual/MLP/norm order, masks, ViT/hierarchical-window designs | Calculate tiny attention matrices; test tensor layouts, masking and memory scaling |
| AI-29 | RNN/LSTM/GRU, temporal convolutions, temporal attention, frame sampling, state/reset, temporal leakage, DMS smoothing/hysteresis | Compare framewise and sequence decisions on an annotated miniature sequence |
| AI-30 | Training-loop order, zeroing versus accumulating gradients, mixed precision/loss scaling, gradient accumulation, validation, checkpoints, freezing/fine-tuning, distributed-training concepts | Train a tiny task, interrupt/resume correctly, inspect NaN failure and reproducibility limits |
| AI-31 | Accuracy/precision/recall/F1, confusion matrix, ROC/PR, AP/mAP, IoU/Dice, class/size/slice metrics, tracking IDs and metrics, calibration/reliability, uncertainty, confidence intervals | Calculate metrics by hand on a tiny dataset, then compare a reference evaluator and threshold sweeps |
| AI-32 | Semi/self-supervision, pseudo-labeling, consistency, contrastive/masked pretraining, active learning/domain adaptation; RL state/action/reward/policy/value and exploration | Compare labeled/unlabeled roles; identify pseudo-label feedback errors and simulation assumptions |
| AI-33 | Export/eval parity, ONNX/opsets, shape inference, graph partitioning, CPU fallback, layout conversion, constant folding, operator fusion, backend/plugin support | Compare intermediate tensors before/after export; localize the first divergence |
| AI-34 | FP32/TF32/FP16/BF16/INT8 concepts as supported; quantization ranges, scales/zero points, symmetric/asymmetric, per-tensor/per-channel, PTQ/QAT, calibration, clipping/rounding | Quantize a small tensor, measure error and then evaluate task-level accuracy on representative data |
| AI-35 | Pruning, sparsity, distillation, low-rank ideas, compiler/kernel selection, memory planning, batch/dynamic shapes, latency versus throughput | Measure an optimization including conversion/postprocess overhead and any accuracy change |
| AI-36 | Voice/ASR/TTS and LLM/VLM compact track: spectrogram/tokenization/embedding, encoder-decoder, prefill/decode/KV cache, sampling/temperature/top-k/top-p, RAG/fine-tuning and evaluation | Explain generation sampling separately from image/data sampling; inspect a bounded illustrative workflow |

These are 36 **coverage groups**, each containing multiple lessons. Min pooling is included to answer the user's requested comparison; it must not be presented as equally prevalent as max/average pooling. Network lists are representative families, with an extension mechanism for relevant research, not a claim to catalog every published architecture.

### Required architecture comparisons

Backbone versus neck versus head; FPN versus PAN-style paths versus BiFPN; coupled versus decoupled heads; anchors versus anchor-free; one-stage versus two-stage versus set-prediction detectors; CNN versus ViT; convolution versus attention; regular/grouped/depthwise/pointwise convolution; max/average/min/global/adaptive pooling; downsampling versus pooling versus interpolation; activation versus loss versus optimizer; SGD/momentum/Adam/AdamW; BatchNorm/LayerNorm/GroupNorm; dropout versus weight decay; train/eval versus gradient tracking; transfer learning versus fine-tuning versus distillation; PTQ versus QAT.

FPN and the original PANet will be grounded in their original papers. A YOLO implementation that uses a PAN-style neck must be described from that implementation, without assuming it is the complete original PANet architecture. Source additions S22–S23 support that distinction.

## 25. CUDA, OpenCL, OpenGL, GLES, EGL and Vulkan: independent depth

Each API receives a foundations-to-project sequence. They share mathematical and hardware prerequisites, but have distinct execution models, object lifetimes, synchronization rules and toolchains. Native examples declare tested device/driver/extensions. Browser explanations retain the execution labels in section 9.

| ID | Required subtopics | Required experiment or verification |
|---|---|---|
| GPUX-01 | CPU versus GPU design, SIMD/SIMT, compute units/SMs, lanes/warps/subgroups, issue/latency hiding, occupancy, registers, caches, memory partitions, integrated/discrete paths | Draw data/execution flow; distinguish conceptual diagrams from actual measured hardware |
| GPUX-02 | CUDA host/device split, runtime/driver APIs, contexts, launch syntax, grid/block/thread indices, 1D/2D/3D domains, boundary handling, build/architecture targets | Compile and test vector/image kernels on uneven dimensions |
| GPUX-03 | CUDA global/shared/local/constant/texture memory, registers/spills, allocation/pitch, pinned/pageable, mapped/managed/UVA, migration/coherency and integrated-GPU caveats | Compare allocation/access paths with correctness and transfer accounting |
| GPUX-04 | CUDA coalescing, shared-memory bank conflicts, tiling, divergence, warp collectives, atomics, memory ordering and block/grid synchronization limits | Validate reduction/scan/stencil kernels against CPU references; inject synchronization faults |
| GPUX-05 | CUDA streams/events, dependencies, default-stream modes, overlap, async copies, memory pools, graph capture/instantiation/replay and host callbacks where supported | Plot the actual timeline and compare end-to-end time with device-event time |
| GPUX-06 | CUDA tensor/matrix operations and precision, cuBLAS/cuDNN/CUB/Thrust roles, custom versus library kernels, occupancy versus useful throughput, roofline | Compare a small custom operation with an appropriate library and explain the result |
| GPUX-07 | CUDA compilation/PTX/SASS, register/resource reports, CUDA-GDB, Compute Sanitizer modes, Nsight Systems/Compute and profiling perturbation | Repair an out-of-bounds/race example and investigate one measured bottleneck |
| GPUX-08 | OpenCL discovery/capabilities, platforms/devices, contexts, queues, source/IL programs, build logs, kernels/arguments, NDRange and local/global sizes | Build and run a real minimal program; preserve and explain compiler diagnostics |
| GPUX-09 | OpenCL address spaces, buffers/images/samplers, transfers/map-unmap, reference counts/lifetimes, alignment, host allocation flags and supported SVM capabilities | Verify memory transitions and reject assumptions that host-pointer flags guarantee zero-copy |
| GPUX-10 | OpenCL in-order/out-of-order queues, event wait lists, profiling, flush/finish, barriers, atomics, memory scopes, subgroups and version-dependent features | Construct an explicit dependency graph; compare legal scheduling and measured timing |
| GPUX-11 | OpenCL local-memory tiling, vector operations, image filters/reduction, native-math accuracy, build options, binary caches and cross-device portability | Match a CPU reference and record device-specific support/performance |
| GPUX-12 | OpenGL context/state, core versus legacy concepts, object lifetime, VAO/VBO/EBO, attributes/uniforms, shaders/linking, drawing and coordinate spaces | Render a textured geometry example with a visible transform chain |
| GPUX-13 | OpenGL textures/formats, samplers, filtering/mipmaps, pixel alignment, framebuffer attachments, depth/stencil/blending, sRGB, clipping/culling and offscreen render | Diagnose flipped images, color mistakes, incomplete FBOs and incorrect stride |
| GPUX-14 | OpenGL buffer updates, mapping/PBOs, sync objects, readback stalls, multiple contexts, thread affinity, compute shaders/SSBOs where supported | Compare update/readback paths and locate a stall in a capture |
| GPUX-15 | GLES versions/features, GLSL ES precision/qualifiers, extension queries, mobile/tile-based rendering considerations, texture formats, compute support where available | Port an appropriate example while documenting differences and numerical/image changes |
| GPUX-16 | EGL displays/configs/contexts/surfaces, window/pbuffer/surfaceless capability, EGLImage, fence sync, DMA-BUF import attributes/modifiers and supported interop | Explain handle ownership and synchronize a documented camera-to-render path |
| GPUX-17 | Vulkan instance/devices, queues/families, extensions/features, validation layers, object lifetime, command pools/buffers and submission | Build a minimal verified compute or draw application with clean validation output |
| GPUX-18 | Vulkan memory heaps/types, host-visible/coherent/device-local, buffers/images, requirements, binding/suballocation, staging, mapping, flush/invalidate, tiling and layouts | Move known data across a declared path and validate host/device visibility |
| GPUX-19 | Vulkan shader/SPIR-V workflow, descriptor sets/layouts, push constants, specialization constants, graphics/compute pipelines, render passes/dynamic rendering where supported | Bind resources correctly and debug a deliberate descriptor/format mismatch |
| GPUX-20 | Vulkan execution versus memory dependencies, stages/access masks, barriers, image transitions, events, binary/timeline semaphores, fences and queue-family ownership | Repair a compute-write-to-read dependency; validation plus output correctness are both required |
| GPUX-21 | Vulkan swapchain/acquire/present, frames in flight, resize/recreation, offscreen processing, compute-to-render and timestamp queries | Handle resizing and multiple frames without premature resource reuse |
| GPUX-22 | Vulkan pipeline caches, allocation/descriptor strategy, command reuse, synchronization tuning, portability and feature negotiation | Profile a concrete workload; do not equate explicit control with automatic speedup |
| GPUX-23 | Cross-API external memory/semaphores, DMA-BUF/EGL/CUDA/OpenCL/graphics interoperability, format/modifier agreement, ownership and completion | Produce a per-boundary compatibility matrix and copy/synchronization evidence |
| GPUX-24 | HPC arithmetic intensity, Amdahl/Gustafson, roofline, cache/NUMA, vectorization, batching, multi-GPU/distributed context and power efficiency | Report a benchmark with measurement boundaries, accuracy and hardware/software configuration |

API comparisons must keep terminology separate: an OpenCL work-group is not assumed to have the same hardware mapping as a CUDA block; Vulkan memory visibility is not inferred from submission order; OpenGL/GLES/EGL are not interchangeable interfaces. OpenGL ES and Vulkan also receive real native projects, not only WebGL illustrations.

## 26. COA, ARM, OS, Linux, drivers and GStreamer: detailed checklist

| ID | Required subtopics | Required experiment or verification |
|---|---|---|
| SYSX-01 | Gates/Boolean logic, combinational/sequential logic, registers/ALU/control/datapath, binary/hex/signed representations, fixed/floating point and endianness | Trace an instruction and decode a packed sensor value |
| SYSX-02 | ISA versus microarchitecture, load/store, addressing modes, instruction formats, pipelines/hazards, forwarding, branch prediction, speculative/out-of-order execution and retirement | Relate simple C/assembly to a clearly labeled pipeline model |
| SYSX-03 | Cache levels/lines/associativity/replacement, write policies, misses, false sharing, coherency versus consistency, bandwidth/latency and DRAM basics | Compare access patterns with a cache model and a real benchmark |
| SYSX-04 | Physical/virtual/DMA addresses, MMU/page tables/TLB, page faults, IOMMU, huge pages, pinned/managed/shared/unified memory and cache maintenance | Map a buffer's ownership and address spaces without equating pointer values |
| SYSX-05 | ARM A/R/M profiles, AArch64 registers/calling convention, privilege levels/exceptions, interrupt-controller concepts, barriers/weak ordering, NEON and capability-dependent extensions | Read a simple assembly function and identify ABI and ordering assumptions |
| SYSX-06 | MCU/MPU/SoC, CPU/GPU/DSP/ISP/NPU/accelerator roles, interconnect/DMA, clocks/reset/PMIC, power domains, thermal/DVFS and real-time constraints | Explain a complete camera-to-accelerator path on a documented board |
| SYSX-07 | Processes/threads/tasks, scheduling/preemption, priorities, interrupts, context/mode switch, starvation, priority inversion, deadlock and RTOS concepts | Simulate scheduling, then measure a relevant native workload |
| SYSX-08 | Memory protection, allocation/fragmentation, paging, copy-on-write, virtual mappings, filesystems/VFS, descriptors/open-file descriptions, buffering/page cache and I/O | Trace fork/exec and file/mapping behavior with explicit ownership |
| SYSX-09 | POSIX calls, errno, EINTR/partial I/O, blocking/nonblocking, poll/epoll, signals/masks/async-signal safety, wait/zombies, timerfd/eventfd and IPC | Build a bounded process/IPC example with correct cleanup and failure handling |
| SYSX-10 | Pipes/FIFOs, POSIX/System V messages/shared memory, semaphores, Unix sockets/fd passing, network sockets, serialization and backpressure | Compare mechanisms with the same payload and observable timing/ownership |
| SYSX-11 | Shell tokens/quoting/expansion, env/PATH, redirection/pipelines, exit codes, jobs/signals, Bash arrays/functions/getopts/traps and robust scripts | Verify a diagnostics script against filenames with spaces and injected failures |
| SYSX-12 | Boot ROM/bootloader/kernel/init, device tree/overlays, firmware, rootfs/initramfs, systemd, kernel config/build/modules and cross toolchains | Inspect a board boot log and match each step to its responsibility |
| SYSX-13 | Yocto recipes/layers/tasks/images, SDK/sysroot, Buildroot comparison, package dependencies, reproducible images and update/recovery concepts | Explain and reproduce a small versioned image or clearly documented host exercise |
| SYSX-14 | Kernel context/lifetime, uaccess, char devices/file operations, ioctl ABI, device model/buses/probe/remove, devm, sysfs/debugfs and error paths | Implement a small controlled driver exercise with valid cleanup and user ABI |
| SYSX-15 | Kernel mutex/spinlock/atomic/refcount/RCU concepts, IRQ/threaded IRQ/workqueues, sleeping versus atomic contexts, wait queues and teardown races | Identify a context violation and test teardown under activity |
| SYSX-16 | DMA coherent/streaming APIs, scatter-gather, mapping lifetime, DMA-BUF export/import, dma-fence/reservation, CPU access sync and IOMMU interaction | Document the entire sharing and completion contract; source-check target-specific behavior |
| SYSX-17 | Media controller/subdevices, V4L2 formats/controls/events, videobuf2 concepts, MMAP/USERPTR/DMA-BUF, planes/stride/timestamps and streaming lifecycle | Capture/replay with format checks, sequence accounting, timeouts and clean shutdown |
| SYSX-18 | Kernel/user observability: dmesg, journal, strace, perf, ftrace, tracepoints, eBPF context, lockdep/KASAN/KCSAN/kmemleak where appropriate | Use a symptom to choose the tool and explain what the evidence does and does not establish |
| GST-01 | GStreamer object model, elements/bins/pipelines, pads, links, static/request/sometimes pads, plugins, properties, signals and reference ownership | Construct a pipeline and trace every owned/reference-counted object |
| GST-02 | Caps, features, negotiation versus allocation, capsfilters, transforms, dynamic pads, format/range/framerate/resolution mismatch and renegotiation | Diagnose “not negotiated” with actual negotiated caps and a minimal reproduction |
| GST-03 | NULL/READY/PAUSED/PLAYING, preroll, live sources, bus/messages/errors/EOS, state transitions and main-loop integration | Implement start/pause/resume/error/EOS/stop correctly in a C/C++ application |
| GST-04 | GstBuffer/GstMemory/GstSample/GstMeta, mapping, writability, refcounts, allocators, buffer pools and allocation queries | Trace allocation/copy/ownership; account for buffer reuse and CPU mappings |
| GST-05 | PTS/DTS/duration, clocks/base time/running time/segments, synchronization, latency queries, QoS, jitter and timestamp provenance | Explain a late frame and distinguish capture, pipeline and display timing |
| GST-06 | queue/multiqueue/tee, streaming threads, blocking, leaky/drop behavior, backpressure, pad probes, dynamic pipeline changes and shutdown | Slow one branch and observe effects; repair an accumulating-latency or deadlock case |
| GST-07 | appsrc/appsink, callbacks/pull modes, timestamps, caps, blocking/queue limits and C++/OpenCV ownership integration | Pass images both ways with bounded latency and correct lifetime |
| GST-08 | Hardware codecs/plugins, DMA-BUF/capability-specific memory, GPU/ISP transforms, zero-copy evidence, pitch/planes and supported display/inference interoperability | Identify copies and sync boundaries rather than inferring zero-copy from a pipeline string |
| GST-09 | Video encode/decode/parser/container roles, intra/inter frames, GOP/keyframes, latency/buffering, RTP/RTCP/RTSP and jitter buffers | Compare local/replayed network video with deliberate packet delay/loss |
| GST-10 | gst-inspect, gst-launch, GST_DEBUG categories, DOT graphs, tracers, latency/leak analysis, minimal custom transform plugin and packaging | Repair a negotiation/lifetime/timing fault; explain when a plugin is preferable to application callbacks |

Kernel teaching declares the exact upstream or vendor kernel. Old examples become historical comparisons when APIs or subsystem conventions have changed. No generic memory-barrier explanation is accepted without the relevant CPU, compiler, C++ or kernel memory model being identified.

## 27. Networking and protocols: detailed checklist

Teach protocols by layer and by the engineering problem, including electrical/physical constraints where relevant. A network stack, a camera transport and an application protocol are not interchangeable concepts. Capture/decoding exercises use owned lab traffic or supplied fixtures.

| ID | Required subtopics | Required experiment or verification |
|---|---|---|
| NET-01 | Layering/encapsulation, frames/packets/segments, MAC versus IP, MTU, throughput/goodput/latency/jitter/loss, bandwidth-delay product and queues | Follow one payload through headers and estimate end-to-end timing |
| NET-02 | Ethernet PHY/MAC, switching, broadcast/multicast, VLANs, ARP/neighbor discovery, IPv4/IPv6, CIDR/subnets, routing, NAT, DHCP and DNS | Diagnose a controlled connectivity failure using addresses, routes and captures |
| NET-03 | UDP datagrams versus TCP byte streams, handshake/close, sequence/acknowledgment, retransmission, flow/congestion control, socket buffering, framing and partial I/O | Implement a small client/server pair that handles split/coalesced reads and disconnects |
| NET-04 | Socket lifecycle/options, nonblocking connect/I/O, poll/epoll, timeouts/retries, endian conversion, serialization, checksums, CRC and protocol versioning | Test malformed/truncated messages, bounded buffers and orderly resource cleanup |
| NET-05 | HTTP/REST, TLS/certificates concepts, WebSockets, MQTT QoS/retained/session behavior, pub-sub versus request-response and reconnect policies | Stream synthetic telemetry with duplicates/drop/reconnect and declared delivery semantics |
| NET-06 | RTP/RTCP/RTSP, codec payloads, packetization, timestamps, jitter buffers, buffering versus latency and network-video synchronization | Correlate capture timestamps, packet timing and decoded frame age |
| NET-07 | UART framing/baud/parity/voltage, SPI modes/chip select, I2C addressing/pull-ups/ACK/clock stretching, GPIO/interrupts and logic levels | Decode a trace and diagnose framing, clock or missing-ACK failures |
| NET-08 | CAN/CAN FD identifiers/arbitration, bit timing, stuffing, ACK/error frames, bus states/termination, acceptance filters, signals/DBC concepts and LIN context | Parse/replay a known trace; calculate an explicitly assumed load budget |
| NET-09 | UDS sessions/services, DTCs, positive/negative responses, timing, addressing, ISO-TP segmentation/flow control, DoIP and OBD context | Exercise a simulated diagnostic state machine including timeout and negative-response handling |
| NET-10 | Automotive Ethernet, SOME/IP/service discovery, DDS discovery/QoS, ROS 2 transport relationship, PTP clock synchronization and TSN concepts | Separate clock alignment, delivery reliability and application freshness in a design exercise |
| NET-11 | MIPI CSI-2 packet/virtual-channel/lane concepts, D-PHY/C-PHY awareness, I2C/CCI control, GMSL/FPD-Link SerDes and trigger/frame synchronization | Diagnose missing frames using sensor, link and receiver evidence |
| NET-12 | USB enumeration/endpoints/transfer types/UVC, PCIe lanes/link/enumeration/BAR/DMA/MSI concepts, I2S/audio basics, Wi-Fi/BLE roles | Explain how the selected peripheral becomes usable by an application and which layer failed |
| NET-13 | Time domains, hardware/software timestamps, clock offset/drift, transport delay, buffering, packet/frame sequence and freshness | Align two streams and show why arrival order alone does not establish capture synchronization |
| NET-14 | Wireshark/tshark, tcpdump, ip/ss/ethtool, ping/traceroute concepts, iperf, controlled loss/delay, SocketCAN/can-utils and protocol decoders | Choose the shortest diagnostic sequence that distinguishes two plausible causes |

## 28. Sensors, instruments, developer software and machines

### Sensor and acquisition checklist

| ID | Required subtopics | Required experiment or verification |
|---|---|---|
| SEN-01 | Sensor classification; physical quantity, transduction, transfer function, sensitivity, resolution, range, accuracy/precision, repeatability, bias, noise, drift, hysteresis, bandwidth and latency | Read a datasheet and build a units/uncertainty budget |
| SEN-02 | ADC/DAC concepts, quantization, analog conditioning, antialiasing, sampling rate versus bandwidth, calibration and clock/trigger synchronization | Distinguish measurement noise, quantization and aliasing with numerical examples |
| SEN-03 | CMOS/CCD, photodiodes/readout, rolling/global shutter, Bayer/RGB-IR/mono, HDR, event cameras, thermal/NIR, optical filters and illumination | Choose camera properties for a declared scene and explain failure conditions |
| SEN-04 | Monocular/stereo/fisheye, lenses/projection models, FOV/DOF/MTF, distortion, intrinsics/extrinsics, calibration targets and reprojection error | Verify calibration/projection on known points and unseen images |
| SEN-05 | LiDAR time-of-flight/scanning/returns/intensity, radar range/Doppler/angle, ultrasonic time-of-flight, structured-light/ToF depth | Compare range/resolution/occlusion/weather/interference tradeoffs under explicit assumptions |
| SEN-06 | Accelerometer/gyroscope/magnetometer, IMU biases/noise and integration drift, GNSS/RTK context, encoders, wheel odometry and time alignment | Propagate a small motion example with noise and show what another sensor can constrain |
| SEN-07 | Temperature/pressure/Hall/current/proximity/touch/force sensors, microphones and supporting machine-health measurements | Relate peripheral measurements to board diagnostics and embedded use cases |
| SEN-08 | Sensor electrical interfaces, power/reset/clock, trigger polarity, grounding/levels, cable/link budget, EMI context and environmental constraints | Trace a bring-up failure from measurement to driver/application symptom |
| SEN-09 | Sensor characterization: noise/dark/flat-field images, color charts, distortion/focus/MTF test concepts, synchronization and thermal drift | Produce a repeatable measurement protocol and label equipment-limited conclusions |
| SEN-10 | Sensor fusion contracts: frame/unit/timestamp, calibration version, confidence/covariance, validity, missing data and degraded behavior | Validate a mixed-sensor message schema and fault-replay dataset |

### Instruments and machines are taught through a job

| ID | Tool or machine family | What the learner must be able to do |
|---|---|---|
| DEV-01 | Digital multimeter, bench power supply, current/power analyzer and thermal measurement | Choose a measurement, understand units/bandwidth/limitations and distinguish power problems from software symptoms |
| DEV-02 | Oscilloscope, logic analyzer and protocol decoding | Select relevant timing/trigger/sample settings; interpret reset, clock, UART/I2C/SPI or synchronization traces |
| DEV-03 | UART console, USB serial, JTAG/SWD probe, OpenOCD/vendor debugger, flash/recovery tools | Distinguish console, debug and programming paths; explain recovery before changing a target |
| DEV-04 | Camera test charts, controlled illumination, calibration rigs, capture/SerDes/interface tools | Build a repeatable optical/acquisition experiment and document fixtures/calibration |
| DEV-05 | Host Mac, Linux workstation/VM, embedded development board and remote target | Know where portable code, Linux APIs, GPU kernels, cross compilation and target measurement can actually run |
| DEV-06 | NVIDIA GPU workstation, edge GPU/NPU board and simulator machine | Separate host compute, deployment target and simulator requirements; record the hardware/software capability matrix |
| DEV-07 | SIL/HIL/PIL benches, signal injection/DAQ and sensor replay rigs | Identify what is simulated, what is real, where timestamps originate and which requirements the setup can test |
| DEV-08 | Robot/vehicle test setups and simulation environments | Link coordinate frames, sensors, actuators, control loops, recording and evaluation without implying a toy simulation validates a real vehicle |

Equipment descriptions are educational and conditional on access. The plan does not require buying equipment or assume every listed instrument is available. Where a physical experiment cannot be performed, provide an explicitly recorded trace or simulation and retain the hardware lab as untested.

### Developer software and tool workflow checklist

| ID | Tool family | Required workflow |
|---|---|---|
| TOOL-01 | GCC/Clang, CMake/Ninja/Make, cross-toolchains/sysroots, pkg-config, Git and CI | Configure/build/test/package a small host/target project; diagnose compile/link/ABI/dependency failures |
| TOOL-02 | GDB/LLDB, core dumps, addr2line/nm/readelf/objdump, sanitizers, cppcheck/clang-tidy and Valgrind where supported | Move from symptom to minimal reproducer, diagnostic evidence, fix and regression test |
| TOOL-03 | perf/ftrace/LTTng/eBPF context, scheduler/I/O/memory tools and flame graphs | Measure a real bottleneck and explain sampling/instrumentation limitations |
| TOOL-04 | Nsight Systems/Compute/Graphics, CUDA-GDB, Compute Sanitizer, RenderDoc and Vulkan validation layers where supported | Inspect CPU/GPU overlap, shaders/resources, incorrect synchronization and kernel correctness |
| TOOL-05 | v4l2-ctl/media-ctl/v4l2-compliance, GStreamer inspection/debug/tracers, FFmpeg/ffprobe and OpenCV | Inspect a camera/video pipeline at format, allocation, timing, codec and image levels |
| TOOL-06 | PyTorch, NumPy, ONNX tools, graph viewers such as Netron, model evaluators and experiment tracking | Inspect tensors/graphs, compare checkpoints, reproduce training and isolate conversion errors |
| TOOL-07 | TensorRT and supported NVIDIA SDK tools; QAIRT/QNN tools; Renesas DNN/RoX tools | Convert, deploy, profile and validate a model with the exact SDK/BSP support recorded |
| TOOL-08 | Wireshark/tshark/tcpdump, SocketCAN/can-utils, CANoe/CANalyzer and related licensed tools where available | Decode traffic, reproduce a network/bus fault and distinguish protocol from application errors |
| TOOL-09 | GoogleTest/Catch2/CTest, pytest, coverage tools, fuzz/property tools, VectorCAST, static-analysis/safety tools | Connect a requirement to an executable test, result, coverage and limitation |
| TOOL-10 | ROS 2 CLI/launch/TF/RViz/bags, Gazebo, CARLA, Isaac Sim/ROS/Lab, MATLAB/Simulink/CarSim where applicable | Build one bounded reproducible scenario and explain what each tool owns |
| TOOL-11 | Docker/containers, package/environment management, artifact/dataset tracking, local object-storage exercises and basic cloud tooling | Reproduce an environment and move versioned artifacts without embedding secrets in the website |
| TOOL-12 | Vendor board provisioning, BSP/kernel build, tracing/profiling, firmware update and recovery tools | Follow the documented board version, preserve recovery options and collect diagnostic evidence |

Every tool guide must include the problem it solves, supported environment/version, installation prerequisites, a minimal task, meaningful output, interpretation, a common failure and an alternative. A screenshot of a tool or a list of commands is not sufficient coverage.

## 29. Testing from individual operations to complete systems

Tests are both a curriculum topic and a condition for trusting the teaching material. They should test meaningful behavior, not merely duplicate the implementation.

| ID | Test category and concepts | Required evidence |
|---|---|---|
| VFY-01 | Requirements, acceptance criteria, traceability, verification versus validation, independent V&V, assumptions and test oracles | Map one system requirement through design, test, result and unresolved limits |
| VFY-02 | Unit/component/integration/system/end-to-end; host versus target; mocks/stubs/fakes; deterministic fixtures | Test a camera/model boundary with both a fake and an available real implementation |
| VFY-03 | Equivalence partitions, boundaries, negative cases, state transitions, decision tables, combinatorial and property/metamorphic tests | Explain why a chosen case can reveal a specific class of defect |
| VFY-04 | Static analysis, compiler warnings, coding rules, runtime sanitizers, leak/race/use-after-free/overflow diagnostics | Diagnose representative defects while documenting false-positive/coverage limitations |
| VFY-05 | Statement/branch/condition/MC/DC, mutation testing, coverage exclusions and unreachable code | Demonstrate that high coverage can coexist with a wrong assertion or missing requirement |
| VFY-06 | Fuzzing, malformed inputs, protocol parser robustness, bounded resources and recovery | Minimize one failing input and add a focused regression |
| VFY-07 | Math/operator testing: shapes/dtypes/strides, padding/borders, gradients, tolerances, overflow/underflow/NaNs | Compare against independent small references; handle nondifferentiability and floating-point uncertainty explicitly |
| VFY-08 | Activation/loss/optimizer tests: values/derivatives, update state, zero gradients, accumulation, parameter freezing and resume | Hand-calculated cases plus framework comparison with the declared configuration |
| VFY-09 | Network tests: one-batch overfit, label shuffle sanity check, gradient/activation inspection, train/eval and checkpoint round-trip | Identify a broken training pipeline before spending a large training budget |
| VFY-10 | Dataset/model evaluation: leakage/annotation audits, class/condition slices, threshold sweeps, calibration, robustness/OOD and confidence intervals | Retain split identities, metric definition and uncertainty rather than one headline accuracy |
| VFY-11 | Export/quantization/backend parity, unsupported-operator fallback, intermediate activations, preprocessing/postprocessing and dynamic shapes | Localize the first mismatch and compare task-level accuracy as well as tensor error |
| VFY-12 | GPU/graphics: indexing, synchronization, races, precision, resource lifetime, barriers/layouts, image comparisons and validation layers | Require correct output plus available diagnostic checks; a clean tool report alone is insufficient |
| VFY-13 | Camera/media: sequence/timestamp continuity, colors/stride/planes, synchronization, black/corrupt frames, disconnect/reconnect and EOS | Reproduce the fault with traceable input and verify recovery/shutdown |
| VFY-14 | Timing/performance: warm-up, device versus wall time, p50/p95/p99, throughput/frame age, jitter, allocations/copies, CPU/GPU load | Preserve workload/configuration and compare distributions, not a single fastest measurement |
| VFY-15 | Stress/load/soak/thermal/power, resource exhaustion, storage/network delays, clock variation and repeated start/stop | Observe bounded memory, latency, recovery and degradation under the declared scenario |
| VFY-16 | MIL/SIL/PIL/HIL/VIL, fault injection, replay, scenario coverage, simulated versus measured signals | State exactly which component is real and which requirement the setup can support |
| VFY-17 | Functional safety/SOTIF/process context, FMEA/FTA, diagnostic coverage concepts, tool qualification and independent review | Explain educational evidence versus a product's actual safety/certification process |
| VFY-18 | Statistical reasoning: repeated trials, variability, uncertainty, bootstrapping where appropriate, hypothesis-test assumptions and multiple-comparison caution | Avoid claiming a gain from noise or data leakage; report assumptions and effect size |
| VFY-19 | Website/lab correctness: navigation, keyboard/zoom/theme, offline assets, storage failures, Stop/Reset, stale run output and source integrity | Confirm the lesson interface and numerical/code outputs remain usable and truthful |

Use comparison lessons throughout: cppcheck versus sanitizers versus Valgrind; unit versus integration versus system testing; verification versus validation versus independent V&V; SIL versus HIL; coverage versus correctness; numerical parity versus task accuracy; latency versus throughput; deterministic simulation versus real hardware observations.

## 30. Connected teaching examples for this expansion

### Example A — dissect one perception network

Begin with a tiny image and a small explicit network. Trace preprocessing, tensor layout, convolution, activation, normalization, pooling/downsampling, backbone stages, multi-scale neck and prediction head. At every point display tensor shape and one calculable patch. Then calculate a loss, backpropagate a small gradient and apply one optimizer update. Follow with inference, box decoding, thresholding and the architecture's actual duplicate-handling procedure.

Offer controlled changes: max versus average versus min pooling; stride versus interpolation; ReLU versus SiLU; SGD/momentum versus Adam/AdamW; BatchNorm versus LayerNorm on appropriate shapes; add versus concatenate; a simple FPN versus a PAN-style extra path. Change one variable at a time and state where the toy model stops representing production behavior.

Verification includes hand-computed values, shape checks, finite-difference gradients on smooth points, reference-framework agreement and postprocessing coordinate checks. Larger models get graph inspection and measured examples; the browser is not promised to train every network locally.

### Example B — follow one frame through the whole machine

Scene/illumination → sensor/readout → SerDes/CSI → receiver/driver → DMA buffer → V4L2/GStreamer → preprocessing kernel → inference runtime → postprocessing/tracking → rendering/telemetry.

Clicking a boundary explains format, shape/stride, address/mapping, owner, timestamp, completion signal, potential copy and diagnostic tool. Add three faults: wrong color interpretation, premature buffer reuse and an overloaded queue. The learner must choose a measurement before choosing a fix.

The same conceptual map has separate verified Jetson, IQ-9075 and V4H adaptations. Unsupported paths remain visibly unavailable rather than being guessed from another board.

### Example C — implement one operation across compute APIs

Start with a CPU reference for a small image filter or reduction. Implement appropriate CUDA, OpenCL and Vulkan-compute versions on supported targets; add a GLSL/GLES rendering operation when it meaningfully demonstrates the same math. Keep data, precision and boundary handling comparable. Include allocation/transfer/synchronization overhead in end-to-end measurements and explain unavailable features.

The comparison teaches both shared ideas and API-specific contracts. It does not imply all APIs are supported on all three boards or that a browser can execute native SDK code.

### Example D — debug a networked perception system

Replay timestamped frames through a bounded processing pipeline and publish small telemetry messages. Introduce jitter, packet loss, partial TCP reads, duplicate messages and a disconnected consumer. Use captures, logs and timing diagrams to locate the problem; then add a regression test. Connect shell automation, socket programming, GStreamer/ROS timing and application architecture.

### Expanded first complete slice

The initial three briefs in section 17 remain. Add a fourth representative lesson, **“What happens inside one tiny neural network?”**, covering tensor shapes, convolution/activation/pooling and one checked gradient/update. This validates the AI teaching components early without making full network training a browser requirement.

The additional coverage changes the amount of work, not the simplicity of the interface. The final scope is not declared complete until the coverage ledger has mapped and checked its leaf concepts. New findings can expand the ledger; “every concept in the field” is not treated as a finite claim that can be guaranteed by a topic count.

## 31. Source additions and traceability for version 1.1

Primary sources below were consulted to check scope and distinctions on 1 November 2026. Documentation indexes and paper abstracts establish entry points; complete implementation and paper-analysis lessons still require their own detailed review. Stable concept explanations should be separated from version-specific syntax and support claims.

| ID | Source | Use |
|---|---|---|
| S16 | [PyTorch neural-network modules](https://docs.pytorch.org/docs/stable/nn) | Operator/activation/pooling/normalization coverage |
| S17 | [PyTorch optimizers](https://docs.pytorch.org/docs/stable/optim.html) and [AdamW](https://docs.pytorch.org/docs/stable/generated/torch.optim.AdamW) | Optimizer state, scheduler and update distinctions |
| S18 | [GStreamer application manual](https://gstreamer.freedesktop.org/documentation/application-development/) and [pipeline manipulation](https://gstreamer.freedesktop.org/documentation/application-development/advanced/pipeline-manipulation.html) | Application/pipeline lifecycle and integration |
| S19 | [GStreamer allocation](https://gstreamer.freedesktop.org/documentation/plugin-development/advanced/allocation.html) | Memory, allocators, pools and allocation negotiation |
| S20 | [Vulkan synchronization](https://docs.vulkan.org/spec/latest/chapters/synchronization.html) and [examples](https://docs.vulkan.org/guide/latest/synchronization_examples.html) | Explicit synchronization and memory visibility |
| S21 | [CUDA Graphs](https://docs.nvidia.com/cuda/cuda-programming-guide/04-special-topics/cuda-graphs.html) | Graph lifecycle, repeated execution and memory/lifetime topics |
| S22 | [Feature Pyramid Networks, CVPR 2017](https://openaccess.thecvf.com/content_cvpr_2017/html/Lin_Feature_Pyramid_Networks_CVPR_2017_paper.html) | Original FPN scope and terminology |
| S23 | [Path Aggregation Network, CVPR 2018](https://openaccess.thecvf.com/content_cvpr_2018/html/Liu_Path_Aggregation_Network_CVPR_2018_paper.html) | Original PANet scope; separate architecture adaptations |
| S24 | [OpenCL specification](https://registry.khronos.org/OpenCL/specs/unified/html/OpenCL_API.html) | Execution, queue/event and memory-model coverage |
| S25 | [Linux DMA-BUF sharing and synchronization](https://docs.kernel.org/driver-api/dma-buf.html) | Buffer-sharing and asynchronous completion contracts |

### User request to coverage mapping

| Requested detail | Explicit location |
|---|---|
| Developer tools, software, sensors, machines | Section 28, SEN/DEV/TOOL groups |
| CUDA, OpenCL, OpenGL, GLES, EGL and Vulkan in depth | Section 25, GPUX groups |
| Networking and protocols | Section 27, NET groups |
| OS, COA, ARM, Linux and kernels | Section 26, SYSX groups; GPU kernels separately in section 25 |
| GStreamer | Section 26, GST-01 through GST-10 |
| Backbone/neck/head, FPN/PAN, network differences | AI-21 through AI-28 and required architecture comparisons |
| Pooling, sampling, gradients, activations and optimizers | AI-05, AI-09 through AI-20, AI-30 and AI-36 |
| Testing of operations, models and complete systems | Section 29, VFY groups |
| Simple analogies, code changes, outputs and real use | Section 23 contract and section 30 connected examples |
| Clear navigation despite depth | Sections 8 and 23; four destinations and six paths remain |

## 32. Historical next step recorded at version 1.1

Continue from version 1.1 when implementation is requested. First resolve the existing offline/real-compiler feasibility gate and establish the reusable lesson components; include the small neural-network teaching example in the first complete slice. Maintain the original deep C++ sequence and all expanded groups. No website or example execution is claimed complete by this planning revision.


## 33. Edition 01 checkpoint and additional references — version 1.2

The first local implementation is named **Fieldwork — Engineering Studio**, version 0.1.0. It preserves the four navigation areas and six connected learning paths. Available lessons cover ownership/lifetime, ideal camera FOV, queue latency and a tiny neural network. Each has quick/normal/deeper explanations, a small interactive model, editable C++ source, sources, a self-check and revision prompts. The 181 C++ and specialist authoring groups remain searchable and explicitly planned; the first four lessons do not complete those groups.

### Real compiler feasibility

Clang 20.1.2 and LLD, distributed through browsercc 0.1.1, compile portable C++17/C++20 to wasm32-wasi. browser_wasi_shim 0.4.2 provides virtual standard I/O. The prebuilt toolchain is bundled locally and loads only on request. No code is sent to a remote compiler. Its script-encoded binary assets occupy about 126 MB, with additional runtime RAM use. Native threading, exceptions, board APIs and GPU execution are outside this runtime. Compiler and program stages have separate timeout handling, output caps and an explicit Stop control. This demonstrates a real compiler route, not a simulated console.

### Verification completed

- The four complete examples compile with native GCC in C++17 mode and produce checked outputs.
- Five numerical test groups cover camera geometry, queue invariants across 54 configurations, neural forward/update arithmetic, finite-difference gradients and AdamW's first update.
- Eight checks against the shipped compiler worker pass, including all four examples, edited C++20 with stdin, a deliberate compile error, split UTF-8 output and the output cap.
- Chrome's HTTP preview successfully executes the real ownership example, edited C++20 source and compiler errors; infinite-loop timeout, manual Stop and recovery are observed.
- Responsive frame checks for eight routes at 360- and 768-pixel widths show no horizontal document overflow. Light/dark screenshots were inspected.

Direct `file://` navigation is blocked by this environment's browser policy. The intended double-click workflow is designed around local classic scripts and a Blob worker, but remains unverified on the user's Mac and other browsers. Closing this acceptance gap is the next engineering check. No native GPU, camera or target-board run is claimed.

### Additional reference intake

| Source | Pages | Review scope | Use |
|---|---:|---|---|
| CPP_Interview_and_Systems_Masterbook.pdf | 152 | Contents/orientation; pages 26, 54, 55, 94, 120 and 146; representative rendering | Prioritize behavior classification, storage/stride, construction/dispatch and ownership/event contracts |
| OpenCL_OpenGL_From_First_Principles.pdf | 241 | Contents/preface; PDF pages 89, 97, 106, 191, 198 and 238; representative rendering | Prioritize spatial indexing, memory spaces, synchronization scopes, rendering stages and interop/fallback labs |

Full text extraction supports navigation; these are targeted reviews, not a full audit. The books' validation claims and measurements are not inherited as this project's evidence. A blocking map branch must remain distinguished from nonblocking submission when authoring the new GPU lesson. The uploaded PDFs are not bundled into the public-facing site.

### Next connected content block

1. Close target-browser offline acceptance and preserve the current working UI.
2. Expand core C++ output/lifetime/object-model cases, especially base/derived construction/destruction, virtual dispatch, pointers versus objects, arrays and stride.
3. Add original 1D/2D/3D GPU indexing and synchronization labs, with separate runnable native OpenCL/CUDA/GL projects and CPU-reference comparisons.
4. Connect camera/ISP/color/stride to tensors and rendering; then expand AI operator/architecture and deployment blocks.
5. Continue all SYSX/GST/NET/SEN/DEV/TOOL/VFY and board paths from the existing coverage checklist. Confirm exact Qualcomm board identity/BSP and target support before hardware-specific instructions.

The implementation package contains `project/PROGRESS.md`, `project/NEXT_STEPS.md`, `project/REFERENCE_REVIEW.md`, tests and a toolchain manifest. Future work should extend these components and routes; it should not restart the design or shrink the agreed scope to the first four lessons.


## 34. Single final delivery, public learning design and progress baseline

### User requirements now governing the build

- One complete integrated final website/folder, opened through index.html. No separate lesson packs or requirement to merge versions.
- Checkpoints preserve the same source project. They are not final deliverables.
- The learning surface should remain useful without date/edition branding and should be usable by any learner. Personal reference-intake notes are not public curriculum.
- Subject → topic → lesson is the primary navigation hierarchy. Show the current position, prerequisites and a coherent next step; avoid a crowded dashboard or an undifferentiated link catalogue.
- Quick recall, simple bounded analogy, precise mechanism, worked examples, editable code, explanatory visuals, failures, optimization and interview reasoning remain the content contract.
- Original application code, lesson text and examples use the MIT license. Bundled compiler components retain their own notices. Reference PDFs are neither included nor relicensed. Publishing remains a later action.

### Auditable percentage

Baseline 1 contains 234 mapped topic groups. The original detailed inventory had 181; 53 additional groups now map already-agreed prose-only material from sections 7 and 11 into the same ledger (MATH, CV, ISP, PER, BOARD, ROS, SIM, DSA, DATA, PY, ARCH, SHELL). This is inventory completion, not newly completed curriculum.

Each topic has four separately accepted gates:
1. Full stated scope, intuition and accurate mechanism.
2. Worked example and integrated useful visual/experiment.
3. Failure case, practice, revision and interview reasoning.
4. Checked technical sources and executable/numerical claims, with execution limits.

936 content gates + 20 functional checks + 12 final whole-product acceptance checks = 968 total. Each gate counts once. This is checklist completion, not a time/effort estimate. Scope changes require a documented baseline revision. Planned headings get zero credit. Available lesson count is never divided by topic-group count because these are different units.

Current accepted count is 28/968 = 2.9%. CPP-04, CPP-12 and CPP-13 have four accepted gates each (12/936). Sixteen feature checks are accepted (16/20). Final acceptance is 0/12. The other four available introductory lessons are useful partial coverage and do not close their broader topic groups.

### New checked work

The site contains three additional original C++ lessons and seven complete code scenarios: scope/lifetime; function-local static duration; virtual dispatch and slicing; hidden/restored overload sets; virtual defaults; constructor/destructor phases; abstract interfaces with a pure virtual destructor definition. Every lesson has short/normal/deep views, explained trace steps, code, a self-check, recall cards and engineering connections. The object diagrams represent semantics, not ABI byte layouts. Edited code runs independently through the compiler.

Eighteen native checks passed: seven programs under C++17 and C++20 using GCC with warnings/pedantic/Werror, three expected compile/link failures, and a two-translation-unit linkage check. Ten shipped-compiler worker checks passed: the seven exact outputs and three expected rejection phases. Five existing numerical test groups and three curriculum/progress consistency tests pass.

Chrome UI checks exercised subject → topic → lesson routing; scenario/step selection; replacement of editor contents by an explicitly chosen scenario; real hidden-overload output; quiz explanation; in-lesson section navigation; narrow dark-mode preferences and menu Escape dismissal. Fourteen routes fit 360- and 768-pixel iframe viewports without horizontal document overflow. This is not a real-device certification or a whole-product accessibility pass.

### Remaining boundary and next block

Direct file:// navigation is still blocked by this environment; offline Mac/alternate-browser acceptance remains open. No real GPU/target board run or public deployment is claimed. The curriculum, media set, glossary/bookmarks, native project profiles and complete prerequisite graph remain unfinished. Keep technical language/compiler/API versions when needed for correctness, even though edition dates are removed from public page chrome.

Continue GPU indexing/memory/synchronization and C++ pointers/arrays/stride/copy-move. Then camera-to-tensor/ISP and AI operator/shape/architecture labs, followed by all remaining tracks. Record evidence and advance the same progress ledger. The next response should report a truthful checkpoint rather than announce a partial website as the finished product.


## 35. Buffer-to-GPU implementation checkpoint

This remains one integrated project, not a separate delivery. Public learning pages retain subject → topic → lesson navigation and no edition/date labels. The complete coverage baseline and long-term goals are unchanged.

### Connected additions

| Lesson | Scope delivered | Execution boundary |
|---|---|---|
| A pointer is not an image | Pointers/references, const combinations, arrays/decay, C++20 spans, byte layout/pitch and invalidation | Real portable C++17/C++20 plus a byte-address model |
| One element. One responsible thread | 1D/2D/3D launch coordinates, uniform groups, padding guards and OpenCL offset | CPU enumeration and arithmetic visualization; native CUDA/OpenCL source supplied |
| Submitted does not mean finished | Queue/event dependencies, resource last use, completion versus correctness, map/unmap and scoped synchronization | Explicit model with invented durations; native device runs pending |

The GPU subject now uses concise topic labels while retaining the full detailed scope inside topic pages. The native project guide supplies pitched affine CUDA/OpenCL examples, CPU-reference comparisons, output padding sentinels, capability checks and a target-side correctness matrix. It does not claim that these programs ran on a GPU, Jetson, Qualcomm or Renesas board here.

### Acceptance and evidence

CPP-05 now has all four content gates accepted. Current build progress is **32/968 = 3.3%**, comprising 16 content, 16 feature and zero final acceptance checks. Four groups are checked: CPP-04/05/12/13. Ten available lessons do not imply ten checked topic groups. GPUX-02/10 remain in progress, and no GPU-group gate credit is added for CPU models alone.

Fourteen numerical/data test groups pass, including 18,432 byte-layout selections and 270 launch configurations. Nine new native CPU C++ checks and eight new packaged-compiler worker checks pass; the ten existing C++ scenario-worker checks also pass. Chrome UI produced actual C++20 span/buffer output, and the live controls, self-check and guide navigation were exercised. Five affected routes fit 360- and 768-pixel iframe viewports; dark 21 px reading and retained domain-control focus were checked at 360 pixels. These are frame checks, not physical mobile certification.

Double-click file://, Mac/alternate-browser offline acceptance and native GPU/board execution remain unverified. No public deployment is made. Work continues with C++ value categories/copy-move/elision, camera-to-tensor formats/planes and AI operator/shape labs, while preserving the entire agreed systems, tools, GPU/graphics, boards and testing scope.


## 36. Expression and move-semantics implementation checkpoint

Added two connected C++ lessons with six editable scenarios: expression categories and reference overloads; defined sequencing; permitted function-argument orders; copy/move/assignment with const sources; C++17 direct result construction; and move_if_noexcept selection. Each has explanation layers, conceptual state panels, trace controls, revision cards, a self-check and primary-source links. The selected scenario's filename is reflected in the editor; reset clears stale output.

CPP-06 and CPP-09 now have their four content gates accepted. Current progress is **40/968 = 4.1%**: 24 content checks, 16 feature checks, zero final checks. Six groups are checked (CPP-04/05/06/09/12/13), while twelve lessons are available. The denominator and full topic scope remain unchanged.

Twenty-one native CPU checks and ten new packaged-compiler worker checks pass. The native checks include both C++17/20, deliberate rejection cases, required construction with optional elision disabled, optional NRVO alternatives, and const/noexcept edits. For the valid C++17/20 sequencing cases where GCC retains a conservative sequence-point warning, that warning is recorded and not promoted to an error; other warnings remain errors. The website never substitutes an observed order for the language's permitted output set.

Chrome UI produced real constructor/destructor output from the deleted-copy/deleted-move Token case. Editing Token{7} to Token{8} changed the actual result. Scenario focus, filename replacement, reset and quiz feedback were checked. The two new lessons and an earlier dispatch lesson fit 360- and 768-pixel iframe viewports. Whole-product offline/browser acceptance and native GPU/board runs remain open; no deployment is claimed.

Continue camera-to-tensor layout/planes/format conversion and AI operator/shape labs next, then remaining C++ construction/overload/ABI depth and the rest of the retained systems, board, tools and testing curriculum. Preserve one final integrated delivery.


## 37. Connected image-to-model implementation

Five new lessons now connect linear RGB/UYVY/NV12 addressing and color conventions → tensor axes/strides/layout/normalization → convolution connectivity and geometry → pooling/backward routing → resampling/letterbox. They preserve short recall, explanation, deeper reasoning, small examples, failure cases, interview revision and actual editable C++ output.

The shared numerical engine and UI adapter enable larger connected authoring blocks. All 36 AI sidebar headings are concise, while topic pages retain the full agreed scope. This accelerates reuse without shrinking the curriculum, substituting placeholders for explanations or inventing a completion schedule.

Progress baseline 1 is unchanged: 234 groups × four content gates + 20 functional checks + 12 final checks = 968. Current acceptance is 56/968 (5.8%): 40 content, 16 functional, zero final. ISP-04 and AI-01/18/19 add four gates each. AI-20 remains partial until the additional resampling operator implementations and checks are complete. Seventeen available lessons are not seventeen fully completed subject tracks.

Verification: 24 numerical/data test groups pass, including 336 address selections, 522 independent scatter/gather convolution comparisons and 384 finite-difference pooling gradient coordinates. Eighteen native CPU C++ checks cover both language modes and edited cases; five packaged-compiler fixtures pass. Actual browser compilation and a stride edit produce different, correct output shapes. Five routes fit mobile/tablet frames and narrow dark-mode 21px reading. Full evidence and assumptions are in project/VISION_LESSON_REVIEW.md.

The next connected block completes executable resampling operators and then activation/loss/optimizer and backbone–neck–head/FPN/PAN pathways. Continue C++ internals and every retained systems, GPU/graphics, camera/sensor, board, networking, ROS/simulation, tools and testing track. Native hardware, final offline/alternate-browser checks and publication remain uncompleted. All work stays in the same final-delivery project.


## Training block checkpoint

Nineteen integrated lessons are available. New activation and classification-loss lessons include live value/gradient plots, simple explanations, editable C++17/20 examples, ten revision cards and two quizzes. Numerical derivatives, native builds, shipped compiler worker outputs and 360px layouts were checked. AI-11 and AI-12 remain partial: their complete catalogs are not yet covered. Baseline progress remains 56/968 (5.8%). Continue optimizer state and remaining activation/loss families without reducing scope.


## Current integrated checkpoint: 22 lessons

# Subject completion status

No subject is fully complete. 22 lessons are integrated. Overall accepted checks: 56/968 (5.8%); 912 remain. Remaining topics include partial work.

| Subject | Lessons | Checked topics | Remaining |
|---|---:|---:|---:|
| C++ & algorithms | 7 | 6/34 | 28 |
| Linux & architecture | 0 | 0/21 | 21 |
| Engineering mathematics | 0 | 0/6 | 6 |
| Cameras, sensors & ISP | 2 | 1/14 | 13 |
| Computer vision & perception | 0 | 0/13 | 13 |
| AI & deep learning | 10 | 3/36 | 33 |
| GPU computing & graphics | 2 | 0/24 | 24 |
| Embedded boards | 0 | 0/6 | 6 |
| ROS & simulation | 0 | 0/7 | 7 |
| Networks & protocols | 0 | 0/14 | 14 |
| Video & GStreamer | 0 | 0/10 | 10 |
| Testing & validation | 0 | 0/19 | 19 |
| Tools, Python & data | 0 | 0/26 | 26 |
| System design | 1 | 0/4 | 4 |

Optimizer, regression-loss and schedule lessons are integrated, with nine activation functions in the explorer. Verification details are in project/OPTIMIZATION_LESSON_REVIEW.md. Full topic completion and final release gates remain unchanged.


## Priority override and C++ ownership checkpoint

Complete C++ and algorithms first, then AI/ML/DL, then CV/perception, then other subjects. Preserve existing work. The integrated project now has 23 lessons, including eight C++ lessons. New ownership trace and C++17/20 programs verified. CPP-10 remains partial pending resource wrappers and frame-pool checks. Accepted baseline remains 56/968 (5.8%).


### C++ resource exercises added

UniqueFd native POSIX wrapper and portable frame-pool lease scenario are now implemented and checked. Ownership-topic acceptance review remains pending; next authoring stays with C++ construction and invariants. No other subject resumed.


### C++ construction checkpoint

24 lessons integrated, nine in C++. Added member declaration order, delegation, reverse destruction and native partial-construction cleanup. Four native checks and two shipped compiler checks passed. CPP-08 remains partial; next work is validated invariant construction. C++ remains the only authoring priority.


### Validated construction exercise

Added the executable RGB8 layout factory to the construction lesson. It validates dimensions, pitch, allocation and overflow before publishing an object. C++ remains the sole authoring focus; next is overload resolution and lambda capture ownership.


### Functions and callbacks checkpoint
25 integrated lessons, including 10 C++ lessons; 115 revision cards and 25 quizzes. Added editable overload/capture program and six-step explanation. C++17/20 compiler output verified. Fully checked C++ topic groups remain 6/34; accepted overall checks remain 56/968 (5.8%). Continue C++ and algorithms before other subjects.


Container checkpoint: 26 integrated lessons, 11 C++; added vector storage/lifetime/invalidation exercise with original-source visual trace, quiz and five cards. Native C++17/20 exact output passed. CPP-18 remains partial; no acceptance gates added. Complete integrated delivery remains the target, not individual lesson packs.


Binary-search checkpoint: 27 integrated lessons; 12 C++/algorithm lessons. Added boundary invariant, five-step trace and 420-case reference validation in C++17/20. DSA-01 remains partial; reviewed topic count stays 6/34.


Twelve-lesson block review: 22 scenarios run under native C++17/20 (44 checks); allowed sequencing outputs respected. Fixed stale ownership text and generic trace heading. Extended algorithm lesson with duplicate counting and 420 reference cases. Browser review remains outstanding; no completion gates added.


Windows and bounded queue block: 29 total integrated lessons, 14 C++/algorithm lessons. Added timestamp window and reject-new ring queue with independent reference checks, four-step traces and revision questions. Reviewed topic groups remain 6/34; lessons and broad topic-group completion are different measures.


Selection block: 31 integrated lessons, 16 C++/algorithm lessons. Added per-ID winner filtering with deterministic ordering and bounded-heap top-k, backed by native C++17/20 reference tests. Topic acceptance remains 6/34; maps/sorting depth, further algorithms and browser review are still pending.


Lessons 17–20 checkpoint: 35 integrated lessons overall, 20 C++/algorithm lessons. Added template deduction/forwarding, optional and borrowed text parsing, interval union and BFS. Native reference and expected-rejection checks recorded in BATCH20_REVIEW.md. Whole-topic acceptance stays 6/34 pending wider coverage and browser review.


Recurrence/dependency checkpoint: 37 integrated lessons, 22 C++/algorithm lessons. Added rolling-row DP with recursive reference and deterministic topological ordering with cycle detection. Native C++17/20 checks passed; browser review remains pending. Broad topic acceptance unchanged at 6/34.


25-lesson verification checkpoint: 40 lessons overall, 25 C++/algorithm lessons. Added bit fields, initialization and constexpr/traits. Full native scenario sweep: 72/72 passed. JavaScript/engine/base-compiler test run: 37/37 passed. Six new shipped compiler checks and three expected rejection checks passed. Audited all 34 topic scopes; broad acceptance remains 6/34. Browser/offline and remaining topic scope must be completed before any 25/34 claim.


Lessons 26–28: iterator erasure, strategy/testability and AoS/SoA layout tradeoffs integrated. 43 lessons overall; 28 C++ lessons. Targeted native and packaged checks accompany the block. Follow user direction: reach 34 C++ lessons, then comprehensively audit coverage and UI and close gaps before advancing to AI/ML/DL. Topic acceptance remains distinct from lesson count.


Lessons 29–31 integrated: prepare/commit error handling, aligned object lifetimes, compilation/link boundaries. 46 lessons total; 31 C++ lessons. Native exception and separate-object link experiments accompany browser-compatible examples. Continue to lesson 34, then audit and close C++ scope before AI.


34-lesson milestone audit: 49 total lessons; 34 C++ lessons. Six new model runs and native concurrency suites pass in C++17/20. Regression test run 37/37 passed. Audit identified six groups with no dedicated lessons (CPP-14/23/25/26/27/30), further partial coverage and outstanding browser/offline acceptance. C++ is NOT 34/34 complete; AI remains on hold pending gap closure. See CPP_MILESTONE34_AUDIT.md.


Coverage-driven gap work: multiple/virtual inheritance with RTTI and a pitch-bug debugging regression are integrated. Four native C++17/20 runs plus UBSan and ambiguous-base rejection checks pass. 36 C++ lessons, 51 total. CPP-23/25/26/27 still lack dedicated lessons; further partial scope and browser checks remain. Green signal is not issued; AI stays on hold.


Remaining empty topic groups now have introductory lessons: ABI/C linkage, build targets, optimizer contract, contention/reclamation. 40 C++ lessons; 55 total. Static/shared C-to-C++ host tests passed; O0/O2 output/assembly evidence recorded. CMake not installed: its project remains untested. No broad-topic acceptance inflated; real profiling/reclamation, remaining depth and UI/offline audit remain green-signal blockers.


## Deeper C++ exercise verification

Six existing lessons now include deeper exercises. Five positive native runs and three expected compile failures pass. CMake Debug/Release, CTest and relocated installed consumers pass. Four incorrect C++ lab fallbacks were fixed. Browser verification: 40 C++ routes, 20 responsive views, real edited-code execution, diagnostics and Stop. Direct file-origin/offline runtime verification remains blocked by the browser URL policy. See project/BROWSER_CMAKE_EXERCISE_AUDIT.md in the package. Broad C++ completion remains pending; other subjects stay on hold.

Final verification for this checkpoint: 39/39 automated tests pass. Native checks and CMake installation/consumer checks were rerun after recovering the latest project. Browser notes survive reload. File-origin offline runtime remains unverified.
