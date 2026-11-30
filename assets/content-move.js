(function () {
  window.STUDIO_DATA.lessons.push(
    ...[
      {
        id: "value-categories",
        number: "11",
        path: 1,
        subject: "cpp",
        topic: "CPP-06",
        title: "Classify the expression first.",
        subtitle:
          "Separate object type, expression category and evaluation order before predicting what C++ will do.",
        time: "35 min",
        tag: "C++ · Expressions & sequencing",
        keywords:
          "CPP-06 lvalue xvalue prvalue glvalue rvalue evaluation order sequencing indeterminately sequenced unsequenced undefined unspecified precedence associativity decltype named rvalue reference std::move",
        file: "value_categories.cpp",
        code: '#include <iostream>\n#include <type_traits>\n#include <utility>\nstruct Frame { int id; };\nvoid inspect(Frame&) { std::cout << "mutable lvalue\\n"; }\nvoid inspect(const Frame&) { std::cout << "const view\\n"; }\nvoid inspect(Frame&&) { std::cout << "rvalue overload\\n"; }\nint main() {\n    Frame frame{7};\n    const Frame fixed{8};\n    Frame&& named = Frame{9}; // Direct local binding extends this temporary.\n    static_assert(std::is_same_v<decltype(frame), Frame>);\n    static_assert(std::is_same_v<decltype((frame)), Frame&>);\n    static_assert(std::is_same_v<decltype((std::move(frame))), Frame&&>);\n    static_assert(std::is_same_v<decltype((Frame{1})), Frame>);\n    static_assert(std::is_same_v<decltype(named), Frame&&>);\n    static_assert(std::is_same_v<decltype((named)), Frame&>);\n    std::cout << "frame: "; inspect(frame);\n    std::cout << "fixed: "; inspect(fixed);\n    std::cout << "temporary: "; inspect(Frame{10});\n    std::cout << "move(frame): "; inspect(std::move(frame));\n    std::cout << "named Frame&&: "; inspect(named);\n    std::cout << "move(named): "; inspect(std::move(named));\n    std::cout << "move(fixed): "; inspect(std::move(fixed));\n    // inspect only prints a label. It does not move a resource from anything.\n    std::cout << "ids unchanged " << frame.id << \' \' << fixed.id << \' \' << named.id << \'\\n\';\n}\n',
        scenarios: [
          {
            id: "value_categories",
            title: "Expression categories and reference overloads",
            file: "value_categories.cpp",
            code: '#include <iostream>\n#include <type_traits>\n#include <utility>\nstruct Frame { int id; };\nvoid inspect(Frame&) { std::cout << "mutable lvalue\\n"; }\nvoid inspect(const Frame&) { std::cout << "const view\\n"; }\nvoid inspect(Frame&&) { std::cout << "rvalue overload\\n"; }\nint main() {\n    Frame frame{7};\n    const Frame fixed{8};\n    Frame&& named = Frame{9}; // Direct local binding extends this temporary.\n    static_assert(std::is_same_v<decltype(frame), Frame>);\n    static_assert(std::is_same_v<decltype((frame)), Frame&>);\n    static_assert(std::is_same_v<decltype((std::move(frame))), Frame&&>);\n    static_assert(std::is_same_v<decltype((Frame{1})), Frame>);\n    static_assert(std::is_same_v<decltype(named), Frame&&>);\n    static_assert(std::is_same_v<decltype((named)), Frame&>);\n    std::cout << "frame: "; inspect(frame);\n    std::cout << "fixed: "; inspect(fixed);\n    std::cout << "temporary: "; inspect(Frame{10});\n    std::cout << "move(frame): "; inspect(std::move(frame));\n    std::cout << "named Frame&&: "; inspect(named);\n    std::cout << "move(named): "; inspect(std::move(named));\n    std::cout << "move(fixed): "; inspect(std::move(fixed));\n    // inspect only prints a label. It does not move a resource from anything.\n    std::cout << "ids unchanged " << frame.id << \' \' << fixed.id << \' \' << named.id << \'\\n\';\n}\n',
            output:
              "frame: mutable lvalue\nfixed: const view\ntemporary: rvalue overload\nmove(frame): rvalue overload\nnamed Frame&&: mutable lvalue\nmove(named): rvalue overload\nmove(fixed): const view\nids unchanged 7 8 9\n",
            steps: [
              {
                label: "Name an object",
                detail:
                  "frame is an lvalue expression. inspect(Frame&) is the best match; the function only prints a label.",
              },
              {
                label: "Produce a value",
                detail:
                  "Frame{10} is a prvalue. Binding the call parameter materializes the temporary and selects the rvalue-reference overload.",
              },
              {
                label: "Cast a named object",
                detail:
                  "std::move(frame) is an xvalue. The cast creates no Frame and transfers nothing by itself.",
              },
              {
                label: "Name an rvalue reference",
                detail:
                  "The variable named has declared type Frame&&, but using its name is an lvalue expression.",
              },
              {
                label: "Keep const",
                detail:
                  "std::move(fixed) is a const Frame xvalue. The mutable Frame&& overload is not viable; const Frame& accepts it.",
              },
              {
                label: "Observe unchanged state",
                detail:
                  "All inspect overloads only print. frame, fixed and named still contain IDs 7, 8 and 9. A category change is not a move operation.",
              },
            ],
            frames: [
              {
                expression: "inspect(frame)",
                objects: [
                  {
                    name: "frame",
                    detail: "expression: lvalue",
                  },
                  {
                    name: "overload",
                    detail: "Frame&",
                  },
                ],
              },
              {
                expression: "inspect(Frame{10})",
                objects: [
                  {
                    name: "Frame{10}",
                    detail: "expression: prvalue",
                  },
                  {
                    name: "overload",
                    detail: "Frame&&",
                  },
                ],
              },
              {
                expression: "inspect(std::move(frame))",
                objects: [
                  {
                    name: "same frame",
                    detail: "expression: xvalue",
                  },
                  {
                    name: "overload",
                    detail: "Frame&&",
                  },
                ],
              },
              {
                expression: "inspect(named)",
                objects: [
                  {
                    name: "declared type",
                    detail: "Frame&&",
                  },
                  {
                    name: "named expression",
                    detail: "lvalue → Frame& overload",
                  },
                ],
              },
              {
                expression: "inspect(std::move(fixed))",
                objects: [
                  {
                    name: "same const object",
                    detail: "const Frame · xvalue",
                  },
                  {
                    name: "overload",
                    detail: "const Frame&",
                  },
                ],
              },
              {
                expression: "No resource-moving operation",
                objects: [
                  {
                    name: "frame",
                    detail: "ID 7",
                  },
                  {
                    name: "fixed",
                    detail: "ID 8",
                  },
                  {
                    name: "named",
                    detail: "ID 9",
                  },
                ],
              },
            ],
            note: "The trace explains the supplied source. Edited code is compiled independently; it does not regenerate this diagram.",
          },
          {
            id: "sequencing_defined",
            title: "List, short-circuit, comma and assignment",
            file: "sequencing_defined.cpp",
            code: '#include <iostream>\nint main() {\n    int i = 0;\n    int values[]{i++, i++}; // Braced initializer clauses are evaluated in order.\n    std::cout << "list " << values[0] << \' \' << values[1] << " i " << i << \'\\n\';\n    const bool tested = false && (++i > 0); // Built-in && short-circuits.\n    std::cout << "short circuit " << std::boolalpha << tested << " i " << i << \'\\n\';\n    const int combined = (++i, i * 10); // Built-in comma sequences left before right.\n    std::cout << "comma " << combined << " i " << i << \'\\n\';\n    int index = 0;\n    int slots[]{9, 9, 9};\n    slots[index] = index++; // C++17+: right operand sequenced before left.\n    std::cout << "assignment " << slots[0] << \' \' << slots[1] << \' \' << slots[2]\n              << " index " << index << \'\\n\';\n}\n',
            output:
              "list 0 1 i 2\nshort circuit false i 2\ncomma 30 i 3\nassignment 9 0 9 index 1\n",
            steps: [
              {
                label: "Braced list",
                detail:
                  "Initializer clauses are evaluated left to right. First i++ yields 0; second yields 1. i is then 2.",
              },
              {
                label: "Short-circuit",
                detail:
                  "The left operand of built-in && is false, so ++i on the right is not evaluated. i stays 2.",
              },
              {
                label: "Built-in comma",
                detail:
                  "++i completes before evaluating i*10. i becomes 3, and combined is 30.",
              },
              {
                label: "Assignment in C++17/20",
                detail:
                  "The right operand index++ yields 0 and increments index to 1 before the left operand slots[index] is evaluated. slots[1] becomes 0.",
              },
            ],
            frames: [
              {
                expression: "int values[]{i++, i++}",
                objects: [
                  {
                    name: "first clause",
                    detail: "0",
                  },
                  {
                    name: "second clause",
                    detail: "1",
                  },
                  {
                    name: "after",
                    detail: "i = 2",
                  },
                ],
              },
              {
                expression: "false && (++i > 0)",
                objects: [
                  {
                    name: "left",
                    detail: "false",
                  },
                  {
                    name: "right",
                    detail: "skipped",
                  },
                  {
                    name: "after",
                    detail: "i = 2",
                  },
                ],
              },
              {
                expression: "(++i, i * 10)",
                objects: [
                  {
                    name: "left",
                    detail: "i becomes 3",
                  },
                  {
                    name: "right",
                    detail: "30",
                  },
                  {
                    name: "after",
                    detail: "i = 3",
                  },
                ],
              },
              {
                expression: "slots[index] = index++",
                objects: [
                  {
                    name: "right first",
                    detail: "value 0; index → 1",
                  },
                  {
                    name: "left next",
                    detail: "select slots[1]",
                  },
                  {
                    name: "store",
                    detail: "slots = [9, 0, 9]",
                  },
                ],
              },
            ],
            note: "The trace explains the supplied source. Edited code is compiled independently; it does not regenerate this diagram.",
          },
          {
            id: "argument_order",
            title: "Two permitted argument orders",
            file: "argument_order.cpp",
            code: "#include <iostream>\nvoid show(int left, int right) { std::cout << left << ' ' << right << '\\n'; }\nint main() {\n    int i = 0;\n    show(i++, i++);\n    // C++17/20: parameter initializations are indeterminately sequenced.\n    // Both 0 1 and 1 0 are permitted. Do not infer a universal order from one run.\n    std::cout << \"after \" << i << '\\n';\n}\n",
            output:
              "Permitted output A:\n0 1\nafter 2\n\nPermitted output B:\n1 0\nafter 2\n",
            steps: [
              {
                label: "State the standard",
                detail:
                  "This example uses C++17 or C++20. Argument parameter initializations are indeterminately sequenced.",
              },
              {
                label: "Left parameter first",
                detail:
                  "One permitted order initializes left from the first i++ before right. The function prints 0 1, then main prints after 2.",
              },
              {
                label: "Right parameter first",
                detail:
                  "Another permitted order initializes right first. The function prints 1 0, then main prints after 2. These are alternatives, not consecutive execution steps.",
              },
              {
                label: "Keep the portable conclusion",
                detail:
                  "Both increments complete before show begins and i ends at 2. Neither one parameter order nor identical order on repeated calls is promised.",
              },
            ],
            frames: [
              {
                expression: "show(i++, i++) · C++17/20",
                objects: [
                  {
                    name: "starting value",
                    detail: "i = 0",
                  },
                  {
                    name: "rule",
                    detail: "one parameter init before the other",
                  },
                ],
              },
              {
                expression: "Alternative A",
                objects: [
                  {
                    name: "left",
                    detail: "0",
                  },
                  {
                    name: "right",
                    detail: "1",
                  },
                  {
                    name: "after",
                    detail: "i = 2",
                  },
                ],
              },
              {
                expression: "Alternative B",
                objects: [
                  {
                    name: "left",
                    detail: "1",
                  },
                  {
                    name: "right",
                    detail: "0",
                  },
                  {
                    name: "after",
                    detail: "i = 2",
                  },
                ],
              },
              {
                expression: "Compiler output is one observation",
                objects: [
                  {
                    name: "portable set",
                    detail: "0 1 OR 1 0",
                  },
                  {
                    name: "invariant",
                    detail: "after 2",
                  },
                ],
              },
            ],
            note: "The trace explains the supplied source. Edited code is compiled independently; it does not regenerate this diagram.",
            outputs: ["0 1\nafter 2\n", "1 0\nafter 2\n"],
          },
        ],
        quick:
          '<h2>Type and category answer different questions</h2><p>A type describes what operations fit. A value category describes how an expression identifies or produces a value. A named variable of type T&amp;&amp; is still an lvalue expression when you use its name.</p><div class="table-wrap"><table><tr><th>Expression</th><th>Category</th><th>Meaning here</th></tr><tr><td>frame</td><td>lvalue</td><td>Names the existing object</td></tr><tr><td>std::move(frame)</td><td>xvalue</td><td>Names the same object in a form that can select a move</td></tr><tr><td>Frame{7}</td><td>prvalue</td><td>Produces a value that can directly initialize an object</td></tr></table></div><p>glvalue = lvalue or xvalue. rvalue = prvalue or xvalue. These overlapping umbrella categories are vocabulary, not five independent kinds.</p><p><strong>Before predicting output:</strong> state the C++ version, check that the program is valid, identify sequencing, then derive the guaranteed output or set of permitted outcomes. Never give a fixed portable answer for undefined behaviour.</p>',
        understand:
          "<h2>A label is not the thing it labels</h2><p>Imagine a warehouse crate. The object is the crate; an expression is how you refer to it in one operation. Writing “available for transfer” on a request does not itself carry the crate away. Similarly, std::move changes the expression category; a later operation must actually perform the transfer.</p><h3>Three fundamental categories</h3><p>For the ordinary object expressions here, an lvalue identifies an existing object without treating it as expiring. An xvalue identifies an object while allowing resource-reusing operations. A prvalue computes a value or initializes a result object. The same object can be denoted by lvalue and xvalue expressions at different uses. Category is not a permanent property stored inside the object.</p><p>In the first scenario, three inspect overloads accept Frame&amp;, const Frame&amp; and Frame&amp;&amp;. The functions only print. A named mutable Frame selects Frame&amp;. Frame{10} and std::move(frame) select Frame&amp;&amp;. Moving a const Frame preserves const; const Frame&amp; accepts it when mutable Frame&amp;&amp; cannot.</p><h3>A named rvalue reference is an lvalue expression</h3><pre><code>Frame&amp;&amp; named = Frame{9};\ninspect(named);            // named expression: lvalue\ninspect(std::move(named)); // xvalue; same object</code></pre><p>The direct local binding in this specific example extends the temporary's lifetime. It does not establish a general rule that forwarding or returning references renews lifetime. The lifetime lesson supplies that boundary.</p><h3>Use decltype carefully</h3><p><code>decltype(frame)</code> has a special unparenthesized-name rule and gives its declared type Frame. <code>decltype((frame))</code> follows expression-category rules and yields Frame&amp;. An xvalue produces T&amp;&amp;; a prvalue produces T. The program uses static_assert for these classifications. decltype is an unevaluated context: its category inspection does not run the expression.</p><h3>Precedence is grouping, not time</h3><p>Multiplication binding more tightly than addition tells you how to parse an expression. It does not create a general left-to-right execution order. Parentheses choose grouping; they do not independently sequence unrelated side effects. Separate tricky updates into statements when the intended order matters.</p><div class=\"table-wrap\"><table><tr><th>Relationship</th><th>What it allows</th></tr><tr><td>A sequenced before B</td><td>A completes its required evaluations before B</td></tr><tr><td>Indeterminately sequenced</td><td>Either A before B or B before A, without interleaving those evaluations</td></tr><tr><td>Unsequenced</td><td>No sequencing relation is imposed; conflicting side effects may make the program undefined</td></tr></table></div><h3>Use the language's actual sequencing rules</h3><p>In the second scenario, braced initializer clauses run in order; built-in &amp;&amp; skips its right operand when left is false; the built-in comma sequences left before right. C++17/20 assignment sequences the right operand before the left. These are specific rules, not a claim that all C++ operators evaluate left to right.</p><p>For <code>slots[index] = index++</code>, the old value 0 is saved by the right side and index becomes 1 before the left side chooses slots[1]. The result is [9,0,9]. State the standard version: older language modes did not give the same guarantee for this expression.</p><h3>A compiler observation is not a universal output rule</h3><p>The third scenario calls show(i++, i++) from i=0. In C++17/20, parameter initializations are indeterminately sequenced: the printed pair can be 0 1 or 1 0, followed by after 2. The trace presents both alternatives. Our tests accept exactly those outputs; the website does not promise which a compiler will choose.</p>",
        deep: "<h2>Reject the wrong output question</h2><div class=\"table-wrap\"><table><tr><th>Case</th><th>Classification in the stated context</th><th>Correct response</th></tr><tr><td>int i=0; int n=i++ + i++;</td><td>Undefined behaviour: unsequenced modifications to i</td><td>No portable output; rewrite into sequenced steps.</td></tr><tr><td>show(i++, i++) in C++17/20</td><td>Indeterminately sequenced parameter initializations</td><td>Give the permitted alternatives, not one universal order.</td></tr><tr><td>int v[]{i++, i++};</td><td>List clauses sequenced in order</td><td>Trace the first increment, then the second.</td></tr><tr><td>int&amp; r = 3;</td><td>Ill-formed reference binding</td><td>Expect a compiler diagnostic.</td></tr><tr><td>Frame&amp;&amp; r = Frame{}; inspect(r);</td><td>The name r is an lvalue expression</td><td>Select overloads using the expression, not only the declaration.</td></tr></table></div><h3>Do not turn language vocabulary into slogans</h3><p>An lvalue need not be writable: a const object has lvalue expressions too. “Can be placed to the left of =” is not a definition. An rvalue is not always anonymous: std::move(frame) denotes a named object through an xvalue expression. A temporary's destruction time is a lifetime question, distinct from category.</p><p>A function returning T&amp; gives an lvalue call expression; one returning T&amp;&amp; gives an xvalue for ordinary object T; one returning T gives a prvalue. Returning a reference to a destroyed local still dangles, whatever its category. Do not use casts to disguise lifetime errors.</p><h3>Overloaded operators are not all built-ins</h3><p>Built-in &amp;&amp; and || short-circuit. Overloading them invokes functions and does not preserve that short-circuit property. Operator notation has sequencing rules that should not be casually equated with explicitly calling the named operator function. The comma separating function arguments is not the built-in comma operator used in our second scenario.</p><h3>Unevaluated does not mean unchecked</h3><p>decltype and sizeof can inspect expressions without executing them, but the expressions must still satisfy their applicable semantic rules. noexcept(expr) asks about the exception specification of an expression without executing it; it does not prove that a programmer's non-throwing promise is truthful.</p><h3>Production connection</h3><p>Separate “read a timestamp”, “advance ring index” and “publish frame” into explicit operations. Combining these inside a function-call argument list can hide the order you intended. Language sequencing inside a thread also does not supply synchronization between CPU threads or with a GPU; those require their own happens-before and completion protocols.</p><p><strong>Practice:</strong> classify frame, (frame), std::move(frame), Frame{7}, *pointer and a function returning Frame&amp;. Then state the cv-qualified type separately. Before running each sequencing example, write either one expected output, an allowed set, a diagnostic, or “no portable output”.</p>",
        quiz: {
          q: "Frame&& named = Frame{9}; Which category does the expression named have in inspect(named)?",
          options: [
            "xvalue · because its declared type contains &&",
            "lvalue · using the variable name identifies the object",
            "prvalue · because its initializer was temporary",
          ],
          answer: 1,
          why: "The declared type is Frame&&, but the named expression is an lvalue. std::move(named) produces an xvalue expression without moving anything by itself.",
        },
        cards: [
          [
            "Type versus value category?",
            "Type describes operations and cv-qualification; value category belongs to each expression. A variable declared T&& has an lvalue name expression.",
          ],
          [
            "Does std::move perform a move?",
            "It produces an xvalue cast. Overload resolution and the chosen operation determine whether anything is moved, copied or merely inspected.",
          ],
          [
            "Precedence versus evaluation order?",
            "Precedence determines grouping. Sequencing rules determine order; parentheses do not generally order side effects.",
          ],
          [
            "show(i++, i++) in C++17/20?",
            "The parameter initializations are indeterminately sequenced. From i=0, 0 1 or 1 0 may print, and i ends at 2.",
          ],
          [
            "i++ + i++?",
            "Unsequenced conflicting modifications: undefined behaviour. No portable numeric output should be memorized.",
          ],
        ],
        prerequisites: ["lifetime", "buffer-layout"],
        sources: [
          ["C++ draft: value categories", "https://eel.is/c++draft/basic.lval"],
          ["C++ draft: expressions", "https://eel.is/c++draft/expr.pre"],
          ["C++ draft: sequencing", "https://eel.is/c++draft/intro.execution"],
          [
            "C++ draft: function calls (lesson uses C++17/20 guarantees)",
            "https://eel.is/c++draft/expr.call",
          ],
          [
            "C++ draft: list initialization",
            "https://eel.is/c++draft/dcl.init.list",
          ],
          ["C++ draft: assignment", "https://eel.is/c++draft/expr.assign"],
          [
            "C++ draft: built-in logical AND",
            "https://eel.is/c++draft/expr.log.and",
          ],
          ["C++ draft: decltype", "https://eel.is/c++draft/dcl.type.decltype"],
        ],
      },
      {
        id: "copy-move",
        number: "12",
        path: 1,
        subject: "cpp",
        topic: "CPP-09",
        title: "A cast offers. An operation transfers.",
        subtitle:
          "Trace construction versus assignment, const sources, direct result construction and the exception contract of a move.",
        time: "40 min",
        tag: "C++ · Copy, move & elision",
        keywords:
          "CPP-09 copy move assignment constructor destructor rule zero five three noexcept move_if_noexcept elision NRVO return std::move const deleted implicit special members",
        file: "copy_move_trace.cpp",
        code: "#include <iostream>\n#include <utility>\nstruct Ticket {\n    int value;\n    explicit Ticket(int v) : value(v) { std::cout << \"construct \" << value << '\\n'; }\n    Ticket(const Ticket& other) : value(other.value) { std::cout << \"copy \" << value << '\\n'; }\n    Ticket(Ticket&& other) noexcept : value(std::exchange(other.value, -1)) {\n        std::cout << \"move \" << value << '\\n';\n    }\n    Ticket& operator=(const Ticket& other) {\n        value = other.value; std::cout << \"copy assign \" << value << '\\n'; return *this;\n    }\n    Ticket& operator=(Ticket&& other) noexcept {\n        if (this != &other) value = std::exchange(other.value, -1);\n        std::cout << \"move assign \" << value << '\\n'; return *this;\n    }\n    ~Ticket() { std::cout << \"destroy \" << value << '\\n'; }\n};\nint main() {\n    Ticket a{7};\n    Ticket b = a;\n    Ticket c = std::move(a);\n    std::cout << \"state \" << a.value << ' ' << b.value << ' ' << c.value << '\\n';\n    b = c;\n    c = std::move(b);\n    const Ticket fixed{9};\n    Ticket d = std::move(fixed); // const Ticket&& cannot bind to Ticket&&.\n    std::cout << \"const source \" << fixed.value << \" target \" << d.value << '\\n';\n}\n",
        scenarios: [
          {
            id: "copy_move_trace",
            title: "Copy, move, assignment and a const source",
            file: "copy_move_trace.cpp",
            code: "#include <iostream>\n#include <utility>\nstruct Ticket {\n    int value;\n    explicit Ticket(int v) : value(v) { std::cout << \"construct \" << value << '\\n'; }\n    Ticket(const Ticket& other) : value(other.value) { std::cout << \"copy \" << value << '\\n'; }\n    Ticket(Ticket&& other) noexcept : value(std::exchange(other.value, -1)) {\n        std::cout << \"move \" << value << '\\n';\n    }\n    Ticket& operator=(const Ticket& other) {\n        value = other.value; std::cout << \"copy assign \" << value << '\\n'; return *this;\n    }\n    Ticket& operator=(Ticket&& other) noexcept {\n        if (this != &other) value = std::exchange(other.value, -1);\n        std::cout << \"move assign \" << value << '\\n'; return *this;\n    }\n    ~Ticket() { std::cout << \"destroy \" << value << '\\n'; }\n};\nint main() {\n    Ticket a{7};\n    Ticket b = a;\n    Ticket c = std::move(a);\n    std::cout << \"state \" << a.value << ' ' << b.value << ' ' << c.value << '\\n';\n    b = c;\n    c = std::move(b);\n    const Ticket fixed{9};\n    Ticket d = std::move(fixed); // const Ticket&& cannot bind to Ticket&&.\n    std::cout << \"const source \" << fixed.value << \" target \" << d.value << '\\n';\n}\n",
            output:
              "construct 7\ncopy 7\nmove 7\nstate -1 7 7\ncopy assign 7\nmove assign 7\nconstruct 9\ncopy 9\nconst source 9 target 9\ndestroy 9\ndestroy 9\ndestroy 7\ndestroy -1\ndestroy -1\n",
            steps: [
              {
                label: "Construct a",
                detail: "a is a new Ticket with value 7.",
              },
              {
                label: "Copy into b",
                detail:
                  "b is a new object initialized from the lvalue a. Its copy constructor leaves a unchanged.",
              },
              {
                label: "Move into c",
                detail:
                  "std::move(a) allows the Ticket&& overload. This user-written move copies the integer and explicitly sets a.value to -1.",
              },
              {
                label: "Assign existing objects",
                detail:
                  "b=c uses copy assignment. c=std::move(b) uses move assignment; b becomes -1. No new Ticket lifetime begins for b or c.",
              },
              {
                label: "Const source copies",
                detail:
                  "fixed is const. std::move(fixed) preserves const, so the Ticket&& move cannot bind; d uses the const Ticket& copy constructor.",
              },
              {
                label: "Destroy in reverse order",
                detail:
                  "Local objects end in reverse declaration order: d, fixed, c, b, a. Every live Ticket is destroyed, including the moved-from ones.",
              },
            ],
            frames: [
              {
                expression: "Ticket a{7}",
                objects: [
                  {
                    name: "a",
                    detail: "7",
                  },
                ],
              },
              {
                expression: "Ticket b = a",
                objects: [
                  {
                    name: "a",
                    detail: "7 · unchanged",
                  },
                  {
                    name: "b",
                    detail: "7 · independent copy",
                  },
                ],
              },
              {
                expression: "Ticket c = std::move(a)",
                objects: [
                  {
                    name: "a",
                    detail: "−1 · still alive",
                  },
                  {
                    name: "b",
                    detail: "7",
                  },
                  {
                    name: "c",
                    detail: "7",
                  },
                ],
              },
              {
                expression: "b = c; c = std::move(b)",
                objects: [
                  {
                    name: "a",
                    detail: "−1",
                  },
                  {
                    name: "b",
                    detail: "−1 · still alive",
                  },
                  {
                    name: "c",
                    detail: "7",
                  },
                ],
              },
              {
                expression: "Ticket d = std::move(fixed)",
                objects: [
                  {
                    name: "fixed",
                    detail: "const 9 · unchanged",
                  },
                  {
                    name: "d",
                    detail: "9 · copy",
                  },
                ],
              },
              {
                expression: "Reverse destruction",
                objects: [
                  {
                    name: "d → fixed",
                    detail: "9 → 9",
                  },
                  {
                    name: "c → b → a",
                    detail: "7 → −1 → −1",
                  },
                ],
              },
            ],
            note: "The trace explains the supplied source. Edited code is compiled independently; it does not regenerate this diagram.",
          },
          {
            id: "elision_required",
            title: "C++17 direct result construction",
            file: "elision_required.cpp",
            code: '#include <iostream>\nstruct Token {\n    explicit Token(int n) { std::cout << "construct " << n << \'\\n\'; }\n    Token(const Token&) = delete;\n    Token(Token&&) = delete;\n    ~Token() { std::cout << "destroy\\n"; }\n};\nToken make() { return Token{7}; }\nint main() {\n    Token item = make(); // C++17/20 same-type prvalue initializes the result directly.\n    std::cout << "ready\\n";\n}\n',
            output: "construct 7\nready\ndestroy\n",
            steps: [
              {
                label: "Return a prvalue",
                detail:
                  "make returns Token{7}. In this same-type non-overlapping-object case, C++17/20 initializes the result directly.",
              },
              {
                label: "One final object",
                detail:
                  "item is constructed without requiring a copy or move. Both constructors are deleted deliberately.",
              },
              {
                label: "End the scope",
                detail:
                  "item is destroyed once. This is not an optional NRVO example; making a named local and returning it changes the rules.",
              },
            ],
            frames: [
              {
                expression: "return Token{7}",
                objects: [
                  {
                    name: "prvalue result",
                    detail: "initializes final object",
                  },
                  {
                    name: "copy / move",
                    detail: "not required here",
                  },
                ],
              },
              {
                expression: "Token item = make()",
                objects: [
                  {
                    name: "item",
                    detail: "one constructed Token",
                  },
                  {
                    name: "output",
                    detail: "ready",
                  },
                ],
              },
              {
                expression: "End main scope",
                objects: [
                  {
                    name: "item",
                    detail: "one destructor call",
                  },
                ],
              },
            ],
            note: "The trace explains the supplied source. Edited code is compiled independently; it does not regenerate this diagram.",
          },
          {
            id: "move_if_noexcept",
            title: "Select copy or move from the exception contract",
            file: "move_if_noexcept.cpp",
            code: '#include <iostream>\n#include <type_traits>\n#include <utility>\nstruct Risky {\n    Risky() = default;\n    Risky(const Risky&) { std::cout << "Risky copy\\n"; }\n    Risky(Risky&&) noexcept(false) { std::cout << "Risky move\\n"; }\n};\nstruct Safe {\n    Safe() = default;\n    Safe(const Safe&) { std::cout << "Safe copy\\n"; }\n    Safe(Safe&&) noexcept { std::cout << "Safe move\\n"; }\n};\nint main() {\n    Risky risky; Safe safe;\n    std::cout << std::boolalpha;\n    std::cout << "nothrow " << std::is_nothrow_move_constructible_v<Risky>\n              << \' \' << std::is_nothrow_move_constructible_v<Safe> << \'\\n\';\n    [[maybe_unused]] Risky a(std::move_if_noexcept(risky));\n    [[maybe_unused]] Safe b(std::move_if_noexcept(safe));\n    [[maybe_unused]] Risky c(std::move(risky));\n    // noexcept(false) permits throwing; this constructor actually does not throw.\n}\n',
            output: "nothrow false true\nRisky copy\nSafe move\nRisky move\n",
            steps: [
              {
                label: "Inspect the exception contract",
                detail:
                  "Risky move is potentially throwing; Safe move is noexcept. These declarations affect is_nothrow_move_constructible.",
              },
              {
                label: "Copy the copyable Risky type",
                detail:
                  "move_if_noexcept returns a const Risky& in this case, so construction selects the copy constructor.",
              },
              {
                label: "Move the Safe type",
                detail:
                  "move_if_noexcept returns Safe&& when the move is non-throwing. Construction selects the move constructor.",
              },
              {
                label: "std::move is a different helper",
                detail:
                  "std::move(risky) produces Risky&& regardless of the exception contract. Its move constructor is selected and, in this program, does not actually throw.",
              },
            ],
            frames: [
              {
                expression: "Check the declared contracts",
                objects: [
                  {
                    name: "Risky",
                    detail: "noexcept(false)",
                  },
                  {
                    name: "Safe",
                    detail: "noexcept",
                  },
                ],
              },
              {
                expression: "Risky a(std::move_if_noexcept(risky))",
                objects: [
                  {
                    name: "helper result",
                    detail: "const Risky&",
                  },
                  {
                    name: "constructor",
                    detail: "copy",
                  },
                ],
              },
              {
                expression: "Safe b(std::move_if_noexcept(safe))",
                objects: [
                  {
                    name: "helper result",
                    detail: "Safe&&",
                  },
                  {
                    name: "constructor",
                    detail: "move",
                  },
                ],
              },
              {
                expression: "Risky c(std::move(risky))",
                objects: [
                  {
                    name: "helper result",
                    detail: "Risky&&",
                  },
                  {
                    name: "constructor",
                    detail: "move",
                  },
                ],
              },
            ],
            note: "The trace explains the supplied source. Edited code is compiled independently; it does not regenerate this diagram.",
          },
        ],
        quick:
          '<h2>Find the object that is being created or changed</h2><div class="table-wrap"><table><tr><th>Statement</th><th>Question answered</th></tr><tr><td>T b = a;</td><td>New object: select a constructor. The = spelling does not make this assignment.</td></tr><tr><td>b = a;</td><td>Existing object: select an assignment operator.</td></tr><tr><td>T c = std::move(a);</td><td>An xvalue is offered; does an applicable move exist?</td></tr><tr><td>T d = std::move(const_a);</td><td>Const remains. A usual T&amp;&amp; move cannot bind; copying may win.</td></tr><tr><td>return T{...}; in the shown C++17/20 case</td><td>Direct result construction may require neither a copy nor a move.</td></tr></table></div><p><strong>Rule of zero:</strong> let member types own resources when possible. <strong>Rule of five:</strong> if you define a resource policy yourself, consider destructor, copy/move constructors and copy/move assignment together; some may be deleted. It is design guidance, not a requirement to handwrite all five.</p>',
        understand:
          "<h2>Copy a ticket; transfer a reservation</h2><p>A copy normally creates another object according to the type's copy contract. A move normally transfers or reuses resources according to its move contract. Neither must be a literal byte copy or a fixed-cost pointer swap. Our Ticket is deliberately just an integer tracer: its custom move copies the number and sets the source to −1 so the change is visible.</p><h3>Construction and assignment are different boundaries</h3><p><code>Ticket b = a;</code> begins b's lifetime using the copy constructor. <code>b = c;</code> changes an already-live b using copy assignment. For a real resource owner, assignment must handle the destination's old resource as well as the source. A move constructor starts a new destination; move assignment may first release or replace an existing destination resource.</p><p>Walk the first scenario. a starts at 7; copying to b leaves a at 7. Moving into c invokes our custom move and sets a to −1. Assigning c to b copies; moving b into c sets b to −1. Moved-from a and b still exist and will still be destroyed.</p><h3>Why a const source copies</h3><p>std::move(fixed) is an xvalue of type const Ticket; the helper returns const Ticket&amp;&amp;. The ordinary Ticket(Ticket&amp;&amp;) move cannot bind to it without discarding const. Ticket(const Ticket&amp;) remains viable and copies. If no viable constructor exists, compilation fails. std::move does not force the compiler to ignore those rules.</p><h3>Specify the moved-from contract</h3><p>Our tracer explicitly promises −1 after its non-self move. Do not generalize that to strings, vectors or every user type. Standard-library moved-from objects are generally valid but unspecified unless a stronger contract applies. Check operation preconditions before using them; assigning a new value or destroying them is the usual safe path. unique_ptr's moved-from empty state is a specific stronger guarantee.</p><h3>Prefer ownership in member types</h3><pre><code>struct FrameSamples {\n    std::vector&lt;float&gt; values; // member manages its own allocation\n}; // no handwritten destructor/copy/move policy needed here</code></pre><p>For a move-only policy, a unique_ptr member can make copying unavailable automatically. Decide whether “copy a frame” should duplicate pixels, share ownership or be prohibited. A raw pointer member with a defaulted copy usually copies the address, not the pointed-to allocation. That is wrong if both copies later believe they alone own and must free it.</p><h3>When the compiler does not supply the move you expected</h3><p>A user-declared destructor, copy constructor or copy assignment can suppress implicit move generation. A user-declared move operation changes implicit copy availability. A defaulted move may itself be deleted because a member cannot be moved as required. Check the complete special-member set; do not infer the policy merely from a std::move call.</p><h3>One object can be constructed directly</h3><p>The Token scenario deletes both copy and move constructors but returns Token{7}. In the displayed C++17/20 same-type case, the final item is initialized directly; it does not need a copy or move. There is one constructor and one destructor. This is often called guaranteed copy elision, though the language model does not first create a separate temporary that must later be optimized away.</p><h3>noexcept can affect the chosen relocation strategy</h3><p>The third scenario uses move_if_noexcept directly so the selection is inspectable. For copyable Risky with a potentially throwing move it offers const Risky&amp;, causing a copy. For Safe with a noexcept move it offers Safe&amp;&amp;, causing a move. std::move(risky) still offers Risky&amp;&amp;. noexcept(false) allows an exception; it does not mean the function actually throws on this run.</p>",
        deep: "<h2>Return by value without sabotaging elision</h2><div class=\"table-wrap\"><table><tr><th>Return form</th><th>C++17/20 distinction</th></tr><tr><td>return T{args};</td><td>Same-type prvalue direct result construction in the illustrated non-overlapping case. Copy/move need not exist, but destruction requirements still apply.</td></tr><tr><td>T local; return local;</td><td>NRVO may combine local and result. It is optional; a valid non-elided path is still required in ordinary cases.</td></tr><tr><td>return std::move(local);</td><td>Generally prevents NRVO eligibility for that local return expression. Ordinary eligible local returns already have implicit-move rules.</td></tr></table></div><p>Do not promise an exact constructor count for optional NRVO across all builds. Disabling optional elision with a compiler flag does not turn required C++17 prvalue construction into a copy. Likewise, language versions after C++20 refine some implicit-move rules; this lesson's executable claims are C++17/20.</p><h3>Absent versus deleted move</h3><p>If no move constructor is declared, an rvalue can bind to a viable const-reference copy constructor. Explicitly declaring T(T&amp;&amp;)=delete can make overload resolution select a forbidden better match, producing an error rather than falling back to copying. A defaulted move that is defined as deleted has special participation rules; do not collapse all of these cases into “the compiler always copies when move fails”.</p><h3>Exception guarantees are semantic promises</h3><p>If an exception escapes a noexcept function, std::terminate is invoked. Do not mark a potentially failing move noexcept only to get a performance benefit. Defaulted operations can derive their exception specification from members; user-written operations need an honest contract.</p><p>Containers often need to relocate existing elements when storage grows. A non-throwing move can permit efficient relocation while retaining an exception guarantee; a copyable type with a throwing move may be copied. Exact constructor counts depend on the operation, available overloads, library strategy and allocation behavior. The explicit move_if_noexcept scenario proves that helper's selection, not a universal vector implementation trace. When copying is unavailable, move_if_noexcept may still offer a potentially throwing move.</p><h3>Self-assignment and coupled invariants</h3><p>The tracer's move assignment checks this != &amp;other, so self-move preserves its value. User-defined owners should state their self-assignment behavior and preserve a valid destructible state. A type with a pointer and a separately stored size must keep those fields coherent after moving; blindly defaulting operations can leave a moved-from pointer empty while another member still implies nonempty storage.</p><p>A copy may need allocate-before-commit or a carefully designed swap to preserve an exception guarantee. A move might still perform work, lock, or allocate under a type-specific contract. Measure a real pipeline after verifying semantics; move syntax alone is not evidence of zero-copy camera transport or of GPU completion.</p><h3>Interview reasoning checklist</h3><ol><li>Is the destination new or already alive?</li><li>What are the source expression's category and cv-qualification?</li><li>Which constructors/operators are declared, accessible, viable and non-deleted?</li><li>Is direct construction required, optional NRVO possible, or an operation actually selected?</li><li>What are the source and destination postconditions, including self-move and exceptions?</li></ol><p><strong>Practice:</strong> remove std::move from c's initialization; the copy keeps a at 7. Remove const from fixed; its move now becomes viable. Delete Ticket's move explicitly and explain the diagnostic. Keep these as separate edits so each result has one cause. The browser compiler cannot execute exception-throwing programs; the noexcept scenario inspects contracts without throwing.</p>",
        quiz: {
          q: "With Ticket(const Ticket&) and Ticket(Ticket&&), what does Ticket d = std::move(fixed) do when fixed is const Ticket?",
          options: [
            "Always moves · std::move forces it",
            "Copies · const Ticket&& cannot bind to the mutable Ticket&& overload",
            "Destroys fixed immediately",
          ],
          answer: 1,
          why: "std::move preserves const. The const-reference copy constructor can bind, while the ordinary mutable rvalue-reference move cannot. fixed remains alive.",
        },
        cards: [
          [
            "Copy initialization versus copy assignment?",
            "T b=a creates b and selects a constructor. b=a modifies an existing b and selects assignment.",
          ],
          [
            "Does a moved-from object stop existing?",
            "No. It retains its lifetime until destruction; its permitted uses depend on its postconditions and operation preconditions.",
          ],
          [
            "Rule of zero versus five?",
            "Prefer resource-owning members with appropriate automatic operations. If defining a resource policy yourself, consider destructor and all copy/move operations together, including deletion.",
          ],
          [
            "Why can std::move(const_object) copy?",
            "The cast preserves const. A usual T&& move is not viable; const T& copying may remain viable.",
          ],
          [
            "Required direct construction versus NRVO?",
            "The shown same-type prvalue result construction is required in C++17/20. Returning a named eligible local permits optional NRVO.",
          ],
          [
            "What does move_if_noexcept decide?",
            "It can offer const T& when moving may throw and copying exists; otherwise it offers T&&. The helper itself still performs no copy or move.",
          ],
          [
            "Is a noexcept annotation only an optimization hint?",
            "No. It promises no escaping exception; violating that promise invokes termination.",
          ],
        ],
        prerequisites: ["value-categories", "ownership"],
        sources: [
          [
            "C++ draft: copy/move constructors",
            "https://eel.is/c++draft/class.copy.ctor",
          ],
          [
            "C++ draft: copy/move assignment",
            "https://eel.is/c++draft/class.copy.assign",
          ],
          [
            "C++ draft: copy elision",
            "https://eel.is/c++draft/class.copy.elision",
          ],
          ["C++ draft: move helpers", "https://eel.is/c++draft/forward"],
          [
            "C++ draft: exception specifications",
            "https://eel.is/c++draft/except.spec",
          ],
          [
            "C++ draft: moved-from library objects",
            "https://eel.is/c++draft/lib.types.movedfrom",
          ],
          [
            "C++ draft: initialization and prvalue results",
            "https://eel.is/c++draft/dcl.init",
          ],
          [
            "C++ draft: return statements",
            "https://eel.is/c++draft/stmt.return",
          ],
          [
            "C++ draft: vector modifiers and exception guarantees",
            "https://eel.is/c++draft/vector.modifiers",
          ],
        ],
      },
    ],
  );
})();
