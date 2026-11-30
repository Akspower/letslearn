window.STUDIO_DATA.lessons.push(...[
  {
    "id": "timestamp-window",
    "number": "28",
    "path": 1,
    "subject": "cpp",
    "topic": "DSA-01",
    "title": "A window moves; its work does not restart",
    "subtitle": "Prove the invariant, inspect the trace, and compare against a simple reference.",
    "time": "35 min",
    "tag": "C++ \u00b7 Algorithms",
    "keywords": "window sliding window timestamp ring FIFO capacity complexity",
    "file": "window_counts.cpp",
    "code": "#include <cassert>\n#include <cstddef>\n#include <cstdint>\n#include <iostream>\n#include <vector>\n// Input contract: nondecreasing unsigned timestamps in one non-wrapping epoch.\nstd::vector<std::size_t> counts(const std::vector<std::uint64_t>& t,\n                                std::uint64_t width) {\n    std::vector<std::size_t> result;\n    std::size_t left=0;\n    for(std::size_t right=0;right<t.size();++right) {\n        assert(right==0 || t[right]>=t[right-1]);\n        while(t[right]-t[left]>width) ++left;\n        result.push_back(right-left+1);\n    }\n    return result;\n}\nint main() {\n    for(auto n:counts({0,10,10,25,40},15)) std::cout<<n<<' ';\n    std::cout<<'\\n';\n    std::size_t checks=0;\n    for(std::size_t n=0;n<=6;++n) {\n        std::size_t total=1;\n        for(std::size_t i=0;i<n;++i) total*=3;\n        for(std::size_t mask=0;mask<total;++mask) {\n            auto digits=mask;std::vector<std::uint64_t> t(n);\n            std::uint64_t time=0;\n            for(auto& v:t){time+=digits%3;digits/=3;v=time;}\n            for(std::uint64_t w=0;w<=4;++w) {\n                auto got=counts(t,w);\n                for(std::size_t right=0;right<n;++right) {\n                    std::size_t expected=0;\n                    for(std::size_t j=0;j<=right;++j)\n                        if(t[right]-t[j]<=w) ++expected;\n                    assert(got[right]==expected);\n                }\n                ++checks;\n            }\n        }\n    }\n    assert(counts({},0).empty());\n    std::cout<<\"checked \"<<checks<<\" windows\\n\";\n}\n",
    "prerequisites": [
      "search-boundary"
    ],
    "quick": "<p><strong>Keep two forward-moving boundaries.</strong> At each new timestamp, remove only entries older than the permitted width. With nondecreasing timestamps, the left boundary never needs to move backward.</p><p>Analogy: people entering and leaving a moving observation zone. Limit: timestamps must be ordered and the exact inclusion rule must be defined.</p>",
    "understand": "<h3>Define the question first</h3><p>For each arriving event, count all events seen so far whose age is at most 15 time units. This is a closed age boundary: an event exactly 15 units old stays. Repeated timestamps count as separate events. An empty input produces no counts.</p><p>For 0,10,10,25,40 the counts are 1,2,3,3,2. At time 25, remove 0 but keep both events at 10. At time 40, remove both 10s but keep 25.</p><h3>Invariant and cost</h3><p>After the while loop, [left,right] contains exactly the valid events among those observed. Everything before left is too old. Each index enters once and leaves at most once: O(n) total work, despite a nested while loop. The output uses O(n) storage; the two indices themselves use O(1).</p>",
    "deep": "<h3>Contracts before clever code</h3><p>This example uses unsigned timestamps within one non-wrapping epoch and requires nondecreasing input. Because right is never older than left, the subtraction is safe. Out-of-order arrival, mixed clocks and wrapping counters need a different ingestion contract. Assertions document a teaching precondition; production input validation must still work when assertions are disabled.</p><p>Changing &gt; width to &gt;= width changes the interval and breaks this loop at width zero unless its bounds are redesigned. Do not edit an inequality without reviewing empty-window behavior.</p><h3>From arrays to streams</h3><p>An online implementation may hold pending timestamps in a queue. A time limit alone does not bound memory: an arbitrarily large burst can fit inside that interval. Specify an independent capacity and overload policy. A window count is not automatically FPS; define the measurement duration and warm-up behavior.</p><h3>Other sliding windows</h3><p>A fixed-length sum adds the incoming value and subtracts the outgoing value, with an accumulator chosen to avoid overflow. A variable-length sum threshold with a monotonically moving left edge commonly requires nonnegative values; negative values can invalidate the shrinking argument. A window maximum needs a monotonic deque or another suitable structure, not merely a running sum.</p><p>Practice: compute counts for width zero, all equal timestamps and a large gap. Explain why sorting after arrival may change online semantics. The executable checks 5,465 generated input/width combinations against an independent quadratic reference.</p>",
    "quiz": {
      "q": "With an inclusive age limit of 15, does an event exactly 15 units old remain?",
      "options": [
        "Yes",
        "No",
        "Only if unique"
      ],
      "answer": 0,
      "why": "The removal condition is age > width, so equality remains."
    },
    "cards": [
      [
        "Time 0",
        "Only the first event has arrived."
      ],
      [
        "Time 10",
        "Both events at 10 remain distinct."
      ],
      [
        "Time 25",
        "Age 25 is too old; age 15 is allowed."
      ],
      [
        "Time 40",
        "Remove the two old 10s."
      ]
    ],
    "sources": [["Antti Laaksonen, Competitive Programmer’s Handbook, chapter 8 on two pointers", "https://cses.fi/book/book.pdf"]],
    "scenarios": [
      {
        "id": "window",
        "title": "A window moves; its work does not restart",
        "file": "window_counts.cpp",
        "code": "#include <cassert>\n#include <cstddef>\n#include <cstdint>\n#include <iostream>\n#include <vector>\n// Input contract: nondecreasing unsigned timestamps in one non-wrapping epoch.\nstd::vector<std::size_t> counts(const std::vector<std::uint64_t>& t,\n                                std::uint64_t width) {\n    std::vector<std::size_t> result;\n    std::size_t left=0;\n    for(std::size_t right=0;right<t.size();++right) {\n        assert(right==0 || t[right]>=t[right-1]);\n        while(t[right]-t[left]>width) ++left;\n        result.push_back(right-left+1);\n    }\n    return result;\n}\nint main() {\n    for(auto n:counts({0,10,10,25,40},15)) std::cout<<n<<' ';\n    std::cout<<'\\n';\n    std::size_t checks=0;\n    for(std::size_t n=0;n<=6;++n) {\n        std::size_t total=1;\n        for(std::size_t i=0;i<n;++i) total*=3;\n        for(std::size_t mask=0;mask<total;++mask) {\n            auto digits=mask;std::vector<std::uint64_t> t(n);\n            std::uint64_t time=0;\n            for(auto& v:t){time+=digits%3;digits/=3;v=time;}\n            for(std::uint64_t w=0;w<=4;++w) {\n                auto got=counts(t,w);\n                for(std::size_t right=0;right<n;++right) {\n                    std::size_t expected=0;\n                    for(std::size_t j=0;j<=right;++j)\n                        if(t[right]-t[j]<=w) ++expected;\n                    assert(got[right]==expected);\n                }\n                ++checks;\n            }\n        }\n    }\n    assert(counts({},0).empty());\n    std::cout<<\"checked \"<<checks<<\" windows\\n\";\n}\n",
        "output": "1 2 3 3 2 \nchecked 5465 windows\n",
        "note": "Explained trace of the supplied example. Edited code runs independently.",
        "steps": [
          {
            "label": "Time 0",
            "detail": "Only the first event has arrived."
          },
          {
            "label": "Time 10",
            "detail": "Both events at 10 remain distinct."
          },
          {
            "label": "Time 25",
            "detail": "Age 25 is too old; age 15 is allowed."
          },
          {
            "label": "Time 40",
            "detail": "Remove the two old 10s."
          }
        ],
        "frames": [
          {
            "expression": "Time 0",
            "objects": [
              {
                "name": "State",
                "detail": "[0]; count 1"
              }
            ]
          },
          {
            "expression": "Time 10",
            "objects": [
              {
                "name": "State",
                "detail": "[0,10,10]; count 3"
              }
            ]
          },
          {
            "expression": "Time 25",
            "objects": [
              {
                "name": "State",
                "detail": "[10,10,25]; count 3"
              }
            ]
          },
          {
            "expression": "Time 40",
            "objects": [
              {
                "name": "State",
                "detail": "[25,40]; count 2"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "bounded-ring",
    "number": "29",
    "path": 1,
    "subject": "cpp",
    "topic": "DSA-02",
    "title": "A queue needs an overload policy",
    "subtitle": "Prove the invariant, inspect the trace, and compare against a simple reference.",
    "time": "35 min",
    "tag": "C++ \u00b7 Algorithms",
    "keywords": "ring sliding window timestamp ring FIFO capacity complexity",
    "file": "bounded_ring.cpp",
    "code": "#include <array>\n#include <cassert>\n#include <cstddef>\n#include <deque>\n#include <iostream>\n#include <optional>\ntemplate<std::size_t N> class Ring {\n    static_assert(N>0,\"capacity must be positive\");\n    std::array<int,N> data{};\n    std::size_t head=0,used=0;\npublic:\n    bool push(int value) {\n        if(used==N) return false; // Explicit reject-new policy.\n        data[(head+used)%N]=value; ++used; return true;\n    }\n    std::optional<int> pop() {\n        if(used==0) return std::nullopt;\n        int value=data[head];head=(head+1)%N;--used;return value;\n    }\n    std::size_t size() const {return used;}\n};\nint main() {\n    Ring<3> q;\n    assert(q.push(10)&&q.push(20)&&q.push(30));\n    std::cout<<\"full accepts \"<<q.push(40)<<'\\n';\n    auto first=q.pop(); assert(first); std::cout<<\"pop \"<<*first<<'\\n';\n    assert(q.push(40));\n    while(auto v=q.pop()) std::cout<<*v<<' ';\n    std::cout<<'\\n';\n    std::size_t checks=0;\n    for(unsigned mask=0;mask<4096;++mask) {\n        Ring<3> test;std::deque<int> reference;\n        for(unsigned step=0;step<12;++step) {\n            if(mask&(1u<<step)) {\n                bool expected=reference.size()<3;\n                assert(test.push(static_cast<int>(step))==expected);\n                if(expected) reference.push_back(static_cast<int>(step));\n            } else {\n                auto v=test.pop();assert(v.has_value()==!reference.empty());\n                if(v){assert(*v==reference.front());reference.pop_front();}\n            }\n            assert(test.size()==reference.size());++checks;\n        }\n    }\n    std::cout<<\"checked \"<<checks<<\" queue operations\\n\";\n}\n",
    "prerequisites": [
      "vector-lifetime"
    ],
    "quick": "<p><strong>A bounded FIFO must define full and empty behavior.</strong> This ring stores three integers, rejects a new value when full, and returns optional on pop so empty cannot be confused with a valid value.</p><p>Analogy: numbered parking bays reused in a circle. Limit: slot reuse is legal only after the previous user has finished.</p>",
    "understand": "<h3>Separate location from occupancy</h3><p>head identifies the next item to remove; used counts occupied slots. Insert at (head+used)%N. Pop advances head modulo N and decreases used. Occupancy disambiguates full and empty, so all N slots can be used.</p><p>Push 10,20,30: full. Push 40 is rejected without changing the queue. Pop 10, then push 40 into the freed slot. Logical order is now 20,30,40 even though physical storage has wrapped.</p><h3>Explicit failure</h3><p>push returns false on full. pop returns nullopt on empty. Callers must handle both. A successful return is not a license to ignore downstream processing or resource ownership.</p>",
    "deep": "<h3>Bounded work and storage</h3><p>Each operation performs constant work with O(N) inline storage. This integer example performs no per-operation allocation. Generalizing to arbitrary T requires deliberate construction/destruction and exception handling; an array of T constructs every slot up front and imposes requirements this integer-only API avoids.</p><h3>Real camera overload</h3><p>Reject-new preserves queued frames but may increase the age of what eventually gets processed. Drop-oldest favors recent data but must release the dropped frame safely. Blocking introduces backpressure and can stall capture. These policies cannot be substituted silently.</p><p>Queue capacity limits waiting items, not every in-flight frame held by inference or rendering. Releasing a queue slot does not prove GPU completion. Keep ownership and completion events explicit.</p><h3>Concurrency is a separate lesson</h3><p>This implementation is single-threaded. Sharing it between capture and inference threads without synchronization creates data races. Atomic indices alone do not automatically establish publication, element lifetime or safe reuse. A mutex-based queue is a separate valid design; a lock-free SPSC queue needs a full memory-order proof.</p><p>Tests enumerate all 4,096 push/pop schedules of length 12, checking 49,152 operations against std::deque, including full rejection, empty pops and wraparound. This does not test multithreading. Practice: change capacity to one and rerun adapted tests; design a return value that reports an evicted element before attempting drop-oldest.</p><p>The assertions are an executable test harness and require assertions enabled (no NDEBUG). Some test operations deliberately occur inside assert; do not reuse that harness pattern in production control flow.</p>",
    "quiz": {
      "q": "When this queue is full, push(40) does what?",
      "options": [
        "Drops the oldest",
        "Returns false without changing the queue",
        "Blocks"
      ],
      "answer": 1,
      "why": "The API explicitly implements reject-new; other policies need different contracts."
    },
    "cards": [
      [
        "Fill",
        "Append 10,20,30."
      ],
      [
        "Reject",
        "40 cannot enter; existing order is unchanged."
      ],
      [
        "Pop",
        "Remove 10; free one slot."
      ],
      [
        "Wrap",
        "Insert 40 at physical slot zero."
      ]
    ],
    "sources": [
      [
        "C++ working draft: array",
        "https://eel.is/c++draft/array"
      ],
      [
        "C++ working draft: optional",
        "https://eel.is/c++draft/optional"
      ]
    ],
    "scenarios": [
      {
        "id": "ring",
        "title": "A queue needs an overload policy",
        "file": "bounded_ring.cpp",
        "code": "#include <array>\n#include <cassert>\n#include <cstddef>\n#include <deque>\n#include <iostream>\n#include <optional>\ntemplate<std::size_t N> class Ring {\n    static_assert(N>0,\"capacity must be positive\");\n    std::array<int,N> data{};\n    std::size_t head=0,used=0;\npublic:\n    bool push(int value) {\n        if(used==N) return false; // Explicit reject-new policy.\n        data[(head+used)%N]=value; ++used; return true;\n    }\n    std::optional<int> pop() {\n        if(used==0) return std::nullopt;\n        int value=data[head];head=(head+1)%N;--used;return value;\n    }\n    std::size_t size() const {return used;}\n};\nint main() {\n    Ring<3> q;\n    assert(q.push(10)&&q.push(20)&&q.push(30));\n    std::cout<<\"full accepts \"<<q.push(40)<<'\\n';\n    auto first=q.pop(); assert(first); std::cout<<\"pop \"<<*first<<'\\n';\n    assert(q.push(40));\n    while(auto v=q.pop()) std::cout<<*v<<' ';\n    std::cout<<'\\n';\n    std::size_t checks=0;\n    for(unsigned mask=0;mask<4096;++mask) {\n        Ring<3> test;std::deque<int> reference;\n        for(unsigned step=0;step<12;++step) {\n            if(mask&(1u<<step)) {\n                bool expected=reference.size()<3;\n                assert(test.push(static_cast<int>(step))==expected);\n                if(expected) reference.push_back(static_cast<int>(step));\n            } else {\n                auto v=test.pop();assert(v.has_value()==!reference.empty());\n                if(v){assert(*v==reference.front());reference.pop_front();}\n            }\n            assert(test.size()==reference.size());++checks;\n        }\n    }\n    std::cout<<\"checked \"<<checks<<\" queue operations\\n\";\n}\n",
        "output": "full accepts 0\npop 10\n20 30 40 \nchecked 49152 queue operations\n",
        "note": "Explained trace of the supplied example. Edited code runs independently.",
        "steps": [
          {
            "label": "Fill",
            "detail": "Append 10,20,30."
          },
          {
            "label": "Reject",
            "detail": "40 cannot enter; existing order is unchanged."
          },
          {
            "label": "Pop",
            "detail": "Remove 10; free one slot."
          },
          {
            "label": "Wrap",
            "detail": "Insert 40 at physical slot zero."
          }
        ],
        "frames": [
          {
            "expression": "Fill",
            "objects": [
              {
                "name": "State",
                "detail": "head 0; used 3"
              }
            ]
          },
          {
            "expression": "Reject",
            "objects": [
              {
                "name": "State",
                "detail": "10,20,30"
              }
            ]
          },
          {
            "expression": "Pop",
            "objects": [
              {
                "name": "State",
                "detail": "head 1; used 2"
              }
            ]
          },
          {
            "expression": "Wrap",
            "objects": [
              {
                "name": "State",
                "detail": "logical 20,30,40"
              }
            ]
          }
        ]
      }
    ]
  }
]);
