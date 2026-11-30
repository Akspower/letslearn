window.STUDIO_DATA.lessons.push(...[
  {
    "id": "function-choices",
    "number": "25",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-07",
    "title": "Which function wins—and what does the callback keep?",
    "subtitle": "Separate overload selection from value, reference and move captures.",
    "time": "30 min",
    "tag": "C++ · Functions & callbacks",
    "keywords": "overload resolution promotion conversion default arguments lambda capture mutable closure unique_ptr callback",
    "file": "function_choices.cpp",
    "code": "#include <iostream>\n#include <memory>\n#include <utility>\nvoid choose(int){std::cout<<\"int\\n\";}\nvoid choose(double){std::cout<<\"double\\n\";}\nvoid choose(const char*){std::cout<<\"text\\n\";}\nvoid repeat(int value,int times=2){std::cout<<\"repeat \"<<value<<\" times \"<<times<<'\\n';}\nint main(){\n    short small=3;float fraction=2.5f;\n    choose(small);choose(fraction);choose(\"frame\");repeat(7);\n    int threshold=5;\n    auto snapshot=[threshold](){return threshold;};\n    auto live=[&threshold](){return threshold;};\n    threshold=9;\n    std::cout<<\"snapshot \"<<snapshot()<<\" live \"<<live()<<'\\n';\n    auto counter=[n=0]() mutable {return ++n;};\n    std::cout<<\"counter \"<<counter()<<'\\n';\n    std::cout<<\"counter \"<<counter()<<'\\n';\n    auto resource=std::make_unique<int>(42);\n    auto task=[owner=std::move(resource)](){return *owner;};\n    std::cout<<\"source empty \"<<(!resource)<<\" task \"<<task()<<'\\n';\n}\n",
    "scenarios": [
      {
        "id": "function_choices",
        "title": "Promotions and capture ownership",
        "file": "function_choices.cpp",
        "code": "#include <iostream>\n#include <memory>\n#include <utility>\nvoid choose(int){std::cout<<\"int\\n\";}\nvoid choose(double){std::cout<<\"double\\n\";}\nvoid choose(const char*){std::cout<<\"text\\n\";}\nvoid repeat(int value,int times=2){std::cout<<\"repeat \"<<value<<\" times \"<<times<<'\\n';}\nint main(){\n    short small=3;float fraction=2.5f;\n    choose(small);choose(fraction);choose(\"frame\");repeat(7);\n    int threshold=5;\n    auto snapshot=[threshold](){return threshold;};\n    auto live=[&threshold](){return threshold;};\n    threshold=9;\n    std::cout<<\"snapshot \"<<snapshot()<<\" live \"<<live()<<'\\n';\n    auto counter=[n=0]() mutable {return ++n;};\n    std::cout<<\"counter \"<<counter()<<'\\n';\n    std::cout<<\"counter \"<<counter()<<'\\n';\n    auto resource=std::make_unique<int>(42);\n    auto task=[owner=std::move(resource)](){return *owner;};\n    std::cout<<\"source empty \"<<(!resource)<<\" task \"<<task()<<'\\n';\n}\n",
        "output": "int\ndouble\ntext\nrepeat 7 times 2\nsnapshot 5 live 9\ncounter 1\ncounter 2\nsource empty 1 task 42\n",
        "note": "Trace for this exact source; edited source executes independently.",
        "steps": [
          {
            "label": "Promote short",
            "detail": "short promotes to int, beating conversion to double."
          },
          {
            "label": "Promote float",
            "detail": "float promotes to double, beating conversion to int."
          },
          {
            "label": "Use a default",
            "detail": "The visible declaration supplies times=2."
          },
          {
            "label": "Compare captures",
            "detail": "The value capture reads 5; the reference capture observes 9."
          },
          {
            "label": "Update closure state",
            "detail": "The mutable closure increments its own captured counter."
          },
          {
            "label": "Transfer ownership",
            "detail": "Init-capture moves unique ownership into task; resource becomes empty."
          }
        ],
        "frames": [
          {
            "expression": "Promote short",
            "objects": [
              {
                "name": "Call rule",
                "detail": "short promotes to int, beating conversion to double."
              }
            ]
          },
          {
            "expression": "Promote float",
            "objects": [
              {
                "name": "Call rule",
                "detail": "float promotes to double, beating conversion to int."
              }
            ]
          },
          {
            "expression": "Use a default",
            "objects": [
              {
                "name": "Call rule",
                "detail": "The visible declaration supplies times=2."
              }
            ]
          },
          {
            "expression": "Compare captures",
            "objects": [
              {
                "name": "Call rule",
                "detail": "The value capture reads 5; the reference capture observes 9."
              }
            ]
          },
          {
            "expression": "Update closure state",
            "objects": [
              {
                "name": "Call rule",
                "detail": "The mutable closure increments its own captured counter."
              }
            ]
          },
          {
            "expression": "Transfer ownership",
            "objects": [
              {
                "name": "Call rule",
                "detail": "Init-capture moves unique ownership into task; resource becomes empty."
              }
            ]
          }
        ]
      }
    ],
    "quick": "<h2>Two questions at a call site</h2><p>First: which callable is selected? Second: what objects must remain alive while it runs? Overload resolution ranks viable candidates. A lambda is a closure object whose captures determine its stored state. Think of a callback as a packed bag: copying a value packs a snapshot; capturing a reference packs a route to someone else’s object, not ownership of it.</p>",
    "understand": "<h2>Read the argument types first</h2><p>A short promotes to int, so choose(int) beats conversion to double. A float promotes to double, so choose(double) wins. The string literal can decay to const char*, selecting the text overload. Return type alone cannot distinguish ordinary overloaded functions.</p><h3>Candidate, viable, best</h3><p>Lookup finds candidates. Argument counts, bindings and conversions determine viability. Ranking selects a unique best candidate or reports ambiguity. Exact matches generally beat promotions, which beat other standard conversions; user-defined conversions and template ordering introduce additional rules. This is a reasoning sequence, not a complete substitute for the language rules.</p><h3>Defaults supply missing arguments</h3><p>repeat(7) uses the visible default value 2. Defaults are not part of the function type. Adding another repeat(int) overload would make this one-argument call ambiguous because both candidates can accept it. A function pointer does not carry the declaration’s default arguments.</p><h3>Snapshot versus live reference</h3><p>snapshot captures threshold by value when the lambda is created, preserving 5. live captures by reference and reads 9 after the assignment. Neither capture delays evaluation of the capture itself. A reference capture must not outlive its referent.</p><h3>Mutable changes the closure’s copy</h3><p>The counter owns an int initialized to zero. mutable allows its call operator to modify that captured state, producing 1 then 2. Copying the closure copies its current counter state; the resulting objects then evolve independently.</p><h3>Move capture owns the resource</h3><p>The task capture moves a unique_ptr into the closure, leaving resource empty. Calling the task reads 42 while its owned allocation exists. The closure is move-only because its captured unique_ptr is move-only. It is not valid to assume every lambda can be stored in C++17 std::function, whose target must be copy-constructible.</p>",
    "deep": "<h2>Ambiguity is a compile-time result</h2><p>With f(long) and f(double), an int argument can be ambiguous: both require conversion rather than one being a promotion. A deleted best overload still participates in selection; deletion causes an error after it is selected. Do not guess a numeric output for an ill-formed call.</p><h3>Const and reference bindings</h3><p>A mutable lvalue, const lvalue and temporary can select different reference overloads. Top-level const on a by-value parameter does not create a distinct overload. An rvalue-reference variable’s name is an lvalue expression. Refer back to the value-category lab before applying conversion rankings.</p><h3>Capturing this</h3><p>[this] retains a pointer, not ownership of the enclosing object. [=] inside a member function does not automatically copy every member into the closure; implicit this capture has its own rules. C++17 [*this] captures a copy of the enclosing object, but copied pointer members can still refer to external storage. A copied view is not a copied image.</p><h3>Escaping callbacks</h3><p>Never return a lambda capturing a local variable by reference and then invoke it after that local dies. Capturing a shared_ptr by value can extend lifetime, but a callback stored by its own object can form a shared ownership cycle. A weak capture with lock can express optional observation; the caller must handle expiration.</p><h3>Generic and captureless lambdas</h3><p>A generic lambda uses auto parameters and a templated call operator; its conversions depend on instantiation. A captureless lambda can convert to a suitable function pointer. Capturing lambdas cannot generally do so because an ordinary function pointer has nowhere to store their capture state. Closure layout and size are implementation details.</p><h3>Practice</h3><p>Change short to long and predict whether choose remains unambiguous. Copy counter after its first call and compare the copies. Move task into a second closure variable and use only the new owner. Do not invoke its moved-from unique_ptr without checking. Study lookup, user-defined conversion ranking and compile-failure cases alongside the examples below.</p>",
    "quiz": {
      "q": "threshold was 5 at capture time and is now 9. What do [threshold] and [&threshold] read?",
      "options": [
        "5 and 9",
        "9 and 9",
        "5 and 5"
      ],
      "answer": 0,
      "why": "Value capture retains a snapshot; reference capture accesses the still-live original."
    },
    "cards": [
      [
        "Promotion versus conversion?",
        "A promotion can outrank another standard conversion; inspect the actual source and target types."
      ],
      [
        "Does a default argument change function type?",
        "No. It supplies omitted arguments through visible declarations."
      ],
      [
        "Does a reference capture extend lifetime?",
        "No. Its referent must remain alive."
      ],
      [
        "What does mutable modify?",
        "It permits modification of the closure’s value-captured state."
      ],
      [
        "Does moving unique_ptr into a lambda preserve copyability?",
        "No. The resulting closure has a move-only member."
      ]
    ],
    "prerequisites": [
      "value-categories",
      "ownership-handles"
    ],
    "sources": [
      [
        "C++ working draft: overload resolution",
        "https://eel.is/c++draft/over.match"
      ],
      [
        "C++ working draft: lambda capture",
        "https://eel.is/c++draft/expr.prim.lambda.capture"
      ]
    ]
  }
]);
