window.STUDIO_DATA.lessons.push(...[
  {
    "id": "c-linkage",
    "number": "52",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-25",
    "title": "A shared symbol name is only one part of an ABI",
    "subtitle": "Separate demonstrated evidence from target-specific engineering work.",
    "time": "35 min",
    "tag": "C++ \u00b7 Toolchains and performance",
    "keywords": "A shared symbol name is only one part of an ABI ABI CMake LTO PGO cache contention reclamation",
    "file": "c_linkage.cpp",
    "code": "#include <cassert>\n#include <iostream>\nextern \"C\" int score_limit(int value){return value<0?0:(value>100?100:value);}\nint main(){assert(score_limit(-1)==0);assert(score_limit(101)==100);std::cout<<\"C linkage result \"<<score_limit(42)<<'\\n';}\n",
    "prerequisites": [
      "build-boundary"
    ],
    "quick": "<p><strong>C linkage specifies a language-linkage contract; it does not turn arbitrary C++ classes into a portable binary interface.</strong></p>",
    "understand": "<p>Analogy: agreeing on a telephone number is not enough; both sides must also agree on the language and message format.</p><p>The browser example defines a C-linkage function with an integer interface. The real native exercise compiles client.c as C11 and score.cpp as C++17, links them through a static library and a shared library, and runs assertions for both. nm captures the exported symbol; readelf records the host executable format and architecture.</p>",
    "deep": "<h3>Interface contract</h3><p>The guarded header uses extern \"C\" only when included by C++. Its include guard prevents repeated declarations from being textually repeated within a translation unit; it does not solve every ODR violation across units. C++ inline definitions and templates have their own cross-unit requirements. An ordinary non-inline external definition generally belongs in one source file.</p><p>ABI includes calling convention, symbol linkage, layout, alignment, exception and ownership boundaries. Do not expose std::string or std::vector to a C caller as if C understood their representation. Use opaque handles, explicit create/destroy functions and documented buffers/status codes. Do not allow C++ exceptions to escape across an interface whose caller cannot handle them.</p><h3>Linking and loading</h3><p>A static archive contains object files. A shared library is loaded according to platform-specific loader rules; successful linking does not guarantee runtime discovery on another machine. The native test uses a temporary absolute rpath solely to run its test; that path must not be packaged as a deployment design. Record target architecture, compiler/runtime ABI, exported API version and allocator ownership.</p><p>ELF evidence in this exercise is Linux-host-specific, not proof of compatibility with Jetson, Qualcomm, macOS or Windows. Changing a public struct or compiler flag can break binary compatibility without a source-level compile error in an old client. Test an actual client against the built artifact, not just two source files compiled together.</p><p>Practice: remove extern \"C\" from the implementation contract and diagnose symbol mismatch using nm; add an opaque object API with matching destruction; document which side owns each allocation. Do not treat symbol visibility as a substitute for lifetime safety.</p><h3>Exercise \u00b7 diagnose a broken ABI</h3><p>Run <code>python3 native/toolchain/check.py</code>. Predict results for INT_MIN, \u22121, 0, 42, 100, 101, INT_MAX: 0, 0, 0, 42, 100, 100, 100. In a temporary copy remove the extern-C wrapper from score.h and rebuild the C client. Compilation may pass but linking should fail. Compare nm output for both object files; restore the header and rerun.</p><p>Explain why renaming the file cannot repair a linkage contract. Extension: design an opaque frame create/read/destroy API. Specify null arguments, errors, allocation ownership and exception containment before writing the implementation.</p>",
    "quiz": {
      "q": "Who should destroy an opaque object created by a C++ library?",
      "options": [
        "The caller with arbitrary free/delete",
        "The matching documented destruction API"
      ],
      "answer": 1,
      "why": "Allocation and destruction must follow the same ownership contract. C linkage does not change allocation rules."
    },
    "cards": [
      [
        "Main rule",
        "C linkage specifies a language-linkage contract; it does not turn arbitrary C++ classes into a portable binary interface."
      ],
      [
        "Evidence boundary",
        "Host execution is not board validation."
      ],
      [
        "Who should destroy an opaque object created by a C++ library?",
        "Allocation and destruction must follow the same ownership contract. C linkage does not change allocation rules."
      ]
    ],
    "sources": [
      [
        "Primary reference",
        "https://eel.is/c++draft/dcl.link"
      ]
    ],
    "scenarios": [
      {
        "id": "c_linkage",
        "title": "Trace the supplied example",
        "file": "c_linkage.cpp",
        "code": "#include <cassert>\n#include <iostream>\nextern \"C\" int score_limit(int value){return value<0?0:(value>100?100:value);}\nint main(){assert(score_limit(-1)==0);assert(score_limit(101)==100);std::cout<<\"C linkage result \"<<score_limit(42)<<'\\n';}\n",
        "output": "C linkage result 42\n",
        "note": "Explained trace of supplied code, not a live debugger. Run edits in the workbench.",
        "steps": [
          {
            "label": "Declare",
            "detail": "The C-linkage contract declares an integer interface."
          },
          {
            "label": "Clamp",
            "detail": "Negative values become 0; values above 100 become 100."
          },
          {
            "label": "Return",
            "detail": "An interior value stays unchanged."
          }
        ],
        "frames": [
          {
            "expression": "score_limit(int)",
            "objects": [
              {
                "name": "Declare",
                "detail": "int \u2192 int"
              }
            ]
          },
          {
            "expression": "-1 and 101",
            "objects": [
              {
                "name": "Clamp",
                "detail": "0 and 100"
              }
            ]
          },
          {
            "expression": "score_limit(42)",
            "objects": [
              {
                "name": "Return",
                "detail": "42"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "build-targets",
    "number": "53",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-27",
    "title": "Build a dependency graph instead of a pile of flags",
    "subtitle": "Separate demonstrated evidence from target-specific engineering work.",
    "time": "35 min",
    "tag": "C++ \u00b7 Toolchains and performance",
    "keywords": "Build a dependency graph instead of a pile of flags ABI CMake LTO PGO cache contention reclamation",
    "file": "build_target_model.cpp",
    "code": "#include <cassert>\n#include <iostream>\n// Single-file core/adapter model; real target boundaries are in native/toolchain.\nint core_limit(int value){return value<0?0:(value>100?100:value);}\nstruct HostAdapter {int read()const{return 120;}};\nint main(){HostAdapter host;assert(core_limit(host.read())==100);std::cout<<\"host adapter -> core: \"<<core_limit(host.read())<<'\\n';}\n",
    "prerequisites": [
      "build-boundary"
    ],
    "quick": "<p><strong>CMake targets carry dependencies and usage requirements. Cross compilation changes the toolchain and target environment, not merely the output filename.</strong></p>",
    "understand": "<p>Analogy: a bill of materials states which component needs which interface. A target graph makes those relationships explicit rather than relying on global flags.</p><p>The browser example separates a pure clamp operation from a synthetic host adapter in one file. native/toolchain/CMakeLists.txt supplies actual score library and C-client targets, include propagation, language requirements and a CTest entry. CMake now executes Debug and Release builds, CTest, installation and a relocated installed-package consumer. Direct static/shared library checks also pass. See project/toolchain-gap-results.json for captured evidence.</p>",
    "deep": "<h3>Usage requirements</h3><p>PRIVATE requirements build the target itself; INTERFACE requirements are for consumers; PUBLIC applies to both. Prefer target_include_directories and target_link_libraries over global directories and manual concatenated commands. Keep build directories outside source. Configure, build and test are separate operations: cmake -S . -B build; cmake --build build; ctest --test-dir build --output-on-failure.</p><h3>Cross compilation contract</h3><p>A real toolchain file selects target system, compilers, sysroot and dependency discovery policy. Host programs needed during a build are different from target libraries linked into the artifact. A compiler executable existing on PATH does not prove the right target headers, C runtime, linker or libraries are selected. Some configure checks cannot run target binaries on the host; supply a valid emulator or target-specific configuration strategy.</p><p>Use vendor BSP and SDK documentation for exact Jetson/Qualcomm/Renesas settings. Do not invent paths or claim a host build validates board linkage. The same core can be tested with a host adapter while hardware adapters remain target-specific. Preserve language standard and compile definitions as target properties.</p><h3>Packaging and evidence</h3><p>Install rules, exported targets and runtime library discovery require deliberate packaging tests. Source archive success is not an installed-package test. A clean build should reproduce from documented dependencies; record compiler/CMake versions and build mode. The supplied project has no board toolchain or deployment claim.</p><p>Practice: move the public header into an include directory and let consumers inherit that path through the library. Add a second adapter target without changing core logic. Test an installed consumer in a fresh directory before calling packaging complete.</p><h3>Exercise \u00b7 prove package independence</h3><p>Run <code>python3 native/toolchain/check.py</code> with CMake/CTest 3.20+, gcc, c++, ar, nm and readelf available. Debug and Release each configure, build, test and install. The script moves the install prefix, removes the producer build directory, then builds a separate find_package consumer. Seven return-code checks stay active even when NDEBUG disables assert.</p><p>Mutation: in a copy break INSTALL_INTERFACE with a nonexistent directory. The consumer must fail; restore it and rerun. Explain why the header path is PUBLIC and cxx_std_17 is PRIVATE for a C-compatible header. Successful host packaging does not validate a board sysroot.</p>",
    "quiz": {
      "q": "The consumer builds only while the producer directory exists. What is missing?",
      "options": [
        "A relocatable installed interface",
        "A larger optimization level"
      ],
      "answer": 0,
      "why": "Test the exported target through an independent consumer after relocating the install prefix."
    },
    "cards": [
      [
        "Main rule",
        "CMake targets carry dependencies and usage requirements. Cross compilation changes the toolchain and target environment, not merely the output filename."
      ],
      [
        "Evidence boundary",
        "Host execution is not board validation."
      ],
      [
        "The consumer builds only while the producer directory exists. What is missing?",
        "Test the exported target through an independent consumer after relocating the install prefix."
      ]
    ],
    "sources": [
      [
        "Primary reference",
        "https://cmake.org/cmake/help/latest/manual/cmake-toolchains.7.html"
      ],
      [
        "CMake importing and exporting",
        "https://cmake.org/cmake/help/latest/guide/importing-exporting/index.html"
      ]
    ],
    "scenarios": [
      {
        "id": "build_target_model",
        "title": "Trace the supplied example",
        "file": "build_target_model.cpp",
        "code": "#include <cassert>\n#include <iostream>\n// Single-file core/adapter model; real target boundaries are in native/toolchain.\nint core_limit(int value){return value<0?0:(value>100?100:value);}\nstruct HostAdapter {int read()const{return 120;}};\nint main(){HostAdapter host;assert(core_limit(host.read())==100);std::cout<<\"host adapter -> core: \"<<core_limit(host.read())<<'\\n';}\n",
        "output": "host adapter -> core: 100\n",
        "note": "Explained trace of supplied code, not a live debugger. Run edits in the workbench.",
        "steps": [
          {
            "label": "Read adapter",
            "detail": "HostAdapter supplies a synthetic value; no board is accessed."
          },
          {
            "label": "Apply core rule",
            "detail": "The pure core clamps values above the limit."
          },
          {
            "label": "Verify",
            "detail": "Assert the expected value and print the result."
          }
        ],
        "frames": [
          {
            "expression": "host.read()",
            "objects": [
              {
                "name": "Read adapter",
                "detail": "120"
              }
            ]
          },
          {
            "expression": "core_limit(120)",
            "objects": [
              {
                "name": "Apply core rule",
                "detail": "100"
              }
            ]
          },
          {
            "expression": "actual = expected",
            "objects": [
              {
                "name": "Verify",
                "detail": "100 = 100"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "optimizer-contract",
    "number": "54",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-26",
    "title": "Optimization preserves behavior, not your preferred instruction sequence",
    "subtitle": "Separate demonstrated evidence from target-specific engineering work.",
    "time": "35 min",
    "tag": "C++ \u00b7 Toolchains and performance",
    "keywords": "Optimization preserves behavior, not your preferred instruction sequence ABI CMake LTO PGO cache contention reclamation",
    "file": "optimizer_contract.cpp",
    "code": "#include <cassert>\n#include <iostream>\nunsigned sum(unsigned n){unsigned total=0;for(unsigned i=0;i<n;++i)total+=i;return total;}\nint main(){for(unsigned n=0;n<=1000;++n)assert(sum(n)==n*(n-1)/2);std::cout<<\"checked 1001 bounded sums\\n\";}\n",
    "prerequisites": [
      "build-boundary"
    ],
    "quick": "<p><strong>The optimizer may transform a valid program while preserving required observable behavior. A source loop is not a promise that a machine loop will remain.</strong></p>",
    "understand": "<p>Analogy: a courier can rearrange a route while delivering the same required parcels. Undefined behavior removes the reliable delivery contract; it is not a permissible performance shortcut.</p><p>The bounded sum example checks inputs 0..1000. Native checks build it at O0 and O2 and compare exact output. Generated assembly is saved with compiler identity and flags so observed differences can be inspected. This is behavior/assembly evidence, not a timing benchmark.</p>",
    "deep": "<h3>Read the generated code in context</h3><p>Record compiler, version, target ISA, optimization level and source revision. Identify the function and its callers before interpreting an instruction. Inlining can remove call overhead and expose further simplifications, but the inline keyword does not force that transformation. Loop vectorization depends on legality, aliasing, alignment, target support and profitability.</p><p>Use optimization diagnostics to explain a missed vectorization opportunity before rewriting data structures. A no-alias assumption that the caller violates can produce invalid results. Signed overflow is undefined; this example uses bounded unsigned arithmetic with an independently checked mathematical result.</p><h3>LTO and PGO</h3><p>LTO exposes cross-translation-unit information at link time and requires compatible toolchain participation. PGO uses representative execution profiles to guide choices; stale or unrepresentative profiles can hurt. Neither is a substitute for checking correctness and realistic workloads. These features are explained here, not claimed benchmarked or validated on a board.</p><h3>Measurement discipline</h3><p>Prevent dead-code elimination by consuming results; keep logging outside timed regions; specify whether allocation, conversion and transfer count. Warm caches and cold starts answer different questions. Report repeated measurements and environment rather than a single fastest run. Compiler barriers, volatile and atomics each have distinct semantics\u2014adding them blindly can benchmark a different workload.</p><p>Practice: move sum into a separate translation unit and compare with and without LTO under exact documented settings. Inspect code size and runtime only after output checks pass. Record evidence rather than asserting that O3 or manual SIMD is always faster.</p><h3>Exercise \u00b7 audit arithmetic before optimizing</h3><p>For n=0\u20261000, the largest loop total is 499500 and the largest nonwrapped formula product is 999000. Explain the n=0 unsigned wrap in n\u22121: multiplication by zero still produces zero. Write a uint64_t reference and specify a safe bound before expanding the input domain.</p><p>Inspect native/toolchain/sum-O0.s and sum-O2.s with project/optimizer-native-evidence.json. Describe one observed instruction/control-flow change without inferring timing from code size. Extension: move the function into a second translation unit, validate with/without LTO, then measure repeated representative runs with consumed outputs. Record toolchain, flags, workload and variation.</p>",
    "quiz": {
      "q": "Matching O0/O2 output establishes what?",
      "options": [
        "O2 is faster",
        "The checked executions agree on output"
      ],
      "answer": 1,
      "why": "Performance needs a separate measurement. Tested equality does not prove arbitrary-input equivalence."
    },
    "cards": [
      [
        "Main rule",
        "The optimizer may transform a valid program while preserving required observable behavior. A source loop is not a promise that a machine loop will remain."
      ],
      [
        "Evidence boundary",
        "Host execution is not board validation."
      ],
      [
        "Matching O0/O2 output establishes what?",
        "Performance needs a separate measurement. Tested equality does not prove arbitrary-input equivalence."
      ]
    ],
    "sources": [
      [
        "Primary reference",
        "https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html"
      ]
    ],
    "scenarios": [
      {
        "id": "optimizer_contract",
        "title": "Trace the supplied example",
        "file": "optimizer_contract.cpp",
        "code": "#include <cassert>\n#include <iostream>\nunsigned sum(unsigned n){unsigned total=0;for(unsigned i=0;i<n;++i)total+=i;return total;}\nint main(){for(unsigned n=0;n<=1000;++n)assert(sum(n)==n*(n-1)/2);std::cout<<\"checked 1001 bounded sums\\n\";}\n",
        "output": "checked 1001 bounded sums\n",
        "note": "Explained trace of supplied code, not a live debugger. Run edits in the workbench.",
        "steps": [
          {
            "label": "Bound the domain",
            "detail": "Check n from 0 through 1000 inclusive."
          },
          {
            "label": "Compare forms",
            "detail": "For n=4 the loop computes 0+1+2+3 and the formula computes 4\u00d73\u00f72."
          },
          {
            "label": "Finish checks",
            "detail": "1001 checks pass. This is correctness evidence for those inputs, not timing evidence."
          }
        ],
        "frames": [
          {
            "expression": "n",
            "objects": [
              {
                "name": "Bound the domain",
                "detail": "0 \u2026 1000"
              }
            ]
          },
          {
            "expression": "loop / formula",
            "objects": [
              {
                "name": "Compare forms",
                "detail": "6 / 6"
              }
            ]
          },
          {
            "expression": "checks",
            "objects": [
              {
                "name": "Finish checks",
                "detail": "1001"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "contention-reclamation",
    "number": "55",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-23",
    "title": "Race freedom, scalability and lifetime safety are different tests",
    "subtitle": "Separate demonstrated evidence from target-specific engineering work.",
    "time": "35 min",
    "tag": "C++ \u00b7 Toolchains and performance",
    "keywords": "Race freedom, scalability and lifetime safety are different tests ABI CMake LTO PGO cache contention reclamation",
    "file": "contention_model.cpp",
    "code": "#include <cassert>\n#include <iostream>\n// Logical aggregation model; does not measure false sharing or run threads.\nint main(){unsigned shared_updates=0,local[4]{};\nfor(unsigned worker=0;worker<4;++worker)for(unsigned i=0;i<1000;++i){++shared_updates;++local[worker];}\nunsigned merged=0;for(unsigned n:local)merged+=n;assert(merged==shared_updates);\nstd::cout<<\"result \"<<merged<<\" shared updates \"<<shared_updates<<\" merge inputs 4\\n\";}\n",
    "prerequisites": [
      "build-boundary"
    ],
    "quick": "<p><strong>Correct synchronization can still serialize a workload. Removing a lock does not automatically provide progress guarantees or safe object reclamation.</strong></p>",
    "understand": "<p>Analogy: one shared checkout desk creates a queue; separate local counters reduce visits to that desk. The final accounting still needs a defined merge and completion boundary.</p><p>The browser model compares 4,000 logical shared updates with four local accumulators merged afterward. Both produce 4,000. It runs sequentially and does not measure contention, cache lines or false sharing. A real parallel design must keep each local counter exclusively owned and wait for all producers before merging.</p>",
    "deep": "<h3>Contention and false sharing</h3><p>True sharing occurs when workers need the same data. False sharing can occur when independent frequently written values share a cache-coherence unit. Padding or separation can reduce that traffic but increases footprint; cache-line sizes and effects are target-dependent. Measure on the actual workload and hardware. Merely adding alignas(64) is not portable proof of a performance fix.</p><h3>Progress is a separate contract</h3><p>Blocking algorithms may wait on locks. Lock-free algorithms guarantee system-wide progress under their model, not that every thread completes promptly. Wait-free algorithms bound completion steps per operation under their assumptions. A type named atomic is not universally implemented lock-free; inspect its target guarantee. A CAS retry loop can starve a particular participant.</p><h3>Reclamation and ABA</h3><p>After unlinking a node, another reader may still hold its address. Immediate deletion can cause use-after-free even when the pointer update was atomic. Hazard pointers publish protected nodes; epoch schemes delay reclamation until readers have passed an appropriate boundary. They require complete registration, ordering and cleanup protocols. Neither is implemented by this logical aggregation model.</p><p>ABA means a compare operation can observe the same pointer value after intervening removal/reuse and miss a relevant state change. Tagged values can address some ABA cases but do not by themselves solve memory reclamation. Shared ownership offers another lifetime strategy with its own synchronization and allocation costs.</p><h3>Engineering decision</h3><p>Start with a correct ownership protocol and bounded mutex-based queue when suitable. Measure contention before introducing lock-free complexity. Sanitizers and stress tests can expose bugs but cannot prove a complete progress or reclamation argument. Realtime deadlines require scheduler and blocking analysis beyond source-level atomics.</p><p>Practice: draw three timelines\u2014access synchronization, operation progress and object lifetime\u2014for a removed frame node. Identify the last reader before freeing it. The shared-ownership snapshot exercise below supplies a real lifetime strategy. Hazard/epoch implementation and target profiling remain unverified extensions.</p><h3>Exercise \u00b7 retain an old frame safely</h3><p>Study <a href=\"native/exercises/snapshot.cpp\">snapshot.cpp</a>. Predict: an existing reader sees frame 1, new readers see frame 2, and the old weak pointer expires only after the final old owner resets. Run <code>python3 native/exercises/check.py</code>. Atomic operations protect the shared handle; const Frame prevents mutation through these published handles.</p><p>Draw publication and destruction as separate events. Explain why a raw pointer cannot replace the owning reader safely. Do not run a dangling dereference. Shared ownership is implemented here; lock freedom, bounded destruction latency, hazard/epoch schemes and target contention performance are not established.</p>",
    "quiz": {
      "q": "When may a replaced shared snapshot be destroyed?",
      "options": [
        "At publication of its replacement",
        "After its final strong owner releases it"
      ],
      "answer": 1,
      "why": "Publication selects the object for new readers; existing owners retain the old object. Mutable access still needs its own synchronization."
    },
    "cards": [
      [
        "Main rule",
        "Correct synchronization can still serialize a workload. Removing a lock does not automatically provide progress guarantees or safe object reclamation."
      ],
      [
        "Evidence boundary",
        "Host execution is not board validation."
      ],
      [
        "When may a replaced shared snapshot be destroyed?",
        "Publication selects the object for new readers; existing owners retain the old object. Mutable access still needs its own synchronization."
      ]
    ],
    "sources": [],
    "scenarios": [
      {
        "id": "contention_model",
        "title": "Trace the supplied example",
        "file": "contention_model.cpp",
        "code": "#include <cassert>\n#include <iostream>\n// Logical aggregation model; does not measure false sharing or run threads.\nint main(){unsigned shared_updates=0,local[4]{};\nfor(unsigned worker=0;worker<4;++worker)for(unsigned i=0;i<1000;++i){++shared_updates;++local[worker];}\nunsigned merged=0;for(unsigned n:local)merged+=n;assert(merged==shared_updates);\nstd::cout<<\"result \"<<merged<<\" shared updates \"<<shared_updates<<\" merge inputs 4\\n\";}\n",
        "output": "result 4000 shared updates 4000 merge inputs 4\n",
        "note": "Explained trace of supplied code, not a live debugger. Run edits in the workbench.",
        "steps": [
          {
            "label": "Local work",
            "detail": "Four logical workers each accumulate 1000; this model runs sequentially."
          },
          {
            "label": "Merge",
            "detail": "The final loop reads four local totals."
          },
          {
            "label": "Separate evidence",
            "detail": "The same total does not establish a measured speedup or concurrency safety."
          }
        ],
        "frames": [
          {
            "expression": "local totals",
            "objects": [
              {
                "name": "Local work",
                "detail": "1000, 1000, 1000, 1000"
              }
            ]
          },
          {
            "expression": "merge inputs",
            "objects": [
              {
                "name": "Merge",
                "detail": "4"
              }
            ]
          },
          {
            "expression": "total",
            "objects": [
              {
                "name": "Separate evidence",
                "detail": "4000"
              }
            ]
          }
        ]
      }
    ]
  }
]);
