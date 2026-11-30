# Buffer and GPU lesson acceptance review

## CPP-05: four content gates accepted

1. The full stated group scope—pointers, references, arrays, decay, spans and const combinations—is taught across quick/understand/deep layers. Pointer-to-pointee identity, borrowing, nested-array types, one-past bounds, const-view differences, lifetime/invalidation and alignment/format limits are explicit.
2. The original 5×3 RGB byte example has a calculated correct address (25) and incorrect packed address (22), a live layout visualization and editable real C++17/C++20 execution. Padding/allocation/last-accessed-span are distinct.
3. Practice and interview material distinguishes compile rejection, undefined behavior and a well-defined wrong pixel read. Four intentional ill-formed cases are tested; no undefined-behavior output is prescribed. Revision cards and a coordinate self-check are connected.
4. C++ working-draft sections dcl.array, conv.array, dcl.ref, expr.add and views.span were consulted. Span claims are explicitly the C++20 subset; no later span::at availability is implied. Native CPU and the packaged Clang worker match expected output. UI data/source consistency checks pass.

These gates accept this defined topic group's coverage, not every possible corner of the entire C++ type system. The separate value-category, casting/conversion, ABI, allocation and concurrency groups remain separate work.

## GPU groups: partial coverage, no gate credit added

GPUX-02 has host/device, context/API, launch/indexing, bounds and target-build explanations plus a CPU index experiment and native source. Its actual native kernel build/uneven-dimension execution verification is not completed. GPUX-10 explains queues/waits/flush/finish/profiling and scoped synchronization, but full atomics/subgroups/capability and measured native scheduling work remains. GPUX-05 graphs/pools/callbacks are only identified as follow-on scope. No broader group is marked checked.

Primary sources include NVIDIA's kernel-writing, asynchronous-execution, runtime/driver-context and NVCC documentation; Khronos work-item, NDRange, map/unmap, flush/finish, profiling and collective-synchronization references; and Khronos GL memory-barrier/fence pages for the brief comparison. SDK version availability is not inferred from the latest documentation. The native OpenCL program deliberately uses the 1.2 common subset.

## Original modeling assumptions

- Interleaved equal-byte channels; padding is row-tail bytes. It is not planar YUV, packed RAW or typed-memory object construction.
- Uniform integer work groups; unused dimensions have extent one. No hardware scheduler, warp/transaction, occupancy or throughput model.
- Three operations with invented durations 3/4/2; distinct buffers and no hidden consumers. The broken graph shows a possible bad ordering, not a device prediction. Completion can coexist with an invalid data dependency.
- Native samples use fixed small dimensions. Runtime-sized production APIs still need checked arithmetic and complete error/resource policy.

Evidence files: gpu-fixtures.json, gpu-native-results.json, gpu-compiler-results.json; tests/gpu-engine.test.cjs and the integrated curriculum tests. Native CUDA/OpenCL execution is explicitly unverified.
