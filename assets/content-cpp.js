(function () {
  const additions = [
    {
      id: "lifetime",
      number: "05",
      path: 1,
      subject: "cpp",
      topic: "CPP-04",
      title: "A name, a place, a lifetime.",
      subtitle:
        "Separate visibility, identity, storage and lifetime before reasoning about pointers or cleanup.",
      time: "25 min",
      tag: "C++ · Object model",
      keywords:
        "CPP-04 lifetime A name, a place, a lifetime. lifetime scope storage virtual vptr vtable constructor destructor override hiding slicing pointer reference abstract pure default argument",
      file: "scope_lifetime.cpp",
      code: "#include <iostream>\n#include <memory>\nstruct Frame {\n    int id;\n    explicit Frame(int n) : id(n) { std::cout << \"+ frame \" << id << '\\n'; }\n    ~Frame() { std::cout << \"- frame \" << id << '\\n'; }\n};\nint main() {\n    std::unique_ptr<Frame> owner;\n    {\n        Frame local{1};\n        owner = std::make_unique<Frame>(2);\n        const Frame& borrowed = *owner;\n        std::cout << \"borrow \" << borrowed.id << '\\n';\n    }\n    std::cout << \"still owned \" << owner->id << '\\n';\n    owner.reset();\n    std::cout << \"owner empty \" << std::boolalpha << !owner << '\\n';\n}\n",
      quick:
        '<h2>Ask four different questions</h2><div class="table-wrap"><table><tr><th>Question</th><th>Concept</th></tr><tr><td>Where can this name be used?</td><td>Scope and lookup</td></tr><tr><td>Do declarations name the same entity?</td><td>Linkage</td></tr><tr><td>How long is its storage retained?</td><td>Storage duration</td></tr><tr><td>When does the object exist as this object?</td><td>Lifetime</td></tr></table></div><p>A local <code>static</code> name has block scope but its object survives function returns. A local owning pointer can own a dynamically allocated object elsewhere. A reference is an alias, not a lifetime guarantee.</p><div class="callout"><strong>Interview answer:</strong> Scope describes names; lifetime describes objects. Accessible bytes or a remembered address do not prove that a live object may be read there.</div>',
      understand:
        "<h2>Think of a room, its booking and its sign</h2><p>The room is storage. A particular booking resembles an object's lifetime. The name on a directory resembles a way to find it. Removing a sign does not demolish the room; keeping the address does not extend a booking. The analogy stops at C++'s precise construction, destruction and aliasing rules: a real memory region can contain subobjects and be reused under restrictions.</p>\n<h3>Scope controls lookup</h3><p>A block introduces a scope. A variable declared there can hide a name in an outer scope. The outer object still exists; unqualified lookup simply finds the nearer declaration. Class and namespace scopes also organize lookup. Scope is not a synonym for a stack frame.</p><pre><code>int value = 4;\n{ int value = 9; /* this name denotes the inner object */ }\n// the outer value is still 4</code></pre><p>Rename the inner variable when shadowing obscures a pipeline's frame ID or timestamp. Warnings can help identify accidental shadowing, but the shadowing itself is legal.</p>\n<h3>Storage duration controls storage retention</h3><div class=\"table-wrap\"><table><tr><th>Duration</th><th>Example</th><th>Practical boundary</th></tr><tr><td>Automatic</td><td>A normal local Frame</td><td>Block exit destroys the constructed object.</td></tr><tr><td>Static</td><td>Namespace variable; function-local static</td><td>Storage spans the program. Initialization/destruction have separate ordering rules.</td></tr><tr><td>Thread</td><td>thread_local scratch state</td><td>Each thread has its own object, with thread-related initialization and cleanup.</td></tr><tr><td>Dynamic</td><td>A Frame created by new or make_unique</td><td>A separate owner/protocol must arrange destruction and deallocation.</td></tr></table></div><p>“Stack versus heap” is useful implementation vocabulary, but automatic and dynamic storage duration are the language concepts. Optimizers can eliminate physical allocations when observable behaviour is preserved.</p>\n<h3>Walk through the frame program</h3><ol><li>The outer unique_ptr starts empty. It is itself an automatic object.</li><li>The nested block constructs Frame 1 locally.</li><li>make_unique constructs Frame 2 in dynamically allocated storage; the outer handle owns it.</li><li>The const reference reads Frame 2 while it is alive.</li><li>Leaving the block destroys Frame 1. Frame 2 remains owned.</li><li>reset destroys Frame 2, releases its allocation and empties the handle.</li></ol><p>Choose the second scenario to compare an ordinary local counter with a local static. Both names have block scope. Only the static counter retains its count between calls. A static declaration does not make later modifications automatically synchronized.</p>\n<h3>Linkage is identity across declarations</h3><p>For the C++17 non-module cases here, a block-local variable normally has no linkage; declaring another local with the same spelling creates another entity. A namespace-scope <code>static int count;</code> has internal linkage: another translation unit's same-spelled internal name is separate. A usual namespace-scope function or ordinary non-const variable can have external linkage.</p><pre><code>// counts.hpp: declaration, included by multiple translation units\nextern int frame_count;\n// counts.cpp: one definition\nint frame_count = 0;</code></pre><p>This excerpt explains a two-file relationship; it is not a second standalone executable. C++17 inline variables can support one entity with definitions in multiple translation units under the ODR rules. Namespace-scope const variables normally have internal linkage unless a rule such as extern or inline changes that. A function-local static still has a local name; the word static has different uses in these contexts.</p>\n<h3>A production failure to recognize</h3><p>A capture callback stores a pointer to a local frame descriptor and returns. Another stage later reads it. Its type and address can look plausible even though the descriptor has been destroyed. Identify the owner, the last valid use and the handoff boundary. Move ownership or retain a correctly managed shared object; adding a sleep does not repair lifetime.</p><p>Try moving the unique_ptr declaration inside the nested block. The later owner access becomes a name-lookup error. Then keep the outer declaration but call reset before the read: the name exists, yet dereferencing the empty pointer is invalid. These fail for different reasons.</p>",
      deep: '<h2>Storage is necessary, not sufficient</h2><p>For the ordinary class examples here, storage must have suitable size/alignment and initialization must complete before the normal object lifetime begins. There are special rules for unions, implicit-lifetime objects and other cases; do not generalize this beginner model into a placement-construction recipe.</p><p>For a class object, the formal lifetime ends when its destructor call starts. C++ supplies special rules for permitted operations during construction and destruction, including access to still-existing members and virtual calls. That is why the next construction lesson uses the actual construction/destruction rules instead of the slogan “destructor code accesses an already-dead object, so every access is UB”.</p><h3>Temporary lifetime is rule-based</h3><pre><code>const std::string&amp; name = std::string("camera");\n// this direct binding extends this temporary\'s lifetime</code></pre><p>This familiar local binding can extend a temporary\'s lifetime. It does not imply that passing a temporary into a function which returns a reference extends it again. A second alias cannot generally renew the original lifetime. If a function returns a reference to a local object, that local does not survive the return.</p><h3>Static initialization and concurrency</h3><p>C++11 and later guard initialization of a function-local static against concurrent first entry. The increment in the example is a later operation: multiple threads calling it would need appropriate synchronization. Recursive re-entry during that initialization is not a safe singleton trick. Thread-local objects isolate instances, not everything those instances point to.</p><h3>Names and memory are different debugging tools</h3><p>A debugger may display optimized-out variables or stale-looking storage. Examine the source-level lifetime first, then build flags, ownership and synchronization. An address reused for a later object does not prove that old references may be used without checking the storage-reuse rules. Padding bytes are not stable value data.</p><h3>Reason before asking for output</h3><div class="table-wrap"><table><tr><th>Case</th><th>Classification</th><th>What to say</th></tr><tr><td>Use a block-local name outside its scope</td><td>Ill-formed</td><td>Expect a diagnostic, not runtime output.</td></tr><tr><td>Read through a dangling reference</td><td>Undefined behaviour</td><td>No portable expected value.</td></tr><tr><td>Read the surviving owned Frame 2</td><td>Well-defined here</td><td>Trace construction, use and reset.</td></tr><tr><td>Observe a particular pointer address</td><td>Target/run observation</td><td>Do not memorize one numerical address.</td></tr></table></div><h3>Practice and design</h3><p>Draw three separate lifetimes: owner handle, frame descriptor and pixel allocation. Then add an asynchronous consumer. Which completion event makes reuse safe? C++ object lifetime alone does not guarantee that a device has finished accessing a buffer. That connection leads to the GPU handoff lessons.</p>',
      scenarios: [
        {
          id: "scope_lifetime",
          title: "Nested scope and one surviving owner",
          file: "scope_lifetime.cpp",
          code: "#include <iostream>\n#include <memory>\nstruct Frame {\n    int id;\n    explicit Frame(int n) : id(n) { std::cout << \"+ frame \" << id << '\\n'; }\n    ~Frame() { std::cout << \"- frame \" << id << '\\n'; }\n};\nint main() {\n    std::unique_ptr<Frame> owner;\n    {\n        Frame local{1};\n        owner = std::make_unique<Frame>(2);\n        const Frame& borrowed = *owner;\n        std::cout << \"borrow \" << borrowed.id << '\\n';\n    }\n    std::cout << \"still owned \" << owner->id << '\\n';\n    owner.reset();\n    std::cout << \"owner empty \" << std::boolalpha << !owner << '\\n';\n}\n",
          output:
            "+ frame 1\n+ frame 2\nborrow 2\n- frame 1\nstill owned 2\n- frame 2\nowner empty true\n",
          steps: [
            {
              label: "Enter block",
              detail:
                "Frame 1 is an automatic object. Its name is visible inside the nested block.",
            },
            {
              label: "Allocate frame 2",
              detail:
                "make_unique constructs a separate object. The outer owner keeps responsibility for it.",
            },
            {
              label: "Borrow",
              detail:
                "borrowed aliases frame 2. It neither copies it nor extends its lifetime.",
            },
            {
              label: "Leave block",
              detail:
                "The local Frame 1 is destroyed. The reference name disappears; frame 2 is still owned.",
            },
            {
              label: "Reset owner",
              detail:
                "reset destroys frame 2 and releases its allocation. The handle becomes empty.",
            },
          ],
          note: "The steps explain this supplied program. Editing code changes compiler output; it does not rewrite this diagram.",
        },
        {
          id: "static_duration",
          title: "A local name with persistent storage",
          file: "static_duration.cpp",
          code: "#include <iostream>\nvoid visit() {\n    int automatic_count = 0;\n    static int persistent_count = 0;\n    std::cout << ++automatic_count << ' ' << ++persistent_count << '\\n';\n}\nint main() { visit(); visit(); visit(); }\n",
          output: "1 1\n1 2\n1 3\n",
          steps: [
            {
              label: "First call",
              detail: "Both variables start at zero. The function prints 1 1.",
            },
            {
              label: "Second call",
              detail:
                "automatic_count is a new object. persistent_count retains its previous value, so the function prints 1 2.",
            },
            {
              label: "Third call",
              detail:
                "Block scope still restricts the name. Static storage duration allows the object to survive across calls: 1 3.",
            },
          ],
          note: "Block scope does not imply automatic storage duration. This example has one thread; it makes no claim about thread-safe increments.",
        },
      ],
      quiz: {
        q: "A function-local static has which combination?",
        options: [
          "Block scope and static storage duration",
          "Namespace scope and automatic storage duration",
          "Block scope and automatic storage duration",
        ],
        answer: 0,
        why: "The name is local to the function block; its object persists between calls. These are separate properties.",
      },
      cards: [
        [
          "Scope versus lifetime?",
          "Scope governs name lookup. Lifetime governs when an object exists. One does not imply the other.",
        ],
        [
          "Does a reference extend every lifetime?",
          "No. Certain temporary bindings extend lifetime; ordinary borrowing does not keep an owner alive.",
        ],
        [
          "Is a local static counter automatically thread-safe?",
          "Its initialization is guarded since C++11. Concurrent increments still need synchronization.",
        ],
      ],
      prerequisites: ["ownership"],
      sources: [
        ["C++ draft: object lifetime", "https://eel.is/c++draft/basic.life"],
        ["C++ draft: storage duration", "https://eel.is/c++draft/basic.stc"],
        ["C++ draft: linkage", "https://eel.is/c++draft/basic.link"],
        [
          "C++ draft: local static initialization",
          "https://eel.is/c++draft/stmt.dcl",
        ],
      ],
    },
    {
      id: "dispatch",
      number: "06",
      path: 1,
      subject: "cpp",
      topic: "CPP-12",
      title: "Which function actually runs?",
      subtitle:
        "Separate lookup, overload resolution and virtual dispatch. Compare a live object with a sliced copy.",
      time: "30 min",
      tag: "C++ · Object model",
      keywords:
        "CPP-12 dispatch Which function actually runs? lifetime scope storage virtual vptr vtable constructor destructor override hiding slicing pointer reference abstract pure default argument",
      file: "virtual_dispatch.cpp",
      code: '#include <iostream>\nstruct Sensor {\n    virtual const char* kind() const { return "Sensor"; }\n    const char* port() const { return "generic"; }\n    virtual ~Sensor() = default;\n};\nstruct Camera : Sensor {\n    const char* kind() const override { return "Camera"; }\n    const char* port() const { return "CSI"; }\n};\nvoid by_value(Sensor s) { std::cout << "value " << s.kind() << \'\\n\'; }\nvoid by_reference(const Sensor& s) { std::cout << "reference " << s.kind() << \'\\n\'; }\nint main() {\n    Camera camera;\n    Sensor* p = &camera;\n    Sensor& ref = camera;\n    std::cout << "object " << camera.kind() << \'\\n\';\n    std::cout << "pointer " << p->kind() << \'\\n\';\n    std::cout << "reference " << ref.kind() << \'\\n\';\n    std::cout << "nonvirtual " << p->port() << \'\\n\';\n    std::cout << "qualified " << camera.Sensor::kind() << \'\\n\';\n    by_value(camera);\n    by_reference(camera);\n}\n',
      quick:
        '<h2>First select the declaration. Then resolve the call.</h2><p>Lookup and overload resolution use the expression\'s static type and visible declarations. A virtual call can then select the final overrider for the object. Explicit class qualification suppresses virtual dispatch.</p><pre><code>Camera camera;\nSensor&amp; s = camera;   // aliases the existing object\ns.kind();            // virtual: Camera::kind\nSensor copy = camera; // a separate, sliced Sensor\ncopy.kind();         // Sensor::kind</code></pre><p><code>override</code> asks the compiler to check that an override exists. It catches a wrong parameter type or missing const. It does not introduce a new dispatch mechanism.</p><div class="callout"><strong>Interview answer:</strong> A base pointer/reference can preserve polymorphism. A base object created by value has its own base-class type and does not retain the derived object.</div>',
      understand:
        "<h2>A common interface, several implementations</h2><p>Imagine a processing station with a common “identify” button. A camera station and a radar station respond differently. The common interface resembles the base class. The actual station resembles the complete object. The analogy does not mean C++ automatically chooses an overload from runtime argument types; ordinary overload resolution is still a compile-time step.</p><h3>What a derived object contains</h3><p>A Camera publicly derived from Sensor contains a Sensor base subobject. Converting its address to Sensor* refers to that part of the existing object. It does not allocate a new Sensor and does not erase Camera's identity. A reference works similarly for this reasoning.</p><p>Public inheritance makes a public base interface usable through the derived object. Protected/private inheritance change accessibility of the base conversion and inherited interface; they do not mean the machine physically removes the base subobject. Prefer composition when the relationship is “has a sensor” rather than “can be used as a sensor”.</p><h3>Follow the first scenario</h3><p>The object, pointer and reference calls to kind all select Camera::kind. The nonvirtual call p-&gt;port selects Sensor::port from the static Sensor* expression. The explicitly qualified camera.Sensor::kind call selects the base implementation. These are separate language decisions, even if an optimizing compiler emits direct calls for some of them.</p><h3>Why slicing changes the result</h3><p>by_value takes a Sensor parameter. Passing Camera initializes a new Sensor from the Camera's base subobject. That parameter's complete type is Sensor. Its virtual call correctly invokes Sensor::kind. Nothing is dynamically “switched off”: a different object was constructed. by_reference takes const Sensor&amp;, creates no Sensor copy and continues to refer to the Camera.</p><p>In a perception backend API, passing the polymorphic base by value can quietly lose backend behaviour. Use a suitable reference for a synchronous non-owning call or a suitable owning handle for lifetime transfer. A raw pointer alone does not document ownership.</p><h3>Override, overload and hiding</h3><div class=\"table-wrap\"><table><tr><th>Mechanism</th><th>Question</th><th>Example</th></tr><tr><td>Overload resolution</td><td>Which declaration matches these arguments?</td><td>set(int) versus set(double)</td></tr><tr><td>Overriding</td><td>Which derived implementation replaces this virtual operation?</td><td>kind() const override</td></tr><tr><td>Name hiding</td><td>Which declarations can lookup find?</td><td>A derived set(double) hides a base set(int).</td></tr></table></div><p>The second scenario intentionally has no virtual functions. Hidden::set(double) hides the base name, so integer 3 converts to double. In Exposed, using Base::set restores the base declaration to the overload set; integer 3 now selects the exact int overload. The using declaration does not make either operation virtual.</p><h3>Use the compiler as a guard</h3><p>Remove const from Camera::kind while retaining override. Compilation should fail: it no longer overrides the const base function. Removing override as well can make that mistake compile as a different function which hides the name. A call through Sensor then still uses the base virtual implementation. Keep override when overriding is the intent.</p><h3>Defaults are a separate decision</h3><p>The third scenario calls a Derived object through const Base&amp;. The base declaration supplies default argument 1; virtual dispatch selects the derived function body. Thus the result is Derived 1. A call through the derived expression uses default 2. Avoid varying defaults across overrides when a caller should see one coherent contract.</p>",
      deep: "<h2>A reliable call-resolution checklist</h2><ol><li>Classify whether the program is well-formed and the object is alive.</li><li>Identify the static type of the expression and perform name lookup.</li><li>Resolve overloads, access and any default arguments.</li><li>If the selected operation is virtual and the call is not explicitly qualified, find the final overrider for the relevant object/phase.</li><li>Apply construction/destruction special rules when applicable.</li></ol><h3>Signatures matter</h3><p>Matching for overrides includes parameter types and member cv/ref qualifiers. Return types must meet the rules: selected pointer/reference returns may be covariant, but arbitrary unrelated return types are not allowed. An overriding function must obey exception-specification restrictions. A private base virtual function can still be overridden; accessibility and overriding are separate questions. A private derived override can be called through a public accessible base declaration.</p><h3>final and abstract interfaces</h3><p>A final virtual function cannot be overridden further. A final class cannot be used as a base. Neither is a universal speed switch. A pure virtual function leaves a required operation abstract until a suitable final overrider is supplied; the next lesson explains abstract objects, base construction and destruction.</p><h3>What vptr/vtable diagrams mean</h3><p>Many ABIs implement virtual dispatch with object-associated pointers and tables of function targets. The language guarantees the observable dispatch rules, not a fixed number of vptrs, one table shape or a universal object size. Multiple inheritance can require adjusted pointers and thunks. Use a compiler layout report and exact target/flags before interpreting real bytes.</p><p>The lab therefore draws a complete object and its base view, not fabricated byte offsets. On wasm32, a pointer-width observation differs from many native desktop targets. Never teach sizeof(Base) as one universal value.</p><h3>Optimization follows evidence</h3><p>A compiler may devirtualize a call when it can establish the target. Indirection, cache locality, object layout and batching can matter, but measure the actual hot path before replacing a useful interface with templates. One virtual backend-selection call per frame and a virtual call per pixel are different workloads.</p><h3>Diagnosis and practice</h3><p>If the wrong operation runs, first print object identities and inspect parameter declarations: was the object sliced? Did const or a parameter type change? Is the call nonvirtual or qualified? Only then inspect ABI output. Predict all seven lines of the first program, change by_value to a reference parameter, and rerun. Then explain the changed line without referring to a vtable address.</p>",
      scenarios: [
        {
          id: "virtual_dispatch",
          title: "Object, pointer, reference and slicing",
          file: "virtual_dispatch.cpp",
          code: '#include <iostream>\nstruct Sensor {\n    virtual const char* kind() const { return "Sensor"; }\n    const char* port() const { return "generic"; }\n    virtual ~Sensor() = default;\n};\nstruct Camera : Sensor {\n    const char* kind() const override { return "Camera"; }\n    const char* port() const { return "CSI"; }\n};\nvoid by_value(Sensor s) { std::cout << "value " << s.kind() << \'\\n\'; }\nvoid by_reference(const Sensor& s) { std::cout << "reference " << s.kind() << \'\\n\'; }\nint main() {\n    Camera camera;\n    Sensor* p = &camera;\n    Sensor& ref = camera;\n    std::cout << "object " << camera.kind() << \'\\n\';\n    std::cout << "pointer " << p->kind() << \'\\n\';\n    std::cout << "reference " << ref.kind() << \'\\n\';\n    std::cout << "nonvirtual " << p->port() << \'\\n\';\n    std::cout << "qualified " << camera.Sensor::kind() << \'\\n\';\n    by_value(camera);\n    by_reference(camera);\n}\n',
          output:
            "object Camera\npointer Camera\nreference Camera\nnonvirtual generic\nqualified Sensor\nvalue Sensor\nreference Camera\n",
          steps: [
            {
              label: "Complete object",
              detail:
                "camera contains a Sensor base subobject, but the complete object is Camera.",
            },
            {
              label: "Borrow through the base",
              detail:
                "p and ref refer to that existing base subobject. They do not construct another Sensor.",
            },
            {
              label: "Virtual call",
              detail:
                "p->kind() and ref.kind() use Camera::kind, the final overrider for the live complete object.",
            },
            {
              label: "Static selection",
              detail:
                "port is nonvirtual: p->port() selects Sensor::port. Explicit Sensor::kind qualification suppresses virtual dispatch.",
            },
            {
              label: "Copy by value",
              detail:
                "by_value creates an independent Sensor parameter from the base part. That object is a Sensor, so kind returns Sensor.",
            },
            {
              label: "Pass by reference",
              detail:
                "by_reference preserves the original object and dispatches to Camera::kind.",
            },
          ],
          note: "The object tiles show language relationships, not byte layout or a mandated vtable.",
        },
        {
          id: "hidden_overload",
          title: "Hiding versus an inherited overload set",
          file: "hidden_overload.cpp",
          code: '#include <iostream>\nstruct Base {\n    void set(int) const { std::cout << "Base int\\n"; }\n};\nstruct Hidden : Base {\n    void set(double) const { std::cout << "Hidden double\\n"; }\n};\nstruct Exposed : Base {\n    using Base::set;\n    void set(double) const { std::cout << "Exposed double\\n"; }\n};\nint main() {\n    Hidden h;\n    h.set(3);\n    Exposed e;\n    e.set(3);\n    e.set(3.5);\n}\n',
          output: "Hidden double\nBase int\nExposed double\n",
          steps: [
            {
              label: "Lookup in Hidden",
              detail:
                "The derived declaration hides the base name. The available set(double) accepts 3 by conversion.",
            },
            {
              label: "Restore the overload",
              detail:
                "using Base::set makes the base overload participate in lookup for Exposed.",
            },
            {
              label: "Select a match",
              detail:
                "Integer 3 selects Base::set(int). Double 3.5 selects Exposed::set(double). None of these functions is virtual.",
            },
          ],
          note: "Overload resolution and virtual dispatch answer different questions. using does not make a function virtual.",
        },
        {
          id: "virtual_defaults",
          title: "A derived body with a base default argument",
          file: "virtual_defaults.cpp",
          code: "#include <iostream>\nstruct Base {\n    virtual void sample(int count = 1) const { std::cout << \"Base \" << count << '\\n'; }\n    virtual ~Base() = default;\n};\nstruct Derived : Base {\n    void sample(int count = 2) const override { std::cout << \"Derived \" << count << '\\n'; }\n};\nint main() {\n    Derived d;\n    const Base& b = d;\n    b.sample();\n    d.sample();\n    b.sample(7);\n}\n",
          output: "Derived 1\nDerived 2\nDerived 7\n",
          steps: [
            {
              label: "Base expression",
              detail:
                "At b.sample(), the Base declaration supplies default argument 1.",
            },
            {
              label: "Virtual body",
              detail:
                "The object is Derived. Derived::sample receives that already-chosen argument.",
            },
            {
              label: "Derived expression",
              detail:
                "d.sample() uses default 2. An explicit 7 removes the default-argument decision.",
            },
          ],
          note: "Avoid differing defaults across overrides: the combination is legal but surprising at an API boundary.",
        },
      ],
      quiz: {
        q: "Sensor copy = camera; copy.kind(); calls which implementation in this example?",
        options: [
          "Camera::kind because the source was Camera",
          "Sensor::kind because copy is a separate Sensor object",
          "It is always undefined behaviour",
        ],
        answer: 1,
        why: "Copying the base subobject creates an independent Sensor. This is well-defined slicing, although often a design bug.",
      },
      cards: [
        [
          "Does a base pointer slice the object?",
          "No. It refers to a base subobject of the existing complete object. Copying into a base object by value can slice.",
        ],
        [
          "What does override catch?",
          "An intended override whose declaration does not match an inherited virtual function, such as a missing const.",
        ],
        [
          "Why can Derived 1 be printed with a derived default of 2?",
          "The base declaration supplies default 1 through a base expression; virtual dispatch chooses the derived body.",
        ],
      ],
      prerequisites: ["lifetime"],
      sources: [
        [
          "C++ draft: virtual functions",
          "https://eel.is/c++draft/class.virtual",
        ],
        ["C++ draft: base classes", "https://eel.is/c++draft/class.derived"],
        [
          "C++ draft: default arguments",
          "https://eel.is/c++draft/dcl.fct.default",
        ],
        [
          "C++ draft: member name lookup",
          "https://eel.is/c++draft/class.member.lookup",
        ],
      ],
    },
    {
      id: "construction",
      number: "07",
      path: 1,
      subject: "cpp",
      topic: "CPP-13",
      title: "Watch an object take shape.",
      subtitle:
        "Trace base and member construction, virtual calls, abstract interfaces and safe destruction.",
      time: "30 min",
      tag: "C++ · Object model",
      keywords:
        "CPP-13 construction Watch an object take shape. lifetime scope storage virtual vptr vtable constructor destructor override hiding slicing pointer reference abstract pure default argument",
      file: "construction_dispatch.cpp",
      code: '#include <iostream>\n#include <memory>\nstruct Member {\n    Member() { std::cout << "member ctor\\n"; }\n    ~Member() { std::cout << "member dtor\\n"; }\n};\nstruct Base {\n    Base() { std::cout << "Base ctor: "; identify(); }\n    virtual void identify() const { std::cout << "Base\\n"; }\n    virtual ~Base() { std::cout << "Base dtor: "; identify(); }\n};\nstruct Derived : Base {\n    Member member;\n    Derived() { std::cout << "Derived ctor: "; identify(); }\n    void identify() const override { std::cout << "Derived\\n"; }\n    ~Derived() override { std::cout << "Derived dtor: "; identify(); }\n};\nint main() {\n    std::unique_ptr<Base> p = std::make_unique<Derived>();\n    std::cout << "body: "; p->identify();\n    p.reset();\n}\n',
      quick:
        '<h2>Construction and destruction have phases</h2><p>For the simple single-inheritance example: base construction → member construction → derived constructor body. Teardown is: derived destructor body → member destruction → base destructor body.</p><p>A virtual call on the object being constructed/destructed resolves within that constructor/destructor\'s class, rather than reaching into a more-derived portion.</p><div class="callout"><strong>Deletion contract:</strong> For ordinary C++17 deletion of a derived object through a base pointer, the base must have an accessible virtual destructor. “Only the base destructor runs” is not a valid portable output prediction for an unsafe deletion.</div><p>An abstract base can have data, constructors and implemented functions. A pure virtual destructor still needs a definition when derived objects are destroyed.</p>',
      understand:
        "<h2>Build a machine before using its attachments</h2><p>Imagine assembling a camera rig: first the base, then its mounted parts, then the completed rig. During base assembly, you cannot rely on a later attachment being ready. Teardown removes those capabilities in reverse. The analogy explains dependencies; C++ determines the exact order from base/member declarations and its construction rules.</p><h3>Read the first three lines</h3><p>The Base constructor runs first. Its identify call chooses Base::identify. Next, the Member constructor runs. Finally, the Derived constructor body starts and its identify call chooses Derived::identify. The member was initialized before entering the derived constructor body.</p><h3>Use the complete object</h3><p>make_unique&lt;Derived&gt; creates the object, then the result is moved into unique_ptr&lt;Base&gt;. The owning handle's static type is a base handle. The live complete object remains Derived, so p-&gt;identify prints Derived. Moving the handle does not relocate the pointee.</p><h3>Follow cleanup carefully</h3><p>reset invokes the deleter. Because Base's destructor is virtual, deletion starts with Derived's destructor. Its body runs first, while member still exists. Its identify call chooses Derived. Then member is destroyed. Finally, the Base destructor body calls Base::identify. These seven lines form the supplied trace.</p><p>Do not summarize this as “virtual calls stop working in constructors”. They follow special dispatch rules for the current construction/destruction phase. A separate, already-complete object called from the constructor is a different situation.</p><h3>Declaration order wins</h3><pre><code>struct Pair {\n    int first;\n    int second;\n    Pair() : first(1), second(first + 1) {}\n};</code></pre><p>Members initialize in declaration order. Reordering the written initializer list does not reorder their initialization. Reading a not-yet-initialized scalar member to initialize an earlier member is not a safe way to create a dependency. Keep declarations and initializers in the same order so warnings reveal accidental mismatches.</p><h3>What abstract really means</h3><p>Processor in the second scenario declares run as pure virtual. It cannot be instantiated as a standalone Processor. It still has a constructor, and its base subobject is constructed inside Detector. A Processor pointer/reference can refer to a concrete Detector. Detector supplies run and a non-pure destructor, so it is concrete.</p><p>The base destructor is deliberately pure virtual. Its out-of-class definition is still required: destroying Detector eventually destroys its Processor base. Remove that definition and inspect the link failure; do not mistake a declaration for the implementation needed by the linker. Trying to instantiate Processor is a separate compile-time error.</p><h3>Design the destruction contract</h3><p>A public virtual destructor supports deletion through the base interface. A protected nonvirtual destructor can instead prevent ordinary external deletion through that base; a different owner must know the concrete destruction path. Choose one contract deliberately. For an owning unique_ptr&lt;Base&gt; using the default deleter, a public virtual destructor is the straightforward polymorphic contract.</p><h3>A fault with no portable output</h3><p>If Base's destructor is made nonvirtual and a Derived allocated with new is deleted through an ordinary Base pointer in this C++17 example, the behaviour is undefined. It is not guaranteed to print “Base dtor” and leak the rest. Compilers and sanitizers may diagnose some instances; a successful-looking run does not establish validity.</p>",
      deep: "<h2>Constructor order with more bases</h2><p>In a non-delegating constructor, virtual base subobjects are initialized first by the most-derived constructor in the specified traversal order. Direct nonvirtual bases follow their declaration order, then non-static data members follow their declaration order, then the constructor body runs. Destruction reverses the appropriate subobject order after the destructor body. The current lab intentionally uses one nonvirtual base; multiple-inheritance layout is a separate unit.</p><h3>Pure virtual calls require care</h3><p>A virtual call to a pure virtual operation for the object under construction/destruction from its abstract base constructor/destructor is undefined behaviour. Calling indirectly through a helper does not magically make the derived override available. A deliberately qualified call to an existing base definition is a different nonvirtual operation, but should be a conscious design decision.</p><p>Prefer explicit initialization after construction or nonvirtual helper functions that operate only on established base invariants. Avoid publishing this to callbacks, threads or device completion handlers before construction establishes the required state.</p><h3>Partial construction</h3><p>In an exception-enabled native program, if a constructor throws, the complete object's destructor is not called for the object whose construction failed. Already-constructed base/member subobjects are cleaned up. RAII members therefore protect acquired resources during partial construction. This browser compiler disables exceptions, so exception-based experiments belong in the explicitly marked native lab track.</p><h3>Ownership does not repair the wrong deleter</h3><p>A smart pointer automates its configured deletion operation. unique_ptr&lt;Base&gt; with default_delete&lt;Base&gt; still requires a valid base deletion contract. Shared ownership has different deleter capture behaviour depending on how it was constructed; do not generalize a particular shared_ptr construction into permission to delete every derived object through every nonvirtual base pointer.</p><h3>Arrays and asynchronous systems</h3><p>A virtual destructor does not make deleting an array of derived objects through a base pointer valid. Array element stride and allocation/deallocation matching are separate constraints. For camera pipelines, destroying an owner also does not prove that queued GPU work has completed. Quiesce or retain outstanding work before destroying the resource it uses.</p><h3>Debugging checklist</h3><ol><li>Is the code well-formed? Is the intended concrete class still abstract?</li><li>Which exact object is being constructed or destroyed?</li><li>Which bases and members have completed initialization?</li><li>Is the call virtual, explicitly qualified or an ordinary nonvirtual call?</li><li>Which deleter runs, and is that deletion valid?</li><li>Could callbacks or asynchronous work still access the object?</li></ol><p>Predict the seven lines before running. Add another Member field and explain the new order. Then add a nonvirtual log helper in Base and compare an ordinary helper call with a virtual identify call.</p>",
      scenarios: [
        {
          id: "construction_dispatch",
          title: "Build outward, destroy inward",
          file: "construction_dispatch.cpp",
          code: '#include <iostream>\n#include <memory>\nstruct Member {\n    Member() { std::cout << "member ctor\\n"; }\n    ~Member() { std::cout << "member dtor\\n"; }\n};\nstruct Base {\n    Base() { std::cout << "Base ctor: "; identify(); }\n    virtual void identify() const { std::cout << "Base\\n"; }\n    virtual ~Base() { std::cout << "Base dtor: "; identify(); }\n};\nstruct Derived : Base {\n    Member member;\n    Derived() { std::cout << "Derived ctor: "; identify(); }\n    void identify() const override { std::cout << "Derived\\n"; }\n    ~Derived() override { std::cout << "Derived dtor: "; identify(); }\n};\nint main() {\n    std::unique_ptr<Base> p = std::make_unique<Derived>();\n    std::cout << "body: "; p->identify();\n    p.reset();\n}\n',
          output:
            "Base ctor: Base\nmember ctor\nDerived ctor: Derived\nbody: Derived\nDerived dtor: Derived\nmember dtor\nBase dtor: Base\n",
          steps: [
            {
              label: "Base constructor",
              detail:
                "Base construction executes first. Its virtual call on this object uses Base::identify.",
            },
            {
              label: "Derived member",
              detail:
                "member is constructed before the Derived constructor body.",
            },
            {
              label: "Derived constructor",
              detail:
                "The Derived constructor body runs and its identify call resolves to Derived.",
            },
            {
              label: "Ordinary use",
              detail:
                "The complete Derived object is ready. A Base pointer dispatches to Derived.",
            },
            {
              label: "Derived destructor body",
              detail:
                "Virtual deletion starts at Derived. Its destructor body calls Derived::identify while its members still exist.",
            },
            {
              label: "Member cleanup",
              detail: "After the Derived destructor body, member is destroyed.",
            },
            {
              label: "Base destructor body",
              detail:
                "Base teardown calls Base::identify. The Derived portion is no longer available for dispatch.",
            },
          ],
          note: "Calls during construction/destruction have special language rules. “Virtual always calls the most-derived class” is incomplete.",
        },
        {
          id: "abstract_interface",
          title: "An abstract base can still construct and destruct",
          file: "abstract_interface.cpp",
          code: '#include <iostream>\n#include <memory>\nstruct Processor {\n    Processor() { std::cout << "Processor ctor\\n"; }\n    virtual void run() const = 0;\n    virtual ~Processor() = 0;\n};\nProcessor::~Processor() { std::cout << "Processor dtor\\n"; }\nstruct Detector final : Processor {\n    Detector() { std::cout << "Detector ctor\\n"; }\n    void run() const override { std::cout << "detect\\n"; }\n    ~Detector() override { std::cout << "Detector dtor\\n"; }\n};\nint main() {\n    std::unique_ptr<Processor> p = std::make_unique<Detector>();\n    p->run();\n}\n',
          output:
            "Processor ctor\nDetector ctor\ndetect\nDetector dtor\nProcessor dtor\n",
          steps: [
            {
              label: "Interface subobject",
              detail:
                "Processor is abstract, so it cannot be a standalone object. Its base subobject is still constructed inside Detector.",
            },
            {
              label: "Concrete implementation",
              detail:
                "Detector supplies the required run override and has a non-pure destructor.",
            },
            {
              label: "Use interface",
              detail:
                "A Processor reference/pointer can refer to a Detector and call run.",
            },
            {
              label: "Destroy in order",
              detail:
                "The pure virtual base destructor still needs its definition because base destruction executes it.",
            },
          ],
          note: "A pure virtual destructor can have an out-of-class definition. Abstract does not mean “has no storage or constructor”.",
        },
      ],
      quiz: {
        q: "In the Base constructor, identify() is virtual. For the object being constructed here, which body runs?",
        options: [
          "Derived::identify",
          "Base::identify",
          "The call is always ill-formed",
        ],
        answer: 1,
        why: "Dispatch during Base construction resolves in the Base construction phase. The non-pure Base implementation makes this example valid.",
      },
      cards: [
        [
          "Does an abstract base have a constructor?",
          "Yes. It may have data and constructors; its base subobject is constructed within a concrete derived object.",
        ],
        [
          "Why define a pure virtual destructor?",
          "Derived destruction still invokes base destruction, so the base destructor implementation is required.",
        ],
        [
          "Can we predict only Base dtor for unsafe base deletion?",
          "No. Ordinary C++17 deletion of Derived through a nonvirtual Base destructor is undefined behaviour.",
        ],
      ],
      prerequisites: ["dispatch"],
      sources: [
        [
          "C++ draft: construction and destruction",
          "https://eel.is/c++draft/class.cdtor",
        ],
        [
          "C++ draft: initialization order",
          "https://eel.is/c++draft/class.base.init",
        ],
        [
          "C++ draft: abstract classes",
          "https://eel.is/c++draft/class.abstract",
        ],
        [
          "C++ draft: delete expressions",
          "https://eel.is/c++draft/expr.delete",
        ],
      ],
    },
  ];
  window.STUDIO_DATA.lessons.push(...additions);
  window.STUDIO_DATA.paths[1].ready.push(
    "lifetime",
    "dispatch",
    "construction",
  );
})();
