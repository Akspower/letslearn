window.STUDIO_DATA.lessons.push(...[
  {
    "id": "multiple-inheritance",
    "number": "50",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-14",
    "title": "One complete object can expose several base interfaces",
    "subtitle": "Close a documented coverage gap with a concrete executable and its limits.",
    "time": "35 min",
    "tag": "C++ \u00b7 Review and object model",
    "keywords": "One complete object can expose several base interfaces multiple inheritance RTTI cast ABI debugger regression pitch",
    "file": "multiple_inheritance.cpp",
    "code": "#include <cassert>\n#include <iostream>\nstruct Device {int id=7;virtual ~Device()=default;};\nstruct Camera:virtual Device {virtual const char* name()const{return \"camera\";}};\nstruct Clock:virtual Device {int ticks=10;};\nstruct Rig:Camera,Clock {const char* name()const override{return \"rig\";}};\nint main(){Rig rig;Camera* camera=&rig;Clock* clock=dynamic_cast<Clock*>(camera);\n    assert(clock==static_cast<Clock*>(&rig));\n    Device* via_camera=camera;Device* via_clock=clock;\n    assert(via_camera==via_clock);\n    std::cout<<camera->name()<<\" shared base \"<<(via_camera==via_clock)<<'\\n';\n    Camera standalone;assert(dynamic_cast<Clock*>(&standalone)==nullptr);\n    std::cout<<\"failed pointer cast is null\\n\";\n}\n",
    "prerequisites": [
      "construction"
    ],
    "quick": "<p><strong>Virtual inheritance shares a base subobject; virtual functions select overrides. These are different mechanisms. A base pointer can require adjustment and need not equal the complete-object address.</strong></p>",
    "understand": "<p>Analogy: a single device exposes camera and clock interfaces, both referring to one device identity. The analogy does not prescribe physical memory layout.</p><h3>The diamond</h3><p>Camera and Clock virtually inherit Device. Rig inherits both, so the Rig contains one shared virtual Device base. Converting through either interface reaches that same Device subobject. Without virtual inheritance, those two paths would normally lead to two distinct Device subobjects, and a direct conversion from Rig to Device would be ambiguous.</p><p>Camera has a virtual name operation. Calling through Camera* selects Rig::name. dynamic_cast can cross from the Camera interface to the Clock interface because the live complete object is a Rig with the required public unambiguous base. A standalone Camera has no Clock interface, so that pointer cast returns null.</p>",
    "deep": "<h3>Casts have different contracts</h3><p>Implicit public upcasts express an established inheritance relationship. static_cast performs permitted compile-time conversions; a downcast does not check that the actual object has the required derived type. dynamic_cast supplies a runtime check for the applicable polymorphic conversions. A failed pointer cast returns null; a failed reference cast throws bad_cast in an exception-enabled environment. This browser example uses only pointer failure.</p><p>const_cast changes cv qualification but does not permit modifying an actually const object. reinterpret_cast is not a substitute for navigating a class hierarchy: it does not perform the required semantic base adjustment or establish a suitable live object. C-style casts can hide which rule was used; prefer an explicit operation with a documented reason.</p><h3>Construction and layout</h3><p>The most-derived constructor initializes virtual bases. Direct nonvirtual bases then follow base-list declaration order, followed by members and the body. Intermediate virtual-base initializers are ignored when that intermediate class is not the most-derived object. A shared virtual base does not remove unrelated name ambiguities or guarantee a unique final overrider when several paths override the same virtual function.</p><p>Typical ABIs use vtables, adjustment thunks and metadata to locate subobjects, but the language does not mandate one vptr, fixed offsets or fixed object size. Observe compiler layout only with target and build settings recorded. Never subtract unrelated subobject pointers as if they formed one array. RTTI support can be disabled by build flags; do not silently assume every embedded build enables it.</p><h3>Design and verification</h3><p>The code checks a successful cross-cast, a failed pointer cast, shared virtual-base identity and dynamic dispatch in C++17/20. Prefer composition when interfaces do not represent substitutable roles. Practice: remove virtual inheritance and explain the two Device subobjects; add conflicting overrides and inspect the diagnostic rather than inventing an output. Broader ABI inspection and failure variants remain audit work.</p>",
    "quiz": {
      "q": "Does virtual inheritance mean every member function is virtual?",
      "options": [
        "Yes",
        "No"
      ],
      "answer": 1,
      "why": "Virtual inheritance controls base sharing; virtual functions control dispatch."
    },
    "cards": [
      [
        "Complete object",
        "Rig contains Camera and Clock interfaces."
      ],
      [
        "Shared base",
        "Both virtual paths reach one Device."
      ],
      [
        "Cross-cast",
        "RTTI finds the public Clock interface."
      ],
      [
        "Absent interface",
        "Standalone Camera has no Clock base."
      ]
    ],
    "sources": [
      [
        "C++ working draft",
        "https://eel.is/c++draft/expr.dynamic.cast"
      ]
    ],
    "scenarios": [
      {
        "id": "multiple-inheritance",
        "title": "One complete object can expose several base interfaces",
        "file": "multiple_inheritance.cpp",
        "code": "#include <cassert>\n#include <iostream>\nstruct Device {int id=7;virtual ~Device()=default;};\nstruct Camera:virtual Device {virtual const char* name()const{return \"camera\";}};\nstruct Clock:virtual Device {int ticks=10;};\nstruct Rig:Camera,Clock {const char* name()const override{return \"rig\";}};\nint main(){Rig rig;Camera* camera=&rig;Clock* clock=dynamic_cast<Clock*>(camera);\n    assert(clock==static_cast<Clock*>(&rig));\n    Device* via_camera=camera;Device* via_clock=clock;\n    assert(via_camera==via_clock);\n    std::cout<<camera->name()<<\" shared base \"<<(via_camera==via_clock)<<'\\n';\n    Camera standalone;assert(dynamic_cast<Clock*>(&standalone)==nullptr);\n    std::cout<<\"failed pointer cast is null\\n\";\n}\n",
        "output": "rig shared base 1\nfailed pointer cast is null\n",
        "note": "Fixed-source explanation; arbitrary editor changes execute independently.",
        "steps": [
          {
            "label": "Complete object",
            "detail": "Rig contains Camera and Clock interfaces."
          },
          {
            "label": "Shared base",
            "detail": "Both virtual paths reach one Device."
          },
          {
            "label": "Cross-cast",
            "detail": "RTTI finds the public Clock interface."
          },
          {
            "label": "Absent interface",
            "detail": "Standalone Camera has no Clock base."
          }
        ],
        "frames": [
          {
            "expression": "Complete object",
            "objects": [
              {
                "name": "State",
                "detail": "Rig"
              }
            ]
          },
          {
            "expression": "Shared base",
            "objects": [
              {
                "name": "State",
                "detail": "same Device*"
              }
            ]
          },
          {
            "expression": "Cross-cast",
            "objects": [
              {
                "name": "State",
                "detail": "Clock* succeeds"
              }
            ]
          },
          {
            "expression": "Absent interface",
            "objects": [
              {
                "name": "State",
                "detail": "nullptr"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "review-regression",
    "number": "51",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-30",
    "title": "Turn a plausible image bug into a small regression",
    "subtitle": "Close a documented coverage gap with a concrete executable and its limits.",
    "time": "35 min",
    "tag": "C++ \u00b7 Review and object model",
    "keywords": "Turn a plausible image bug into a small regression multiple inheritance RTTI cast ABI debugger regression pitch",
    "file": "review_regression.cpp",
    "code": "#include <cassert>\n#include <cstddef>\n#include <iostream>\n#include <optional>\nstd::optional<std::size_t> byte_offset(std::size_t allocation,std::size_t width,\n    std::size_t height,std::size_t pitch,std::size_t x,std::size_t y){\n    if(width==0||height==0||x>=width||y>=height||pitch<width)return std::nullopt;\n    if(x>=allocation)return std::nullopt;\n    if(y>(allocation-1-x)/pitch)return std::nullopt;\n    return y*pitch+x;\n}\nint main(){\n    auto fixed=byte_offset(18,4,3,6,2,1);assert(fixed&&*fixed==8);\n    std::cout<<\"wrong packed offset \"<<(1*4+2)<<\" fixed \"<<*fixed<<'\\n';\n    unsigned checks=0;\n    for(std::size_t w=1;w<=5;++w)for(std::size_t h=1;h<=4;++h)\n    for(std::size_t pad=0;pad<=3;++pad)for(std::size_t y=0;y<=h;++y)\n    for(std::size_t x=0;x<=w;++x){auto pitch=w+pad;auto got=byte_offset(h*pitch,w,h,pitch,x,y);\n        bool valid=x<w&&y<h;assert(got.has_value()==valid);if(got)assert(*got==y*pitch+x);++checks;}\n    assert(!byte_offset(1,4,3,6,2,1));assert(!byte_offset(0,1,1,1,0,0));\n    std::cout<<\"checked \"<<checks<<\" coordinates\\n\";\n}\n",
    "prerequisites": [
      "buffer-layout"
    ],
    "quick": "<p><strong>A correct address can still select the wrong pixel. Reduce the failure to a small reproducible contract, fix its cause, then test both meaning and bounds.</strong></p>",
    "understand": "<p>Analogy: delivering to the wrong apartment in the correct building is still a failure. Being inside the allocation proves less than selecting the intended pixel.</p><h3>The minimal reproduction</h3><p>For a one-byte-per-pixel image, width is four and pitch is six. At x=2,y=1 the packed-width formula gives six; the real row-stride formula gives eight. Both can be inside an eighteen-byte allocation, so a bounds sanitizer alone need not detect the semantic error.</p><p>The corrected function validates dimensions, coordinates, minimum pitch and allocation extent for the requested byte. It checks x before allocation-1-x, and verifies y \u2264 (allocation-1-x)/pitch before multiplication. Valid width makes pitch positive. Only then does it compute y*pitch+x.</p>",
    "deep": "<h3>Scope of the contract</h3><p>This function validates one selected byte, not the complete image allocation. It is deliberately specific to one-byte pixels. Multi-channel, planar, packed-bit and subsampled formats require their own indexing contract. A valid offset also says nothing about ownership, mapping, cache visibility or GPU completion.</p><h3>A repeatable debugging sequence</h3><p>Record the failing input, expected result, observed result, exact build and platform. Reduce inputs while preserving the failure. Classify whether the program is ill-formed, undefined, implementation-dependent or well-defined with the wrong semantics. Trace the relevant values before changing code. Repair the violated contract, then retain a regression that fails on the old implementation.</p><p>For a crash, use a debug build and stack trace, inspect ownership and lifetime, and apply an appropriate sanitizer. For a wrong image, log dimensions, pitch units, format, crop origin and a few known sample offsets. A sanitizer pass is evidence only for the checks that tool actually performs; it does not prove algorithmic correctness.</p><h3>Refactor without changing the promise</h3><p>Separate validation from processing where it simplifies reasoning, but preserve error behavior and data ownership. Avoid broad rewrites while isolating a bug. The test enumerates 1,120 coordinate cases over widths, heights and padding, comparing valid offsets with an independent small-domain expression. Short allocation and empty allocation are tested separately. It is bounded testing, not a proof for every size_t input; the pre-arithmetic inequalities provide the general overflow argument.</p><p>Practice: replace pitch with width and confirm the padded-row regression detects it. Add crops without changing parent pitch. Include extreme metadata in a separate boundary test and verify rejection before arithmetic. During review ask: who owns this view, which units are used, which operations can invalidate it, and what event permits reuse?</p>",
    "quiz": {
      "q": "Does an in-bounds address prove the selected pixel is correct?",
      "options": [
        "Yes",
        "No"
      ],
      "answer": 1,
      "why": "Layout semantics must also match pitch, format and coordinates."
    },
    "cards": [
      [
        "Reproduce",
        "Width and pitch differ on a later row."
      ],
      [
        "Classify",
        "Both addresses can be inside allocated memory."
      ],
      [
        "Validate",
        "Check subtraction and multiplication before computing."
      ],
      [
        "Regress",
        "Compare padded and boundary cases."
      ]
    ],
    "sources": [],
    "scenarios": [
      {
        "id": "review-regression",
        "title": "Turn a plausible image bug into a small regression",
        "file": "review_regression.cpp",
        "code": "#include <cassert>\n#include <cstddef>\n#include <iostream>\n#include <optional>\nstd::optional<std::size_t> byte_offset(std::size_t allocation,std::size_t width,\n    std::size_t height,std::size_t pitch,std::size_t x,std::size_t y){\n    if(width==0||height==0||x>=width||y>=height||pitch<width)return std::nullopt;\n    if(x>=allocation)return std::nullopt;\n    if(y>(allocation-1-x)/pitch)return std::nullopt;\n    return y*pitch+x;\n}\nint main(){\n    auto fixed=byte_offset(18,4,3,6,2,1);assert(fixed&&*fixed==8);\n    std::cout<<\"wrong packed offset \"<<(1*4+2)<<\" fixed \"<<*fixed<<'\\n';\n    unsigned checks=0;\n    for(std::size_t w=1;w<=5;++w)for(std::size_t h=1;h<=4;++h)\n    for(std::size_t pad=0;pad<=3;++pad)for(std::size_t y=0;y<=h;++y)\n    for(std::size_t x=0;x<=w;++x){auto pitch=w+pad;auto got=byte_offset(h*pitch,w,h,pitch,x,y);\n        bool valid=x<w&&y<h;assert(got.has_value()==valid);if(got)assert(*got==y*pitch+x);++checks;}\n    assert(!byte_offset(1,4,3,6,2,1));assert(!byte_offset(0,1,1,1,0,0));\n    std::cout<<\"checked \"<<checks<<\" coordinates\\n\";\n}\n",
        "output": "wrong packed offset 6 fixed 8\nchecked 1120 coordinates\n",
        "note": "Fixed-source explanation; arbitrary editor changes execute independently.",
        "steps": [
          {
            "label": "Reproduce",
            "detail": "Width and pitch differ on a later row."
          },
          {
            "label": "Classify",
            "detail": "Both addresses can be inside allocated memory."
          },
          {
            "label": "Validate",
            "detail": "Check subtraction and multiplication before computing."
          },
          {
            "label": "Regress",
            "detail": "Compare padded and boundary cases."
          }
        ],
        "frames": [
          {
            "expression": "Reproduce",
            "objects": [
              {
                "name": "State",
                "detail": "expected 8, old formula 6"
              }
            ]
          },
          {
            "expression": "Classify",
            "objects": [
              {
                "name": "State",
                "detail": "semantic bug"
              }
            ]
          },
          {
            "expression": "Validate",
            "objects": [
              {
                "name": "State",
                "detail": "optional offset"
              }
            ]
          },
          {
            "expression": "Regress",
            "objects": [
              {
                "name": "State",
                "detail": "1120 coordinates"
              }
            ]
          }
        ]
      }
    ]
  }
]);
