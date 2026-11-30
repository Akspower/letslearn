(function () {
  window.STUDIO_DATA.lessons.push(
    ...[
      {
        id: "buffer-layout",
        number: "08",
        path: 1,
        subject: "cpp",
        topic: "CPP-05",
        title: "A pointer is not an image.",
        subtitle:
          "Separate the address, the object and the layout. Then find the exact byte of a padded camera frame.",
        time: "35 min",
        tag: "C++ · Buffers & views",
        keywords:
          "CPP-05 pointer reference array decay span const nullptr pointee alias row pitch stride padding alignment unsigned char C++20 lifetime ownership",
        file: "buffer_layout.cpp",
        quick:
          '<h2>Five things to carry with a buffer</h2><p><strong>Owner, address, extent, layout, lifetime.</strong> A raw pointer encodes an address and type; it does not carry all five. Think of a street address: it does not tell you the building\'s size, who owns it or when you may enter.</p><div class="table-wrap"><table><tr><th>Tool</th><th>What it means</th></tr><tr><td>T*</td><td>A pointer object. It can be null or reseated; ownership is a separate contract.</td></tr><tr><td>T&amp;</td><td>An alias bound to an object. Assignment changes the referred-to object; it does not rebind.</td></tr><tr><td>T[N]</td><td>N contiguous elements. The array is not a pointer.</td></tr><tr><td>std::span&lt;T&gt;</td><td>C++20 non-owning contiguous view with an element count. It does not keep the owner alive.</td></tr><tr><td>Pitch / stride</td><td>Distance between row starts. Check whether an API measures bytes or elements.</td></tr></table></div><pre><code>byte_offset = y * row_pitch_bytes + (x * channels + channel) * bytes_per_channel</code></pre><p>This formula describes interleaved, equally sized channels. It is not a universal formula for planar, subsampled or packed-bit camera formats.</p>',
        understand:
          "<h2>The address card and the thing at the address</h2><p><code>int* p = &amp;value;</code> creates a pointer object named p. <code>&amp;value</code> obtains an address; <code>*p</code> accesses the pointed-to int when that access is valid. Copying p copies the pointer value, not the int. Two pointer values can identify the same object. The visual below uses offsets, so it does not pretend that a portable program has a fixed physical address.</p><p>A reference is another way to name an object. In the example, <code>alias = 11</code> changes samples[0]. Moving pointer to samples[1] does not move the alias. A reference must be initialized in ordinary variable declarations; it cannot be reseated. A dangling reference is possible if its object dies. “Reference” is not a lifetime guarantee.</p>\n<h3>Read const from the pointed-to type outward</h3><div class=\"table-wrap\"><table><tr><th>Declaration</th><th>Reseat pointer?</th><th>Write through it?</th></tr><tr><td>int* p</td><td>Yes</td><td>Yes, if the pointee is writable</td></tr><tr><td>const int* p</td><td>Yes</td><td>No</td></tr><tr><td>int* const p</td><td>No</td><td>Yes, if the pointee is writable</td></tr><tr><td>const int* const p</td><td>No</td><td>No</td></tr><tr><td>const int&amp; r</td><td>No rebinding</td><td>No, through this reference</td></tr></table></div><p>A read-only view does not freeze all aliases. If the actual object is non-const, another writable alias may change it. Modifying an actually const object by casting away const has undefined behaviour. Const also does not make concurrent reads and writes safe.</p>\n<h3>An array has an extent; a pointer does not</h3><p><code>int samples[3]</code> owns three contiguous int subobjects. In many expressions the array converts to a pointer to its first element. This is called array-to-pointer conversion, often “decay”. <code>sizeof(samples)</code> still measures the entire array in this scope. A reference-to-array parameter can deduce its N, as show_extent does.</p><pre><code>void f(int values[100]);  // parameter type is adjusted to int*\n// The spelling [100] does not enforce a 100-element argument.\ntemplate&lt;std::size_t N&gt;\nvoid g(const int (&amp;values)[N]); // reference retains the array extent</code></pre><p>Use a container reference, span, or pointer-plus-count contract when a function needs a range. <code>std::array&lt;T,N&gt;</code> is an owning fixed-size container; <code>std::vector&lt;T&gt;</code> owns a resizable sequence. Reallocation can invalidate pointers and spans into a vector. Neither a pointer nor a span renews the owner's lifetime.</p>\n<h3>Walking the range</h3><p><code>p + 1</code> advances by one element of p's pointed-to type, not one byte. Within an array, you may form pointers to its elements and one-past its end. The one-past pointer is useful as an end marker; it must not be dereferenced. Pointer subtraction gives an element distance within the permitted same-array relationship. Do not subtract pointers to unrelated allocations to infer a meaningful distance.</p>\n<h3>A view can know size without owning storage</h3><p>Choose C++20 in the workbench to enable the span branch. The tail view covers samples[1] and samples[2], without copying them. <code>std::span&lt;const int&gt;</code> disallows writes through the view. <code>const std::span&lt;int&gt;</code> makes the view object const while its elements remain writable. A span does not encode image row pitch. In C++20, operator[] and subspan require valid bounds; carrying a size is not automatic runtime bounds checking.</p>\n<h3>The row-pitch trap</h3><p>Our tiny RGB frame is 5 pixels wide, 3 rows high and 3 bytes per pixel. A packed row uses 15 bytes, but the allocation starts each new row 18 bytes after the previous one. Three padding bytes separate rows. Pixel x=2, y=1, channel=1 begins at byte 25. Treating the image as tightly packed gives byte 22 and reads a different pixel.</p><p>The C++ example fills visible bytes with a predictable pattern and padding with 238. It reads 61 at the correct address and 56 at the wrong one. Both addresses are in bounds. This is why “the process did not crash” and a bounds sanitizer pass are insufficient evidence of correct image layout.</p>\n<h3>Do the experiment</h3><ol><li>Set padding to zero: the two formulas agree.</li><li>Restore padding and set y=0: they still agree on the first row.</li><li>Select a later row: the error grows with y.</li><li>Use two bytes per channel: every channel occupies two tiles. This does not decide byte order or numeric interpretation.</li><li>Run the source in C++17 and C++20. Observe the span branch, then change the selected x/y/channel constants and update the expected-value check.</li></ol>\n<p>Allocation size here is height × pitch, including trailing padding. The minimum span through the last visible pixel is (height − 1) × pitch + packed_row. APIs may impose a larger allocation contract; use their reported sizes.</p>",
        deep: "<h2>Read the type before drawing memory</h2><div class=\"table-wrap\"><table><tr><th>Expression or type</th><th>Meaning / boundary</th></tr><tr><td>&amp;samples</td><td>Pointer to the whole array, type int (*)[3]. Advancing one moves over one whole array.</td></tr><tr><td>int matrix[2][3]</td><td>An array of two rows. Conversion produces a pointer to a row: int (*)[3], not int**.</td></tr><tr><td>int**</td><td>Pointer to a pointer object. It does not describe an ordinary contiguous 2D array by itself.</td></tr><tr><td>nullptr</td><td>Null pointer literal. Check a nullable contract before dereferencing. An uninitialized local pointer is not automatically null.</td></tr><tr><td>void*</td><td>Type-erased object pointer; standard C++ does not allow void-pointer arithmetic.</td></tr><tr><td>unsigned char* / std::byte*</td><td>Useful for object-representation bytes. A byte view alone does not create arbitrary typed objects.</td></tr></table></div><h3>Byte storage and typed storage have different obligations</h3><p>The pixel example deliberately stores unsigned char elements. A camera's two-byte channel does not automatically mean a live, correctly aligned uint16_t object exists at that address. Check alignment, object lifetime, aliasing rules and byte order before typed access. For a serialized integer, copying appropriate bytes into an existing object and handling endian conversion is clearer than blindly casting. Three-byte RGB or packed 10/12-bit formats need explicit decoding.</p><p>For an actual C++ multidimensional array, respect its nested array bounds. Do not casually flatten it by advancing a pointer to the first scalar across row subarray boundaries. A genuinely flat vector with an explicit indexing contract avoids this particular ambiguity.</p>\n<h3>Validate external dimensions before arithmetic</h3><p>Our constants are deliberately tiny. A production decoder accepts untrusted width, height, pitch and offset metadata. Validate nonzero/allowed extents, check every multiplication/addition for overflow, require pitch at least as large as a visible row, and verify the whole accessed range against the allocation length. Validate x/y/channel before offset computation. A larger integer type reduces risk but does not prove these checks unnecessary.</p>\n<h3>What a better interface carries</h3><pre><code>struct ImageView {\n    unsigned char* data; // borrowed; caller retains the owner\n    std::size_t allocation_bytes;\n    std::size_t width, height, row_pitch_bytes;\n    // This example contract would also fix pixel format and access rights.\n};</code></pre><p>This is an interface sketch, not a complete validated implementation. Document who owns data, what keeps it alive, whether mutation is allowed, which pixel format applies and when an asynchronous consumer releases it. Read-only and writable views should be distinguishable. A frame pool that reuses memory too early violates the consumer's contract even if every pointer and offset looks correct.</p>\n<h3>Interview reasoning and failure classification</h3><p><strong>“Is an array a pointer?”</strong> No: explain the array object, contexts that convert it and parameter adjustment. <strong>“Does const make the image immutable?”</strong> Identify whether const applies to the pointer/view or the pointed-to elements, then consider other aliases. <strong>“Why is the second row corrupted?”</strong> Inspect pitch units, format and origin before blaming a neural network.</p><p><strong>Compile rejection:</strong> assign to *read_only or reseat fixed. <strong>Undefined behaviour:</strong> dereference one-past, use a dangling view, or access through an invalid typed pointer. Do not predict a portable output for these. <strong>Well-defined wrong result:</strong> our packed-row calculation selects the wrong live byte. Tests must detect meaning, not only memory legality.</p><p>Extend the layout exercise with a cropped ROI: move the base by top × pitch + left × pixel_bytes but retain the original row pitch. For planar or chroma-subsampled images, carry a separate descriptor per plane. These are follow-on camera-to-tensor exercises.</p>",
        quiz: {
          q: "A 5-pixel RGB8 row has pitch 18 bytes. What is the byte offset of x=2, y=1, channel=1?",
          options: [
            "22 · packed image formula",
            "25 · actual row pitch",
            "19 · one byte per pixel",
          ],
          answer: 1,
          why: "1 × 18 + (2 × 3 + 1) = 25. Offset 22 is inside the allocation but points at a different pixel.",
        },
        cards: [
          [
            "Array versus pointer?",
            "An array owns a fixed sequence of elements. A pointer object holds a pointer value; array expressions often convert to a pointer to their first element.",
          ],
          [
            "What does int* const protect?",
            "The pointer cannot be reseated. Writable pointee elements can still change. const int* protects access through the pointer instead.",
          ],
          [
            "Does span keep a buffer alive?",
            "No. It is a non-owning contiguous view; destruction or invalidation by the owner can leave it dangling.",
          ],
          [
            "Why can a memory-safe read still corrupt an image?",
            "The address may be in the allocation but correspond to the wrong row, plane, channel or format. Verify semantic coordinates and layout.",
          ],
          [
            "One-past pointer?",
            "Useful as an end marker within the array rules. Forming it is permitted; dereferencing it is not.",
          ],
        ],
        prerequisites: ["ownership", "lifetime"],
        sources: [
          ["C++ draft: arrays", "https://eel.is/c++draft/dcl.array"],
          ["C++ draft: array conversion", "https://eel.is/c++draft/conv.array"],
          [
            "C++ draft: reference declarations",
            "https://eel.is/c++draft/dcl.ref",
          ],
          ["C++ draft: pointer arithmetic", "https://eel.is/c++draft/expr.add"],
          [
            "C++ draft: span (this lesson uses its C++20 subset)",
            "https://eel.is/c++draft/views.span",
          ],
        ],
        code: '#include <array>\n#include <cstddef>\n#include <iostream>\n#include <vector>\n#if __cplusplus >= 202002L\n#include <span>\n#endif\n\ntemplate<std::size_t N>\nvoid show_extent(const int (&)[N]) {\n    std::cout << "array extent " << N << \'\\n\';\n}\n// int values[] in a parameter is adjusted to int*. Carry a count explicitly.\nint sum(const int* values, std::size_t count) {\n    int result = 0;\n    for (std::size_t i = 0; i < count; ++i) result += values[i];\n    return result;\n}\nint main() {\n    int samples[]{10, 20, 30};\n    int* pointer = samples;             // array-to-pointer conversion\n    int& alias = samples[0];            // alias; no second int\n    alias = 11;                        // changes samples[0]\n    pointer = &samples[1];              // reseats the pointer, not the alias\n    std::cout << "alias " << alias << " pointer " << *pointer << \'\\n\';\n    const int* read_only = samples;     // can reseat; cannot write through it\n    int* const fixed = samples;        // cannot reseat; can write through it\n    fixed[2] = 31;\n    const int* const fixed_read = samples;\n    std::cout << "const views " << *read_only << \' \' << *fixed_read << \'\\n\';\n    show_extent(samples);              // reference preserves array extent\n    std::cout << "sum " << sum(samples, 3) << \'\\n\';\n    std::cout << "distance " << (samples + 3) - samples << \'\\n\';\n    // samples+3 is one-past. Never dereference it.\n#if __cplusplus >= 202002L\n    std::span<const int> view(samples);\n    const auto tail = view.subspan(1);  // existing objects, no copy\n    std::cout << "span tail " << tail.size() << \' \' << tail[0] << \'\\n\';\n#else\n    std::cout << "span needs C++20\\n";\n#endif\n\n    // Small, fixed dimensions keep size arithmetic bounded in this example.\n    constexpr std::size_t width = 5, height = 3, channels = 3;\n    constexpr std::size_t padding = 3, row_bytes = width * channels;\n    constexpr std::size_t pitch = row_bytes + padding;\n    std::vector<unsigned char> pixels(height * pitch, 238); // sentinel padding\n    for (std::size_t y = 0; y < height; ++y)\n        for (std::size_t x = 0; x < width; ++x)\n            for (std::size_t c = 0; c < channels; ++c)\n                pixels[y * pitch + x * channels + c] =\n                    static_cast<unsigned char>(y * 50 + x * 5 + c);\n    constexpr std::size_t x = 2, y = 1, channel = 1;\n    static_assert(x < width && y < height && channel < channels);\n    const std::size_t correct = y * pitch + x * channels + channel;\n    const std::size_t wrong = (y * width + x) * channels + channel;\n    std::cout << "pitch " << pitch << " allocation " << pixels.size() << \'\\n\';\n    std::cout << "correct byte " << correct << " value " << +pixels[correct] << \'\\n\';\n    std::cout << "packed byte " << wrong << " value " << +pixels[wrong] << \'\\n\';\n    bool padding_ok = true;\n    for (std::size_t row = 0; row < height; ++row)\n        for (std::size_t i = row_bytes; i < pitch; ++i)\n            padding_ok = padding_ok && pixels[row * pitch + i] == 238;\n    std::cout << "padding intact " << std::boolalpha << padding_ok << \'\\n\';\n    return padding_ok && pixels[correct] == 61 ? 0 : 1;\n}\n',
      },
      {
        id: "gpu-indexing",
        number: "09",
        path: 4,
        subject: "gpu",
        topic: "GPUX-02",
        title: "One element. One responsible thread.",
        subtitle:
          "Turn an image shape into a launch grid, inspect every index, and handle the padded edge deliberately.",
        time: "30 min",
        tag: "GPU · Launch geometry",
        keywords:
          "GPUX-02 CUDA OpenCL GPU threadIdx blockIdx blockDim gridDim group global local NDRange 1D 2D 3D indexing boundary padding context host device runtime driver Vulkan GLSL compute",
        file: "gpu_index_model.cpp",
        quick:
          "<h2>Size the work, then guard the edge</h2><p>A launch assigns addresses to workers. A GPU does not infer your image dimensions from a pointer. Think of dividing a tiled floor among teams: the last team's rectangle may extend beyond the actual floor.</p><pre><code>x = blockIdx.x * blockDim.x + threadIdx.x;\ny = blockIdx.y * blockDim.y + threadIdx.y;\nif (x &gt;= width || y &gt;= height) return; // for a kernel with no later group barrier</code></pre><p>For uniform groups, groups_x = ceil(width / block_x). OpenCL global_work_size counts work-items; CUDA grid dimensions count blocks. These are different launch arguments.</p>",
        understand:
          '<h2>Three coordinates with different jobs</h2><div class="table-wrap"><table><tr><th>CUDA</th><th>OpenCL</th><th>Question</th></tr><tr><td>threadIdx</td><td>get_local_id</td><td>Where am I inside my group?</td></tr><tr><td>blockIdx</td><td>get_group_id</td><td>Which group owns my tile?</td></tr><tr><td>blockDim</td><td>get_local_size</td><td>How many workers are in each group dimension?</td></tr><tr><td>gridDim</td><td>get_num_groups</td><td>How many groups cover this launch?</td></tr><tr><td>Compute block × size + thread</td><td>get_global_id</td><td>What is my global coordinate? OpenCL includes its configured offset.</td></tr></table></div><p>These are conceptual correspondences, not interchangeable APIs. CUDA\'s warp size and execution details do not automatically apply to OpenCL subgroups on another device. A block/group is a collaboration boundary; it is not a promise that all groups run at once or in index order.</p>\n<h3>Work the small example by hand</h3><p>For width=13 and height=7, choose a 4×3 block. Four blocks cover x and three cover y, producing a 16×9 launched rectangle. Of 144 threads, 91 own an image element and 53 fall outside. Thread (local_x=2, local_y=1) in block (2,1) computes x=10, y=4. Its packed scalar index is 4×13+10 = 62.</p><p>In the lab, inspect x=15 on the last block: it is a valid launched thread but not a valid image column. Change to 3D and inspect the last z slice. The rule extends component by component. For tightly packed scalars, linear = (z×height+y)×width+x; pitched storage needs actual row and slice strides.</p>\n<h3>Understand the OpenCL offset</h3><p>With an offset, get_global_id(0) includes that offset. This lab treats the logical image origin as zero, so its relative x is global_id_x − global_offset_x. If your kernel instead indexes a larger parent buffer using absolute coordinates, state that contract and do not subtract the offset accidentally. The local/group coordinates remain distinct from the offset.</p>\n<h3>The host submits; the device executes</h3><p>The host allocates or imports buffers, prepares arguments and submits work. Device kernel code runs for each launched invocation. A CPU pointer cannot be assumed usable by a device simply because both are called pointers. Allocation and memory-sharing rules must establish accessibility.</p><p>CUDA\'s runtime API provides functions such as allocation, copies and stream operations, plus C++ launch syntax. The driver API exposes lower-level context/module/function management. Both require compatible device code and an appropriate context. The runtime uses a device primary context in ordinary operation; introducing explicit driver contexts requires deliberate resource/context ownership. A context is an API resource environment, not the same object as a stream.</p>\n<h3>Launch syntax has units</h3><pre><code>// Native CUDA excerpt: blocks, threads per block, dynamic shared bytes, stream\nkernel&lt;&lt;&lt;grid, block, 0, stream&gt;&gt;&gt;(arguments);\n// Native OpenCL API: global work-item counts, optional local work-item counts\nclEnqueueNDRangeKernel(queue, kernel, 2, offset, global, local,\n                       wait_count, wait_events, &amp;done);</code></pre><p>Use integer ceiling division: n/d + (n%d != 0), for positive d. It avoids the addition overflow in (n+d−1)/d, though subsequent products still need checks. Query per-dimension and total work-group/block limits. A mathematically sensible rectangle can exceed a device or kernel resource limit.</p>\n<h3>Run the portable part, then the native part</h3><p>The workbench enumerates a launch on the CPU and verifies that each logical element receives exactly one visit. It compiles real C++; it does not execute GPU instructions. Change depth to 3 and bz to 2, then inspect the padded z tail. Use a logical width divisible by bx as a second case.</p><p>The <a href="native/gpu/guide.html">native project guide</a> supplies CUDA and OpenCL affine image examples with uneven dimensions, explicit pitch, CPU-reference checks and output-padding sentinels. These require their actual SDK/runtime/device and are separate from the browser compiler. Native execution remains unverified in this checkpoint.</p>',
        deep: '<h2>Indexing is a correctness contract before an optimization</h2><p>An operation such as one output per pixel needs exactly one writer per output. A scatter, reduction or histogram has a different contract and may need atomics or staged reduction. “One thread per element” is a useful mapping, not a universal GPU algorithm.</p>\n<h3>Early exit and barriers</h3><p>The simple affine kernels do not synchronize inside a group, so a bounds-check return is appropriate. In a tiled kernel with a later group barrier, boundary lanes must still follow a legal collective-control path. A common pattern loads a neutral or clamped value for out-of-range lanes, lets all required lanes reach the barrier, then guards the final store. The neutral value depends on the operation: zero for a sum is not a universal neutral value.</p>\n<h3>Shape versus address versus schedule</h3><p>The launch shape determines logical indices. Memory layout determines addresses. Hardware scheduling determines when instructions execute. Do not substitute one for another. Adjacent x lanes accessing adjacent elements is often a useful starting point for memory access, but this visual does not calculate coalescing transactions, cache traffic or occupancy. Measure those on the actual target.</p>\n<h3>Build for a real target</h3><p>nvcc processes CUDA source and prepares host/device components. Architecture flags select virtual and/or real device targets; PTX and machine-code availability affect deployment and JIT behavior. Select flags from the installed toolchain and the actual device capability, not from a board name guessed in a lesson. The guide includes a parameterized command and records the target with results.</p><p>OpenCL programs may be built from source or supported intermediate/binary forms. Source builds must retain the build log. Device, compiler and language feature support are separate queries; an OpenCL API version alone does not prove every optional feature exists. The bundled source targets the OpenCL 1.2 common subset and uniform groups.</p>\n<h3>Diagnose a failed output</h3><div class="table-wrap"><table><tr><th>Symptom</th><th>First useful check</th></tr><tr><td>Wrong only at right/bottom edges</td><td>Ceiling division, all active-dimension guards and launch units</td></tr><tr><td>Correct first row; wrong later rows</td><td>Pitch in bytes versus elements, channel layout and row origin</td></tr><tr><td>Repeated / missing pixels</td><td>Group and local index formula; logical shape versus launched shape</td></tr><tr><td>Works for 16×16 only</td><td>Test 1, block−1, block, block+1 and unequal dimensions</td></tr><tr><td>Kernel launch succeeds; result later fails</td><td>Check both launch errors and completion errors; asynchronous work may fail later</td></tr><tr><td>“Faster” after removing a bounds check</td><td>Revalidate output and memory safety before timing</td></tr></table></div><p><strong>Interview exercise:</strong> For width=17, block_x=8, derive three blocks, 24 launched threads and seven padded threads. Then change to an image with nonzero row pitch. State exactly which expression returns an element index and which returns a byte address.</p><p>GLSL compute shaders express similar concepts through gl_WorkGroupID, gl_LocalInvocationID and gl_GlobalInvocationID. OpenGL, GLES and Vulkan still have distinct dispatch, resource and synchronization rules. Their complete tracks remain separate; this comparison establishes only the indexing vocabulary.</p>',
        quiz: {
          q: "An image is 13×7 and each uniform block is 4×3. How many launched threads are outside the image?",
          options: [
            "0 · the runtime truncates the blocks",
            "53 · 16×9 launched minus 13×7 valid",
            "12 · one per block",
          ],
          answer: 1,
          why: "Ceiling division gives 4×3 blocks and a 16×9 launch. 144−91=53 threads need to avoid image access.",
        },
        cards: [
          [
            "CUDA grid size versus OpenCL global size?",
            "CUDA grid dimensions count blocks. OpenCL global_work_size counts work-items; local_work_size specifies grouping.",
          ],
          [
            "Does a global ID always start at zero?",
            "OpenCL global IDs include global_work_offset. Match relative or absolute indexing to the buffer contract.",
          ],
          [
            "Can boundary threads always return early?",
            "Only when that path does not violate later collective synchronization requirements. Tiled kernels often keep boundary lanes participating in barriers.",
          ],
          [
            "Three distinct contracts in a kernel?",
            "Launch shape gives indices; memory layout gives addresses; synchronization establishes ordering and visibility. None alone proves output correctness.",
          ],
        ],
        prerequisites: ["buffer-layout"],
        sources: [
          [
            "NVIDIA: writing SIMT kernels",
            "https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/writing-cuda-kernels.html",
          ],
          [
            "NVIDIA: NVCC compiler documentation",
            "https://docs.nvidia.com/cuda/cuda-compiler-driver-nvcc/index.html",
          ],
          [
            "Khronos: work-item functions",
            "https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/get_global_id.html",
          ],
          [
            "Khronos: NDRange launch",
            "https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/clEnqueueNDRangeKernel.html",
          ],
          [
            "NVIDIA: runtime and driver contexts",
            "https://docs.nvidia.com/cuda/cuda-runtime-api/group__CUDART__DRIVER.html",
          ],
          [
            "Khronos: collective synchronization",
            "https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/syncFunctions.html",
          ],
        ],
        code: "// CPU enumeration of a GPU launch. No GPU API is called.\n#include <cstddef>\n#include <iostream>\n#include <vector>\nconstexpr std::size_t ceil_div(std::size_t n, std::size_t d) {\n    return n / d + (n % d != 0);\n}\nint main() {\n    constexpr std::size_t width = 13, height = 7, depth = 1;\n    constexpr std::size_t bx = 4, by = 3, bz = 1;\n    static_assert(width && height && depth && bx && by && bz);\n    constexpr auto gx = ceil_div(width, bx), gy = ceil_div(height, by), gz = ceil_div(depth, bz);\n    std::vector<unsigned> hits(width * height * depth, 0);\n    std::size_t active = 0, padded = 0;\n    for (std::size_t group_z = 0; group_z < gz; ++group_z)\n      for (std::size_t group_y = 0; group_y < gy; ++group_y)\n       for (std::size_t group_x = 0; group_x < gx; ++group_x)\n        for (std::size_t local_z = 0; local_z < bz; ++local_z)\n         for (std::size_t local_y = 0; local_y < by; ++local_y)\n          for (std::size_t local_x = 0; local_x < bx; ++local_x) {\n            const auto x = group_x * bx + local_x;\n            const auto y = group_y * by + local_y;\n            const auto z = group_z * bz + local_z;\n            if (x >= width || y >= height || z >= depth) { ++padded; continue; }\n            ++hits[(z * height + y) * width + x];\n            ++active;\n          }\n    bool exactly_once = true;\n    for (auto n : hits) exactly_once = exactly_once && n == 1;\n    std::cout << \"groups \" << gx << ' ' << gy << ' ' << gz << '\\n';\n    std::cout << \"active \" << active << \" padded \" << padded << '\\n';\n    std::cout << \"covered once \" << std::boolalpha << exactly_once << '\\n';\n    return exactly_once ? 0 : 1;\n}\n",
      },
      {
        id: "gpu-handoff",
        number: "10",
        path: 4,
        subject: "gpu",
        topic: "GPUX-10",
        title: "Submitted does not mean finished.",
        subtitle:
          "Track who can use each buffer, which event releases it, and why a completed pipeline can still produce an invalid result.",
        time: "30 min",
        tag: "GPU · Dependencies & lifetime",
        keywords:
          "GPUX-10 GPUX-05 CUDA OpenCL stream queue event dependency synchronization in-order out-of-order flush finish map unmap host pinned lifetime asynchronous barrier fence race",
        file: "handoff_model.cpp",
        quick:
          "<h2>Ask three questions at every handoff</h2><ol><li><strong>Order:</strong> must this command wait for another command?</li><li><strong>Visibility:</strong> will the consumer observe the producer's writes under this API's memory rules?</li><li><strong>Lifetime:</strong> when may the allocation be read, overwritten or released?</li></ol><p>A returned submission call is like a parcel collection receipt: it confirms an action was accepted, not that the destination has received and used the parcel.</p><p>For distinct buffers: host upload source survives through upload; device input through its last kernel read; device output through readback; host output becomes readable after readback completion. Include any additional consumer before recycling.</p>",
        understand:
          '<h2>Start with the data dependency</h2><p>Our operation uploads an input image, runs an affine kernel and reads the output back. Kernel reads depend on completed input production; readback depends on completed output production. The lab uses invented durations so you can reason about ordering without mistaking a diagram for a benchmark.</p><p>In one CUDA stream, ordinary submitted operations follow stream order. An OpenCL in-order queue supplies command ordering. With separate streams/queues, connect the producer\'s completion event to the consumer\'s wait. In an out-of-order OpenCL queue, encode required dependencies explicitly rather than assuming enqueue order supplies them.</p>\n<h3>Follow one buffer, not just one frame name</h3><div class="table-wrap"><table><tr><th>Resource</th><th>Last relevant operation in this model</th><th>Allowed next action</th></tr><tr><td>Host input</td><td>Upload reads it</td><td>Rewrite only after observed upload completion</td></tr><tr><td>Device input</td><td>Kernel reads it</td><td>Recycle after observed kernel completion</td></tr><tr><td>Device output</td><td>Readback reads it</td><td>Overwrite/recycle after observed readback completion</td></tr><tr><td>Host output</td><td>Readback writes it</td><td>Consume only after observed readback completion</td></tr></table></div><p>The time cursor represents observing completion. Waiting three milliseconds in a real program is not equivalent to waiting for an event. Our buffers do not alias and have no hidden consumers. A display, encoder, second model or DMA engine adds another dependency and lifetime obligation.</p>\n<h3>Try the missing-wait failure</h3><p>Select two queues with the upload wait removed. The kernel is allowed to begin at model time 0 while upload runs until 3. Readback still waits for the kernel. At time 6 all shown commands have completed, but the input dependency was violated. A later “finish everything” cannot retroactively make the earlier read correct.</p><p>Select the waited graph. Kernel now runs from 3 to 7 and readback from 7 to 9. Host input can be reused at 3; device input at 7; host output is ready at 9. Two queues do not shorten this single chain: its dependencies serialize the critical path. Overlap requires independent work and supporting hardware.</p>\n<h3>OpenCL: submit, wait and measure are different actions</h3><div class="table-wrap"><table><tr><th>Operation</th><th>Meaning</th></tr><tr><td>clFlush(queue)</td><td>Ensures queued work is issued for progress; does not wait for completion.</td></tr><tr><td>clFinish(queue)</td><td>Blocks until prior commands in this queue complete. It does not mean every unrelated queue is finished.</td></tr><tr><td>Event wait list</td><td>Makes a command wait for listed predecessor events in a compatible context.</td></tr><tr><td>clWaitForEvents</td><td>Lets the host wait for selected event completion; check the return/error state.</td></tr><tr><td>Profiling timestamps</td><td>Require profiling-enabled queues and completed events. Device intervals and host elapsed time answer different questions.</td></tr></table></div><p>When a queue produces an event used by another queue, flush the producer as required so its commands can progress. Keep event and memory-object lifetimes valid for the API calls that use them. The native OpenCL example uses explicit wait lists even on an in-order queue to make the dependency graph readable.</p>\n<h3>Mapping is an ownership transition</h3><p>For a nonblocking map, do not use the returned pointer before the map event completes. After a host write, enqueue unmap and establish that transition before device work uses the region. Stop host access when handing the region back. Map/unmap is a synchronization and access contract; the pointer\'s existence is not permission for simultaneous unsynchronized host/device access.</p>\n<h3>Run and change the model</h3><p>The workbench runs real C++ arithmetic for the same three-operation graph. Change the upload duration, then update the observed boundaries. It has no GPU runtime calls. The native examples in the <a href="native/gpu/guide.html">project guide</a> show the actual APIs and require a supported device/runtime.</p>',
        deep: '<h2>Match synchronization to its scope</h2><div class="table-wrap"><table><tr><th>Mechanism</th><th>What to establish</th></tr><tr><td>Work-group / block barrier</td><td>Required participating invocations rendezvous; use the correct memory fences/scope for their accesses.</td></tr><tr><td>Atomic operation</td><td>A particular access is atomic. Ordering/scope semantics determine what else it publishes or observes.</td></tr><tr><td>Queue / stream event dependency</td><td>Commands wait at an API-defined boundary. Establish resource visibility under the applicable API.</td></tr><tr><td>Host completion wait</td><td>Host observes that relevant submitted work completed, before consuming or recycling.</td></tr></table></div><p>A block barrier does not synchronize an arbitrary grid. A memory fence is not automatically a rendezvous. An atomic counter is not automatically a complete publication protocol for unrelated writes. Use the supported memory model, ordering and scope for the participating agents. OpenCL atomics, subgroups and optional capabilities vary by language/device version; a CUDA warp assumption is not a portable OpenCL subgroup contract.</p>\n<h3>CUDA overlap has prerequisites</h3><p>Asynchronous copy behavior depends on the operation and memory kind. Pinned host memory is important for predictable asynchronous host-device transfer patterns, but allocating it has costs and limits. Stream ordering and events encode dependencies; supported copy engines, scheduling, transfer sizes and independent work determine actual overlap. The native CUDA sample uses one nonblocking stream and pinned host buffers to keep its lifetime contract explicit.</p><p>Default-stream modes matter: legacy default-stream synchronization differs from per-thread default-stream behavior and nonblocking stream interactions. For this first native example, use the explicit stream shown rather than relying on ambient default behavior. Memory pools and graph capture/replay need their own lifetime and compatibility treatment.</p>\n<h3>Graphics comparison without false equivalence</h3><p>In OpenGL, a memory barrier establishes specified visibility/order relationships for later accesses; the selected bits must match the consumer\'s access class. A sync object/fence and a host wait address completion. OpenGL ES capabilities and Vulkan pipeline stages, access masks and queue ownership have their own rules. Do not replace them with a generic “GPU barrier” checkbox.</p>\n<h3>Measure a complete path</h3><p>Keep a correctness oracle before profiling. Record host time from submission preparation to usable output, queue/device command intervals where supported, transfer volumes, warm-up and repeated-run distribution. An event-measured kernel time excludes much of the host pipeline. A global blocking wait inserted after every command may make a race disappear while destroying overlap; it does not explain the missing dependency.</p><p><strong>Interview case:</strong> A frame pool recycles an input when kernel launch returns. Explain the asynchronous last-use boundary, identify every consumer and choose a completion event associated with the real last use. Then distinguish fixing correctness from reducing unnecessary waits.</p><p><strong>Practice:</strong> Add a second reader on another queue. Draw two completion branches and require both before recycling the shared input. If an encoder still owns a DMA-BUF, the compute event alone is insufficient. Keep this as an explicit dependency graph before introducing buffer-pool optimizations.</p>',
        quiz: {
          q: "A kernel ran before its upload completed. You then wait for all commands to finish. Is the output established as correct?",
          options: [
            "Yes · completion fixes the earlier ordering",
            "No · the missing producer→consumer dependency already allowed an invalid read",
            "Only if the GPU is fast enough",
          ],
          answer: 1,
          why: "Completion and dependency correctness are different. A final wait cannot repair a kernel that was allowed to read input before the upload completed.",
        },
        cards: [
          [
            "clFlush versus clFinish?",
            "Flush ensures submission/progress without waiting for completion. Finish blocks for previously queued work in that queue.",
          ],
          [
            "When can a nonblocking map pointer be used?",
            "After the map command completes successfully. Pointer return is not map completion.",
          ],
          [
            "Why can two queues give no speedup?",
            "A single upload→kernel→readback chain remains dependent. Overlap needs independent work and device support.",
          ],
          [
            "What releases a pooled buffer?",
            "Observed completion of every outstanding consumer, under the correct API access and lifetime contract.",
          ],
          [
            "Barrier versus completion?",
            "A barrier has a specific execution/memory scope. It does not automatically tell the host that all GPU work has completed.",
          ],
        ],
        prerequisites: ["ownership", "gpu-indexing"],
        sources: [
          [
            "NVIDIA: asynchronous execution",
            "https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html",
          ],
          [
            "Khronos: clFlush",
            "https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/clFlush.html",
          ],
          [
            "Khronos: clFinish",
            "https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/clFinish.html",
          ],
          [
            "Khronos: buffer mapping",
            "https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/clEnqueueMapBuffer.html",
          ],
          [
            "Khronos: buffer unmapping",
            "https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/clEnqueueUnmapMemObject.html",
          ],
          [
            "Khronos: OpenCL C memory model and synchronization",
            "https://registry.khronos.org/OpenCL/specs/unified/html/OpenCL_C.html",
          ],
          [
            "Khronos: event profiling",
            "https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/clGetEventProfilingInfo.html",
          ],
          [
            "Khronos: OpenGL memory barrier",
            "https://registry.khronos.org/OpenGL-Refpages/gl4/html/glMemoryBarrier.xhtml",
          ],
          [
            "Khronos: OpenGL fence sync",
            "https://registry.khronos.org/OpenGL-Refpages/gl4/html/glFenceSync.xhtml",
          ],
        ],
        code: '// Deterministic dependency model, not GPU execution or measured timing.\n#include <iostream>\nstruct Schedule { int upload_end, kernel_start, kernel_end, read_end; };\nSchedule make_schedule(bool wait_for_upload) {\n    const int upload_end = 3;\n    const int kernel_start = wait_for_upload ? upload_end : 0;\n    const int kernel_end = kernel_start + 4;\n    return {upload_end, kernel_start, kernel_end, kernel_end + 2};\n}\nint main() {\n    for (bool wait : {false, true}) {\n        const auto s = make_schedule(wait);\n        const bool ordered = s.kernel_start >= s.upload_end;\n        std::cout << (wait ? "waited" : "missing") << " kernel " << s.kernel_start\n                  << \'-\' << s.kernel_end << " result complete " << s.read_end\n                  << " dependencies " << std::boolalpha << ordered << \'\\n\';\n    }\n    const auto safe = make_schedule(true);\n    for (int observed : {2, 3, 7, 9}) {\n        std::cout << "at " << observed\n                  << " host input reusable " << (observed >= safe.upload_end)\n                  << " device input reusable " << (observed >= safe.kernel_end)\n                  << " host output ready " << (observed >= safe.read_end) << \'\\n\';\n    }\n}\n',
      },
    ],
  );
  window.STUDIO_DATA.projects.push({
    id: "P05",
    title: "Validate a pitched GPU image",
    desc: "CUDA and OpenCL source with uneven dimensions, CPU-reference comparisons and padding sentinels. Native execution remains pending.",
    status: "Native source · run pending",
    guide: "native/gpu/guide.html",
    steps: [
      "First run the portable index and handoff models.",
      "Choose the actual native SDK/runtime/device and record its capabilities.",
      "Compile the supplied source and require zero value/padding errors.",
      "Complete the edge-size matrix and applicable diagnostics before profiling.",
    ],
  });
})();
