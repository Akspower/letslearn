window.STUDIO_DATA.lessons.push(...[
  {
    "id": "sensor-bits",
    "number": "38",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-02",
    "title": "Decode bits without guessing signedness",
    "subtitle": "Separate language guarantees from convenient assumptions.",
    "time": "30 min",
    "tag": "C++ \u00b7 Language fundamentals",
    "keywords": "Decode bits without guessing signedness types bits constexpr signedness deduction initialization",
    "file": "sensor_bits.cpp",
    "code": "#include <cassert>\n#include <cstdint>\n#include <iostream>\nint signed12(std::uint16_t word){\n    const unsigned raw=word&0x0fffu;\n    return (raw&0x0800u)?static_cast<int>(raw)-4096:static_cast<int>(raw);\n}\nint main(){\n    const std::uint8_t low=0x9c, high=0x0f;\n    const auto word=static_cast<std::uint16_t>(unsigned(low)|(unsigned(high)<<8));\n    std::cout<<\"raw \"<<(word&0xfffu)<<\" signed \"<<signed12(word)<<'\\n';\n    for(int value=-2048;value<=2047;++value){\n        unsigned encoded=value<0?unsigned(value+4096):unsigned(value);\n        assert(signed12(static_cast<std::uint16_t>(encoded))==value);\n        assert(signed12(static_cast<std::uint16_t>(encoded|0xf000u))==value);\n    }\n    std::cout<<\"checked 4096 signed fields\\n\";\n}\n",
    "prerequisites": [
      "value-categories"
    ],
    "quick": "<p><strong>Bit fields are a protocol. Extract unsigned bits first, then interpret their signed meaning under the documented encoding.</strong></p>",
    "understand": "<p>Think of a packed suitcase: the mask selects one compartment; interpretation tells you what its contents mean. A bit pattern does not declare its own byte order or signed encoding.</p><h3>Decode the example</h3><p>The bytes 0x9c then 0x0f form a little-endian word: low | (high &lt;&lt; 8). Masking 0x0fff extracts a 12-bit field, giving 3996. Bit 11 is the two\u2019s-complement sign bit. When set, subtract 4096 to obtain -100.</p><p>This subtraction happens in int, whose range covers the complete 12-bit signed field. It avoids relying on a narrowing conversion from an out-of-range unsigned value to a signed type.</p>",
    "deep": "<h3>Promotions before operations</h3><p>Small integer operands can promote to int. The example explicitly converts bytes to unsigned before shifting. A shift count must be less than the width of the promoted left operand. Signed overflow is undefined in C++17/20; unsigned arithmetic wraps modulo its type\u2019s range but can still be a logic bug. A cast after a bad operation cannot repair it.</p><p>Mask upper status bits before sign interpretation. Do not reinterpret_cast a byte buffer to a uint16_t pointer and assume alignment, object lifetime and host endianness are suitable. The explicit byte assembly is independent of host byte order.</p><h3>Physical units are another step</h3><p>A signed raw value may require scale and offset from the sensor specification. -100 raw units is not automatically -100 degrees. Verify encoding, width, byte order, valid range, reserved values and calibration before applying physical units. This synthetic example is not a specific sensor register map.</p><h3>Verification</h3><p>Every signed 12-bit value (-2048..2047) is encoded and decoded, both with zero and set upper status bits. Practice: change to a 10-bit field by deriving mask, sign bit and modulus together. Add explicit tests for zero, maximum positive and minimum negative. Never shift a negative signed value as a shortcut for sign extension.</p>",
    "quiz": {
      "q": "Does unsigned wrap prove an operation is correct?",
      "options": [
        "Yes",
        "No"
      ],
      "answer": 1,
      "why": "Defined modular arithmetic can still violate your bounds or physical-value contract."
    },
    "cards": [
      [
        "Assemble",
        "Combine two bytes with explicit unsigned operations."
      ],
      [
        "Mask",
        "Retain only 12 data bits."
      ],
      [
        "Interpret",
        "Sign bit is set; subtract 4096."
      ],
      [
        "Validate",
        "Round-trip every representable 12-bit value."
      ]
    ],
    "sources": [],
    "scenarios": [
      {
        "id": "sensor-bits",
        "title": "Decode bits without guessing signedness",
        "file": "sensor_bits.cpp",
        "code": "#include <cassert>\n#include <cstdint>\n#include <iostream>\nint signed12(std::uint16_t word){\n    const unsigned raw=word&0x0fffu;\n    return (raw&0x0800u)?static_cast<int>(raw)-4096:static_cast<int>(raw);\n}\nint main(){\n    const std::uint8_t low=0x9c, high=0x0f;\n    const auto word=static_cast<std::uint16_t>(unsigned(low)|(unsigned(high)<<8));\n    std::cout<<\"raw \"<<(word&0xfffu)<<\" signed \"<<signed12(word)<<'\\n';\n    for(int value=-2048;value<=2047;++value){\n        unsigned encoded=value<0?unsigned(value+4096):unsigned(value);\n        assert(signed12(static_cast<std::uint16_t>(encoded))==value);\n        assert(signed12(static_cast<std::uint16_t>(encoded|0xf000u))==value);\n    }\n    std::cout<<\"checked 4096 signed fields\\n\";\n}\n",
        "output": "raw 3996 signed -100\nchecked 4096 signed fields\n",
        "note": "Fixed-source explanation; edited programs run independently. Keep assertions enabled for the tests.",
        "steps": [
          {
            "label": "Assemble",
            "detail": "Combine two bytes with explicit unsigned operations."
          },
          {
            "label": "Mask",
            "detail": "Retain only 12 data bits."
          },
          {
            "label": "Interpret",
            "detail": "Sign bit is set; subtract 4096."
          },
          {
            "label": "Validate",
            "detail": "Round-trip every representable 12-bit value."
          }
        ],
        "frames": [
          {
            "expression": "Assemble",
            "objects": [
              {
                "name": "State",
                "detail": "0x0f9c"
              }
            ]
          },
          {
            "expression": "Mask",
            "objects": [
              {
                "name": "State",
                "detail": "3996"
              }
            ]
          },
          {
            "expression": "Interpret",
            "objects": [
              {
                "name": "State",
                "detail": "-100"
              }
            ]
          },
          {
            "expression": "Validate",
            "objects": [
              {
                "name": "State",
                "detail": "4096 values"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "initialization-types",
    "number": "39",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-03",
    "title": "Initialization syntax can select a different operation",
    "subtitle": "Separate language guarantees from convenient assumptions.",
    "time": "30 min",
    "tag": "C++ \u00b7 Language fundamentals",
    "keywords": "Initialization syntax can select a different operation types bits constexpr signedness deduction initialization",
    "file": "initialization_types.cpp",
    "code": "#include <cassert>\n#include <initializer_list>\n#include <iostream>\n#include <type_traits>\n#include <vector>\nint main(){\n    int source=7;const int fixed=8;\n    auto copy=fixed;auto& alias=source;decltype(auto) same=(source);\n    static_assert(std::is_same_v<decltype(copy),int>);\n    static_assert(std::is_same_v<decltype(alias),int&>);\n    static_assert(std::is_same_v<decltype(same),int&>);\n    same=9;assert(source==9);std::cout<<\"source \"<<source<<\" copy \"<<copy<<'\\n';\n    std::vector<int> count(3,7), values{3,7};\n    std::cout<<\"paren size \"<<count.size()<<\" brace size \"<<values.size()<<'\\n';\n    auto one{1};auto list={1};\n    static_assert(std::is_same_v<decltype(one),int>);\n    static_assert(std::is_same_v<decltype(list),std::initializer_list<int>>);\n    int zero{};assert(zero==0);std::cout<<\"zero \"<<zero<<'\\n';\n}\n",
    "prerequisites": [
      "value-categories"
    ],
    "quick": "<p><strong>Distinguish copying a value, binding an alias and selecting a constructor. Braces prevent certain narrowing conversions, but are not interchangeable with parentheses.</strong></p>",
    "understand": "<p>Analogy: copying a label creates another label; attaching an alias gives another way to reach the same item. C++ deduction decides which operation you actually requested.</p><h3>Read each declaration</h3><p>auto copy=fixed deduces int and copies 8, dropping top-level const. auto&amp; alias=source binds an int reference. decltype(auto) same=(source) uses decltype\u2019s expression rule, yielding int&amp;. Assigning same changes source to 9.</p><p>vector&lt;int&gt; count(3,7) selects the count/value constructor: three sevens. vector&lt;int&gt; values{3,7} selects the initializer-list constructor: two values, 3 and 7. A style-only rewrite between these forms changes behavior.</p>",
    "deep": "<h3>Zero and narrowing</h3><p>int zero{} value-initializes to zero. An ordinary automatic int declared without an initializer is not automatically zero; reading its indeterminate value is not an output-prediction exercise. List initialization rejects narrowing such as int{3.5}; an explicit conversion must be a deliberate policy, not a way to silence all diagnostics.</p><p>In C++17/20, auto one{1} is int while auto list={1} is initializer_list&lt;int&gt;. auto does not mean dynamically typed. The type is selected at compile time. decltype(source) follows the special unparenthesized-name rule; decltype((source)) instead yields int&amp; for this lvalue.</p><h3>Lifetime and interfaces</h3><p>Deduction does not prove ownership. A copied pointer or string_view still borrows the same storage. decltype(auto) can accidentally return a reference when parentheses are added around a local variable in a return expression. Returning that reference would dangle. Prefer a clear return-value policy rather than choosing syntax solely to avoid copies.</p><p>Practice: make same use decltype(auto) same=source and predict whether assignment still changes source. Compare const auto&amp; and auto&amp; on mutable and const inputs. Type assertions verify the displayed declarations; the native rejection tests separately check narrowing.</p>",
    "quiz": {
      "q": "What is vector<int>{3,7}?",
      "options": [
        "Three copies of seven",
        "Two elements: 3 and 7"
      ],
      "answer": 1,
      "why": "The initializer-list constructor is selected."
    },
    "cards": [
      [
        "Copy",
        "Top-level const is not retained by by-value auto."
      ],
      [
        "Alias",
        "Parenthesized source is an lvalue for decltype."
      ],
      [
        "Construct vectors",
        "Parentheses and braces select distinct constructors."
      ],
      [
        "Initialize scalar",
        "Empty braces establish a zero value."
      ]
    ],
    "sources": [
      [
        "C++ working draft: list initialization",
        "https://eel.is/c++draft/dcl.init.list"
      ]
    ],
    "scenarios": [
      {
        "id": "initialization-types",
        "title": "Initialization syntax can select a different operation",
        "file": "initialization_types.cpp",
        "code": "#include <cassert>\n#include <initializer_list>\n#include <iostream>\n#include <type_traits>\n#include <vector>\nint main(){\n    int source=7;const int fixed=8;\n    auto copy=fixed;auto& alias=source;decltype(auto) same=(source);\n    static_assert(std::is_same_v<decltype(copy),int>);\n    static_assert(std::is_same_v<decltype(alias),int&>);\n    static_assert(std::is_same_v<decltype(same),int&>);\n    same=9;assert(source==9);std::cout<<\"source \"<<source<<\" copy \"<<copy<<'\\n';\n    std::vector<int> count(3,7), values{3,7};\n    std::cout<<\"paren size \"<<count.size()<<\" brace size \"<<values.size()<<'\\n';\n    auto one{1};auto list={1};\n    static_assert(std::is_same_v<decltype(one),int>);\n    static_assert(std::is_same_v<decltype(list),std::initializer_list<int>>);\n    int zero{};assert(zero==0);std::cout<<\"zero \"<<zero<<'\\n';\n}\n",
        "output": "source 9 copy 8\nparen size 3 brace size 2\nzero 0\n",
        "note": "Fixed-source explanation; edited programs run independently. Keep assertions enabled for the tests.",
        "steps": [
          {
            "label": "Copy",
            "detail": "Top-level const is not retained by by-value auto."
          },
          {
            "label": "Alias",
            "detail": "Parenthesized source is an lvalue for decltype."
          },
          {
            "label": "Construct vectors",
            "detail": "Parentheses and braces select distinct constructors."
          },
          {
            "label": "Initialize scalar",
            "detail": "Empty braces establish a zero value."
          }
        ],
        "frames": [
          {
            "expression": "Copy",
            "objects": [
              {
                "name": "State",
                "detail": "copy: int = 8"
              }
            ]
          },
          {
            "expression": "Alias",
            "objects": [
              {
                "name": "State",
                "detail": "same: int&"
              }
            ]
          },
          {
            "expression": "Construct vectors",
            "objects": [
              {
                "name": "State",
                "detail": "sizes 3 and 2"
              }
            ]
          },
          {
            "expression": "Initialize scalar",
            "objects": [
              {
                "name": "State",
                "detail": "zero=0"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "constexpr-traits",
    "number": "40",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-17",
    "title": "Compile-time capability is not a runtime promise",
    "subtitle": "Separate language guarantees from convenient assumptions.",
    "time": "30 min",
    "tag": "C++ \u00b7 Language fundamentals",
    "keywords": "Compile-time capability is not a runtime promise types bits constexpr signedness deduction initialization",
    "file": "constexpr_traits.cpp",
    "code": "#include <cassert>\n#include <iostream>\n#include <type_traits>\nconstexpr unsigned square(unsigned n){return n*n;}\ntemplate<class T> constexpr bool integer_value(T value){\n    if constexpr(std::is_integral_v<T>) return value==0;\n    else return false;\n}\n#if __cplusplus >= 202002L\nconsteval unsigned fixed_width(){return 4;}\nstatic_assert(fixed_width()==4);\n#endif\nint main(){\n    static_assert(square(7)==49);\n    static_assert(integer_value(0));\n    static_assert(!integer_value(\"camera\"));\n    unsigned n=3;unsigned runtime=square(n);assert(runtime==9);\n    std::cout<<\"constant \"<<square(7)<<\" runtime \"<<runtime<<'\\n';\n    std::cout<<\"zero \"<<integer_value(0)<<\" text \"<<integer_value(\"camera\")<<'\\n';\n}\n",
    "prerequisites": [
      "value-categories"
    ],
    "quick": "<p><strong>constexpr allows eligible constant evaluation; it does not force every call to happen at compile time. if constexpr selects a template branch based on a compile-time condition.</strong></p>",
    "understand": "<p>Analogy: a recipe can be prepared in advance when all ingredients are known. That does not mean every later order was prepared in advance.</p><h3>Two evaluation contexts</h3><p>static_assert(square(7)==49) requires constant evaluation. square(n) with the ordinary local n remains a valid runtime-context call. The optimizer may fold it, but that is not a language guarantee of constant evaluation.</p><p>integer_value uses is_integral_v to choose a branch. For integer types it compares with zero. For a pointer instantiated from a string literal it returns false. The discarded dependent branch does not impose its instantiated operations on that specialization.</p>",
    "deep": "<h3>Traits, branches and constraints differ</h3><p>A trait describes a compile-time property. if constexpr chooses a body branch; it does not by itself remove the function from overload resolution. A C++20 requires clause constrains participation. SFINAE concerns substitution failures in the relevant immediate context; an arbitrary error deep inside a body is not automatically a quiet overload rejection.</p><p>A discarded branch must still be syntactically valid. if constexpr is not a preprocessor directive and cannot hide every invalid nondependent declaration. Keep the distinction between parsing, template substitution and instantiation explicit.</p><h3>constexpr, const and consteval</h3><p>const prevents mutation through that object\u2019s interface but does not always make its initializer a constant expression. constexpr variables require constant-expression initialization. C++20 consteval marks an immediate function whose potentially evaluated calls must satisfy constant-expression requirements. The supplied C++20 branch checks a small immediate function; the C++17 build excludes that declaration.</p><p>Unsigned square can wrap for large inputs. Being constexpr does not make an algorithm overflow-safe. static_assert tests a particular claim, not all possible inputs. Constant evaluation also does not remove the need to measure runtime behavior in a real application.</p><p>Practice: call a constexpr function with input read at runtime. Try a consteval function with that same runtime argument in C++20 and inspect the diagnostic. This lesson introduces traits and compile-time contexts; full concepts, constraint ordering and SFINAE exercises remain separate coverage work.</p>",
    "quiz": {
      "q": "Does constexpr force every function call to run at compile time?",
      "options": [
        "Yes",
        "No"
      ],
      "answer": 1,
      "why": "The evaluation context and arguments determine whether constant evaluation is required."
    },
    "cards": [
      [
        "Require a constant",
        "static_assert needs compile-time evaluation."
      ],
      [
        "Runtime context",
        "A constexpr function can accept runtime values."
      ],
      [
        "Integral branch",
        "The trait is true for int."
      ],
      [
        "Pointer branch",
        "The trait is false for the string-literal pointer."
      ]
    ],
    "sources": [
      [
        "C++ working draft: constexpr",
        "https://eel.is/c++draft/dcl.constexpr"
      ]
    ],
    "scenarios": [
      {
        "id": "constexpr-traits",
        "title": "Compile-time capability is not a runtime promise",
        "file": "constexpr_traits.cpp",
        "code": "#include <cassert>\n#include <iostream>\n#include <type_traits>\nconstexpr unsigned square(unsigned n){return n*n;}\ntemplate<class T> constexpr bool integer_value(T value){\n    if constexpr(std::is_integral_v<T>) return value==0;\n    else return false;\n}\n#if __cplusplus >= 202002L\nconsteval unsigned fixed_width(){return 4;}\nstatic_assert(fixed_width()==4);\n#endif\nint main(){\n    static_assert(square(7)==49);\n    static_assert(integer_value(0));\n    static_assert(!integer_value(\"camera\"));\n    unsigned n=3;unsigned runtime=square(n);assert(runtime==9);\n    std::cout<<\"constant \"<<square(7)<<\" runtime \"<<runtime<<'\\n';\n    std::cout<<\"zero \"<<integer_value(0)<<\" text \"<<integer_value(\"camera\")<<'\\n';\n}\n",
        "output": "constant 49 runtime 9\nzero 1 text 0\n",
        "note": "Fixed-source explanation; edited programs run independently. Keep assertions enabled for the tests.",
        "steps": [
          {
            "label": "Require a constant",
            "detail": "static_assert needs compile-time evaluation."
          },
          {
            "label": "Runtime context",
            "detail": "A constexpr function can accept runtime values."
          },
          {
            "label": "Integral branch",
            "detail": "The trait is true for int."
          },
          {
            "label": "Pointer branch",
            "detail": "The trait is false for the string-literal pointer."
          }
        ],
        "frames": [
          {
            "expression": "Require a constant",
            "objects": [
              {
                "name": "State",
                "detail": "square(7)=49"
              }
            ]
          },
          {
            "expression": "Runtime context",
            "objects": [
              {
                "name": "State",
                "detail": "square(3)=9"
              }
            ]
          },
          {
            "expression": "Integral branch",
            "objects": [
              {
                "name": "State",
                "detail": "zero=true"
              }
            ]
          },
          {
            "expression": "Pointer branch",
            "objects": [
              {
                "name": "State",
                "detail": "text=false"
              }
            ]
          }
        ]
      }
    ]
  }
]);
