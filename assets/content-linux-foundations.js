window.STUDIO_DATA.lessons.push(...[
  {
    "id": "bits-gates-and-datapaths",
    "number": "1",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-01",
    "title": "The same bits can describe different values.",
    "subtitle": "Logic, registers, ALU/control, signed values, fixed/floating point and byte order.",
    "time": "30 min",
    "tag": "Linux · Architecture and execution",
    "keywords": "SYSX-01 bits-gates-and-datapaths The same bits can describe different values. Logic, registers, ALU/control, signed values, fixed/floating point and byte order.",
    "file": "bits_gates_and_datapaths.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint signed12(unsigned raw){raw&=0xfffu;return raw>=2048?static_cast<int>(raw)-4096:static_cast<int>(raw);}\nint main(){\n    const unsigned lo=255,hi=15;unsigned raw=(hi<<8)|lo;\n    std::cout<<\"signed_count \"<<signed12(raw)<<\" scaled \"<<signed12(raw)/16.0<<'\\n';\n    for(unsigned x:{0u,2047u,2048u,4095u})std::cout<<x<<\" -> \"<<signed12(x)<<'\\n';\n    unsigned a=1,b=1,carry=1;\n    std::cout<<\"full_adder sum \"<<(a^b^carry)<<\" carry \"<<((a&b)|(carry&(a^b)))<<'\\n';\n    std::cout<<\"little_endian \"<<(0x34u|(0x12u<<8))<<\" big_endian \"<<((0x34u<<8)|0x12u)<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Bits have no units or signedness until a format assigns meaning. Boolean gates form combinational logic; registers retain state across clock edges. An instruction directs datapath movement and ALU work. Decode packed fields explicitly with unsigned masks and shifts before interpreting signed values.</p>",
    "understand": "<h3>Analogy: letters versus words</h3><p>The same letters mean different things under different languages. Likewise 0xFFF can mean unsigned 4095 or a 12-bit two’s-complement −1. The analogy does not capture timing: gates have propagation delay, and registers require setup/hold conditions.</p><h3>Combinational and sequential logic</h3><p>AND requires both inputs, OR either, XOR different inputs, and NOT inverts one bit. A one-bit full adder computes sum=A XOR B XOR Cin and carry=(A AND B) OR (Cin AND (A XOR B)). A multiplexer chooses an input under control bits. Combinational output depends on present inputs; sequential logic also depends on stored state. A latch is level-sensitive, while an edge-triggered register captures at an edge. A clock is not proof an arbitrary input is synchronized; asynchronous crossings need a deliberate circuit.</p><h3>Trace the datapath</h3><p>For a conceptual ADD r2,r0,r1: fetch/decode identifies the operation, the register file supplies operands, the ALU computes, control enables writeback and r2 receives the result. Loads/stores additionally calculate an address and interact with memory. Program counter, instruction decoding, control signals and status flags support the sequence. This is a functional explanation, not the timing diagram of a particular CPU.</p><h3>Representations and ranges</h3><p>An unsigned n-bit field spans 0..2^n−1; two’s-complement signed spans −2^(n−1)..2^(n−1)−1. Hex groups four bits per digit. C++ integer promotions matter: a small unsigned byte may promote to int; signed overflow is not portable wraparound. Use unsigned intermediates and validate shift counts. The example extracts a 12-bit field into an ordinary int and subtracts 4096 when its sign bit is set, avoiding implementation-defined conversion tricks.</p><h3>Fixed and floating point</h3><p>A fixed-point value is integer_count × scale; with 0.0625 units/count, raw −1 means −0.0625 units. State whether rounding truncates or rounds and whether overflow rejects, saturates or wraps. Binary floating point uses sign, exponent and significand, with finite precision, subnormals and special values such as infinity/NaN. Decimal 0.1 is generally not exact in binary. Relative precision and absolute range are different; changing a cast does not recover discarded sensor precision.</p><h3>Endianness and packed data</h3><p>Endianness orders bytes of a multi-byte value; it does not alone define packed bit fields or channel order. Bytes 0x34,0x12 form 0x1234 under little-endian decoding and 0x3412 under big-endian decoding. Build the value explicitly from bytes rather than casting an unaligned buffer to an integer pointer. Check buffer length, field width, signed interpretation and units. Native byte order is not automatically the device or network format.</p><h3>Failure and interview reasoning</h3><p>A negative temperature becoming a huge positive number suggests wrong sign interpretation; periodic artifacts can indicate packing, while swapped channels are a separate contract. Predict raw codes 0,2047,2048,4095 as 0,2047,−2048,−1 before applying the scale. The native reference verifies all 4096 codes and the full-adder truth table; it does not synthesize or time a circuit.</p>",
    "deep": "<h3>Analogy: letters versus words</h3><p>The same letters mean different things under different languages. Likewise 0xFFF can mean unsigned 4095 or a 12-bit two’s-complement −1. The analogy does not capture timing: gates have propagation delay, and registers require setup/hold conditions.</p><h3>Combinational and sequential logic</h3><p>AND requires both inputs, OR either, XOR different inputs, and NOT inverts one bit. A one-bit full adder computes sum=A XOR B XOR Cin and carry=(A AND B) OR (Cin AND (A XOR B)). A multiplexer chooses an input under control bits. Combinational output depends on present inputs; sequential logic also depends on stored state. A latch is level-sensitive, while an edge-triggered register captures at an edge. A clock is not proof an arbitrary input is synchronized; asynchronous crossings need a deliberate circuit.</p><h3>Trace the datapath</h3><p>For a conceptual ADD r2,r0,r1: fetch/decode identifies the operation, the register file supplies operands, the ALU computes, control enables writeback and r2 receives the result. Loads/stores additionally calculate an address and interact with memory. Program counter, instruction decoding, control signals and status flags support the sequence. This is a functional explanation, not the timing diagram of a particular CPU.</p><h3>Representations and ranges</h3><p>An unsigned n-bit field spans 0..2^n−1; two’s-complement signed spans −2^(n−1)..2^(n−1)−1. Hex groups four bits per digit. C++ integer promotions matter: a small unsigned byte may promote to int; signed overflow is not portable wraparound. Use unsigned intermediates and validate shift counts. The example extracts a 12-bit field into an ordinary int and subtracts 4096 when its sign bit is set, avoiding implementation-defined conversion tricks.</p><h3>Fixed and floating point</h3><p>A fixed-point value is integer_count × scale; with 0.0625 units/count, raw −1 means −0.0625 units. State whether rounding truncates or rounds and whether overflow rejects, saturates or wraps. Binary floating point uses sign, exponent and significand, with finite precision, subnormals and special values such as infinity/NaN. Decimal 0.1 is generally not exact in binary. Relative precision and absolute range are different; changing a cast does not recover discarded sensor precision.</p><h3>Endianness and packed data</h3><p>Endianness orders bytes of a multi-byte value; it does not alone define packed bit fields or channel order. Bytes 0x34,0x12 form 0x1234 under little-endian decoding and 0x3412 under big-endian decoding. Build the value explicitly from bytes rather than casting an unaligned buffer to an integer pointer. Check buffer length, field width, signed interpretation and units. Native byte order is not automatically the device or network format.</p><h3>Failure and interview reasoning</h3><p>A negative temperature becoming a huge positive number suggests wrong sign interpretation; periodic artifacts can indicate packing, while swapped channels are a separate contract. Predict raw codes 0,2047,2048,4095 as 0,2047,−2048,−1 before applying the scale. The native reference verifies all 4096 codes and the full-adder truth table; it does not synthesize or time a circuit.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU reference models, an actual host memory-access benchmark, Linux process/I/O/IPC exercises and Bash fault fixtures. <a href=\"native/linux-foundations/README.md\">Native lab instructions</a> · <a href=\"native/linux-foundations/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Real Linux/Bash exercises run in the host companion; they are not browser syscalls or target-board validation.</p></div><h3>Predict → modify → verify</h3><p>Decode [0xFF,0x0F] as a little-endian 12-bit signed field with scale 1/16. What happens if it is interpreted as unsigned?</p><details><summary>Worked answer</summary><p>The packed field is 4095; its sign bit is set, so 4095−4096=−1 count and −0.0625 units. Unsigned interpretation instead yields 255.9375 units. The raw bits did not change; the format contract did.</p></details>",
    "prerequisites": [],
    "cards": [
      [
        "Register versus combinational gate?",
        "A register retains state; combinational output follows current inputs after propagation."
      ],
      [
        "Does endianness define RAW packing?",
        "No. Byte order, bit packing, signedness and channel arrangement are distinct."
      ],
      [
        "Does signed C++ overflow wrap?",
        "Do not rely on it; choose checked arithmetic or deliberate unsigned behavior."
      ],
      [
        "Decode [0xFF,0x0F] as a little-endian 12-bit signed field with scale 1/16. What happens if it is interpreted as unsigned?",
        "The packed field is 4095; its sign bit is set, so 4095−4096=−1 count and −0.0625 units. Unsigned interpretation instead yields 255.9375 units. The raw bits did not change; the format contract did."
      ]
    ],
    "quiz": {
      "q": "A 12-bit signed field contains 0x800. Its integer value is:",
      "options": [
        "−2048",
        "2048",
        "−1"
      ],
      "answer": 0,
      "why": "Subtract 4096 from raw values whose 12-bit sign bit is set."
    },
    "sources": [
      [
        "C++ integer representation and arithmetic",
        "https://eel.is/c++draft/basic.fundamental"
      ],
      [
        "ARM ABI data representations",
        "https://raw.githubusercontent.com/ARM-software/abi-aa/main/aapcs64/aapcs64.rst"
      ]
    ],
    "scenarios": [
      {
        "id": "bits-gates-and-datapaths-trace",
        "title": "Follow the checked calculation",
        "file": "bits_gates_and_datapaths.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint signed12(unsigned raw){raw&=0xfffu;return raw>=2048?static_cast<int>(raw)-4096:static_cast<int>(raw);}\nint main(){\n    const unsigned lo=255,hi=15;unsigned raw=(hi<<8)|lo;\n    std::cout<<\"signed_count \"<<signed12(raw)<<\" scaled \"<<signed12(raw)/16.0<<'\\n';\n    for(unsigned x:{0u,2047u,2048u,4095u})std::cout<<x<<\" -> \"<<signed12(x)<<'\\n';\n    unsigned a=1,b=1,carry=1;\n    std::cout<<\"full_adder sum \"<<(a^b^carry)<<\" carry \"<<((a&b)|(carry&(a^b)))<<'\\n';\n    std::cout<<\"little_endian \"<<(0x34u|(0x12u<<8))<<\" big_endian \"<<((0x34u<<8)|0x12u)<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "signed_count -1 scaled -0.0625\n0 -> 0\n2047 -> 2047\n2048 -> -2048\n4095 -> -1\nfull_adder sum 1 carry 1\nlittle_endian 4660 big_endian 13330\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "Bits have no units or signedness until a format assigns meaning. Boolean gates form combinational logic; registers retain state across clock edges. An instruction directs datapath movement and ALU work. Decode packed fields explicitly with unsigned masks and shifts before interpreting signed values."
          },
          {
            "label": "Predict",
            "detail": "Decode [0xFF,0x0F] as a little-endian 12-bit signed field with scale 1/16. What happens if it is interpreted as unsigned?"
          },
          {
            "label": "Check",
            "detail": "The packed field is 4095; its sign bit is set, so 4095−4096=−1 count and −0.0625 units. Unsigned interpretation instead yields 255.9375 units. The raw bits did not change; the format contract did."
          },
          {
            "label": "Limit",
            "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "Bits have no units or signedness until a format assigns meaning. Boolean gates form combinational logic; registers retain state across clock edges. An instruction directs datapath movement and ALU work. Decode packed fields explicitly with unsigned masks and shifts before interpreting signed values."
              }
            ]
          },
          {
            "expression": "Predict",
            "objects": [
              {
                "name": "State",
                "detail": "Decode [0xFF,0x0F] as a little-endian 12-bit signed field with scale 1/16. What happens if it is interpreted as unsigned?"
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "The packed field is 4095; its sign bit is set, so 4095−4096=−1 count and −0.0625 units. Unsigned interpretation instead yields 255.9375 units. The raw bits did not change; the format contract did."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "instructions-and-pipeline-hazards",
    "number": "2",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-02",
    "title": "An instruction set does not specify execution speed.",
    "subtitle": "ISA, load/store addressing, pipeline hazards, prediction, speculation and retirement.",
    "time": "30 min",
    "tag": "Linux · Architecture and execution",
    "keywords": "SYSX-02 instructions-and-pipeline-hazards An instruction set does not specify execution speed. ISA, load/store addressing, pipeline hazards, prediction, speculation and retirement.",
    "file": "instructions_and_pipeline_hazards.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){\n    int instructions=8,depth=5,loadUse=2,misses=1,penalty=3;\n    int cycles=instructions+depth-1+loadUse+misses*penalty;\n    std::cout<<\"ideal_cycles \"<<instructions+depth-1<<\" modeled_cycles \"<<cycles<<'\\n';\n    std::cout<<\"CPI_with_fill_drain \"<<double(cycles)/instructions<<'\\n';\n    int r0=10,r1=7;int r2=r0+r1;std::cout<<\"functional_ADD_result \"<<r2<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>The ISA defines architectural operations and visible results. A microarchitecture chooses caches, pipelines, execution units and scheduling. Dependencies, structural conflicts and branch uncertainty limit overlap. Forwarding helps selected dependencies; speculative work must retire under the architecture’s rules.</p>",
    "understand": "<h3>Analogy: a recipe and a kitchen</h3><p>A recipe specifies the result and permitted operations; two kitchens can execute it at different speeds. The ISA resembles the recipe, microarchitecture the kitchen. The analogy omits precise exceptions, memory ordering and speculative side effects, which are essential CPU contracts.</p><h3>Instructions and addresses</h3><p>A load/store architecture generally performs arithmetic on registers and accesses memory through explicit loads/stores. A conceptual LDR loads an operand, ADD combines registers and STR stores it. Addressing modes may combine base, immediate offset or scaled register; instruction encoding specifies opcode and operand fields. Do not infer machine instruction count directly from one C++ source line: optimization can remove, combine or vectorize work.</p><h3>The five-stage teaching model</h3><p>Fetch, decode, execute, memory and writeback form a classic explanatory pipeline. With N independent one-cycle instructions and five stages, ideal drain time is N+4 cycles. This is not the actual pipeline of every Arm core. Throughput can approach one instruction/cycle in this ideal model while one instruction still takes five stages of latency. Real memory waits, frontend limits, execution ports and dependencies change it.</p><h3>Hazards and forwarding</h3><p>A read-after-write dependency requires the correct producer result. Forwarding can route a computed result to a consumer before normal register writeback, but a load-use dependency may still stall under the chosen timing. A structural hazard competes for a resource. A control hazard follows an unresolved branch. WAR/WAW naming hazards can be reduced by register renaming in suitable out-of-order designs; true data dependencies remain.</p><h3>Prediction and out-of-order work</h3><p>Branch prediction chooses a likely path to keep the machine busy; a misprediction discards wrong-path architectural work and incurs recovery cost. Out-of-order execution issues ready work before blocked older work, while retirement commits results in the architecture’s required order and supports precise exceptions. Speculation does not authorize a C++ data race, and squashed instructions may still have microarchitectural effects.</p><h3>From code to evidence</h3><p>Inspect compiler-generated assembly for the target ISA and optimization settings; then profile actual dependencies and memory behavior on the target. A host x86 assembly listing is not AArch64 evidence. This lesson models N+4+load-use stalls+branch misses×penalty; it explicitly assumes independent additive penalties and no overlap between them. The Arm lesson supplies a hand-written ABI trace, not fabricated compiler output.</p>",
    "deep": "<h3>Analogy: a recipe and a kitchen</h3><p>A recipe specifies the result and permitted operations; two kitchens can execute it at different speeds. The ISA resembles the recipe, microarchitecture the kitchen. The analogy omits precise exceptions, memory ordering and speculative side effects, which are essential CPU contracts.</p><h3>Instructions and addresses</h3><p>A load/store architecture generally performs arithmetic on registers and accesses memory through explicit loads/stores. A conceptual LDR loads an operand, ADD combines registers and STR stores it. Addressing modes may combine base, immediate offset or scaled register; instruction encoding specifies opcode and operand fields. Do not infer machine instruction count directly from one C++ source line: optimization can remove, combine or vectorize work.</p><h3>The five-stage teaching model</h3><p>Fetch, decode, execute, memory and writeback form a classic explanatory pipeline. With N independent one-cycle instructions and five stages, ideal drain time is N+4 cycles. This is not the actual pipeline of every Arm core. Throughput can approach one instruction/cycle in this ideal model while one instruction still takes five stages of latency. Real memory waits, frontend limits, execution ports and dependencies change it.</p><h3>Hazards and forwarding</h3><p>A read-after-write dependency requires the correct producer result. Forwarding can route a computed result to a consumer before normal register writeback, but a load-use dependency may still stall under the chosen timing. A structural hazard competes for a resource. A control hazard follows an unresolved branch. WAR/WAW naming hazards can be reduced by register renaming in suitable out-of-order designs; true data dependencies remain.</p><h3>Prediction and out-of-order work</h3><p>Branch prediction chooses a likely path to keep the machine busy; a misprediction discards wrong-path architectural work and incurs recovery cost. Out-of-order execution issues ready work before blocked older work, while retirement commits results in the architecture’s required order and supports precise exceptions. Speculation does not authorize a C++ data race, and squashed instructions may still have microarchitectural effects.</p><h3>From code to evidence</h3><p>Inspect compiler-generated assembly for the target ISA and optimization settings; then profile actual dependencies and memory behavior on the target. A host x86 assembly listing is not AArch64 evidence. This lesson models N+4+load-use stalls+branch misses×penalty; it explicitly assumes independent additive penalties and no overlap between them. The Arm lesson supplies a hand-written ABI trace, not fabricated compiler output.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU reference models, an actual host memory-access benchmark, Linux process/I/O/IPC exercises and Bash fault fixtures. <a href=\"native/linux-foundations/README.md\">Native lab instructions</a> · <a href=\"native/linux-foundations/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Real Linux/Bash exercises run in the host companion; they are not browser syscalls or target-board validation.</p></div><h3>Predict → modify → verify</h3><p>For 8 instructions in the five-stage model, 2 one-cycle load-use stalls and 1 branch miss with penalty 3, find cycles and CPI. Does this prove a board’s speed?</p><details><summary>Worked answer</summary><p>8+4+2+3=17 cycles; CPI=17/8=2.125 including fill/drain. It is a declared educational model, not a measured hardware pipeline. Changing penalties changes the model rather than discovering a real core.</p></details>",
    "prerequisites": [
      "bits-gates-and-datapaths"
    ],
    "cards": [
      [
        "Latency versus throughput?",
        "Latency concerns one operation; throughput concerns completed operations per time."
      ],
      [
        "Forwarding removes every stall?",
        "No. Value readiness and resource timing still constrain consumers."
      ],
      [
        "Retirement versus execution?",
        "Execution may be speculative/out of order; retirement commits architectural results under defined rules."
      ],
      [
        "For 8 instructions in the five-stage model, 2 one-cycle load-use stalls and 1 branch miss with penalty 3, find cycles and CPI. Does this prove a board’s speed?",
        "8+4+2+3=17 cycles; CPI=17/8=2.125 including fill/drain. It is a declared educational model, not a measured hardware pipeline. Changing penalties changes the model rather than discovering a real core."
      ]
    ],
    "quiz": {
      "q": "Two CPUs implement the same ISA. Must they have the same CPI?",
      "options": [
        "No; implementation and workload determine it",
        "Yes; ISA fixes all timing",
        "Only when source code is C++"
      ],
      "answer": 0,
      "why": "Architectural compatibility does not imply identical pipelines, caches or execution resources."
    },
    "sources": [
      [
        "ARM ABI register context",
        "https://raw.githubusercontent.com/ARM-software/abi-aa/main/aapcs64/aapcs64.rst"
      ],
      [
        "Compiler optimization documentation",
        "https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html"
      ]
    ],
    "scenarios": [
      {
        "id": "instructions-and-pipeline-hazards-trace",
        "title": "Follow the checked calculation",
        "file": "instructions_and_pipeline_hazards.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){\n    int instructions=8,depth=5,loadUse=2,misses=1,penalty=3;\n    int cycles=instructions+depth-1+loadUse+misses*penalty;\n    std::cout<<\"ideal_cycles \"<<instructions+depth-1<<\" modeled_cycles \"<<cycles<<'\\n';\n    std::cout<<\"CPI_with_fill_drain \"<<double(cycles)/instructions<<'\\n';\n    int r0=10,r1=7;int r2=r0+r1;std::cout<<\"functional_ADD_result \"<<r2<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "ideal_cycles 12 modeled_cycles 17\nCPI_with_fill_drain 2.125\nfunctional_ADD_result 17\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "The ISA defines architectural operations and visible results. A microarchitecture chooses caches, pipelines, execution units and scheduling. Dependencies, structural conflicts and branch uncertainty limit overlap. Forwarding helps selected dependencies; speculative work must retire under the architecture’s rules."
          },
          {
            "label": "Predict",
            "detail": "For 8 instructions in the five-stage model, 2 one-cycle load-use stalls and 1 branch miss with penalty 3, find cycles and CPI. Does this prove a board’s speed?"
          },
          {
            "label": "Check",
            "detail": "8+4+2+3=17 cycles; CPI=17/8=2.125 including fill/drain. It is a declared educational model, not a measured hardware pipeline. Changing penalties changes the model rather than discovering a real core."
          },
          {
            "label": "Limit",
            "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "The ISA defines architectural operations and visible results. A microarchitecture chooses caches, pipelines, execution units and scheduling. Dependencies, structural conflicts and branch uncertainty limit overlap. Forwarding helps selected dependencies; speculative work must retire under the architecture’s rules."
              }
            ]
          },
          {
            "expression": "Predict",
            "objects": [
              {
                "name": "State",
                "detail": "For 8 instructions in the five-stage model, 2 one-cycle load-use stalls and 1 branch miss with penalty 3, find cycles and CPI. Does this prove a board’s speed?"
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "8+4+2+3=17 cycles; CPI=17/8=2.125 including fill/drain. It is a declared educational model, not a measured hardware pipeline. Changing penalties changes the model rather than discovering a real core."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "cache-lines-and-access-patterns",
    "number": "3",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-03",
    "title": "Nearby data and conflicting addresses stress caches differently.",
    "subtitle": "Cache hierarchy, associativity, replacement, write policies, false sharing and DRAM.",
    "time": "30 min",
    "tag": "Linux · Architecture and execution",
    "keywords": "SYSX-03 cache-lines-and-access-patterns Nearby data and conflicting addresses stress caches differently. Cache hierarchy, associativity, replacement, write policies, false sharing and DRAM.",
    "file": "cache_lines_and_access_patterns.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint misses(int ways){\n    std::array<std::deque<unsigned>,2> sets;int count=0;\n    for(unsigned address:{0u,128u,0u,128u}){\n        unsigned block=address/64,set=block%2,tag=block/2;auto& q=sets[set];\n        auto it=std::find(q.begin(),q.end(),tag);\n        if(it==q.end()){++count;if(int(q.size())==ways)q.pop_front();}\n        else q.erase(it);\n        q.push_back(tag);\n    }return count;\n}\nint main(){std::cout<<\"one_way_misses \"<<misses(1)<<\" two_way_misses \"<<misses(2)<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Caches transfer lines, not isolated source variables. Line size, set mapping and associativity influence reuse. Coherence concerns copies of locations; consistency concerns permitted ordering. Measure actual workloads: a cache simulation and elapsed benchmark time answer different questions.</p>",
    "understand": "<h3>Analogy: shelves beside a desk</h3><p>A small nearby shelf avoids trips to a warehouse. Associativity limits which items can occupy the same shelf section. The analogy omits concurrent agents, write ownership, prefetching and physical address mapping; a real cache does not follow every simple LRU model.</p><h3>Levels, lines and sets</h3><p>L1 is typically closer/smaller than later levels, but topology and sharing depend on the core. In this model, block=floor(address/line_size), set=block modulo sets, tag=floor(block/sets). Direct-mapped means one way; set-associative means several candidate lines per set. Cold misses occur on first use, capacity misses when the working set exceeds capacity, and conflicts when mapping restricts placement. Translation can affect mapping details on real CPUs.</p><h3>Replacement and writes</h3><p>LRU is a useful teaching policy; hardware may approximate it or use another policy. Write-through propagates stores toward lower levels; write-back marks a line dirty and writes it later. Write-allocate fills a line on a write miss, while no-write-allocate can bypass allocation. These are independent choices. Store buffers and write combining change when writes become visible or traffic occurs; a C++ assignment is not a DRAM transaction count.</p><h3>Coherence and consistency</h3><p>A coherence protocol manages ownership/visibility of cached copies for a location. Memory consistency specifies allowed ordering observations across accesses. False sharing occurs when independent writable variables share a coherence line, causing unnecessary ownership traffic. Aligning/padding can help measured contention but increases footprint and is not a portable substitute for synchronization. DMA devices and noncoherent mappings need their own cache-maintenance contract.</p><h3>DRAM and performance</h3><p>DRAM has banks, rows and activation/precharge/refresh behavior; row locality and parallel requests affect effective bandwidth and latency. Streaming kernels may be bandwidth-bound; pointer chasing can be latency-bound because requests depend on previous loads. More arithmetic units cannot remove a serialized miss chain. Prefetching, TLB behavior, CPU frequency and compiler transformations can dominate a microbenchmark.</p><h3>Model and real benchmark</h3><p>The portable lab compares addresses 0,128,0,128 with 64-byte lines, two sets and one versus two ways. Both blocks map to set zero: one way misses four times, two ways misses twice. The native benchmark traverses the same host array linearly and through an odd-stride permutation, checks identical checksums and records elapsed times over repeated runs. It changes access pattern and address arithmetic, so time differences are not isolated cache-miss counts or Jetson results.</p>",
    "deep": "<h3>Analogy: shelves beside a desk</h3><p>A small nearby shelf avoids trips to a warehouse. Associativity limits which items can occupy the same shelf section. The analogy omits concurrent agents, write ownership, prefetching and physical address mapping; a real cache does not follow every simple LRU model.</p><h3>Levels, lines and sets</h3><p>L1 is typically closer/smaller than later levels, but topology and sharing depend on the core. In this model, block=floor(address/line_size), set=block modulo sets, tag=floor(block/sets). Direct-mapped means one way; set-associative means several candidate lines per set. Cold misses occur on first use, capacity misses when the working set exceeds capacity, and conflicts when mapping restricts placement. Translation can affect mapping details on real CPUs.</p><h3>Replacement and writes</h3><p>LRU is a useful teaching policy; hardware may approximate it or use another policy. Write-through propagates stores toward lower levels; write-back marks a line dirty and writes it later. Write-allocate fills a line on a write miss, while no-write-allocate can bypass allocation. These are independent choices. Store buffers and write combining change when writes become visible or traffic occurs; a C++ assignment is not a DRAM transaction count.</p><h3>Coherence and consistency</h3><p>A coherence protocol manages ownership/visibility of cached copies for a location. Memory consistency specifies allowed ordering observations across accesses. False sharing occurs when independent writable variables share a coherence line, causing unnecessary ownership traffic. Aligning/padding can help measured contention but increases footprint and is not a portable substitute for synchronization. DMA devices and noncoherent mappings need their own cache-maintenance contract.</p><h3>DRAM and performance</h3><p>DRAM has banks, rows and activation/precharge/refresh behavior; row locality and parallel requests affect effective bandwidth and latency. Streaming kernels may be bandwidth-bound; pointer chasing can be latency-bound because requests depend on previous loads. More arithmetic units cannot remove a serialized miss chain. Prefetching, TLB behavior, CPU frequency and compiler transformations can dominate a microbenchmark.</p><h3>Model and real benchmark</h3><p>The portable lab compares addresses 0,128,0,128 with 64-byte lines, two sets and one versus two ways. Both blocks map to set zero: one way misses four times, two ways misses twice. The native benchmark traverses the same host array linearly and through an odd-stride permutation, checks identical checksums and records elapsed times over repeated runs. It changes access pattern and address arithmetic, so time differences are not isolated cache-miss counts or Jetson results.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU reference models, an actual host memory-access benchmark, Linux process/I/O/IPC exercises and Bash fault fixtures. <a href=\"native/linux-foundations/README.md\">Native lab instructions</a> · <a href=\"native/linux-foundations/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Real Linux/Bash exercises run in the host companion; they are not browser syscalls or target-board validation.</p></div><h3>Predict → modify → verify</h3><p>With 64-byte lines and two sets, map addresses 0 and 128. Predict four alternating accesses for one way and two ways. Why should a benchmark not assert that one timing must always be faster?</p><details><summary>Worked answer</summary><p>Blocks 0 and 2 both map to set 0 with different tags. One way produces 4 misses; two ways retain both after 2 misses. OS noise, frequency, compiler work and cache/TLB effects influence time; correctness checks should not depend on an assumed speed ordering.</p></details>",
    "prerequisites": [
      "instructions-and-pipeline-hazards"
    ],
    "cards": [
      [
        "Cache line versus variable?",
        "Transfers/coherence operate on line-sized regions; independent variables may share one."
      ],
      [
        "Coherence equals ordering?",
        "No. Consistent copies of a location do not define every cross-location ordering."
      ],
      [
        "Benchmark time equals miss count?",
        "No. Timing combines many causes unless evidence isolates them."
      ],
      [
        "With 64-byte lines and two sets, map addresses 0 and 128. Predict four alternating accesses for one way and two ways. Why should a benchmark not assert that one timing must always be faster?",
        "Blocks 0 and 2 both map to set 0 with different tags. One way produces 4 misses; two ways retain both after 2 misses. OS noise, frequency, compiler work and cache/TLB effects influence time; correctness checks should not depend on an assumed speed ordering."
      ]
    ],
    "quiz": {
      "q": "Two independent hot counters share a writable cache line. A likely issue is:",
      "options": [
        "False sharing",
        "Mandatory integer overflow",
        "Only disk latency"
      ],
      "answer": 0,
      "why": "Separate logical values can still contend for line ownership."
    },
    "sources": [
      [
        "Linux memory-barrier and coherence concepts",
        "https://docs.kernel.org/core-api/wrappers/memory-barriers.html"
      ],
      [
        "GCC optimization and benchmark context",
        "https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html"
      ]
    ],
    "scenarios": [
      {
        "id": "cache-lines-and-access-patterns-trace",
        "title": "Follow the checked calculation",
        "file": "cache_lines_and_access_patterns.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint misses(int ways){\n    std::array<std::deque<unsigned>,2> sets;int count=0;\n    for(unsigned address:{0u,128u,0u,128u}){\n        unsigned block=address/64,set=block%2,tag=block/2;auto& q=sets[set];\n        auto it=std::find(q.begin(),q.end(),tag);\n        if(it==q.end()){++count;if(int(q.size())==ways)q.pop_front();}\n        else q.erase(it);\n        q.push_back(tag);\n    }return count;\n}\nint main(){std::cout<<\"one_way_misses \"<<misses(1)<<\" two_way_misses \"<<misses(2)<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "one_way_misses 4 two_way_misses 2\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "Caches transfer lines, not isolated source variables. Line size, set mapping and associativity influence reuse. Coherence concerns copies of locations; consistency concerns permitted ordering. Measure actual workloads: a cache simulation and elapsed benchmark time answer different questions."
          },
          {
            "label": "Predict",
            "detail": "With 64-byte lines and two sets, map addresses 0 and 128. Predict four alternating accesses for one way and two ways. Why should a benchmark not assert that one timing must always be faster?"
          },
          {
            "label": "Check",
            "detail": "Blocks 0 and 2 both map to set 0 with different tags. One way produces 4 misses; two ways retain both after 2 misses. OS noise, frequency, compiler work and cache/TLB effects influence time; correctness checks should not depend on an assumed speed ordering."
          },
          {
            "label": "Limit",
            "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "Caches transfer lines, not isolated source variables. Line size, set mapping and associativity influence reuse. Coherence concerns copies of locations; consistency concerns permitted ordering. Measure actual workloads: a cache simulation and elapsed benchmark time answer different questions."
              }
            ]
          },
          {
            "expression": "Predict",
            "objects": [
              {
                "name": "State",
                "detail": "With 64-byte lines and two sets, map addresses 0 and 128. Predict four alternating accesses for one way and two ways. Why should a benchmark not assert that one timing must always be faster?"
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "Blocks 0 and 2 both map to set 0 with different tags. One way produces 4 misses; two ways retain both after 2 misses. OS noise, frequency, compiler work and cache/TLB effects influence time; correctness checks should not depend on an assumed speed ordering."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "addresses-translation-and-dma",
    "number": "4",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-04",
    "title": "A pointer is an address in one particular space.",
    "subtitle": "Virtual/physical/DMA mappings, TLBs, faults, huge pages and shared memory terminology.",
    "time": "30 min",
    "tag": "Linux · Architecture and execution",
    "keywords": "SYSX-04 addresses-translation-and-dma A pointer is an address in one particular space. Virtual/physical/DMA mappings, TLBs, faults, huge pages and shared memory terminology.",
    "file": "addresses_translation_and_dma.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstd::optional<unsigned> translate(unsigned va,bool writable){\n    unsigned page=va/4096,offset=va%4096;\n    if(page!=1 || !writable)return std::nullopt;\n    return 9*4096+offset;\n}\nint main(){auto p=translate(0x1234,true);std::cout<<std::hex<<\"virtual 0x1234 physical 0x\"<<*p<<\" toy_DMA 0x\"<<(10*4096+0x234)<<'\\n';std::cout<<\"missing_rejected \"<<!translate(0x2234,true)<<\" permission_rejected \"<<!translate(0x1234,false)<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Virtual, CPU physical and DMA addresses have different owners and translation rules. A TLB caches translations; a page fault asks the OS to resolve a mapping/protection condition. Shared/unified addressability, physical storage, coherence and completion are separate properties.</p>",
    "understand": "<h3>Analogy: three address books</h3><p>A person may have a postal address, office extension and delivery reference. Equal-looking numbers do not make them interchangeable. Likewise a CPU pointer cannot be handed to a device as a bus address without the supported mapping contract. The analogy omits access permissions, translation caches and page lifetimes.</p><h3>Virtual memory and the MMU</h3><p>A process uses virtual addresses. Page tables map virtual pages to physical frames with permissions and attributes; a TLB caches translations. The page offset survives ordinary page translation. A missing/protected mapping causes a fault; faults may support demand allocation, copy-on-write or file-backed loading, while invalid accesses may terminate the process. Not every page fault requires disk I/O, and a TLB miss is not automatically a page fault.</p><h3>Toy translation with explicit bounds</h3><p>For 4096-byte pages, virtual 0x1234 has page 1 and offset 0x234. If page 1 maps to physical frame 9, physical address is 0x9234. A separate IOMMU mapping may expose the same backing memory to a device at DMA 0xA234. These invented numbers demonstrate relations, not a real mapping obtained from Linux. Permissions and device access direction must be checked separately.</p><h3>Allocation and address contiguity</h3><p>Contiguous virtual storage need not be contiguous physical memory; scatter-gather can describe several segments to supported devices. Huge pages can increase TLB reach but have allocation, fragmentation and protection-granularity trade-offs. Pinning keeps required pages resident/available under a specific API; it does not by itself give a device a valid address or make every consumer coherent. Long-lived pins can constrain memory management.</p><h3>Unified, managed and shared are not synonyms</h3><p>A unified virtual address scheme can allow one address range across APIs without promising one physical copy or equal access cost. Managed memory may migrate or be mapped for processors according to platform/runtime capabilities. An integrated SoC can share physical DRAM while CPU/GPU caches and completion still require coordination. Shared memory between processes requires mapping/lifetime and synchronization. Consult the actual board/runtime contract rather than inferring behavior from the word unified.</p><h3>DMA and cache maintenance</h3><p>Linux DMA mapping APIs produce device-usable addresses with a declared direction and lifetime, and mappings can fail. Streaming mappings require the proper ownership/sync transitions; coherent allocation still needs ordering and completion rules. An IOMMU translates/protects device accesses but does not make a premature buffer reuse correct. Never invent a DMA address by casting a userspace pointer. Advanced mapping/fence implementation remains in SYSX-16; this topic establishes the vocabulary and ownership map.</p>",
    "deep": "<h3>Analogy: three address books</h3><p>A person may have a postal address, office extension and delivery reference. Equal-looking numbers do not make them interchangeable. Likewise a CPU pointer cannot be handed to a device as a bus address without the supported mapping contract. The analogy omits access permissions, translation caches and page lifetimes.</p><h3>Virtual memory and the MMU</h3><p>A process uses virtual addresses. Page tables map virtual pages to physical frames with permissions and attributes; a TLB caches translations. The page offset survives ordinary page translation. A missing/protected mapping causes a fault; faults may support demand allocation, copy-on-write or file-backed loading, while invalid accesses may terminate the process. Not every page fault requires disk I/O, and a TLB miss is not automatically a page fault.</p><h3>Toy translation with explicit bounds</h3><p>For 4096-byte pages, virtual 0x1234 has page 1 and offset 0x234. If page 1 maps to physical frame 9, physical address is 0x9234. A separate IOMMU mapping may expose the same backing memory to a device at DMA 0xA234. These invented numbers demonstrate relations, not a real mapping obtained from Linux. Permissions and device access direction must be checked separately.</p><h3>Allocation and address contiguity</h3><p>Contiguous virtual storage need not be contiguous physical memory; scatter-gather can describe several segments to supported devices. Huge pages can increase TLB reach but have allocation, fragmentation and protection-granularity trade-offs. Pinning keeps required pages resident/available under a specific API; it does not by itself give a device a valid address or make every consumer coherent. Long-lived pins can constrain memory management.</p><h3>Unified, managed and shared are not synonyms</h3><p>A unified virtual address scheme can allow one address range across APIs without promising one physical copy or equal access cost. Managed memory may migrate or be mapped for processors according to platform/runtime capabilities. An integrated SoC can share physical DRAM while CPU/GPU caches and completion still require coordination. Shared memory between processes requires mapping/lifetime and synchronization. Consult the actual board/runtime contract rather than inferring behavior from the word unified.</p><h3>DMA and cache maintenance</h3><p>Linux DMA mapping APIs produce device-usable addresses with a declared direction and lifetime, and mappings can fail. Streaming mappings require the proper ownership/sync transitions; coherent allocation still needs ordering and completion rules. An IOMMU translates/protects device accesses but does not make a premature buffer reuse correct. Never invent a DMA address by casting a userspace pointer. Advanced mapping/fence implementation remains in SYSX-16; this topic establishes the vocabulary and ownership map.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU reference models, an actual host memory-access benchmark, Linux process/I/O/IPC exercises and Bash fault fixtures. <a href=\"native/linux-foundations/README.md\">Native lab instructions</a> · <a href=\"native/linux-foundations/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Real Linux/Bash exercises run in the host companion; they are not browser syscalls or target-board validation.</p></div><h3>Predict → modify → verify</h3><p>Translate virtual 0x1234 with 4 KiB pages and page 1 mapped to frame 9. Does physical 0x9234 necessarily equal the device DMA address? Does a TLB miss prove disk access?</p><details><summary>Worked answer</summary><p>Offset=0x234; translated physical address=0x9234. The device address depends on its mapping, perhaps 0xA234 in the toy IOMMU example. A TLB miss may be resolved from present page tables without a page fault or disk read.</p></details>",
    "prerequisites": [
      "cache-lines-and-access-patterns"
    ],
    "cards": [
      [
        "Page fault versus TLB miss?",
        "A translation-cache miss may succeed through page-table lookup; faults require OS handling."
      ],
      [
        "Pinned means device-ready?",
        "No. Mapping, direction, lifetime, visibility and completion still matter."
      ],
      [
        "Shared DRAM means no synchronization?",
        "No. Shared storage and safe concurrent access are different contracts."
      ],
      [
        "Translate virtual 0x1234 with 4 KiB pages and page 1 mapped to frame 9. Does physical 0x9234 necessarily equal the device DMA address? Does a TLB miss prove disk access?",
        "Offset=0x234; translated physical address=0x9234. The device address depends on its mapping, perhaps 0xA234 in the toy IOMMU example. A TLB miss may be resolved from present page tables without a page fault or disk read."
      ]
    ],
    "quiz": {
      "q": "Can a userspace pointer be treated as a DMA bus address by casting it?",
      "options": [
        "No; use the supported device mapping contract",
        "Yes on every integrated GPU",
        "Yes if the pointer is 64-bit"
      ],
      "answer": 0,
      "why": "Address spaces can differ even when physical memory is shared."
    },
    "sources": [
      [
        "Linux CPU/physical/DMA address guide",
        "https://docs.kernel.org/core-api/dma-api-howto.html"
      ],
      [
        "Linux page tables",
        "https://docs.kernel.org/mm/page_tables.html"
      ]
    ],
    "scenarios": [
      {
        "id": "addresses-translation-and-dma-trace",
        "title": "Follow the checked calculation",
        "file": "addresses_translation_and_dma.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstd::optional<unsigned> translate(unsigned va,bool writable){\n    unsigned page=va/4096,offset=va%4096;\n    if(page!=1 || !writable)return std::nullopt;\n    return 9*4096+offset;\n}\nint main(){auto p=translate(0x1234,true);std::cout<<std::hex<<\"virtual 0x1234 physical 0x\"<<*p<<\" toy_DMA 0x\"<<(10*4096+0x234)<<'\\n';std::cout<<\"missing_rejected \"<<!translate(0x2234,true)<<\" permission_rejected \"<<!translate(0x1234,false)<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "virtual 0x1234 physical 0x9234 toy_DMA 0xa234\nmissing_rejected 1 permission_rejected 1\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "Virtual, CPU physical and DMA addresses have different owners and translation rules. A TLB caches translations; a page fault asks the OS to resolve a mapping/protection condition. Shared/unified addressability, physical storage, coherence and completion are separate properties."
          },
          {
            "label": "Predict",
            "detail": "Translate virtual 0x1234 with 4 KiB pages and page 1 mapped to frame 9. Does physical 0x9234 necessarily equal the device DMA address? Does a TLB miss prove disk access?"
          },
          {
            "label": "Check",
            "detail": "Offset=0x234; translated physical address=0x9234. The device address depends on its mapping, perhaps 0xA234 in the toy IOMMU example. A TLB miss may be resolved from present page tables without a page fault or disk read."
          },
          {
            "label": "Limit",
            "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "Virtual, CPU physical and DMA addresses have different owners and translation rules. A TLB caches translations; a page fault asks the OS to resolve a mapping/protection condition. Shared/unified addressability, physical storage, coherence and completion are separate properties."
              }
            ]
          },
          {
            "expression": "Predict",
            "objects": [
              {
                "name": "State",
                "detail": "Translate virtual 0x1234 with 4 KiB pages and page 1 mapped to frame 9. Does physical 0x9234 necessarily equal the device DMA address? Does a TLB miss prove disk access?"
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "Offset=0x234; translated physical address=0x9234. The device address depends on its mapping, perhaps 0xA234 in the toy IOMMU example. A TLB miss may be resolved from present page tables without a page fault or disk read."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "arm-abi-and-ordering",
    "number": "5",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-05",
    "title": "AArch64 registers obey an interface contract.",
    "subtitle": "Arm profiles, ABI, exceptions, barriers, NEON and capability-dependent extensions.",
    "time": "30 min",
    "tag": "Linux · Architecture and execution",
    "keywords": "SYSX-05 arm-abi-and-ordering AArch64 registers obey an interface contract. Arm profiles, ABI, exceptions, barriers, NEON and capability-dependent extensions.",
    "file": "arm_abi_and_ordering.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){\n    std::uint64_t x0=5,x1=7,savedX19=99,x19=savedX19;\n    x0=x0+x1;x19=123;x19=savedX19;\n    std::cout<<\"scalar_ABI_result \"<<x0<<\" preserved_x19 \"<<x19<<'\\n';\n    std::uint64_t x=0xffffffffffffffffull;std::uint32_t w=3;x=w;\n    std::cout<<\"write_w_zero_extends_model \"<<x<<'\\n';\n    std::array<int,4>a{1,2,3,4},b{10,20,30,40};std::cout<<\"scalar_lane_reference\";\n    for(int i=0;i<4;++i){std::cout<<' '<<a[i]+b[i];}std::cout<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Distinguish architecture profile, ISA state, ABI and a particular core. Registers and stack obey the selected calling convention. Privilege levels and exceptions control entry into privileged code. Use language/OS synchronization for shared data; handwritten barriers are not a general cure for races.</p>",
    "understand": "<h3>Analogy: a shared workshop convention</h3><p>If every worker returns tools to agreed locations, others can continue reliably. An ABI similarly assigns registers, stack alignment and preservation responsibilities. The analogy does not imply every platform uses the same convention or that a correct calling convention guarantees memory ordering.</p><h3>A, R and M profiles</h3><p>A-profile targets application-class systems with rich virtual-memory/OS environments; R-profile targets real-time-oriented systems; M-profile targets microcontrollers. Exact features depend on architecture revision and implementation. Do not apply AArch64 exception levels or registers to all Cortex-M devices. A CPU architecture is also not an entire SoC: peripherals, interconnect and accelerators are separate components.</p><h3>Read a small AAPCS64 function</h3><p>For a simple base AAPCS64 integer example, x0/x1 carry the first two 64-bit arguments and x0 returns the scalar result. add x0,x0,x1; ret computes a+b; a leaf function need not save a link register it never overwrites. w0 refers to the low 32-bit view and writing it zero-extends into x0. AArch64 has x0..x30 general registers, with x30 conventionally the link register; register encoding 31 can mean SP or zero register depending on the instruction. The supplied assembly is hand-written explanatory text, not locally executed AArch64.</p><h3>Caller and callee responsibilities</h3><p>Under the base convention, x19..x29 are callee-preserved; x29 conventionally serves as a frame pointer, x30 holds return linkage, and SP alignment must satisfy the ABI. x0..x7 serve argument/result roles, while x16/x17 may be used by linking veneers and x18 has a platform-specific role. Structures, floating/vector arguments and variadic calls have additional rules. A non-leaf call must preserve its own return path as required. Do not generalize a toy scalar trace into the complete ABI.</p><h3>Exceptions and interrupts</h3><p>For A-profile systems, EL0 typically hosts applications, EL1 an OS kernel, EL2 a hypervisor and EL3 secure monitor responsibilities when implemented/configured. A synchronous exception relates to an instruction; interrupts arrive asynchronously. Exception entry/return and interrupt controllers manage routing, priority and state. A syscall normally changes privilege/context without necessarily scheduling another process; mode switch and task switch are different events.</p><h3>Ordering and vector work</h3><p>Acquire/release atomics express language-level ordering; volatile is not interthread synchronization. DMB orders relevant memory accesses, DSB adds completion requirements, and ISB synchronizes subsequent instruction execution with relevant context changes; scope/type matters. Use documented OS/runtime primitives and architecture references for a real sequence. NEON/Advanced SIMD handles packed lanes; lane width, saturation and alignment affect results. SVE and other extensions are capability-dependent and not implied by every Arm CPU. The C++ vector sum is scalar reference arithmetic, not evidence that NEON ran.</p>",
    "deep": "<h3>Analogy: a shared workshop convention</h3><p>If every worker returns tools to agreed locations, others can continue reliably. An ABI similarly assigns registers, stack alignment and preservation responsibilities. The analogy does not imply every platform uses the same convention or that a correct calling convention guarantees memory ordering.</p><h3>A, R and M profiles</h3><p>A-profile targets application-class systems with rich virtual-memory/OS environments; R-profile targets real-time-oriented systems; M-profile targets microcontrollers. Exact features depend on architecture revision and implementation. Do not apply AArch64 exception levels or registers to all Cortex-M devices. A CPU architecture is also not an entire SoC: peripherals, interconnect and accelerators are separate components.</p><h3>Read a small AAPCS64 function</h3><p>For a simple base AAPCS64 integer example, x0/x1 carry the first two 64-bit arguments and x0 returns the scalar result. add x0,x0,x1; ret computes a+b; a leaf function need not save a link register it never overwrites. w0 refers to the low 32-bit view and writing it zero-extends into x0. AArch64 has x0..x30 general registers, with x30 conventionally the link register; register encoding 31 can mean SP or zero register depending on the instruction. The supplied assembly is hand-written explanatory text, not locally executed AArch64.</p><h3>Caller and callee responsibilities</h3><p>Under the base convention, x19..x29 are callee-preserved; x29 conventionally serves as a frame pointer, x30 holds return linkage, and SP alignment must satisfy the ABI. x0..x7 serve argument/result roles, while x16/x17 may be used by linking veneers and x18 has a platform-specific role. Structures, floating/vector arguments and variadic calls have additional rules. A non-leaf call must preserve its own return path as required. Do not generalize a toy scalar trace into the complete ABI.</p><h3>Exceptions and interrupts</h3><p>For A-profile systems, EL0 typically hosts applications, EL1 an OS kernel, EL2 a hypervisor and EL3 secure monitor responsibilities when implemented/configured. A synchronous exception relates to an instruction; interrupts arrive asynchronously. Exception entry/return and interrupt controllers manage routing, priority and state. A syscall normally changes privilege/context without necessarily scheduling another process; mode switch and task switch are different events.</p><h3>Ordering and vector work</h3><p>Acquire/release atomics express language-level ordering; volatile is not interthread synchronization. DMB orders relevant memory accesses, DSB adds completion requirements, and ISB synchronizes subsequent instruction execution with relevant context changes; scope/type matters. Use documented OS/runtime primitives and architecture references for a real sequence. NEON/Advanced SIMD handles packed lanes; lane width, saturation and alignment affect results. SVE and other extensions are capability-dependent and not implied by every Arm CPU. The C++ vector sum is scalar reference arithmetic, not evidence that NEON ran.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU reference models, an actual host memory-access benchmark, Linux process/I/O/IPC exercises and Bash fault fixtures. <a href=\"native/linux-foundations/README.md\">Native lab instructions</a> · <a href=\"native/linux-foundations/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Real Linux/Bash exercises run in the host companion; they are not browser syscalls or target-board validation.</p></div><h3>Predict → modify → verify</h3><p>Trace add x0,x0,x1; ret with x0=5 and x1=7. What is returned? If a function overwrites x19, what obligation does the base ABI impose?</p><details><summary>Worked answer</summary><p>x0 returns 12. A function that uses callee-preserved x19 must restore the caller’s value before returning. This says nothing about the cycle count or whether an unrelated load/store is correctly synchronized.</p></details>",
    "prerequisites": [
      "addresses-translation-and-dma"
    ],
    "cards": [
      [
        "ISA versus ABI?",
        "ISA defines instructions; ABI defines interfaces between separately compiled code."
      ],
      [
        "Mode switch equals process switch?",
        "No. Kernel entry can return to the same task without scheduling another."
      ],
      [
        "volatile replaces atomics?",
        "No. It does not establish C++ interthread synchronization."
      ],
      [
        "Trace add x0,x0,x1; ret with x0=5 and x1=7. What is returned? If a function overwrites x19, what obligation does the base ABI impose?",
        "x0 returns 12. A function that uses callee-preserved x19 must restore the caller’s value before returning. This says nothing about the cycle count or whether an unrelated load/store is correctly synchronized."
      ]
    ],
    "quiz": {
      "q": "A hand-written function changes x19 and returns without restoring it. Under base AAPCS64:",
      "options": [
        "It violates the preservation contract",
        "It is always permitted",
        "It only affects floating-point code"
      ],
      "answer": 0,
      "why": "x19 is callee-preserved in the base convention."
    },
    "sources": [
      [
        "Base AAPCS64 specification",
        "https://raw.githubusercontent.com/ARM-software/abi-aa/main/aapcs64/aapcs64.rst"
      ],
      [
        "Linux memory ordering",
        "https://docs.kernel.org/core-api/wrappers/memory-barriers.html"
      ]
    ],
    "scenarios": [
      {
        "id": "arm-abi-and-ordering-trace",
        "title": "Follow the checked calculation",
        "file": "arm_abi_and_ordering.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){\n    std::uint64_t x0=5,x1=7,savedX19=99,x19=savedX19;\n    x0=x0+x1;x19=123;x19=savedX19;\n    std::cout<<\"scalar_ABI_result \"<<x0<<\" preserved_x19 \"<<x19<<'\\n';\n    std::uint64_t x=0xffffffffffffffffull;std::uint32_t w=3;x=w;\n    std::cout<<\"write_w_zero_extends_model \"<<x<<'\\n';\n    std::array<int,4>a{1,2,3,4},b{10,20,30,40};std::cout<<\"scalar_lane_reference\";\n    for(int i=0;i<4;++i){std::cout<<' '<<a[i]+b[i];}std::cout<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "scalar_ABI_result 12 preserved_x19 99\nwrite_w_zero_extends_model 3\nscalar_lane_reference 11 22 33 44\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "Distinguish architecture profile, ISA state, ABI and a particular core. Registers and stack obey the selected calling convention. Privilege levels and exceptions control entry into privileged code. Use language/OS synchronization for shared data; handwritten barriers are not a general cure for races."
          },
          {
            "label": "Predict",
            "detail": "Trace add x0,x0,x1; ret with x0=5 and x1=7. What is returned? If a function overwrites x19, what obligation does the base ABI impose?"
          },
          {
            "label": "Check",
            "detail": "x0 returns 12. A function that uses callee-preserved x19 must restore the caller’s value before returning. This says nothing about the cycle count or whether an unrelated load/store is correctly synchronized."
          },
          {
            "label": "Limit",
            "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "Distinguish architecture profile, ISA state, ABI and a particular core. Registers and stack obey the selected calling convention. Privilege levels and exceptions control entry into privileged code. Use language/OS synchronization for shared data; handwritten barriers are not a general cure for races."
              }
            ]
          },
          {
            "expression": "Predict",
            "objects": [
              {
                "name": "State",
                "detail": "Trace add x0,x0,x1; ret with x0=5 and x1=7. What is returned? If a function overwrites x19, what obligation does the base ABI impose?"
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "x0 returns 12. A function that uses callee-preserved x19 must restore the caller’s value before returning. This says nothing about the cycle count or whether an unrelated load/store is correctly synchronized."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "soc-camera-to-accelerator",
    "number": "6",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-06",
    "title": "A SoC is a team of engines sharing constraints.",
    "subtitle": "CPU/GPU/DSP/ISP/NPU, interconnect, power domains and a documented Jetson camera path.",
    "time": "30 min",
    "tag": "Linux · Architecture and execution",
    "keywords": "SYSX-06 soc-camera-to-accelerator A SoC is a team of engines sharing constraints. CPU/GPU/DSP/ISP/NPU, interconnect, power domains and a documented Jetson camera path.",
    "file": "soc_camera_to_accelerator.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){\n    std::array<double,3> service{5,20,8};double sum=std::accumulate(service.begin(),service.end(),0.0);\n    double compute=1000/ *std::max_element(service.begin(),service.end());double memory=40;\n    std::cout<<\"serial_work_ms \"<<sum<<\" stage_limit_groups_s \"<<compute<<'\\n';\n    std::cout<<\"combined_ideal_ceiling \"<<std::min(compute,memory)<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Match work to engines and account for shared memory/interconnect, power and thermal limits. A camera path includes control, transport, capture, processing and completion. A documented topology is not proof that a particular module, mode or SDK combination works unchanged.</p>",
    "understand": "<h3>Analogy: a factory with specialist stations</h3><p>A CPU coordinates varied work, while specialized stations handle repeatable tasks efficiently. Shared aisles resemble interconnect bandwidth and shared electricity resembles a power envelope. The analogy hides programmability and precision: moving work to an accelerator can change supported operations, memory formats and synchronization requirements.</p><h3>MCU, MPU and SoC</h3><p>An MCU integrates a processor with memory/peripherals for control-oriented use; an MPU commonly relies on an external memory system and richer OS environment; SoC describes integration of multiple functions on a chip. These categories overlap rather than defining one performance ranking. CPU, GPU, DSP, ISP and NPU roles depend on workload and software support: an ISP performs image processing, while an inference accelerator handles supported neural operations and the CPU still manages orchestration/fallback.</p><h3>Documented Jetson GMSL context</h3><p>The linked NVIDIA Jetson Linux r36.5 guide describes a GMSL serializer/deserializer framework and virtual-channel routing. A conceptual camera path is sensor → serializer → cable → deserializer → CSI receiver/VI → capture buffers. Control configures the sensor/SerDes and receiver separately from pixel movement. Virtual-channel configuration must agree across the link and receiver. This is a version-pinned architectural reference for the Orin context, not a claim about every e-con module or newer software stack.</p><h3>Capture to inference</h3><p>A captured buffer has format, stride, timestamp and lifetime. RAW may require an appropriate ISP path; processed UYVY does not automatically traverse the same software route. Preprocessing converts/crops/normalizes to the model contract, inference produces results, and rendering/telemetry consume them. CPU/GPU/device mappings can share storage yet still need completion and cache/access synchronization. The website’s camera and System Design lessons explain those contracts; driver-specific programming remains separate.</p><h3>Clocks, resets and power</h3><p>PMIC rails, resets, clocks and power domains have dependencies. A register access to a powered-down device may fail regardless of correct application code. DVFS changes frequency/voltage according to policy and constraints; thermal throttling can alter sustained throughput after a short benchmark. Dynamic power often grows with capacitance, switching activity, voltage squared and frequency as a rough model, but leakage and entire-system loads also matter. Never infer a safe electrical sequence from generic lessons.</p><h3>Optimization under shared limits</h3><p>A faster kernel may leave capture-to-output age unchanged if synchronization or memory movement dominates. Overlapping engines can improve throughput but contend for DRAM, workspace and power. Compare steady load, warmup, power mode, temperatures, clocks, copies and end-to-end validity. The toy bottleneck model uses stage service times and assumes independent perfectly overlapped stages; it is not measured Orin FPS or a guarantee of real-time behavior.</p>",
    "deep": "<h3>Analogy: a factory with specialist stations</h3><p>A CPU coordinates varied work, while specialized stations handle repeatable tasks efficiently. Shared aisles resemble interconnect bandwidth and shared electricity resembles a power envelope. The analogy hides programmability and precision: moving work to an accelerator can change supported operations, memory formats and synchronization requirements.</p><h3>MCU, MPU and SoC</h3><p>An MCU integrates a processor with memory/peripherals for control-oriented use; an MPU commonly relies on an external memory system and richer OS environment; SoC describes integration of multiple functions on a chip. These categories overlap rather than defining one performance ranking. CPU, GPU, DSP, ISP and NPU roles depend on workload and software support: an ISP performs image processing, while an inference accelerator handles supported neural operations and the CPU still manages orchestration/fallback.</p><h3>Documented Jetson GMSL context</h3><p>The linked NVIDIA Jetson Linux r36.5 guide describes a GMSL serializer/deserializer framework and virtual-channel routing. A conceptual camera path is sensor → serializer → cable → deserializer → CSI receiver/VI → capture buffers. Control configures the sensor/SerDes and receiver separately from pixel movement. Virtual-channel configuration must agree across the link and receiver. This is a version-pinned architectural reference for the Orin context, not a claim about every e-con module or newer software stack.</p><h3>Capture to inference</h3><p>A captured buffer has format, stride, timestamp and lifetime. RAW may require an appropriate ISP path; processed UYVY does not automatically traverse the same software route. Preprocessing converts/crops/normalizes to the model contract, inference produces results, and rendering/telemetry consume them. CPU/GPU/device mappings can share storage yet still need completion and cache/access synchronization. The website’s camera and System Design lessons explain those contracts; driver-specific programming remains separate.</p><h3>Clocks, resets and power</h3><p>PMIC rails, resets, clocks and power domains have dependencies. A register access to a powered-down device may fail regardless of correct application code. DVFS changes frequency/voltage according to policy and constraints; thermal throttling can alter sustained throughput after a short benchmark. Dynamic power often grows with capacitance, switching activity, voltage squared and frequency as a rough model, but leakage and entire-system loads also matter. Never infer a safe electrical sequence from generic lessons.</p><h3>Optimization under shared limits</h3><p>A faster kernel may leave capture-to-output age unchanged if synchronization or memory movement dominates. Overlapping engines can improve throughput but contend for DRAM, workspace and power. Compare steady load, warmup, power mode, temperatures, clocks, copies and end-to-end validity. The toy bottleneck model uses stage service times and assumes independent perfectly overlapped stages; it is not measured Orin FPS or a guarantee of real-time behavior.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU reference models, an actual host memory-access benchmark, Linux process/I/O/IPC exercises and Bash fault fixtures. <a href=\"native/linux-foundations/README.md\">Native lab instructions</a> · <a href=\"native/linux-foundations/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Real Linux/Bash exercises run in the host companion; they are not browser syscalls or target-board validation.</p></div><h3>Predict → modify → verify</h3><p>For perfectly overlapped stages taking 5,20,8 ms, predict ideal steady throughput and single-item serial work sum. If memory traffic imposes 40 groups/s, what is the tighter ceiling?</p><details><summary>Worked answer</summary><p>The slowest stage gives 1000/20=50 groups/s, while serial work sums to 33 ms. A separate 40 groups/s bandwidth limit lowers the ideal ceiling to 40. Actual dependencies, contention and queueing need measurements.</p></details>",
    "prerequisites": [
      "arm-abi-and-ordering"
    ],
    "cards": [
      [
        "CPU/GPU sharing DRAM removes ownership?",
        "No. Mapping, access and completion contracts remain."
      ],
      [
        "Short peak FPS proves sustained FPS?",
        "No. Thermal, power and resource contention can change steady behavior."
      ],
      [
        "Virtual channel equals a separate physical cable?",
        "No. It identifies multiplexed streams within a transport/receiver contract."
      ],
      [
        "For perfectly overlapped stages taking 5,20,8 ms, predict ideal steady throughput and single-item serial work sum. If memory traffic imposes 40 groups/s, what is the tighter ceiling?",
        "The slowest stage gives 1000/20=50 groups/s, while serial work sums to 33 ms. A separate 40 groups/s bandwidth limit lowers the ideal ceiling to 40. Actual dependencies, contention and queueing need measurements."
      ]
    ],
    "quiz": {
      "q": "Inference becomes faster but output age is unchanged. Inspect:",
      "options": [
        "The complete critical path and shared bottlenecks",
        "Only model parameter count",
        "Only the CPU brand"
      ],
      "answer": 0,
      "why": "Stage speed is only one contributor to system latency and throughput."
    },
    "sources": [
      [
        "Jetson r36.5 GMSL/virtual-channel architecture",
        "https://docs.nvidia.com/jetson/archives/r36.5/DeveloperGuide/SD/CameraDevelopment/JetsonVirtualChannelWithGmslCameraFramework.html"
      ],
      [
        "Linux DMA address/ownership foundations",
        "https://docs.kernel.org/core-api/dma-api-howto.html"
      ]
    ],
    "scenarios": [
      {
        "id": "soc-camera-to-accelerator-trace",
        "title": "Follow the checked calculation",
        "file": "soc_camera_to_accelerator.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){\n    std::array<double,3> service{5,20,8};double sum=std::accumulate(service.begin(),service.end(),0.0);\n    double compute=1000/ *std::max_element(service.begin(),service.end());double memory=40;\n    std::cout<<\"serial_work_ms \"<<sum<<\" stage_limit_groups_s \"<<compute<<'\\n';\n    std::cout<<\"combined_ideal_ceiling \"<<std::min(compute,memory)<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "serial_work_ms 33 stage_limit_groups_s 50\ncombined_ideal_ceiling 40\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "Match work to engines and account for shared memory/interconnect, power and thermal limits. A camera path includes control, transport, capture, processing and completion. A documented topology is not proof that a particular module, mode or SDK combination works unchanged."
          },
          {
            "label": "Predict",
            "detail": "For perfectly overlapped stages taking 5,20,8 ms, predict ideal steady throughput and single-item serial work sum. If memory traffic imposes 40 groups/s, what is the tighter ceiling?"
          },
          {
            "label": "Check",
            "detail": "The slowest stage gives 1000/20=50 groups/s, while serial work sums to 33 ms. A separate 40 groups/s bandwidth limit lowers the ideal ceiling to 40. Actual dependencies, contention and queueing need measurements."
          },
          {
            "label": "Limit",
            "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "Match work to engines and account for shared memory/interconnect, power and thermal limits. A camera path includes control, transport, capture, processing and completion. A documented topology is not proof that a particular module, mode or SDK combination works unchanged."
              }
            ]
          },
          {
            "expression": "Predict",
            "objects": [
              {
                "name": "State",
                "detail": "For perfectly overlapped stages taking 5,20,8 ms, predict ideal steady throughput and single-item serial work sum. If memory traffic imposes 40 groups/s, what is the tighter ceiling?"
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "The slowest stage gives 1000/20=50 groups/s, while serial work sums to 33 ms. A separate 40 groups/s bandwidth limit lowers the ideal ceiling to 40. Actual dependencies, contention and queueing need measurements."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "tasks-scheduling-and-inversion",
    "number": "7",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-07",
    "title": "Runnable does not mean running now.",
    "subtitle": "Processes, threads, scheduling, interrupts, deadlock, priorities and RTOS concepts.",
    "time": "30 min",
    "tag": "Linux · Architecture and execution",
    "keywords": "SYSX-07 tasks-scheduling-and-inversion Runnable does not mean running now. Processes, threads, scheduling, interrupts, deadlock, priorities and RTOS concepts.",
    "file": "tasks_scheduling_and_inversion.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){\n    std::array<int,3> burst{3,2,1},left=burst,done{};std::deque<int> ready{0,1,2};int time=0;\n    while(!ready.empty()){int i=ready.front();ready.pop_front();int run=std::min(2,left[i]);time+=run;left[i]-=run;if(left[i])ready.push_back(i);else done[i]=time;}\n    for(int i=0;i<3;++i){std::cout<<char('A'+i)<<\" finish \"<<done[i]<<\" wait \"<<done[i]-burst[i]<<'\\n';}\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>A process supplies resources/address-space context; threads are execution contexts sharing selected resources. Scheduling chooses runnable tasks, while blocked tasks wait for events. Priorities, preemption and locking affect response time. Deadline guarantees require bounded workload and resource assumptions, not only a high priority.</p>",
    "understand": "<h3>Analogy: workers and a shared machine</h3><p>Several workers can be ready while only one uses a machine. A blocked worker waiting for a part cannot progress even if promoted. The analogy omits interrupt context, cache/TLB effects and kernel accounting, which also affect timing.</p><h3>Tasks, switches and interrupts</h3><p>Linux schedules tasks; threads in a process share address space and other resources under their creation contract. A context switch changes the executing task; kernel entry via a syscall can return to the same task. Preemption lets higher-priority or otherwise chosen work interrupt execution. Hardware interrupts notify events and may lead to deferred work; an interrupt is not a normal userspace thread. RTOS environments often emphasize bounded scheduling/interrupt behavior but still require careful workload analysis.</p><h3>Scheduling policies and measurements</h3><p>Round robin shares time quanta among runnable peers; priority policies choose by configured priority under their rules. Fair scheduling, real-time FIFO/RR and deadline scheduling have distinct admission and starvation implications; actual Linux behavior depends on policy/configuration. Throughput, response time, completion/turnaround and waiting time answer different questions. The lab’s all-arrive-at-zero RR scheduler is a model, not a Linux scheduler reimplementation.</p><h3>Inversion and starvation</h3><p>If a high-priority task waits for a lock held by low priority, medium-priority work can delay the owner: priority inversion. Priority inheritance can temporarily raise the owner so it can release the resource, but it does not remove long critical sections, deadlock or every shared-resource delay. Starvation is indefinite lack of progress from scheduling/resource policy. Raising priority indiscriminately can starve essential work and worsen the system.</p><h3>Deadlock and bounded design</h3><p>Mutual exclusion, hold-and-wait, lack of preemption and circular wait are the classic deadlock conditions. A consistent lock order removes circular lock ordering in the protected design; cancellation/timeouts need cleanup and do not automatically restore invariants. Avoid sleeping or slow I/O under locks that unrelated deadline-sensitive work needs. A bounded queue does not guarantee a bounded service time.</p><h3>Executed reference and limit</h3><p>Jobs A=3,B=2,C=1 units with quantum 2 complete at 6,4,5; waits are completion minus burst because arrivals are zero. The native companion checks the schedule and records actual host CPU versus elapsed time for a finite workload. It does not change scheduling priority or prove a hard deadline. Real target analysis needs worst relevant load, IRQs, thermal state and measured tail behavior.</p>",
    "deep": "<h3>Analogy: workers and a shared machine</h3><p>Several workers can be ready while only one uses a machine. A blocked worker waiting for a part cannot progress even if promoted. The analogy omits interrupt context, cache/TLB effects and kernel accounting, which also affect timing.</p><h3>Tasks, switches and interrupts</h3><p>Linux schedules tasks; threads in a process share address space and other resources under their creation contract. A context switch changes the executing task; kernel entry via a syscall can return to the same task. Preemption lets higher-priority or otherwise chosen work interrupt execution. Hardware interrupts notify events and may lead to deferred work; an interrupt is not a normal userspace thread. RTOS environments often emphasize bounded scheduling/interrupt behavior but still require careful workload analysis.</p><h3>Scheduling policies and measurements</h3><p>Round robin shares time quanta among runnable peers; priority policies choose by configured priority under their rules. Fair scheduling, real-time FIFO/RR and deadline scheduling have distinct admission and starvation implications; actual Linux behavior depends on policy/configuration. Throughput, response time, completion/turnaround and waiting time answer different questions. The lab’s all-arrive-at-zero RR scheduler is a model, not a Linux scheduler reimplementation.</p><h3>Inversion and starvation</h3><p>If a high-priority task waits for a lock held by low priority, medium-priority work can delay the owner: priority inversion. Priority inheritance can temporarily raise the owner so it can release the resource, but it does not remove long critical sections, deadlock or every shared-resource delay. Starvation is indefinite lack of progress from scheduling/resource policy. Raising priority indiscriminately can starve essential work and worsen the system.</p><h3>Deadlock and bounded design</h3><p>Mutual exclusion, hold-and-wait, lack of preemption and circular wait are the classic deadlock conditions. A consistent lock order removes circular lock ordering in the protected design; cancellation/timeouts need cleanup and do not automatically restore invariants. Avoid sleeping or slow I/O under locks that unrelated deadline-sensitive work needs. A bounded queue does not guarantee a bounded service time.</p><h3>Executed reference and limit</h3><p>Jobs A=3,B=2,C=1 units with quantum 2 complete at 6,4,5; waits are completion minus burst because arrivals are zero. The native companion checks the schedule and records actual host CPU versus elapsed time for a finite workload. It does not change scheduling priority or prove a hard deadline. Real target analysis needs worst relevant load, IRQs, thermal state and measured tail behavior.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU reference models, an actual host memory-access benchmark, Linux process/I/O/IPC exercises and Bash fault fixtures. <a href=\"native/linux-foundations/README.md\">Native lab instructions</a> · <a href=\"native/linux-foundations/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Real Linux/Bash exercises run in the host companion; they are not browser syscalls or target-board validation.</p></div><h3>Predict → modify → verify</h3><p>Predict the RR timeline for A=3,B=2,C=1, quantum 2, arrivals zero. Why can a high-priority thread still wait?</p><details><summary>Worked answer</summary><p>A runs 0..2, B 2..4, C 4..5, A 5..6. Completion [6,4,5], waiting [3,2,4]. High priority does not make a held resource available; blocking and priority inversion must be considered.</p></details>",
    "prerequisites": [
      "instructions-and-pipeline-hazards"
    ],
    "cards": [
      [
        "Runnable versus blocked?",
        "Runnable can be selected; blocked waits for a required condition/resource."
      ],
      [
        "Priority inheritance cures deadlock?",
        "No. It addresses a priority-inversion mechanism, not circular ownership."
      ],
      [
        "High priority proves deadline?",
        "No. Execution, blocking, interrupts and system assumptions still need bounds."
      ],
      [
        "Predict the RR timeline for A=3,B=2,C=1, quantum 2, arrivals zero. Why can a high-priority thread still wait?",
        "A runs 0..2, B 2..4, C 4..5, A 5..6. Completion [6,4,5], waiting [3,2,4]. High priority does not make a held resource available; blocking and priority inversion must be considered."
      ]
    ],
    "quiz": {
      "q": "High priority waits on a low-priority lock owner delayed by medium priority. This is:",
      "options": [
        "Priority inversion",
        "Guaranteed deadlock",
        "A page-table miss"
      ],
      "answer": 0,
      "why": "The dependency lets medium-priority work indirectly delay the high-priority waiter."
    },
    "sources": [
      [
        "Linux scheduling policies",
        "https://man7.org/linux/man-pages/man7/sched.7.html"
      ],
      [
        "Priority-inheritance mutex design",
        "https://docs.kernel.org/locking/rt-mutex-design.html"
      ]
    ],
    "scenarios": [
      {
        "id": "tasks-scheduling-and-inversion-trace",
        "title": "Follow the checked calculation",
        "file": "tasks_scheduling_and_inversion.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){\n    std::array<int,3> burst{3,2,1},left=burst,done{};std::deque<int> ready{0,1,2};int time=0;\n    while(!ready.empty()){int i=ready.front();ready.pop_front();int run=std::min(2,left[i]);time+=run;left[i]-=run;if(left[i])ready.push_back(i);else done[i]=time;}\n    for(int i=0;i<3;++i){std::cout<<char('A'+i)<<\" finish \"<<done[i]<<\" wait \"<<done[i]-burst[i]<<'\\n';}\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "A finish 6 wait 3\nB finish 4 wait 2\nC finish 5 wait 4\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "A process supplies resources/address-space context; threads are execution contexts sharing selected resources. Scheduling chooses runnable tasks, while blocked tasks wait for events. Priorities, preemption and locking affect response time. Deadline guarantees require bounded workload and resource assumptions, not only a high priority."
          },
          {
            "label": "Predict",
            "detail": "Predict the RR timeline for A=3,B=2,C=1, quantum 2, arrivals zero. Why can a high-priority thread still wait?"
          },
          {
            "label": "Check",
            "detail": "A runs 0..2, B 2..4, C 4..5, A 5..6. Completion [6,4,5], waiting [3,2,4]. High priority does not make a held resource available; blocking and priority inversion must be considered."
          },
          {
            "label": "Limit",
            "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "A process supplies resources/address-space context; threads are execution contexts sharing selected resources. Scheduling chooses runnable tasks, while blocked tasks wait for events. Priorities, preemption and locking affect response time. Deadline guarantees require bounded workload and resource assumptions, not only a high priority."
              }
            ]
          },
          {
            "expression": "Predict",
            "objects": [
              {
                "name": "State",
                "detail": "Predict the RR timeline for A=3,B=2,C=1, quantum 2, arrivals zero. Why can a high-priority thread still wait?"
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "A runs 0..2, B 2..4, C 4..5, A 5..6. Completion [6,4,5], waiting [3,2,4]. High priority does not make a held resource available; blocking and priority inversion must be considered."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "process-memory-and-open-files",
    "number": "8",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-08",
    "title": "A copied descriptor can still share an offset.",
    "subtitle": "Protection, allocation, copy-on-write, mappings, VFS and buffered I/O.",
    "time": "30 min",
    "tag": "Linux · Architecture and execution",
    "keywords": "SYSX-08 process-memory-and-open-files A copied descriptor can still share an offset. Protection, allocation, copy-on-write, mappings, VFS and buffered I/O.",
    "file": "process_memory_and_open_files.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstruct OpenFile{std::string bytes=\"ABCDEF\";std::size_t offset=0;std::string read(std::size_t n){auto x=bytes.substr(offset,n);offset+=x.size();return x;}};\nint main(){auto fd1=std::make_shared<OpenFile>();std::cout<<\"first \"<<fd1->read(2)<<'\\n';auto fd2=fd1;std::cout<<\"duplicate \"<<fd2->read(2)<<'\\n';auto independent=std::make_shared<OpenFile>();std::cout<<\"fresh_open \"<<independent->read(2)<<\" shared_offset \"<<fd1->offset<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>A process address space, a file descriptor and an open-file description are distinct objects. fork initially preserves virtual contents using appropriate mapping semantics; private writes remain private. dup/fork descriptors can refer to one open-file description and share its offset. Page cache and language buffering are separate layers.</p>",
    "understand": "<h3>Analogy: tickets to one reading desk</h3><p>Two tickets can grant access to the same reading desk and bookmark. File descriptors duplicated from one open description similarly share its offset. The analogy does not cover independent opens, per-descriptor flags, memory mapping or filesystem durability.</p><h3>Protection and allocation</h3><p>Virtual permissions isolate mappings and distinguish writable/executable/readable access under platform policy. malloc manages allocations within virtual mappings; freeing an object does not guarantee pages immediately return to the OS. Internal fragmentation wastes space inside allocation units; external fragmentation leaves unsuitable holes. Page allocation, heap reuse and object lifetime are different layers. Never use a freed object because its old bytes still appear readable.</p><h3>fork, exec and copy-on-write</h3><p>fork creates a child with separate execution and memory context; private pages can initially share backing until a write requires separation. Shared mappings deliberately remain shared under their rules. exec replaces the process image while retaining selected process attributes; descriptors without close-on-exec can survive. After fork in a multithreaded process, only async-signal-safe operations are permitted in the child before exec under the relevant POSIX rules. The companion uses a controlled single-threaded fork exercise and waits for its child.</p><h3>Descriptors and open descriptions</h3><p>A descriptor indexes a process table entry. An open-file description holds offset and status flags; dup creates another descriptor referring to it. Opening the same pathname again usually creates a separate open description and offset. FD_CLOEXEC is per descriptor, while file status flags such as O_NONBLOCK belong to the shared open description. Closing one duplicate does not close the file for all remaining references.</p><h3>VFS, page cache and mappings</h3><p>The VFS presents a common interface over filesystem implementations. Buffered file I/O commonly interacts with the page cache. A language-level stream may buffer separately in userspace; flushing that buffer is not the same as durable storage. mmap maps file or anonymous memory with private/shared semantics; MAP_PRIVATE modifications do not update the underlying file through that private mapping. Shared mapping visibility and durability require their respective contracts. Truncating mapped files can invalidate assumptions about access.</p><h3>Observe the layers</h3><p>The native exercise reads through a duplicated descriptor and a separately opened descriptor, verifies a child’s private write leaves the parent value unchanged, and distinguishes private from shared file mapping. It also executes an exec child and records its exit status. These are actual host calls, not a full filesystem crash-consistency test. The portable C++ example makes the shared offset relationship explicit with an owned state object.</p>",
    "deep": "<h3>Analogy: tickets to one reading desk</h3><p>Two tickets can grant access to the same reading desk and bookmark. File descriptors duplicated from one open description similarly share its offset. The analogy does not cover independent opens, per-descriptor flags, memory mapping or filesystem durability.</p><h3>Protection and allocation</h3><p>Virtual permissions isolate mappings and distinguish writable/executable/readable access under platform policy. malloc manages allocations within virtual mappings; freeing an object does not guarantee pages immediately return to the OS. Internal fragmentation wastes space inside allocation units; external fragmentation leaves unsuitable holes. Page allocation, heap reuse and object lifetime are different layers. Never use a freed object because its old bytes still appear readable.</p><h3>fork, exec and copy-on-write</h3><p>fork creates a child with separate execution and memory context; private pages can initially share backing until a write requires separation. Shared mappings deliberately remain shared under their rules. exec replaces the process image while retaining selected process attributes; descriptors without close-on-exec can survive. After fork in a multithreaded process, only async-signal-safe operations are permitted in the child before exec under the relevant POSIX rules. The companion uses a controlled single-threaded fork exercise and waits for its child.</p><h3>Descriptors and open descriptions</h3><p>A descriptor indexes a process table entry. An open-file description holds offset and status flags; dup creates another descriptor referring to it. Opening the same pathname again usually creates a separate open description and offset. FD_CLOEXEC is per descriptor, while file status flags such as O_NONBLOCK belong to the shared open description. Closing one duplicate does not close the file for all remaining references.</p><h3>VFS, page cache and mappings</h3><p>The VFS presents a common interface over filesystem implementations. Buffered file I/O commonly interacts with the page cache. A language-level stream may buffer separately in userspace; flushing that buffer is not the same as durable storage. mmap maps file or anonymous memory with private/shared semantics; MAP_PRIVATE modifications do not update the underlying file through that private mapping. Shared mapping visibility and durability require their respective contracts. Truncating mapped files can invalidate assumptions about access.</p><h3>Observe the layers</h3><p>The native exercise reads through a duplicated descriptor and a separately opened descriptor, verifies a child’s private write leaves the parent value unchanged, and distinguishes private from shared file mapping. It also executes an exec child and records its exit status. These are actual host calls, not a full filesystem crash-consistency test. The portable C++ example makes the shared offset relationship explicit with an owned state object.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU reference models, an actual host memory-access benchmark, Linux process/I/O/IPC exercises and Bash fault fixtures. <a href=\"native/linux-foundations/README.md\">Native lab instructions</a> · <a href=\"native/linux-foundations/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Real Linux/Bash exercises run in the host companion; they are not browser syscalls or target-board validation.</p></div><h3>Predict → modify → verify</h3><p>Open a file containing ABCDEF. Read two bytes through fd1, duplicate it as fd2, then read two through fd2. What does a fresh independent open read? Does flushing a C++ stream prove power-loss durability?</p><details><summary>Worked answer</summary><p>fd1 reads AB and fd2 reads CD because the offset is shared. A fresh open starts at its own offset and reads AB. Userspace flush alone does not prove durable storage; the required file/filesystem/device synchronization depends on the durability contract.</p></details>",
    "prerequisites": [
      "addresses-translation-and-dma"
    ],
    "cards": [
      [
        "dup shares what?",
        "An open-file description including offset/status flags; descriptor flags are a separate layer."
      ],
      [
        "MAP_PRIVATE writes update the file?",
        "Not through that private mapping; it is copy-on-write semantics."
      ],
      [
        "free returns every page to the OS?",
        "No. Allocator reuse and VM reclamation are different layers."
      ],
      [
        "Open a file containing ABCDEF. Read two bytes through fd1, duplicate it as fd2, then read two through fd2. What does a fresh independent open read? Does flushing a C++ stream prove power-loss durability?",
        "fd1 reads AB and fd2 reads CD because the offset is shared. A fresh open starts at its own offset and reads AB. Userspace flush alone does not prove durable storage; the required file/filesystem/device synchronization depends on the durability contract."
      ]
    ],
    "quiz": {
      "q": "After dup, reads through both descriptors normally use:",
      "options": [
        "The same open-file offset",
        "Independent offsets automatically",
        "No offset for regular files"
      ],
      "answer": 0,
      "why": "They refer to the same open-file description."
    },
    "sources": [
      [
        "fork and inherited state",
        "https://man7.org/linux/man-pages/man2/fork.2.html"
      ],
      [
        "dup and open-file descriptions",
        "https://man7.org/linux/man-pages/man2/dup.2.html"
      ],
      [
        "Memory mapping",
        "https://man7.org/linux/man-pages/man2/mmap.2.html"
      ]
    ],
    "scenarios": [
      {
        "id": "process-memory-and-open-files-trace",
        "title": "Follow the checked calculation",
        "file": "process_memory_and_open_files.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstruct OpenFile{std::string bytes=\"ABCDEF\";std::size_t offset=0;std::string read(std::size_t n){auto x=bytes.substr(offset,n);offset+=x.size();return x;}};\nint main(){auto fd1=std::make_shared<OpenFile>();std::cout<<\"first \"<<fd1->read(2)<<'\\n';auto fd2=fd1;std::cout<<\"duplicate \"<<fd2->read(2)<<'\\n';auto independent=std::make_shared<OpenFile>();std::cout<<\"fresh_open \"<<independent->read(2)<<\" shared_offset \"<<fd1->offset<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "first AB\nduplicate CD\nfresh_open AB shared_offset 4\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "A process address space, a file descriptor and an open-file description are distinct objects. fork initially preserves virtual contents using appropriate mapping semantics; private writes remain private. dup/fork descriptors can refer to one open-file description and share its offset. Page cache and language buffering are separate layers."
          },
          {
            "label": "Predict",
            "detail": "Open a file containing ABCDEF. Read two bytes through fd1, duplicate it as fd2, then read two through fd2. What does a fresh independent open read? Does flushing a C++ stream prove power-loss durability?"
          },
          {
            "label": "Check",
            "detail": "fd1 reads AB and fd2 reads CD because the offset is shared. A fresh open starts at its own offset and reads AB. Userspace flush alone does not prove durable storage; the required file/filesystem/device synchronization depends on the durability contract."
          },
          {
            "label": "Limit",
            "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "A process address space, a file descriptor and an open-file description are distinct objects. fork initially preserves virtual contents using appropriate mapping semantics; private writes remain private. dup/fork descriptors can refer to one open-file description and share its offset. Page cache and language buffering are separate layers."
              }
            ]
          },
          {
            "expression": "Predict",
            "objects": [
              {
                "name": "State",
                "detail": "Open a file containing ABCDEF. Read two bytes through fd1, duplicate it as fd2, then read two through fd2. What does a fresh independent open read? Does flushing a C++ stream prove power-loss durability?"
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "fd1 reads AB and fd2 reads CD because the offset is shared. A fresh open starts at its own offset and reads AB. Userspace flush alone does not prove durable storage; the required file/filesystem/device synchronization depends on the durability contract."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "syscalls-readiness-and-partial-io",
    "number": "9",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-09",
    "title": "Readiness is permission to try, not a completed message.",
    "subtitle": "errno, EINTR, short I/O, nonblocking polling, signals, child cleanup and Linux event descriptors.",
    "time": "30 min",
    "tag": "Linux · Architecture and execution",
    "keywords": "SYSX-09 syscalls-readiness-and-partial-io Readiness is permission to try, not a completed message. errno, EINTR, short I/O, nonblocking polling, signals, child cleanup and Linux event descriptors.",
    "file": "syscalls_readiness_and_partial_io.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){\n    std::size_t done=0,total=6; // -1: EINTR, -2: EAGAIN in this explicit replay only.\n    for(int result:{2,-1,-2,4}){\n        if(result>0){auto n=static_cast<std::size_t>(result);if(n>total-done)return 1;done+=n;std::cout<<\"advanced \"<<done<<'\\n';}\n        else if(result==-1)std::cout<<\"retry_same_offset \"<<done<<'\\n';\n        else std::cout<<\"wait_readiness offset \"<<done<<'\\n';\n    }std::cout<<\"complete \"<<(done==total)<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Check syscall results before errno. A positive short read/write advances by the actual byte count; EINTR may require retry, EAGAIN means wait for readiness, and zero read can mean EOF. Stream framing is your protocol’s job. Signal handlers, child reaping and descriptor lifetime require explicit rules.</p>",
    "understand": "<h3>Analogy: a delivery slot</h3><p>A slot becoming available lets you attempt a delivery; it does not promise the entire parcel will fit or that another worker cannot act first. Readiness events similarly do not deliver a complete application message. The analogy omits EOF, errors, nonblocking races and edge-trigger semantics.</p><h3>Return values and errno</h3><p>Many POSIX calls report failure with −1 and set errno; successful calls need not clear errno. Save errno before another call overwrites it if reporting a failure. A positive read/write count can be smaller than requested and is still progress. A read returning zero on a stream/file indicates end-of-input under that API contract; zero-length requests have separate semantics. Reject overlarge lengths and track buffer offsets without overflow.</p><h3>Retry without spinning</h3><p>On EINTR, retry where the operation/API semantics permit; if bytes were reported transferred, advance before continuing. For nonblocking descriptors, EAGAIN/EWOULDBLOCK means no progress now; register/wait for readiness under a deadline rather than busy-spin. Handle EPIPE/SIGPIPE when a reader disappears. Close every owned descriptor on all exits; do not blindly retry close on Linux after EINTR because the number may already have been released/reused.</p><h3>poll and epoll</h3><p>poll watches a set of descriptors; Linux epoll retains an interest set and reports readiness. Level-triggered notification persists while the condition holds. With edge-triggered operation, use nonblocking I/O and drain until EAGAIN, or unread data may remain without another edge. An event can indicate EOF/error/hangup, not only useful data. Timeouts need a monotonic deadline; repeated relative waits can exceed an intended total deadline.</p><h3>Signals and child state</h3><p>A handler runs asynchronously relative to interrupted code; use only async-signal-safe actions, such as setting an appropriate flag or a carefully designed self-pipe notification. printf, arbitrary allocation and mutex acquisition are not general handler operations. Signal masks control delivery; disposition, mask and pending signals are distinct. wait/waitpid reap child exit state; an exited unreaped child is a zombie, not a still-running worker. A stopped process and a blocked process are also different.</p><h3>eventfd and timerfd</h3><p>Linux eventfd exposes a counter through a descriptor for event notification; it does not carry an arbitrary image payload. timerfd exposes timer expirations through a descriptor, allowing integration with the same event loop. Timer expiration counts can exceed one if handling is late. Availability and exact flags depend on Linux APIs. The native lab exercises nonblocking pipe EAGAIN, poll/epoll readiness, EOF and eventfd where supported; the portable example replays short transfers/EINTR/EAGAIN explicitly.</p>",
    "deep": "<h3>Analogy: a delivery slot</h3><p>A slot becoming available lets you attempt a delivery; it does not promise the entire parcel will fit or that another worker cannot act first. Readiness events similarly do not deliver a complete application message. The analogy omits EOF, errors, nonblocking races and edge-trigger semantics.</p><h3>Return values and errno</h3><p>Many POSIX calls report failure with −1 and set errno; successful calls need not clear errno. Save errno before another call overwrites it if reporting a failure. A positive read/write count can be smaller than requested and is still progress. A read returning zero on a stream/file indicates end-of-input under that API contract; zero-length requests have separate semantics. Reject overlarge lengths and track buffer offsets without overflow.</p><h3>Retry without spinning</h3><p>On EINTR, retry where the operation/API semantics permit; if bytes were reported transferred, advance before continuing. For nonblocking descriptors, EAGAIN/EWOULDBLOCK means no progress now; register/wait for readiness under a deadline rather than busy-spin. Handle EPIPE/SIGPIPE when a reader disappears. Close every owned descriptor on all exits; do not blindly retry close on Linux after EINTR because the number may already have been released/reused.</p><h3>poll and epoll</h3><p>poll watches a set of descriptors; Linux epoll retains an interest set and reports readiness. Level-triggered notification persists while the condition holds. With edge-triggered operation, use nonblocking I/O and drain until EAGAIN, or unread data may remain without another edge. An event can indicate EOF/error/hangup, not only useful data. Timeouts need a monotonic deadline; repeated relative waits can exceed an intended total deadline.</p><h3>Signals and child state</h3><p>A handler runs asynchronously relative to interrupted code; use only async-signal-safe actions, such as setting an appropriate flag or a carefully designed self-pipe notification. printf, arbitrary allocation and mutex acquisition are not general handler operations. Signal masks control delivery; disposition, mask and pending signals are distinct. wait/waitpid reap child exit state; an exited unreaped child is a zombie, not a still-running worker. A stopped process and a blocked process are also different.</p><h3>eventfd and timerfd</h3><p>Linux eventfd exposes a counter through a descriptor for event notification; it does not carry an arbitrary image payload. timerfd exposes timer expirations through a descriptor, allowing integration with the same event loop. Timer expiration counts can exceed one if handling is late. Availability and exact flags depend on Linux APIs. The native lab exercises nonblocking pipe EAGAIN, poll/epoll readiness, EOF and eventfd where supported; the portable example replays short transfers/EINTR/EAGAIN explicitly.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU reference models, an actual host memory-access benchmark, Linux process/I/O/IPC exercises and Bash fault fixtures. <a href=\"native/linux-foundations/README.md\">Native lab instructions</a> · <a href=\"native/linux-foundations/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Real Linux/Bash exercises run in the host companion; they are not browser syscalls or target-board validation.</p></div><h3>Predict → modify → verify</h3><p>A six-byte send reports 2 bytes, EINTR, EAGAIN, then 4 bytes after readiness. How many bytes are done at EAGAIN? Should the write loop restart from byte zero?</p><details><summary>Worked answer</summary><p>Two bytes are done. EINTR without progress retains that offset; EAGAIN yields to readiness waiting. Resume with the remaining four bytes, not the whole message. Preserve the overall deadline and stop on a definitive error/peer closure.</p></details>",
    "prerequisites": [
      "process-memory-and-open-files"
    ],
    "cards": [
      [
        "errno after success?",
        "It may be stale; interpret it only when the API return indicates failure."
      ],
      [
        "Readiness equals full message?",
        "No. Handle short I/O and protocol framing."
      ],
      [
        "Edge-triggered drain rule?",
        "Use nonblocking operations and consume until EAGAIN under a correct event-loop contract."
      ],
      [
        "A six-byte send reports 2 bytes, EINTR, EAGAIN, then 4 bytes after readiness. How many bytes are done at EAGAIN? Should the write loop restart from byte zero?",
        "Two bytes are done. EINTR without progress retains that offset; EAGAIN yields to readiness waiting. Resume with the remaining four bytes, not the whole message. Preserve the overall deadline and stop on a definitive error/peer closure."
      ]
    ],
    "quiz": {
      "q": "A nonblocking read returns EAGAIN. The next action is normally:",
      "options": [
        "Wait for readiness within the deadline",
        "Busy-loop forever",
        "Treat the bytes as a complete empty message"
      ],
      "answer": 0,
      "why": "EAGAIN indicates no progress now, not success or permanent failure."
    },
    "sources": [
      [
        "read return/errno contracts",
        "https://man7.org/linux/man-pages/man2/read.2.html"
      ],
      [
        "epoll readiness",
        "https://man7.org/linux/man-pages/man7/epoll.7.html"
      ],
      [
        "Signal safety",
        "https://man7.org/linux/man-pages/man7/signal-safety.7.html"
      ]
    ],
    "scenarios": [
      {
        "id": "syscalls-readiness-and-partial-io-trace",
        "title": "Follow the checked calculation",
        "file": "syscalls_readiness_and_partial_io.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){\n    std::size_t done=0,total=6; // -1: EINTR, -2: EAGAIN in this explicit replay only.\n    for(int result:{2,-1,-2,4}){\n        if(result>0){auto n=static_cast<std::size_t>(result);if(n>total-done)return 1;done+=n;std::cout<<\"advanced \"<<done<<'\\n';}\n        else if(result==-1)std::cout<<\"retry_same_offset \"<<done<<'\\n';\n        else std::cout<<\"wait_readiness offset \"<<done<<'\\n';\n    }std::cout<<\"complete \"<<(done==total)<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "advanced 2\nretry_same_offset 2\nwait_readiness offset 2\nadvanced 6\ncomplete 1\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "Check syscall results before errno. A positive short read/write advances by the actual byte count; EINTR may require retry, EAGAIN means wait for readiness, and zero read can mean EOF. Stream framing is your protocol’s job. Signal handlers, child reaping and descriptor lifetime require explicit rules."
          },
          {
            "label": "Predict",
            "detail": "A six-byte send reports 2 bytes, EINTR, EAGAIN, then 4 bytes after readiness. How many bytes are done at EAGAIN? Should the write loop restart from byte zero?"
          },
          {
            "label": "Check",
            "detail": "Two bytes are done. EINTR without progress retains that offset; EAGAIN yields to readiness waiting. Resume with the remaining four bytes, not the whole message. Preserve the overall deadline and stop on a definitive error/peer closure."
          },
          {
            "label": "Limit",
            "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "Check syscall results before errno. A positive short read/write advances by the actual byte count; EINTR may require retry, EAGAIN means wait for readiness, and zero read can mean EOF. Stream framing is your protocol’s job. Signal handlers, child reaping and descriptor lifetime require explicit rules."
              }
            ]
          },
          {
            "expression": "Predict",
            "objects": [
              {
                "name": "State",
                "detail": "A six-byte send reports 2 bytes, EINTR, EAGAIN, then 4 bytes after readiness. How many bytes are done at EAGAIN? Should the write loop restart from byte zero?"
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "Two bytes are done. EINTR without progress retains that offset; EAGAIN yields to readiness waiting. Resume with the remaining four bytes, not the whole message. Preserve the overall deadline and stop on a definitive error/peer closure."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ipc-messages-and-shared-buffers",
    "number": "10",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-10",
    "title": "Choose IPC by its contract, not its name.",
    "subtitle": "Pipes, messages, shared memory, semaphores, Unix/network sockets and descriptor passing.",
    "time": "30 min",
    "tag": "Linux · Architecture and execution",
    "keywords": "SYSX-10 ipc-messages-and-shared-buffers Choose IPC by its contract, not its name. Pipes, messages, shared memory, semaphores, Unix/network sockets and descriptor passing.",
    "file": "ipc_messages_and_shared_buffers.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstd::optional<std::vector<unsigned>> decode(const std::vector<unsigned>& bytes){\n    if(bytes.size()<2 || std::any_of(bytes.begin(),bytes.end(),[](unsigned b){return b>255;}))return std::nullopt;\n    unsigned length=(bytes[0]<<8)|bytes[1];if(length>8 || bytes.size()!=length+2)return std::nullopt;\n    return std::vector<unsigned>(bytes.begin()+2,bytes.end());\n}\nint main(){auto p=decode({0,3,65,66,67});std::cout<<\"payload\";for(auto b:*p){std::cout<<' '<<b;}std::cout<<\"\\ntruncated_rejected \"<<!decode({0,3,65})<<\" oversized_rejected \"<<!decode({0,9})<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Compare framing, ownership, lifetime, capacity, synchronization and failure behavior. Streams need framing; shared memory needs visibility and ownership rules; a semaphore is coordination, not the payload. A file descriptor can be passed using the supported Unix-socket mechanism, not by sending its integer value as ordinary data.</p>",
    "understand": "<h3>Analogy: envelopes, conveyor belts and a shared notebook</h3><p>Message queues resemble envelopes, byte streams a conveyor with no built-in parcel boundaries, and shared memory a notebook several readers can access. A semaphore resembles a permission token. The analogy leaves out memory ordering, kernel limits, crash recovery and resource naming.</p><h3>Pipes and message queues</h3><p>An anonymous pipe is a byte stream often used between related processes; a FIFO supplies a filesystem name for pipe-like communication. Stream reads may split/coalesce writes. PIPE_BUF bounds a specific atomic-write property under its conditions, not total pipe capacity or application framing. POSIX and System V message queues have different naming/creation/lifetime APIs and retain message boundaries under their contracts. Queue limits, blocking behavior and permissions must be explicit.</p><h3>Shared memory and semaphores</h3><p>POSIX shared-memory objects or System V segments expose storage to mappings in multiple processes. Use offsets rather than raw pointers when mappings can differ. A protocol needs length/capacity/version checks, initialization ownership, synchronization and cleanup after crashes. Semaphores count availability/signals; process-shared synchronization must actually be initialized for sharing where required. Shared bytes alone do not ensure publication order or make a GPU reader complete.</p><h3>Unix sockets and fd passing</h3><p>Unix sockets support local stream/datagram/sequence-packet semantics depending on type. SCM_RIGHTS transfers descriptor references through ancillary data, effectively supplying a receiving-process descriptor referring to the shared open description. Check received control length/truncation, close unneeded descriptors and validate peer permissions/credentials where required. Simply transmitting fd=7 as text does not make the receiver’s fd 7 refer to your object.</p><h3>Network sockets and serialization</h3><p>TCP supplies an ordered byte stream, not application message boundaries; UDP datagrams may be lost, reordered or duplicated. Serialization must specify version, lengths, numeric representation and limits before allocating. Reject malformed/oversized input; a network timeout does not prove a remote side effect did not occur. Backpressure should bound queued payloads and define reject/drop/retry behavior. Separate control messages from shared image buffers when that reduces copying without obscuring ownership.</p><h3>Compare real mechanisms carefully</h3><p>The native companion transfers the same small payload through a pipe, Unix socket and shared mapping, checks contents, and records per-operation host durations. It passes an actual descriptor over a Unix socket and observes its shared offset. These tiny timings include different API/setup/synchronization costs and are not a performance ranking or cross-process throughput benchmark. POSIX/System V message queues and network transport remain explained alternatives, not falsely claimed as executed.</p>",
    "deep": "<h3>Analogy: envelopes, conveyor belts and a shared notebook</h3><p>Message queues resemble envelopes, byte streams a conveyor with no built-in parcel boundaries, and shared memory a notebook several readers can access. A semaphore resembles a permission token. The analogy leaves out memory ordering, kernel limits, crash recovery and resource naming.</p><h3>Pipes and message queues</h3><p>An anonymous pipe is a byte stream often used between related processes; a FIFO supplies a filesystem name for pipe-like communication. Stream reads may split/coalesce writes. PIPE_BUF bounds a specific atomic-write property under its conditions, not total pipe capacity or application framing. POSIX and System V message queues have different naming/creation/lifetime APIs and retain message boundaries under their contracts. Queue limits, blocking behavior and permissions must be explicit.</p><h3>Shared memory and semaphores</h3><p>POSIX shared-memory objects or System V segments expose storage to mappings in multiple processes. Use offsets rather than raw pointers when mappings can differ. A protocol needs length/capacity/version checks, initialization ownership, synchronization and cleanup after crashes. Semaphores count availability/signals; process-shared synchronization must actually be initialized for sharing where required. Shared bytes alone do not ensure publication order or make a GPU reader complete.</p><h3>Unix sockets and fd passing</h3><p>Unix sockets support local stream/datagram/sequence-packet semantics depending on type. SCM_RIGHTS transfers descriptor references through ancillary data, effectively supplying a receiving-process descriptor referring to the shared open description. Check received control length/truncation, close unneeded descriptors and validate peer permissions/credentials where required. Simply transmitting fd=7 as text does not make the receiver’s fd 7 refer to your object.</p><h3>Network sockets and serialization</h3><p>TCP supplies an ordered byte stream, not application message boundaries; UDP datagrams may be lost, reordered or duplicated. Serialization must specify version, lengths, numeric representation and limits before allocating. Reject malformed/oversized input; a network timeout does not prove a remote side effect did not occur. Backpressure should bound queued payloads and define reject/drop/retry behavior. Separate control messages from shared image buffers when that reduces copying without obscuring ownership.</p><h3>Compare real mechanisms carefully</h3><p>The native companion transfers the same small payload through a pipe, Unix socket and shared mapping, checks contents, and records per-operation host durations. It passes an actual descriptor over a Unix socket and observes its shared offset. These tiny timings include different API/setup/synchronization costs and are not a performance ranking or cross-process throughput benchmark. POSIX/System V message queues and network transport remain explained alternatives, not falsely claimed as executed.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU reference models, an actual host memory-access benchmark, Linux process/I/O/IPC exercises and Bash fault fixtures. <a href=\"native/linux-foundations/README.md\">Native lab instructions</a> · <a href=\"native/linux-foundations/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Real Linux/Bash exercises run in the host companion; they are not browser syscalls or target-board validation.</p></div><h3>Predict → modify → verify</h3><p>A receiver obtains the number 7 in a JSON message. Can it safely read the sender’s fd 7? What additional protocol does a shared buffer need?</p><details><summary>Worked answer</summary><p>No. Descriptor numbers belong to a process table; use an appropriate descriptor-transfer mechanism. Shared buffers need mapping identity, offset/length bounds, format/version, readiness/completion, ownership and restart/cleanup rules.</p></details>",
    "prerequisites": [
      "syscalls-readiness-and-partial-io"
    ],
    "cards": [
      [
        "TCP preserves message boundaries?",
        "No. Add length/delimiter framing and handle partial I/O."
      ],
      [
        "Semaphore contains the frame?",
        "No. It coordinates access/availability; storage is separate."
      ],
      [
        "Shared memory always faster?",
        "Not necessarily; setup, synchronization, size and access pattern matter."
      ],
      [
        "A receiver obtains the number 7 in a JSON message. Can it safely read the sender’s fd 7? What additional protocol does a shared buffer need?",
        "No. Descriptor numbers belong to a process table; use an appropriate descriptor-transfer mechanism. Shared buffers need mapping identity, offset/length bounds, format/version, readiness/completion, ownership and restart/cleanup rules."
      ]
    ],
    "quiz": {
      "q": "Which field is insufficient by itself for cross-process image access?",
      "options": [
        "A raw pointer value",
        "A validated offset/length with a mapped object contract",
        "A transferred descriptor plus a complete ownership protocol"
      ],
      "answer": 0,
      "why": "A pointer only has meaning in its address-space mapping."
    },
    "sources": [
      [
        "Unix sockets and ancillary descriptors",
        "https://man7.org/linux/man-pages/man7/unix.7.html"
      ],
      [
        "POSIX shared memory",
        "https://man7.org/linux/man-pages/man7/shm_overview.7.html"
      ],
      [
        "System V IPC",
        "https://man7.org/linux/man-pages/man7/sysvipc.7.html"
      ]
    ],
    "scenarios": [
      {
        "id": "ipc-messages-and-shared-buffers-trace",
        "title": "Follow the checked calculation",
        "file": "ipc_messages_and_shared_buffers.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstd::optional<std::vector<unsigned>> decode(const std::vector<unsigned>& bytes){\n    if(bytes.size()<2 || std::any_of(bytes.begin(),bytes.end(),[](unsigned b){return b>255;}))return std::nullopt;\n    unsigned length=(bytes[0]<<8)|bytes[1];if(length>8 || bytes.size()!=length+2)return std::nullopt;\n    return std::vector<unsigned>(bytes.begin()+2,bytes.end());\n}\nint main(){auto p=decode({0,3,65,66,67});std::cout<<\"payload\";for(auto b:*p){std::cout<<' '<<b;}std::cout<<\"\\ntruncated_rejected \"<<!decode({0,3,65})<<\" oversized_rejected \"<<!decode({0,9})<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "payload 65 66 67\ntruncated_rejected 1 oversized_rejected 1\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "Compare framing, ownership, lifetime, capacity, synchronization and failure behavior. Streams need framing; shared memory needs visibility and ownership rules; a semaphore is coordination, not the payload. A file descriptor can be passed using the supported Unix-socket mechanism, not by sending its integer value as ordinary data."
          },
          {
            "label": "Predict",
            "detail": "A receiver obtains the number 7 in a JSON message. Can it safely read the sender’s fd 7? What additional protocol does a shared buffer need?"
          },
          {
            "label": "Check",
            "detail": "No. Descriptor numbers belong to a process table; use an appropriate descriptor-transfer mechanism. Shared buffers need mapping identity, offset/length bounds, format/version, readiness/completion, ownership and restart/cleanup rules."
          },
          {
            "label": "Limit",
            "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "Compare framing, ownership, lifetime, capacity, synchronization and failure behavior. Streams need framing; shared memory needs visibility and ownership rules; a semaphore is coordination, not the payload. A file descriptor can be passed using the supported Unix-socket mechanism, not by sending its integer value as ordinary data."
              }
            ]
          },
          {
            "expression": "Predict",
            "objects": [
              {
                "name": "State",
                "detail": "A receiver obtains the number 7 in a JSON message. Can it safely read the sender’s fd 7? What additional protocol does a shared buffer need?"
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "No. Descriptor numbers belong to a process table; use an appropriate descriptor-transfer mechanism. Shared buffers need mapping identity, offset/length bounds, format/version, readiness/completion, ownership and restart/cleanup rules."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "diagnostics-script-contracts",
    "number": "11",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-11",
    "title": "A useful diagnostics script preserves failures and filenames.",
    "subtitle": "An integrated Bash workflow with bounded probes, getopts, logs and cleanup.",
    "time": "30 min",
    "tag": "Linux · Architecture and execution",
    "keywords": "SYSX-11 diagnostics-script-contracts A useful diagnostics script preserves failures and filenames. An integrated Bash workflow with bounded probes, getopts, logs and cleanup.",
    "file": "diagnostics_script_contracts.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::vector<int> statuses{0,7,0};bool publish=std::all_of(statuses.begin(),statuses.end(),[](int s){return s==0;});std::cout<<\"publish \"<<publish<<\" exit_status \"<<(publish?0:1)<<'\\n';int attempts=0;for(int result:{1,1,0}){++attempts;if(result==0)break;}std::cout<<\"bounded_attempts \"<<attempts<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Use the shell to orchestrate explicit commands, not to reinterpret arbitrary strings as code. Preserve argument boundaries, check important failures, bound work and clean owned temporary files. The next three shell lessons separate language rules, process pipelines and reliable reusable scripts.</p>",
    "understand": "<h3>Analogy: a checklist with return receipts</h3><p>A checklist is useful only if each step reports success, failure or not attempted. A script that prints a reassuring final message after an early failure loses that distinction. The analogy does not express shell expansion/subshell rules; those can change the actual command before it runs.</p><h3>Define inputs and outputs</h3><p>Document supported shell, options, required paths, output format and exit-status meanings. getopts parses short options without manual string slicing; shift away parsed options before checking positional arguments. Do not treat untrusted filenames as code or use eval for normal argument construction. Use arrays in Bash when storing commands/arguments; that is not POSIX sh syntax.</p><h3>Collect bounded evidence</h3><p>The included diagnose.sh accepts an output path and an injected-failure flag, checks a supplied readable input file, and records its byte count. It creates a private temporary directory under a configurable parent, installs a cleanup trap and writes only its own files. The parent test runs it with a timeout; a production probe should also bound subprocess/runtime/output as needed. It does not run sudo, inspect secrets or modify system services.</p><h3>Handle failures deliberately</h3><p>A missing input, failed probe or failed publication returns nonzero and leaves the previous output intact. An explicit if checks the relevant operation rather than assuming set -e catches every context. Cleanup removes only the directory created by this invocation. A trap cannot handle SIGKILL or sudden power loss; resource design should not depend solely on trap execution.</p><h3>Repeatability and portability</h3><p>Record relevant tool versions/configuration with diagnostic evidence, but avoid embedding ever-changing timestamps as learning prerequisites. Bash arrays and pipefail differ from a portable sh baseline. GNU and BSD utilities differ in options such as stat, date, sed -i and timeout availability; feature-detect or specify the supported platform. The native test declares Bash on the current Linux host and verifies filenames containing spaces and an injected failure.</p><h3>Portable code versus actual shell</h3><p>The browser C++ exercise models probe aggregation and bounded retries; it does not execute Bash. Use the supplied native diagnose.sh plus verify.py for actual quoting/getopts/trap behavior. Combining the script with unrelated board commands still requires reviewing those commands’ side effects and error contracts.</p>",
    "deep": "<h3>Analogy: a checklist with return receipts</h3><p>A checklist is useful only if each step reports success, failure or not attempted. A script that prints a reassuring final message after an early failure loses that distinction. The analogy does not express shell expansion/subshell rules; those can change the actual command before it runs.</p><h3>Define inputs and outputs</h3><p>Document supported shell, options, required paths, output format and exit-status meanings. getopts parses short options without manual string slicing; shift away parsed options before checking positional arguments. Do not treat untrusted filenames as code or use eval for normal argument construction. Use arrays in Bash when storing commands/arguments; that is not POSIX sh syntax.</p><h3>Collect bounded evidence</h3><p>The included diagnose.sh accepts an output path and an injected-failure flag, checks a supplied readable input file, and records its byte count. It creates a private temporary directory under a configurable parent, installs a cleanup trap and writes only its own files. The parent test runs it with a timeout; a production probe should also bound subprocess/runtime/output as needed. It does not run sudo, inspect secrets or modify system services.</p><h3>Handle failures deliberately</h3><p>A missing input, failed probe or failed publication returns nonzero and leaves the previous output intact. An explicit if checks the relevant operation rather than assuming set -e catches every context. Cleanup removes only the directory created by this invocation. A trap cannot handle SIGKILL or sudden power loss; resource design should not depend solely on trap execution.</p><h3>Repeatability and portability</h3><p>Record relevant tool versions/configuration with diagnostic evidence, but avoid embedding ever-changing timestamps as learning prerequisites. Bash arrays and pipefail differ from a portable sh baseline. GNU and BSD utilities differ in options such as stat, date, sed -i and timeout availability; feature-detect or specify the supported platform. The native test declares Bash on the current Linux host and verifies filenames containing spaces and an injected failure.</p><h3>Portable code versus actual shell</h3><p>The browser C++ exercise models probe aggregation and bounded retries; it does not execute Bash. Use the supplied native diagnose.sh plus verify.py for actual quoting/getopts/trap behavior. Combining the script with unrelated board commands still requires reviewing those commands’ side effects and error contracts.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU reference models, an actual host memory-access benchmark, Linux process/I/O/IPC exercises and Bash fault fixtures. <a href=\"native/linux-foundations/README.md\">Native lab instructions</a> · <a href=\"native/linux-foundations/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Real Linux/Bash exercises run in the host companion; they are not browser syscalls or target-board validation.</p></div><h3>Predict → modify → verify</h3><p>The first probe succeeds but a later probe fails. Should the script replace a previously good report and exit zero? What should happen to its temporary directory?</p><details><summary>Worked answer</summary><p>No. Publish only after all required probes succeed, return a defined nonzero status on failure, and preserve the previous output. Cleanup should remove only the invocation’s own temporary directory; the test checks both success and injected failure.</p></details>",
    "prerequisites": [
      "syscalls-readiness-and-partial-io"
    ],
    "cards": [
      [
        "Why explicit statuses?",
        "They distinguish successful evidence, failure and unattempted steps."
      ],
      [
        "eval needed for filenames?",
        "No. Keep arguments as quoted parameters/arrays."
      ],
      [
        "trap handles every termination?",
        "No. SIGKILL and power loss cannot be handled by a cleanup trap."
      ],
      [
        "The first probe succeeds but a later probe fails. Should the script replace a previously good report and exit zero? What should happen to its temporary directory?",
        "No. Publish only after all required probes succeed, return a defined nonzero status on failure, and preserve the previous output. Cleanup should remove only the invocation’s own temporary directory; the test checks both success and injected failure."
      ]
    ],
    "quiz": {
      "q": "A later required probe fails. Publish an apparently complete new report?",
      "options": [
        "No; preserve prior output and report failure",
        "Yes if the first probe succeeded",
        "Yes after hiding stderr"
      ],
      "answer": 0,
      "why": "A complete-looking partial report misrepresents evidence."
    },
    "sources": [
      [
        "Bash language and builtins",
        "https://www.gnu.org/software/bash/manual/bash.html"
      ],
      [
        "GNU coreutils conventions",
        "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      ]
    ],
    "scenarios": [
      {
        "id": "diagnostics-script-contracts-trace",
        "title": "Follow the checked calculation",
        "file": "diagnostics_script_contracts.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::vector<int> statuses{0,7,0};bool publish=std::all_of(statuses.begin(),statuses.end(),[](int s){return s==0;});std::cout<<\"publish \"<<publish<<\" exit_status \"<<(publish?0:1)<<'\\n';int attempts=0;for(int result:{1,1,0}){++attempts;if(result==0)break;}std::cout<<\"bounded_attempts \"<<attempts<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "publish 0 exit_status 1\nbounded_attempts 3\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "Use the shell to orchestrate explicit commands, not to reinterpret arbitrary strings as code. Preserve argument boundaries, check important failures, bound work and clean owned temporary files. The next three shell lessons separate language rules, process pipelines and reliable reusable scripts."
          },
          {
            "label": "Predict",
            "detail": "The first probe succeeds but a later probe fails. Should the script replace a previously good report and exit zero? What should happen to its temporary directory?"
          },
          {
            "label": "Check",
            "detail": "No. Publish only after all required probes succeed, return a defined nonzero status on failure, and preserve the previous output. Cleanup should remove only the invocation’s own temporary directory; the test checks both success and injected failure."
          },
          {
            "label": "Limit",
            "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "Use the shell to orchestrate explicit commands, not to reinterpret arbitrary strings as code. Preserve argument boundaries, check important failures, bound work and clean owned temporary files. The next three shell lessons separate language rules, process pipelines and reliable reusable scripts."
              }
            ]
          },
          {
            "expression": "Predict",
            "objects": [
              {
                "name": "State",
                "detail": "The first probe succeeds but a later probe fails. Should the script replace a previously good report and exit zero? What should happen to its temporary directory?"
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "No. Publish only after all required probes succeed, return a defined nonzero status on failure, and preserve the previous output. Cleanup should remove only the invocation’s own temporary directory; the test checks both success and injected failure."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "shell-words-and-expansion",
    "number": "12",
    "path": 5,
    "subject": "systems",
    "topic": "SHELL-01",
    "title": "Quote values so they remain the arguments you intended.",
    "subtitle": "Command lookup, PATH, quoting, expansion, environment, globs and shell dialects.",
    "time": "30 min",
    "tag": "Linux · Architecture and execution",
    "keywords": "SHELL-01 shell-words-and-expansion Quote values so they remain the arguments you intended. Command lookup, PATH, quoting, expansion, environment, globs and shell dialects.",
    "file": "shell_words_and_expansion.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::vector<std::string> argv{\"tool\",\"two words\",\"*.log\",\"\"};for(std::size_t i=0;i<argv.size();++i){std::cout<<\"arg \"<<i<<\" length \"<<argv[i].size()<<\" [\"<<argv[i]<<\"]\\n\";}}\n",
    "quick": "<h3>Recall in one minute</h3><p>The shell parses syntax and expands words before launching a command. Double quotes preserve a variable as one argument while allowing selected expansion; single quotes preserve literal text. An exported environment variable reaches child processes, while an ordinary shell variable need not. Bash extensions are not automatically portable sh.</p>",
    "understand": "<h3>Analogy: packing labeled parcels</h3><p>Quoting keeps one parcel intact instead of allowing its contents to become several packages. The analogy is incomplete: quotes are syntax removed by the shell, and expansion order can turn unquoted values into filenames through globbing.</p><h3>Lookup and environment</h3><p>A command name may resolve to an alias/function/builtin or an executable found through PATH under shell rules; a name containing a slash supplies a path. command -v helps inspect resolution. Assigning VAR=value changes shell state; exporting makes it available to children. VAR=value command supplies an environment assignment for that invocation under the shell’s rules. A child cannot change its parent’s environment merely by exporting a value.</p><h3>Quoting and expansion order</h3><p>In common Bash command-word processing, brace/tilde and parameter/command/arithmetic expansion occur in defined order before word splitting, pathname expansion and quote removal as applicable. Single quotes make their contents literal. Double quotes allow parameter and command substitution but protect against ordinary word splitting and glob expansion of their results. A literal wildcard outside quotes can expand against current filenames; quoted &quot;*.log&quot; stays literal. Do not use a simplified rule to reinterpret every assignment or special builtin context.</p><h3>Arguments, emptiness and arrays</h3><p>Unquoted $value can split into several fields or disappear when empty, then participate in pathname expansion. &quot;$value&quot; retains one argument even when empty. &quot;$@&quot; preserves each positional argument separately; &quot;$*&quot; joins them under its rules. Bash arrays with &quot;${args[@]}&quot; preserve individual elements, including spaces and empty strings. Command substitution removes trailing newlines, so it is not a lossless binary/text transport.</p><h3>Names and hostile-looking data</h3><p>A filename beginning with - may be mistaken for an option by the target utility; use an appropriate -- terminator or a safe path form when supported. Quotes prevent shell splitting but do not change the called program’s option parser. Do not parse ls output into filenames: spaces and newlines are legal in names. Use direct glob/array iteration or delimiter-safe APIs appropriate to the toolchain.</p><h3>Executed evidence</h3><p>The native fixture passes values containing spaces, an asterisk and an empty string to an argument dumper; it verifies exact arguments and child environment visibility. The browser C++ displays an already-separated argument vector, not a shell parser. For a live shell, use the included Bash fixture and predict arguments before execution.</p>",
    "deep": "<h3>Analogy: packing labeled parcels</h3><p>Quoting keeps one parcel intact instead of allowing its contents to become several packages. The analogy is incomplete: quotes are syntax removed by the shell, and expansion order can turn unquoted values into filenames through globbing.</p><h3>Lookup and environment</h3><p>A command name may resolve to an alias/function/builtin or an executable found through PATH under shell rules; a name containing a slash supplies a path. command -v helps inspect resolution. Assigning VAR=value changes shell state; exporting makes it available to children. VAR=value command supplies an environment assignment for that invocation under the shell’s rules. A child cannot change its parent’s environment merely by exporting a value.</p><h3>Quoting and expansion order</h3><p>In common Bash command-word processing, brace/tilde and parameter/command/arithmetic expansion occur in defined order before word splitting, pathname expansion and quote removal as applicable. Single quotes make their contents literal. Double quotes allow parameter and command substitution but protect against ordinary word splitting and glob expansion of their results. A literal wildcard outside quotes can expand against current filenames; quoted &quot;*.log&quot; stays literal. Do not use a simplified rule to reinterpret every assignment or special builtin context.</p><h3>Arguments, emptiness and arrays</h3><p>Unquoted $value can split into several fields or disappear when empty, then participate in pathname expansion. &quot;$value&quot; retains one argument even when empty. &quot;$@&quot; preserves each positional argument separately; &quot;$*&quot; joins them under its rules. Bash arrays with &quot;${args[@]}&quot; preserve individual elements, including spaces and empty strings. Command substitution removes trailing newlines, so it is not a lossless binary/text transport.</p><h3>Names and hostile-looking data</h3><p>A filename beginning with - may be mistaken for an option by the target utility; use an appropriate -- terminator or a safe path form when supported. Quotes prevent shell splitting but do not change the called program’s option parser. Do not parse ls output into filenames: spaces and newlines are legal in names. Use direct glob/array iteration or delimiter-safe APIs appropriate to the toolchain.</p><h3>Executed evidence</h3><p>The native fixture passes values containing spaces, an asterisk and an empty string to an argument dumper; it verifies exact arguments and child environment visibility. The browser C++ displays an already-separated argument vector, not a shell parser. For a live shell, use the included Bash fixture and predict arguments before execution.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU reference models, an actual host memory-access benchmark, Linux process/I/O/IPC exercises and Bash fault fixtures. <a href=\"native/linux-foundations/README.md\">Native lab instructions</a> · <a href=\"native/linux-foundations/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Real Linux/Bash exercises run in the host companion; they are not browser syscalls or target-board validation.</p></div><h3>Predict → modify → verify</h3><p>If value=&quot;two words&quot;, compare passing $value and &quot;$value&quot; under default splitting. What does an empty quoted value contribute? Is a quoted &quot;*.log&quot; expanded?</p><details><summary>Worked answer</summary><p>Unquoted $value commonly becomes two arguments; \"$value\" stays one. An empty quoted value contributes one empty argument. A quoted wildcard stays literal. These answers assume the stated Bash command context and default splitting rules.</p></details>",
    "prerequisites": [],
    "cards": [
      [
        "\"$@\" versus \"$*\"?",
        "The former preserves positional arguments individually; the latter joins them under its expansion rules."
      ],
      [
        "Quotes solve option parsing?",
        "No. A program may still interpret a leading dash as an option."
      ],
      [
        "export changes parent shell from a child?",
        "No. Child environment changes do not propagate back automatically."
      ],
      [
        "If value=\"two words\", compare passing $value and \"$value\" under default splitting. What does an empty quoted value contribute? Is a quoted \"*.log\" expanded?",
        "Unquoted $value commonly becomes two arguments; \"$value\" stays one. An empty quoted value contributes one empty argument. A quoted wildcard stays literal. These answers assume the stated Bash command context and default splitting rules."
      ]
    ],
    "quiz": {
      "q": "A filename contains spaces. Preserve it as one argument with:",
      "options": [
        "\"$file\"",
        "$file",
        "eval \"$file\""
      ],
      "answer": 0,
      "why": "Double quoting preserves the expanded value as one argument without executing it as shell code."
    },
    "sources": [
      [
        "Bash expansion and quoting",
        "https://www.gnu.org/software/bash/manual/bash.html"
      ],
      [
        "POSIX shell language",
        "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html"
      ]
    ],
    "scenarios": [
      {
        "id": "shell-words-and-expansion-trace",
        "title": "Follow the checked calculation",
        "file": "shell_words_and_expansion.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::vector<std::string> argv{\"tool\",\"two words\",\"*.log\",\"\"};for(std::size_t i=0;i<argv.size();++i){std::cout<<\"arg \"<<i<<\" length \"<<argv[i].size()<<\" [\"<<argv[i]<<\"]\\n\";}}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "arg 0 length 4 [tool]\narg 1 length 9 [two words]\narg 2 length 5 [*.log]\narg 3 length 0 []\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "The shell parses syntax and expands words before launching a command. Double quotes preserve a variable as one argument while allowing selected expansion; single quotes preserve literal text. An exported environment variable reaches child processes, while an ordinary shell variable need not. Bash extensions are not automatically portable sh."
          },
          {
            "label": "Predict",
            "detail": "If value=\"two words\", compare passing $value and \"$value\" under default splitting. What does an empty quoted value contribute? Is a quoted \"*.log\" expanded?"
          },
          {
            "label": "Check",
            "detail": "Unquoted $value commonly becomes two arguments; \"$value\" stays one. An empty quoted value contributes one empty argument. A quoted wildcard stays literal. These answers assume the stated Bash command context and default splitting rules."
          },
          {
            "label": "Limit",
            "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "The shell parses syntax and expands words before launching a command. Double quotes preserve a variable as one argument while allowing selected expansion; single quotes preserve literal text. An exported environment variable reaches child processes, while an ordinary shell variable need not. Bash extensions are not automatically portable sh."
              }
            ]
          },
          {
            "expression": "Predict",
            "objects": [
              {
                "name": "State",
                "detail": "If value=\"two words\", compare passing $value and \"$value\" under default splitting. What does an empty quoted value contribute? Is a quoted \"*.log\" expanded?"
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "Unquoted $value commonly becomes two arguments; \"$value\" stays one. An empty quoted value contributes one empty argument. A quoted wildcard stays literal. These answers assume the stated Bash command context and default splitting rules."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "pipelines-redirection-and-jobs",
    "number": "13",
    "path": 5,
    "subject": "systems",
    "topic": "SHELL-02",
    "title": "Redirection order changes where output goes.",
    "subtitle": "Pipes, statuses, subshells, jobs, signals, permissions and GNU/BSD differences.",
    "time": "30 min",
    "tag": "Linux · Architecture and execution",
    "keywords": "SHELL-02 pipelines-redirection-and-jobs Redirection order changes where output goes. Pipes, statuses, subshells, jobs, signals, permissions and GNU/BSD differences.",
    "file": "pipelines_redirection_and_jobs.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::string out=\"terminal\",err=\"terminal\";err=out;out=\"file\";std::cout<<\"2>&1 >out stdout=\"<<out<<\" stderr=\"<<err<<'\\n';out=\"file\";err=out;std::cout<<\">out 2>&1 stdout=\"<<out<<\" stderr=\"<<err<<'\\n';std::vector<int>s{1,0};int status=0;for(int x:s){if(x)status=x;}std::cout<<\"default_status \"<<s.back()<<\" pipefail_status \"<<status<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Redirections modify descriptors in order; pipes connect byte streams, not status propagation or shared shell variables. Wait for jobs and inspect relevant exit statuses. Signal delivery, termination and cleanup are separate. State the shell and utility dialect used by a script.</p>",
    "understand": "<h3>Analogy: reconnecting hoses</h3><p>If stderr is connected to stdout before stdout is redirected elsewhere, it retains the old destination. Reversing those steps connects both to the new destination. The analogy explains descriptor duplication, not buffering, pipe atomicity or scheduling.</p><h3>Left-to-right redirection</h3><p>command &gt;out 2&gt;&amp;1 first redirects stdout to out, then duplicates that destination for stderr. command 2&gt;&amp;1 &gt;out first points stderr to the old stdout, then changes stdout only. &gt; truncates a file when opened; &gt;&gt; appends under the utility/filesystem contract. &lt; supplies input. Redirection failure can prevent the command from running. Do not confuse a descriptor number with the file object it references.</p><h3>Pipeline status and broken pipes</h3><p>A|B connects A’s stdout to B’s stdin. Default pipeline status is normally the final command’s status; Bash pipefail changes it to the rightmost nonzero status, or zero if all succeed. PIPESTATUS exposes individual statuses, but later commands can overwrite it, so copy it promptly. If a consumer exits early, a producer may receive SIGPIPE/EPIPE; decide whether that is expected or a failure for your pipeline.</p><h3>Subshell and job semantics</h3><p>Parentheses run a subshell environment; variable changes do not normally persist to the parent. Pipeline components commonly run in subshells in Bash, with documented exceptions/options; do not assume a while-read pipeline updates a parent counter. &amp; starts asynchronous work; retain its PID, wait and inspect status. Job-control behavior depends on interactive/session settings. SIGTERM requests termination and can be handled; SIGKILL cannot. Sending a signal is not proof all resources are already released.</p><h3>Permissions and portability</h3><p>Executable permission, readable script content, interpreter selection and directory search permissions are distinct requirements. A script invoked via bash file differs from executing a shebang-selected file directly. umask affects newly created permissions, not existing files retroactively. GNU/BSD utility flags and output formats differ; pin a platform contract or use supported portable forms. Prefer structured data to scraping human-formatted diagnostics.</p><h3>Executed examples</h3><p>The native test compares both redirection orders, default versus pipefail status, a subshell variable change and wait on a failing job. It creates only temporary files and uses controlled commands. The portable C++ models descriptor destinations and a status vector; it neither launches a shell nor emulates Linux pipes.</p>",
    "deep": "<h3>Analogy: reconnecting hoses</h3><p>If stderr is connected to stdout before stdout is redirected elsewhere, it retains the old destination. Reversing those steps connects both to the new destination. The analogy explains descriptor duplication, not buffering, pipe atomicity or scheduling.</p><h3>Left-to-right redirection</h3><p>command &gt;out 2&gt;&amp;1 first redirects stdout to out, then duplicates that destination for stderr. command 2&gt;&amp;1 &gt;out first points stderr to the old stdout, then changes stdout only. &gt; truncates a file when opened; &gt;&gt; appends under the utility/filesystem contract. &lt; supplies input. Redirection failure can prevent the command from running. Do not confuse a descriptor number with the file object it references.</p><h3>Pipeline status and broken pipes</h3><p>A|B connects A’s stdout to B’s stdin. Default pipeline status is normally the final command’s status; Bash pipefail changes it to the rightmost nonzero status, or zero if all succeed. PIPESTATUS exposes individual statuses, but later commands can overwrite it, so copy it promptly. If a consumer exits early, a producer may receive SIGPIPE/EPIPE; decide whether that is expected or a failure for your pipeline.</p><h3>Subshell and job semantics</h3><p>Parentheses run a subshell environment; variable changes do not normally persist to the parent. Pipeline components commonly run in subshells in Bash, with documented exceptions/options; do not assume a while-read pipeline updates a parent counter. &amp; starts asynchronous work; retain its PID, wait and inspect status. Job-control behavior depends on interactive/session settings. SIGTERM requests termination and can be handled; SIGKILL cannot. Sending a signal is not proof all resources are already released.</p><h3>Permissions and portability</h3><p>Executable permission, readable script content, interpreter selection and directory search permissions are distinct requirements. A script invoked via bash file differs from executing a shebang-selected file directly. umask affects newly created permissions, not existing files retroactively. GNU/BSD utility flags and output formats differ; pin a platform contract or use supported portable forms. Prefer structured data to scraping human-formatted diagnostics.</p><h3>Executed examples</h3><p>The native test compares both redirection orders, default versus pipefail status, a subshell variable change and wait on a failing job. It creates only temporary files and uses controlled commands. The portable C++ models descriptor destinations and a status vector; it neither launches a shell nor emulates Linux pipes.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU reference models, an actual host memory-access benchmark, Linux process/I/O/IPC exercises and Bash fault fixtures. <a href=\"native/linux-foundations/README.md\">Native lab instructions</a> · <a href=\"native/linux-foundations/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Real Linux/Bash exercises run in the host companion; they are not browser syscalls or target-board validation.</p></div><h3>Predict → modify → verify</h3><p>Predict where stderr goes for 2&gt;&amp;1 &gt;out versus &gt;out 2&gt;&amp;1. What is false|true with pipefail disabled and enabled?</p><details><summary>Worked answer</summary><p>For 2>&1 >out, stderr keeps the original stdout destination; stdout goes to out. For >out 2>&1, both go to out. false|true returns 0 by default and 1 with Bash pipefail enabled.</p></details>",
    "prerequisites": [
      "shell-words-and-expansion"
    ],
    "cards": [
      [
        "Pipeline shares variables with parent?",
        "Do not assume so; subshell semantics and shell options matter."
      ],
      [
        "SIGTERM equals complete cleanup?",
        "No. It is a signal request; observe termination/resource completion."
      ],
      [
        "pipefail returns first failure?",
        "Bash uses the rightmost nonzero pipeline status, not necessarily the first chronological failure."
      ],
      [
        "Predict where stderr goes for 2>&1 >out versus >out 2>&1. What is false|true with pipefail disabled and enabled?",
        "For 2>&1 >out, stderr keeps the original stdout destination; stdout goes to out. For >out 2>&1, both go to out. false|true returns 0 by default and 1 with Bash pipefail enabled."
      ]
    ],
    "quiz": {
      "q": "To send stdout and stderr to one file using ordered duplication:",
      "options": [
        "command >out 2>&1",
        "command 2>&1 >out",
        "command <out"
      ],
      "answer": 0,
      "why": "Duplicate stderr only after stdout points to the intended file."
    },
    "sources": [
      [
        "Bash pipelines/redirections",
        "https://www.gnu.org/software/bash/manual/bash.html"
      ],
      [
        "Signal overview",
        "https://man7.org/linux/man-pages/man7/signal.7.html"
      ]
    ],
    "scenarios": [
      {
        "id": "pipelines-redirection-and-jobs-trace",
        "title": "Follow the checked calculation",
        "file": "pipelines_redirection_and_jobs.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::string out=\"terminal\",err=\"terminal\";err=out;out=\"file\";std::cout<<\"2>&1 >out stdout=\"<<out<<\" stderr=\"<<err<<'\\n';out=\"file\";err=out;std::cout<<\">out 2>&1 stdout=\"<<out<<\" stderr=\"<<err<<'\\n';std::vector<int>s{1,0};int status=0;for(int x:s){if(x)status=x;}std::cout<<\"default_status \"<<s.back()<<\" pipefail_status \"<<status<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "2>&1 >out stdout=file stderr=terminal\n>out 2>&1 stdout=file stderr=file\ndefault_status 0 pipefail_status 1\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "Redirections modify descriptors in order; pipes connect byte streams, not status propagation or shared shell variables. Wait for jobs and inspect relevant exit statuses. Signal delivery, termination and cleanup are separate. State the shell and utility dialect used by a script."
          },
          {
            "label": "Predict",
            "detail": "Predict where stderr goes for 2>&1 >out versus >out 2>&1. What is false|true with pipefail disabled and enabled?"
          },
          {
            "label": "Check",
            "detail": "For 2>&1 >out, stderr keeps the original stdout destination; stdout goes to out. For >out 2>&1, both go to out. false|true returns 0 by default and 1 with Bash pipefail enabled."
          },
          {
            "label": "Limit",
            "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "Redirections modify descriptors in order; pipes connect byte streams, not status propagation or shared shell variables. Wait for jobs and inspect relevant exit statuses. Signal delivery, termination and cleanup are separate. State the shell and utility dialect used by a script."
              }
            ]
          },
          {
            "expression": "Predict",
            "objects": [
              {
                "name": "State",
                "detail": "Predict where stderr goes for 2>&1 >out versus >out 2>&1. What is false|true with pipefail disabled and enabled?"
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "For 2>&1 >out, stderr keeps the original stdout destination; stdout goes to out. For >out 2>&1, both go to out. false|true returns 0 by default and 1 with Bash pipefail enabled."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "scripts-with-cleanup-and-bounds",
    "number": "14",
    "path": 5,
    "subject": "systems",
    "topic": "SHELL-03",
    "title": "A robust script makes its failure path predictable.",
    "subtitle": "Functions, arrays, loops, temporary files, traps, retries and repeatable workflows.",
    "time": "30 min",
    "tag": "Linux · Architecture and execution",
    "keywords": "SHELL-03 scripts-with-cleanup-and-bounds A robust script makes its failure path predictable. Functions, arrays, loops, temporary files, traps, retries and repeatable workflows.",
    "file": "scripts_with_cleanup_and_bounds.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int originalStatus=7,cleanupStatus=0;bool candidateComplete=false;std::string finalReport=\"known-good\";if(candidateComplete)finalReport=\"new\";std::cout<<\"retained_report \"<<finalReport<<\" returned_status \"<<originalStatus<<\" cleanup_status \"<<cleanupStatus<<'\\n';std::vector<std::string> args{\"--input\",\"image set.raw\",\"--output\",\"result file.txt\"};std::cout<<\"preserved_arguments \"<<args.size()<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Use functions for named operations, arrays for argument lists, and explicit checks for important failures. Own your temporary files, bound retries, preserve original failure status and publish completed output deliberately. set -e is context-dependent; it is not an exception system or a substitute for a failure contract.</p>",
    "understand": "<h3>Analogy: a workshop checkout sheet</h3><p>A checkout sheet records what was acquired and what must be returned even when work stops. A cleanup trap does similar bookkeeping. Unlike a paper sheet, shell cleanup can accidentally erase the wrong path if ownership/quoting is vague; use only resources created by this invocation.</p><h3>Functions, arrays and loops</h3><p>Bash functions share a shell environment unless invoked in a subshell context; use local for function-local variables. Arrays preserve argument boundaries through &quot;${args[@]}&quot;. Iterate filenames without reparsing newline-separated command output. Arithmetic commands also have exit statuses: a zero-valued arithmetic expression can return nonzero, interacting unexpectedly with errexit. Validate option and numeric input ranges before using them in paths, counts or delays.</p><h3>Error handling with context</h3><p>set -u detects many unset-variable expansions, and pipefail exposes pipeline failures, but choose defaults for optional variables deliberately. set -e has exceptions involving tests, lists, pipelines and other contexts; an explicit if/else on required commands is easier to reason about. Capture the original status before logging/cleanup changes it. Distinguish a failed command from a valid empty result, and never hide every error with unconditional || true.</p><h3>Temporary files and publication</h3><p>Create a private temporary directory with mktemp under a controlled parent. Install an EXIT trap promptly and remove only that exact directory. Validate input before creating a final output. Write a complete candidate and then rename within the same filesystem where atomic replacement is required; cross-filesystem moves may degrade to copy/delete. Atomic visibility is not crash durability. The included script writes its final candidate in the output directory and preserves an old output on an injected failure.</p><h3>Retries and cancellation</h3><p>Retry only transient/idempotent operations under a maximum attempt count and total deadline. Backoff/jitter can reduce synchronized load; retries do not repair a permanent permission/configuration error. A timeout may leave uncertainty about remote side effects, so idempotency and reconciliation matter. For a foreground script, handle INT/TERM by exiting with a defined status and letting EXIT cleanup run; killing only the parent may leave children unless process lifecycle is managed.</p><h3>Repeatable build/log workflow</h3><p>Record inputs, tool/config versions, arguments and exit status; hash artifacts when identity matters. Keep generated files separate from sources and avoid using current working directory as an implicit assumption. The fixture verifies arrays, option parsing, filenames with spaces, successful replacement, injected failure preserving prior output and temporary cleanup. It is a controlled engineering workflow, not a claim that every external command is safe or reproducible.</p>",
    "deep": "<h3>Analogy: a workshop checkout sheet</h3><p>A checkout sheet records what was acquired and what must be returned even when work stops. A cleanup trap does similar bookkeeping. Unlike a paper sheet, shell cleanup can accidentally erase the wrong path if ownership/quoting is vague; use only resources created by this invocation.</p><h3>Functions, arrays and loops</h3><p>Bash functions share a shell environment unless invoked in a subshell context; use local for function-local variables. Arrays preserve argument boundaries through &quot;${args[@]}&quot;. Iterate filenames without reparsing newline-separated command output. Arithmetic commands also have exit statuses: a zero-valued arithmetic expression can return nonzero, interacting unexpectedly with errexit. Validate option and numeric input ranges before using them in paths, counts or delays.</p><h3>Error handling with context</h3><p>set -u detects many unset-variable expansions, and pipefail exposes pipeline failures, but choose defaults for optional variables deliberately. set -e has exceptions involving tests, lists, pipelines and other contexts; an explicit if/else on required commands is easier to reason about. Capture the original status before logging/cleanup changes it. Distinguish a failed command from a valid empty result, and never hide every error with unconditional || true.</p><h3>Temporary files and publication</h3><p>Create a private temporary directory with mktemp under a controlled parent. Install an EXIT trap promptly and remove only that exact directory. Validate input before creating a final output. Write a complete candidate and then rename within the same filesystem where atomic replacement is required; cross-filesystem moves may degrade to copy/delete. Atomic visibility is not crash durability. The included script writes its final candidate in the output directory and preserves an old output on an injected failure.</p><h3>Retries and cancellation</h3><p>Retry only transient/idempotent operations under a maximum attempt count and total deadline. Backoff/jitter can reduce synchronized load; retries do not repair a permanent permission/configuration error. A timeout may leave uncertainty about remote side effects, so idempotency and reconciliation matter. For a foreground script, handle INT/TERM by exiting with a defined status and letting EXIT cleanup run; killing only the parent may leave children unless process lifecycle is managed.</p><h3>Repeatable build/log workflow</h3><p>Record inputs, tool/config versions, arguments and exit status; hash artifacts when identity matters. Keep generated files separate from sources and avoid using current working directory as an implicit assumption. The fixture verifies arrays, option parsing, filenames with spaces, successful replacement, injected failure preserving prior output and temporary cleanup. It is a controlled engineering workflow, not a claim that every external command is safe or reproducible.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU reference models, an actual host memory-access benchmark, Linux process/I/O/IPC exercises and Bash fault fixtures. <a href=\"native/linux-foundations/README.md\">Native lab instructions</a> · <a href=\"native/linux-foundations/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Real Linux/Bash exercises run in the host companion; they are not browser syscalls or target-board validation.</p></div><h3>Predict → modify → verify</h3><p>A probe fails with status 7, cleanup succeeds with status 0, and an old report exists. What should the script return and publish? Why keep the candidate in the destination directory?</p><details><summary>Worked answer</summary><p>Return the original failure policy/status rather than replacing it with cleanup success; retain the old report. Creating the candidate in the destination directory supports a same-filesystem rename for atomic visibility. It still does not establish crash durability or handle SIGKILL cleanup.</p></details>",
    "prerequisites": [
      "pipelines-redirection-and-jobs"
    ],
    "cards": [
      [
        "set -e catches every failure?",
        "No. Its context-dependent behavior must be understood; check required operations explicitly."
      ],
      [
        "Atomic rename equals durable?",
        "No. Visibility and crash persistence are different contracts."
      ],
      [
        "Retry a permanent schema error?",
        "Usually no; fix the input/configuration instead of amplifying failures."
      ],
      [
        "A probe fails with status 7, cleanup succeeds with status 0, and an old report exists. What should the script return and publish? Why keep the candidate in the destination directory?",
        "Return the original failure policy/status rather than replacing it with cleanup success; retain the old report. Creating the candidate in the destination directory supports a same-filesystem rename for atomic visibility. It still does not establish crash durability or handle SIGKILL cleanup."
      ]
    ],
    "quiz": {
      "q": "Why create a temporary output beside its destination before rename?",
      "options": [
        "To support same-filesystem atomic replacement",
        "To guarantee power-loss durability",
        "To disable permission checks"
      ],
      "answer": 0,
      "why": "Same-filesystem rename can provide atomic name replacement; durability requires additional guarantees."
    },
    "sources": [
      [
        "Bash execution, traps and errexit",
        "https://www.gnu.org/software/bash/manual/bash.html"
      ],
      [
        "GNU mktemp and file operations",
        "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      ]
    ],
    "scenarios": [
      {
        "id": "scripts-with-cleanup-and-bounds-trace",
        "title": "Follow the checked calculation",
        "file": "scripts_with_cleanup_and_bounds.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int originalStatus=7,cleanupStatus=0;bool candidateComplete=false;std::string finalReport=\"known-good\";if(candidateComplete)finalReport=\"new\";std::cout<<\"retained_report \"<<finalReport<<\" returned_status \"<<originalStatus<<\" cleanup_status \"<<cleanupStatus<<'\\n';std::vector<std::string> args{\"--input\",\"image set.raw\",\"--output\",\"result file.txt\"};std::cout<<\"preserved_arguments \"<<args.size()<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "retained_report known-good returned_status 7 cleanup_status 0\npreserved_arguments 4\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "Use functions for named operations, arrays for argument lists, and explicit checks for important failures. Own your temporary files, bound retries, preserve original failure status and publish completed output deliberately. set -e is context-dependent; it is not an exception system or a substitute for a failure contract."
          },
          {
            "label": "Predict",
            "detail": "A probe fails with status 7, cleanup succeeds with status 0, and an old report exists. What should the script return and publish? Why keep the candidate in the destination directory?"
          },
          {
            "label": "Check",
            "detail": "Return the original failure policy/status rather than replacing it with cleanup success; retain the old report. Creating the candidate in the destination directory supports a same-filesystem rename for atomic visibility. It still does not establish crash durability or handle SIGKILL cleanup."
          },
          {
            "label": "Limit",
            "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "Use functions for named operations, arrays for argument lists, and explicit checks for important failures. Own your temporary files, bound retries, preserve original failure status and publish completed output deliberately. set -e is context-dependent; it is not an exception system or a substitute for a failure contract."
              }
            ]
          },
          {
            "expression": "Predict",
            "objects": [
              {
                "name": "State",
                "detail": "A probe fails with status 7, cleanup succeeds with status 0, and an old report exists. What should the script return and publish? Why keep the candidate in the destination directory?"
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "Return the original failure policy/status rather than replacing it with cleanup success; retain the old report. Creating the candidate in the destination directory supports a same-filesystem rename for atomic visibility. It still does not establish crash durability or handle SIGKILL cleanup."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "Portable C++ runs here; actual Linux/Bash/host measurements are identified separately in the native companion."
              }
            ]
          }
        ]
      }
    ]
  }
]);
