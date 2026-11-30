window.STUDIO_DATA.lessons.push(...[
  {
    "id": "member-construction",
    "number": "24",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-08",
    "title": "Members exist before the constructor body.",
    "subtitle": "Trace declaration order, delegation and reverse cleanup; preserve a class invariant.",
    "time": "30 min",
    "tag": "C++ · Construction",
    "keywords": "constructor member initialization declaration order delegation destructor invariant access const reference failure",
    "file": "member_construction.cpp",
    "code": "#include <iostream>\nstruct Part {\n    const char* name;\n    explicit Part(const char* n):name(n){std::cout<<\"construct \"<<name<<'\\n';}\n    ~Part(){std::cout<<\"destroy \"<<name<<'\\n';}\n};\nstruct Device {\n    Part input;\n    Part output;\n    const int width;\n    explicit Device(int w):input(\"input\"),output(\"output\"),width(w){std::cout<<\"body width \"<<width<<'\\n';}\n    Device():Device(640){std::cout<<\"delegating body\\n\";}\n    ~Device(){std::cout<<\"device body\\n\";}\n};\nint main(){Device device;}\n",
    "scenarios": [
      {
        "id": "member_construction",
        "title": "Members, delegation and reverse destruction",
        "file": "member_construction.cpp",
        "code": "#include <iostream>\nstruct Part {\n    const char* name;\n    explicit Part(const char* n):name(n){std::cout<<\"construct \"<<name<<'\\n';}\n    ~Part(){std::cout<<\"destroy \"<<name<<'\\n';}\n};\nstruct Device {\n    Part input;\n    Part output;\n    const int width;\n    explicit Device(int w):input(\"input\"),output(\"output\"),width(w){std::cout<<\"body width \"<<width<<'\\n';}\n    Device():Device(640){std::cout<<\"delegating body\\n\";}\n    ~Device(){std::cout<<\"device body\\n\";}\n};\nint main(){Device device;}\n",
        "output": "construct input\nconstruct output\nbody width 640\ndelegating body\ndevice body\ndestroy output\ndestroy input\n",
        "note": "Checked trace of this source. The exception example is native-only.",
        "steps": [
          {
            "label": "Initialize input",
            "detail": "The first declared Part constructs before the constructor body."
          },
          {
            "label": "Initialize output",
            "detail": "The next declared Part constructs; initializer-list spelling cannot override this order."
          },
          {
            "label": "Target body",
            "detail": "width is initialized to 640; the Device(int) body runs."
          },
          {
            "label": "Delegating body",
            "detail": "Device() resumes after its target constructor completes."
          },
          {
            "label": "Destructor body",
            "detail": "The Device destructor body runs while its members are still alive."
          },
          {
            "label": "Reverse cleanup",
            "detail": "output is destroyed, then input."
          }
        ],
        "frames": [
          {
            "expression": "Initialize input",
            "objects": [
              {
                "name": "Construction phase",
                "detail": "The first declared Part constructs before the constructor body."
              }
            ]
          },
          {
            "expression": "Initialize output",
            "objects": [
              {
                "name": "Construction phase",
                "detail": "The next declared Part constructs; initializer-list spelling cannot override this order."
              }
            ]
          },
          {
            "expression": "Target body",
            "objects": [
              {
                "name": "Construction phase",
                "detail": "width is initialized to 640; the Device(int) body runs."
              }
            ]
          },
          {
            "expression": "Delegating body",
            "objects": [
              {
                "name": "Construction phase",
                "detail": "Device() resumes after its target constructor completes."
              }
            ]
          },
          {
            "expression": "Destructor body",
            "objects": [
              {
                "name": "Construction phase",
                "detail": "The Device destructor body runs while its members are still alive."
              }
            ]
          },
          {
            "expression": "Reverse cleanup",
            "objects": [
              {
                "name": "Construction phase",
                "detail": "output is destroyed, then input."
              }
            ]
          }
        ]
      },
      {
        "id": "image_invariant",
        "title": "Validated RGB8 layout factory",
        "file": "image_invariant.cpp",
        "code": "#include <cassert>\n#include <cstddef>\n#include <iostream>\n#include <limits>\n#include <optional>\nclass ImageLayout {\n    std::size_t width_,height_,pitch_,extent_;\n    ImageLayout(std::size_t w,std::size_t h,std::size_t p,std::size_t e):width_(w),height_(h),pitch_(p),extent_(e){}\npublic:\n    static std::optional<ImageLayout> make(std::size_t w,std::size_t h,std::size_t pitch,std::size_t allocation){\n        constexpr auto max=std::numeric_limits<std::size_t>::max();\n        if(w==0 || h==0 || w>max/3)return std::nullopt;\n        const auto row=w*3; // RGB8 only\n        if(pitch<row)return std::nullopt;\n        if(h-1>(max-row)/pitch)return std::nullopt;\n        const auto extent=(h-1)*pitch+row;\n        if(allocation<extent)return std::nullopt;\n        return ImageLayout(w,h,pitch,extent);\n    }\n    std::size_t extent() const noexcept{return extent_;}\n    std::optional<std::size_t> offset(std::size_t x,std::size_t y) const noexcept{\n        if(x>=width_ || y>=height_)return std::nullopt;\n        return y*pitch_+x*3;\n    }\n};\nint main(){\n    const auto image=ImageLayout::make(4,3,16,44);\n    assert(image && image->extent()==44);\n    assert(image->offset(3,2).value()==41);\n    assert(!image->offset(4,2));\n    assert(!ImageLayout::make(0,3,16,44));\n    assert(!ImageLayout::make(4,3,11,44));\n    assert(!ImageLayout::make(4,3,16,43));\n    const auto max=std::numeric_limits<std::size_t>::max();\n    assert(!ImageLayout::make(max,1,max,max));\n    assert(!ImageLayout::make(1,max,3,max));\n    assert(ImageLayout::make(1,1,max,3)); // final-row padding is not accessed\n    std::cout<<\"extent \"<<image->extent()<<\" last pixel \"<<image->offset(3,2).value()<<'\\n';\n    std::cout<<\"invalid dimensions, pitch, allocation and overflow rejected\\n\";\n}\n",
        "output": "extent 44 last pixel 41\ninvalid dimensions, pitch, allocation and overflow rejected\n",
        "note": "Layout validation only: this object does not own memory or prove the lifetime of a separate buffer.",
        "steps": [
          {
            "label": "Reject empty dimensions",
            "detail": "Width and height must be positive before subtracting one from height."
          },
          {
            "label": "Check visible row",
            "detail": "Check width against max/3 before multiplying by three RGB8 bytes."
          },
          {
            "label": "Validate pitch",
            "detail": "Pitch must cover the visible row, which also guarantees a nonzero divisor."
          },
          {
            "label": "Check extent without overflow",
            "detail": "Require height−1 ≤ (max−row)/pitch before multiplying and adding."
          },
          {
            "label": "Check allocation",
            "detail": "The allocation must cover (height−1)×pitch+row, not necessarily unused final-row padding."
          },
          {
            "label": "Publish valid state",
            "detail": "Only the private constructor can build the layout; public coordinate access remains bounds checked."
          }
        ],
        "frames": [
          {
            "expression": "Reject empty dimensions",
            "objects": [
              {
                "name": "Invariant",
                "detail": "Width and height must be positive before subtracting one from height."
              }
            ]
          },
          {
            "expression": "Check visible row",
            "objects": [
              {
                "name": "Invariant",
                "detail": "Check width against max/3 before multiplying by three RGB8 bytes."
              }
            ]
          },
          {
            "expression": "Validate pitch",
            "objects": [
              {
                "name": "Invariant",
                "detail": "Pitch must cover the visible row, which also guarantees a nonzero divisor."
              }
            ]
          },
          {
            "expression": "Check extent without overflow",
            "objects": [
              {
                "name": "Invariant",
                "detail": "Require height−1 ≤ (max−row)/pitch before multiplying and adding."
              }
            ]
          },
          {
            "expression": "Check allocation",
            "objects": [
              {
                "name": "Invariant",
                "detail": "The allocation must cover (height−1)×pitch+row, not necessarily unused final-row padding."
              }
            ]
          },
          {
            "expression": "Publish valid state",
            "objects": [
              {
                "name": "Invariant",
                "detail": "Only the private constructor can build the layout; public coordinate access remains bounds checked."
              }
            ]
          }
        ]
      }
    ],
    "quick": "<h2>Construction establishes a usable object</h2><p>Think of assembling a camera rig: its parts must be installed before the final setup procedure uses them. In C++, base and member subobjects initialize before the constructor body. The analogy stops at ordering: C++ follows declaration rules, not whichever assembly order seems convenient.</p><p><strong>Rule:</strong> virtual bases, direct bases, members in declaration order, then body. Destruction reverses completed construction, with the destructor body running before member/base cleanup.</p>",
    "understand": "<h2>Trace the supplied program</h2><p>Device declares input before output, so input constructs first. width initializes to 640 before the target constructor body prints. Device() delegates to Device(int); after that target returns, the delegating body prints. At scope exit, the Device destructor body prints first, then output and input are destroyed in reverse member order.</p><h3>Initializer-list order does not choose member order</h3><p>Writing output before input in the initializer list does not change their construction order. Compilers can warn about the mismatch. If one member reads another before that other member has been initialized, moving text in the initializer list is not a repair; change declarations or remove the dependency. Do not execute an uninitialized read to predict its output.</p><h3>Initialization is not assignment</h3><p>By the time the body runs, member initialization has already happened. Assigning a string in the body may default-construct it first and then assign. A const member or reference member must be initialized appropriately; assignment cannot later bind a reference to a different object. A default member initializer supplies a value when the constructor does not provide one.</p><h3>Delegation constructs one object</h3><p>A delegating constructor names another constructor of the same class as its sole member initializer. It does not create a second Device. The target establishes the subobjects before the delegating body runs. Calling Device(640) as a statement inside a constructor body instead creates a temporary; it does not initialize this object.</p><h3>Predict and edit</h3><p>Change Device() to delegate with 1280. Swap the member declarations and update the initializer list to match; predict construction and destruction order. Add a third Part and trace where it appears. Keep initialization dependencies valid.</p>",
    "deep": "<h2>Invariants are rules all public operations preserve</h2><p>A frame descriptor might require width and height to be positive, pitch to cover a visible row and the allocation to cover the final row. Private members prevent callers from casually breaking this relationship, but private alone does not establish correctness. Validate inputs before publishing the object and preserve the relationship in every mutating operation. Our trace Device accepts an integer without validation because it demonstrates ordering, not a production image contract.</p><h3>Failure during construction</h3><p>The native example native/construction/partial_failure.cpp deliberately throws while constructing second. Its output is start first, start second, destroy first, caught. The failing Part destructor does not run because that Part never finished construction. The enclosing Device destructor does not run either. Fully constructed subobjects are cleaned up automatically. A raw resource acquired inside the failing constructor still needs an RAII owner to avoid leaking.</p><h3>Browser boundary</h3><p>The bundled compiler does not support exception execution, so the exception example is explicitly native-only. It was checked with native C++17 and C++20. Do not turn it into a prerecorded browser execution result.</p><h3>Further construction distinctions</h3><p>struct and class differ in default member and base access. Access control concerns which code may use a member; it is not an object-layout rule. explicit controls implicit conversion through constructors; it does not select member initialization order. Copy/move constructors build a new object, while assignment operates on an existing one. Defaulted/deleted special members and aggregate initialization have their own rules and are covered separately.</p><h3>Delegation failure nuance</h3><p>If the target constructor completes and the delegating constructor body subsequently throws, the object has reached a different lifetime stage: its destructor is invoked. Do not apply the simple “constructor throws, destructor never runs” slogan to every delegation case. Function-try-block handlers also have restrictions on accessing already-destroyed subobjects; use them deliberately.</p><h3>Design exercise</h3><p>Design a validated image descriptor with private dimensions and a factory that returns either a valid descriptor or an error. Specify overflow-safe extent checks, then test zero dimensions, short pitch and short allocation. The validated RGB8 scenario below implements this exercise.</p><h3>Executable invariant factory</h3><p>The validated RGB8 scenario now implements the design exercise. A private constructor prevents unchecked construction; make returns optional to distinguish failure from a valid object. For width 4, height 3, pitch 16, the accessed extent is 44 bytes: two full strides plus a final visible row of 12 bytes. The final pixel begins at 41 and uses bytes 41–43. This is not a claim that a capture API accepts a 44-byte allocation; hardware may require full padded rows or alignment.</p><p>Overflow checks happen before arithmetic. Width is checked against max/3; after pitch is known positive, height−1 is checked against (max−row)/pitch. Only then is the extent computed. The limit comes from size_t on the current target, so native and wasm32 widths may differ while the logical tests remain valid. offset checks x and y before computing an address. This descriptor validates layout numbers only, not storage ownership, mapping availability, synchronization or device-specific format rules.</p>",
    "quiz": {
      "q": "input is declared before output. Which Part is destroyed first after Device’s destructor body?",
      "options": [
        "output",
        "input",
        "Whichever is named first in the initializer list"
      ],
      "answer": 0,
      "why": "Members are destroyed in reverse construction order; declaration order placed input first."
    },
    "cards": [
      [
        "What selects member initialization order?",
        "Declaration order in the class, not initializer-list order."
      ],
      [
        "When does the constructor body run?",
        "After base and member initialization."
      ],
      [
        "Does assigning in a body initialize a reference?",
        "No. References must already be bound through initialization."
      ],
      [
        "What cleans up after partial construction fails?",
        "Destructors of fully constructed subobjects, in reverse order."
      ],
      [
        "Does delegation create another object?",
        "No. It uses another constructor to initialize the same object."
      ]
    ],
    "prerequisites": [
      "lifetime",
      "ownership-handles"
    ],
    "sources": [
      [
        "C++ working draft: initializing bases and members",
        "https://eel.is/c++draft/class.base.init"
      ],
      [
        "C++ working draft: exception cleanup",
        "https://eel.is/c++draft/except.ctor"
      ]
    ]
  }
]);
