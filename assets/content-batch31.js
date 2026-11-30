window.STUDIO_DATA.lessons.push(...[
  {
    "id": "validate-commit",
    "number": "44",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-15",
    "title": "Prepare a valid replacement before committing",
    "subtitle": "Make ownership, failure and toolchain boundaries explicit.",
    "time": "35 min",
    "tag": "C++ \u00b7 Systems foundations",
    "keywords": "Prepare a valid replacement before committing errors exceptions alignment placement new compile link translation unit",
    "file": "validate_commit.cpp",
    "code": "#include <cassert>\n#include <iostream>\n#include <optional>\nstruct Config {int width,height;};\nstd::optional<Config> validate(int width,int height){\n    if(width<=0||height<=0||width>4096||height>4096)return std::nullopt;\n    return Config{width,height};\n}\nbool update(Config& current,int width,int height){\n    auto candidate=validate(width,height);\n    if(!candidate)return false;\n    current=*candidate;return true; // Commit is nonthrowing for these ints.\n}\nint main(){Config c{640,480};\n    std::cout<<\"invalid accepted \"<<update(c,0,720)<<\" width \"<<c.width<<'\\n';\n    std::cout<<\"valid accepted \"<<update(c,1280,720)<<\" width \"<<c.width<<'\\n';\n    for(int w:{-1,0,1,4096,4097})for(int h:{-1,0,1,4096,4097}){Config x{640,480};bool ok=update(x,w,h);bool expected=w>0&&h>0&&w<=4096&&h<=4096;assert(ok==expected);assert(x.width==(ok?w:640)&&x.height==(ok?h:480));}\n    std::cout<<\"checked 25 updates\\n\";\n}\n",
    "prerequisites": [
      "member-construction"
    ],
    "quick": "<p><strong>Failure handling needs a state guarantee. Validate a candidate first; change the published object only after preparation succeeds.</strong></p>",
    "understand": "<p>Analogy: approve a replacement configuration before replacing the active one. The analogy only holds if the commit itself cannot leave a half-applied change.</p><h3>Read the update contract</h3><p>Config accepts dimensions 1..4096. validate returns an owning candidate or nullopt. update leaves the original unchanged on invalid input and assigns both integer fields only after validation. This simple assignment cannot throw.</p><p>For width zero, update returns false and retains 640\u00d7480. A valid 1280\u00d7720 candidate replaces the old configuration. The test checks 25 valid/invalid combinations and verifies state as well as status.</p>",
    "deep": "<h3>Name the guarantee</h3><p>The basic exception guarantee preserves invariants and avoids resource leaks, but state may change. The strong guarantee makes a failed operation observably leave its protected state unchanged. A no-throw guarantee means no exception escapes. These are contracts, not properties obtained merely by using try/catch.</p><h3>Native exception exercise</h3><p>native/errors/unwind.cpp prepares a vector copy, injects a runtime_error before commit and verifies both unchanged original values and RAII cleanup. A successful path swaps the candidate into place. For the default allocator used here, vector swap supplies the required nonthrowing commit. Other allocator and resource contracts must be examined separately.</p><p>This exception exercise is native-only because the bundled browser compiler does not support exception execution. Its results must not be presented as browser execution. Catch exceptions by an appropriate reference; catch only where you can restore context, translate an error or make a meaningful recovery decision.</p><h3>Failure boundaries</h3><p>A destructor used in stack unwinding should not throw. An exception escaping noexcept triggers termination rather than conversion into a status. RAII handles completed scopes and subobjects, not undoing arbitrary external effects such as sent messages or partially written devices. Hardware configuration may require rollback, transactional APIs or an explicit degraded state.</p><p>optional distinguishes success from absence but loses error detail. A richer result can distinguish invalid input, allocation failure and device rejection. Do not use a valid configuration value as a hidden error sentinel.</p><p>Practice: add an aspect-ratio constraint, verify rejection leaves both fields unchanged, then model a commit that can fail. Identify exactly which guarantee remains possible. The injected failure demonstrates one path; it is not exhaustive allocation-failure testing.</p>",
    "quiz": {
      "q": "Does catching an exception automatically provide the strong guarantee?",
      "options": [
        "Yes",
        "No"
      ],
      "answer": 1,
      "why": "The implementation must preserve or restore the protected state."
    },
    "cards": [
      [
        "Prepare",
        "Check both dimensions without editing current state."
      ],
      [
        "Reject",
        "Invalid candidate leaves the current object alone."
      ],
      [
        "Commit",
        "Assign only after preparation succeeds."
      ],
      [
        "Native failure",
        "RAII releases the guard during unwinding."
      ]
    ],
    "sources": [
      [
        "C++ working draft",
        "https://eel.is/c++draft/except.ctor"
      ]
    ],
    "scenarios": [
      {
        "id": "validate-commit",
        "title": "Prepare a valid replacement before committing",
        "file": "validate_commit.cpp",
        "code": "#include <cassert>\n#include <iostream>\n#include <optional>\nstruct Config {int width,height;};\nstd::optional<Config> validate(int width,int height){\n    if(width<=0||height<=0||width>4096||height>4096)return std::nullopt;\n    return Config{width,height};\n}\nbool update(Config& current,int width,int height){\n    auto candidate=validate(width,height);\n    if(!candidate)return false;\n    current=*candidate;return true; // Commit is nonthrowing for these ints.\n}\nint main(){Config c{640,480};\n    std::cout<<\"invalid accepted \"<<update(c,0,720)<<\" width \"<<c.width<<'\\n';\n    std::cout<<\"valid accepted \"<<update(c,1280,720)<<\" width \"<<c.width<<'\\n';\n    for(int w:{-1,0,1,4096,4097})for(int h:{-1,0,1,4096,4097}){Config x{640,480};bool ok=update(x,w,h);bool expected=w>0&&h>0&&w<=4096&&h<=4096;assert(ok==expected);assert(x.width==(ok?w:640)&&x.height==(ok?h:480));}\n    std::cout<<\"checked 25 updates\\n\";\n}\n",
        "output": "invalid accepted 0 width 640\nvalid accepted 1 width 1280\nchecked 25 updates\n",
        "note": "Explanation includes clearly labelled native-only steps where applicable; the browser runs only the displayed single-file source.",
        "steps": [
          {
            "label": "Prepare",
            "detail": "Check both dimensions without editing current state."
          },
          {
            "label": "Reject",
            "detail": "Invalid candidate leaves the current object alone."
          },
          {
            "label": "Commit",
            "detail": "Assign only after preparation succeeds."
          },
          {
            "label": "Native failure",
            "detail": "RAII releases the guard during unwinding."
          }
        ],
        "frames": [
          {
            "expression": "Prepare",
            "objects": [
              {
                "name": "State",
                "detail": "candidate or nullopt"
              }
            ]
          },
          {
            "expression": "Reject",
            "objects": [
              {
                "name": "State",
                "detail": "640\u00d7480 retained"
              }
            ]
          },
          {
            "expression": "Commit",
            "objects": [
              {
                "name": "State",
                "detail": "1280\u00d7720"
              }
            ]
          },
          {
            "expression": "Native failure",
            "objects": [
              {
                "name": "State",
                "detail": "old vector preserved"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "aligned-lifetime",
    "number": "45",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-11",
    "title": "Allocated bytes are not automatically a live object",
    "subtitle": "Make ownership, failure and toolchain boundaries explicit.",
    "time": "35 min",
    "tag": "C++ \u00b7 Systems foundations",
    "keywords": "Allocated bytes are not automatically a live object errors exceptions alignment placement new compile link translation unit",
    "file": "aligned_lifetime.cpp",
    "code": "#include <cassert>\n#include <cstddef>\n#include <iostream>\n#include <new>\nstruct Item {\n    int value;\n    explicit Item(int x):value(x){std::cout<<\"construct \"<<value<<'\\n';}\n    ~Item(){std::cout<<\"destroy \"<<value<<'\\n';}\n};\nint main(){\n    alignas(Item) unsigned char storage[sizeof(Item)];\n    Item* first=::new(static_cast<void*>(storage)) Item(7);\n    assert(first->value==7);first->~Item();\n    // Storage remains, but there is no live Item until reconstruction.\n    Item* second=::new(static_cast<void*>(storage)) Item(9);\n    assert(second->value==9);second->~Item();\n    std::cout<<\"two lifetimes, one storage region\\n\";\n}\n",
    "prerequisites": [
      "member-construction"
    ],
    "quick": "<p><strong>Storage requires sufficient size and alignment. Construction and destruction establish separate object lifetimes within that storage.</strong></p>",
    "understand": "<p>Analogy: a workshop bay remains after one machine is dismantled; installing another machine starts a new lifecycle. C++ imposes exact rules for which old handles remain usable, so the address alone is insufficient.</p><h3>Follow the lifecycle</h3><p>alignas(Item) gives the byte array the alignment required by Item; sizeof(Item) supplies enough storage. Placement new constructs Item(7) at that address and returns a pointer to it. Explicit destruction ends that Item lifetime without freeing the automatic byte array.</p><p>The second placement new constructs Item(9). The example deliberately uses the newly returned pointer, then destroys that object before storage leaves scope. There is no heap allocation to release with delete.</p>",
    "deep": "<h3>Match acquisition and release</h3><p>Ordinary new obtains storage and constructs; delete destroys and deallocates using its matching contract. Placement new over caller-provided storage does not transfer ownership of that storage. Calling ordinary delete on this byte-array-backed object would be invalid. In C++20, construct_at and destroy_at can express construction/destruction in generic code when their requirements are met.</p><h3>Representation is not a serialization format</h3><p>sizeof includes padding where the implementation requires it; alignof reports an alignment requirement. Member offsets, padding and ABI layout are not universal across compilers and targets. Raw memcpy of an arbitrary class does not define a portable wire format. Use explicit field encoding for sensor messages or files.</p><p>Placement construction can fail before a complete object exists; cleanup must distinguish initialized from uninitialized slots. An actual pool needs occupancy tracking, correct alignment for every slot, destruction of live objects, allocation-failure policy and ownership rules. This single-slot demonstration is not a production allocator.</p><h3>Reuse does not repair borrowing</h3><p>Do not access first between destruction and reconstruction. Storage-reuse rules contain details such as transparent replacement and cases requiring launder; this example avoids relying on an old pointer by keeping the new construction result. Never use launder as a general cure for dangling pointers or missing construction.</p><p>Practice: add a resource-owning member and trace its cleanup, then add two independently tracked slots. Keep size and alignment derived from the type. Board DMA alignment, cache synchronization and device allocation requirements are additional contracts beyond C++ object alignment.</p>",
    "quiz": {
      "q": "Should ordinary delete release this placement-constructed object?",
      "options": [
        "Yes",
        "No"
      ],
      "answer": 1,
      "why": "Its storage belongs to the automatic byte array; explicit destruction does not imply heap deallocation."
    },
    "cards": [
      [
        "Storage",
        "Reserve aligned bytes; no Item has been constructed."
      ],
      [
        "First lifetime",
        "Placement new constructs the object."
      ],
      [
        "Destroy",
        "Storage remains, object lifetime ends."
      ],
      [
        "Reconstruct",
        "Use the pointer returned for the new object."
      ]
    ],
    "sources": [
      [
        "C++ working draft",
        "https://eel.is/c++draft/basic.life"
      ]
    ],
    "scenarios": [
      {
        "id": "aligned-lifetime",
        "title": "Allocated bytes are not automatically a live object",
        "file": "aligned_lifetime.cpp",
        "code": "#include <cassert>\n#include <cstddef>\n#include <iostream>\n#include <new>\nstruct Item {\n    int value;\n    explicit Item(int x):value(x){std::cout<<\"construct \"<<value<<'\\n';}\n    ~Item(){std::cout<<\"destroy \"<<value<<'\\n';}\n};\nint main(){\n    alignas(Item) unsigned char storage[sizeof(Item)];\n    Item* first=::new(static_cast<void*>(storage)) Item(7);\n    assert(first->value==7);first->~Item();\n    // Storage remains, but there is no live Item until reconstruction.\n    Item* second=::new(static_cast<void*>(storage)) Item(9);\n    assert(second->value==9);second->~Item();\n    std::cout<<\"two lifetimes, one storage region\\n\";\n}\n",
        "output": "construct 7\ndestroy 7\nconstruct 9\ndestroy 9\ntwo lifetimes, one storage region\n",
        "note": "Explanation includes clearly labelled native-only steps where applicable; the browser runs only the displayed single-file source.",
        "steps": [
          {
            "label": "Storage",
            "detail": "Reserve aligned bytes; no Item has been constructed."
          },
          {
            "label": "First lifetime",
            "detail": "Placement new constructs the object."
          },
          {
            "label": "Destroy",
            "detail": "Storage remains, object lifetime ends."
          },
          {
            "label": "Reconstruct",
            "detail": "Use the pointer returned for the new object."
          }
        ],
        "frames": [
          {
            "expression": "Storage",
            "objects": [
              {
                "name": "State",
                "detail": "sizeof(Item) bytes"
              }
            ]
          },
          {
            "expression": "First lifetime",
            "objects": [
              {
                "name": "State",
                "detail": "Item(7)"
              }
            ]
          },
          {
            "expression": "Destroy",
            "objects": [
              {
                "name": "State",
                "detail": "no live Item"
              }
            ]
          },
          {
            "expression": "Reconstruct",
            "objects": [
              {
                "name": "State",
                "detail": "Item(9), then destroy"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "build-boundary",
    "number": "46",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-01",
    "title": "Compilation checks a unit; linking joins definitions",
    "subtitle": "Make ownership, failure and toolchain boundaries explicit.",
    "time": "35 min",
    "tag": "C++ \u00b7 Systems foundations",
    "keywords": "Compilation checks a unit; linking joins definitions errors exceptions alignment placement new compile link translation unit",
    "file": "build_boundary.cpp",
    "code": "#include <cassert>\n#include <iostream>\nint clamp_score(int value); // Declaration: calls can be checked before definition.\nint main(){assert(clamp_score(-1)==0);assert(clamp_score(120)==100);std::cout<<clamp_score(80)<<'\\n';}\nint clamp_score(int value){return value<0?0:(value>100?100:value);}\n",
    "prerequisites": [
      "member-construction"
    ],
    "quick": "<p><strong>A declaration lets the compiler check a call. A required definition supplies its implementation. Separate compilation and linking are distinct boundaries.</strong></p>",
    "understand": "<p>Analogy: checking each component\u2019s connector specification is different from assembling a machine with every component present. A valid connector declaration cannot substitute for the missing component.</p><h3>The browser example</h3><p>clamp_score is declared before main and defined afterward in the same translation unit. The compiler can check the calls before reaching the definition. This executable verifies behavior, but it does not demonstrate separate object-file linking by itself.</p><h3>The native project</h3><p>native/build contains score.hpp, score.cpp, main.cpp and check.py. The script compiles the two source files independently with -c. Linking only main.o must fail because clamp_score is missing. Linking main.o with score.o repairs the failure, and assertions check the executable.</p>",
    "deep": "<h3>Pipeline stages</h3><p>Preprocessing handles includes, macros and conditional compilation. Translation checks the resulting translation unit and generates code; assembly produces object code in a conventional native toolchain. Linking resolves symbols and combines required objects/libraries. Loading and runtime initialization happen when the executable is launched. Drivers may combine stages internally, so command names are not a universal implementation diagram.</p><p>A syntax/type error belongs to compilation. An unresolved function can compile successfully but fail at link. Runtime failure is a third boundary. Preserve the exact command and first relevant diagnostic before changing unrelated flags.</p><h3>Headers and definitions</h3><p>A header is text included into translation units; pragma once is widely supported but not a standard language directive. Portable include guards are another option. Ordinary non-inline external definitions placed in a header can violate the one-definition rule across units. inline definitions and templates have distinct multiple-definition requirements; inline does not simply mean the optimizer must inline calls.</p><h3>Libraries, ABI and targets</h3><p>A static library archives object files; a shared library participates in dynamic linking under the target platform\u2019s rules. Symbol names alone do not guarantee compatible calling conventions, data layout or C++ standard-library ABI. extern \"C\" controls language linkage but does not make arbitrary C++ types into a portable C interface.</p><p>Cross compilation changes the target architecture, sysroot and dependency set. A host object cannot be linked into an incompatible target binary just by renaming it. ELF is common on Linux; macOS uses Mach-O and Windows commonly uses PE/COFF. This native exercise does not claim board execution or cross-platform ABI validation.</p><p>Run python3 native/build/check.py with a native C++ compiler available. Practice: remove the header declaration to trigger a compile failure; omit score.o to trigger link failure; change a declaration parameter type without matching the definition and explain the resulting symbol mismatch.</p>",
    "quiz": {
      "q": "Does a successful -c build prove every called function is defined?",
      "options": [
        "Yes",
        "No"
      ],
      "answer": 1,
      "why": "Definitions may be supplied later by other objects or libraries at link time."
    },
    "cards": [
      [
        "Declare",
        "The caller sees a type-checked interface."
      ],
      [
        "Compile",
        "Each source becomes a separate object file."
      ],
      [
        "Omit definition",
        "main.o alone lacks the required implementation."
      ],
      [
        "Repair",
        "Link both objects and run assertions."
      ]
    ],
    "sources": [],
    "scenarios": [
      {
        "id": "build-boundary",
        "title": "Compilation checks a unit; linking joins definitions",
        "file": "build_boundary.cpp",
        "code": "#include <cassert>\n#include <iostream>\nint clamp_score(int value); // Declaration: calls can be checked before definition.\nint main(){assert(clamp_score(-1)==0);assert(clamp_score(120)==100);std::cout<<clamp_score(80)<<'\\n';}\nint clamp_score(int value){return value<0?0:(value>100?100:value);}\n",
        "output": "80\n",
        "note": "Explanation includes clearly labelled native-only steps where applicable; the browser runs only the displayed single-file source.",
        "steps": [
          {
            "label": "Declare",
            "detail": "The caller sees a type-checked interface."
          },
          {
            "label": "Compile",
            "detail": "Each source becomes a separate object file."
          },
          {
            "label": "Omit definition",
            "detail": "main.o alone lacks the required implementation."
          },
          {
            "label": "Repair",
            "detail": "Link both objects and run assertions."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "int clamp_score(int)"
              }
            ]
          },
          {
            "expression": "Compile",
            "objects": [
              {
                "name": "State",
                "detail": "main.o;score.o"
              }
            ]
          },
          {
            "expression": "Omit definition",
            "objects": [
              {
                "name": "State",
                "detail": "expected link failure"
              }
            ]
          },
          {
            "expression": "Repair",
            "objects": [
              {
                "name": "State",
                "detail": "successful executable"
              }
            ]
          }
        ]
      }
    ]
  }
]);
