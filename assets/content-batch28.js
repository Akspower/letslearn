window.STUDIO_DATA.lessons.push(...[
  {
    "id": "iterator-erase",
    "number": "41",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-19",
    "title": "Logical removal is not container erasure",
    "subtitle": "Connect semantics, design decisions and measurable evidence.",
    "time": "35 min",
    "tag": "C++ \u00b7 Practical design",
    "keywords": "Logical removal is not container erasure iterator erase strategy adapter factory observer state AoS SoA layout",
    "file": "iterator_erase.cpp",
    "code": "#include <algorithm>\n#include <cassert>\n#include <iostream>\n#include <vector>\nstd::vector<int> filter(std::vector<int> v){\n    auto new_end=std::remove_if(v.begin(),v.end(),[](int x){return x<0;});\n    v.erase(new_end,v.end());return v;\n}\nint main(){\n    std::vector<int> v{3,-1,0,-2,5};\n    auto end=std::remove_if(v.begin(),v.end(),[](int x){return x<0;});\n    std::cout<<\"size before erase \"<<v.size()<<\" retained \"<<(end-v.begin())<<'\\n';\n    v.erase(end,v.end());for(int x:v)std::cout<<x<<' ';std::cout<<'\\n';\n    unsigned checked=0;\n    for(unsigned n=0;n<=6;++n){unsigned total=1;for(unsigned i=0;i<n;++i)total*=3;\n        for(unsigned mask=0;mask<total;++mask){auto digits=mask;std::vector<int> input,expected;\n            for(unsigned i=0;i<n;++i){int x=int(digits%3)-1;digits/=3;input.push_back(x);if(x>=0)expected.push_back(x);}\n            assert(filter(input)==expected);++checked;}}\n    std::cout<<\"checked \"<<checked<<\" filters\\n\";\n}\n",
    "prerequisites": [
      "vector-lifetime"
    ],
    "quick": "<p><strong>remove_if compacts retained values and returns a new logical end. It does not change vector size. Erase the tail explicitly to destroy removed slots and update size.</strong></p>",
    "understand": "<p>Analogy: move the wanted papers to the front of a tray, then clear the unused tail. The remaining tail contents are not a reliable list of the rejected papers.</p><h3>Trace the two operations</h3><p>Starting with 3,-1,0,-2,5, the predicate rejects negative values. remove_if preserves retained order: 3,0,5 occupy the prefix. The vector still has five elements, but the returned iterator is three positions from begin. erase(new_end,end) reduces size to three.</p><p>The trailing values after remove_if are valid but unspecified; do not print them as a guaranteed output. remove_if moves values by assignment and does not magically release every resource associated with a selected original position in the way an identity-based erase might suggest.</p>",
    "deep": "<h3>Iterator discipline</h3><p>Iterators identify positions in a range. End is a sentinel position and must not be dereferenced. vector::erase invalidates iterators and references at or after the erasure point, including the old end. When removing individual elements in a loop, use the iterator returned by erase and increment only in the keep branch; incrementing an invalidated iterator is not safe.</p><p>The erase-remove idiom performs linear compaction and one tail erase. Erasing repeatedly near the beginning can shift many elements and become quadratic. C++20 std::erase_if offers a direct container-level spelling; the supplied code deliberately works in both C++17 and C++20.</p><h3>Algorithms and views</h3><p>Algorithms operate on ranges; container methods manage storage. A lazy filter view does not erase elements and does not materialize a new vector. Its results can depend on the underlying range and its lifetime. Do not return a borrowed lazy view of a local container. When a stable snapshot is needed, materialize an owning result and account for its allocation cost.</p><h3>Contracts and tests</h3><p>The predicate must not invalidate the iterated range. Keep it simple and avoid changing the vector from inside the predicate. The test enumerates 1,093 sequences of length 0..6 over -1,0,1 and compares with explicit append-if-kept logic. Empty, all-rejected and all-retained cases occur in the set.</p><p>Practice: retain only positive values, update the reference and predict zero handling. Write a correct erase-while-iterating variant, compare outputs, then reason about its worst-case movement cost. In detection pipelines, distinguish removing a value from releasing asynchronous ownership of its frame.</p>",
    "quiz": {
      "q": "What is vector size immediately after remove_if?",
      "options": [
        "Original size",
        "Number retained"
      ],
      "answer": 0,
      "why": "remove_if returns a logical boundary; only the following erase changes vector size."
    },
    "cards": [
      [
        "Start",
        "Five live elements occupy the vector."
      ],
      [
        "Compact",
        "Retained values form a stable prefix."
      ],
      [
        "Erase tail",
        "Destroy trailing elements and update size."
      ],
      [
        "Verify",
        "Reference appends only nonnegative values."
      ]
    ],
    "sources": [
      [
        "C++ working draft",
        "https://eel.is/c++draft/alg.remove"
      ]
    ],
    "scenarios": [
      {
        "id": "iterator-erase",
        "title": "Logical removal is not container erasure",
        "file": "iterator_erase.cpp",
        "code": "#include <algorithm>\n#include <cassert>\n#include <iostream>\n#include <vector>\nstd::vector<int> filter(std::vector<int> v){\n    auto new_end=std::remove_if(v.begin(),v.end(),[](int x){return x<0;});\n    v.erase(new_end,v.end());return v;\n}\nint main(){\n    std::vector<int> v{3,-1,0,-2,5};\n    auto end=std::remove_if(v.begin(),v.end(),[](int x){return x<0;});\n    std::cout<<\"size before erase \"<<v.size()<<\" retained \"<<(end-v.begin())<<'\\n';\n    v.erase(end,v.end());for(int x:v)std::cout<<x<<' ';std::cout<<'\\n';\n    unsigned checked=0;\n    for(unsigned n=0;n<=6;++n){unsigned total=1;for(unsigned i=0;i<n;++i)total*=3;\n        for(unsigned mask=0;mask<total;++mask){auto digits=mask;std::vector<int> input,expected;\n            for(unsigned i=0;i<n;++i){int x=int(digits%3)-1;digits/=3;input.push_back(x);if(x>=0)expected.push_back(x);}\n            assert(filter(input)==expected);++checked;}}\n    std::cout<<\"checked \"<<checked<<\" filters\\n\";\n}\n",
        "output": "size before erase 5 retained 3\n3 0 5 \nchecked 1093 filters\n",
        "note": "Trace for the supplied code. Edited source executes independently; tests require assertions enabled.",
        "steps": [
          {
            "label": "Start",
            "detail": "Five live elements occupy the vector."
          },
          {
            "label": "Compact",
            "detail": "Retained values form a stable prefix."
          },
          {
            "label": "Erase tail",
            "detail": "Destroy trailing elements and update size."
          },
          {
            "label": "Verify",
            "detail": "Reference appends only nonnegative values."
          }
        ],
        "frames": [
          {
            "expression": "Start",
            "objects": [
              {
                "name": "State",
                "detail": "size=5"
              }
            ]
          },
          {
            "expression": "Compact",
            "objects": [
              {
                "name": "State",
                "detail": "3,0,5; logical length=3"
              }
            ]
          },
          {
            "expression": "Erase tail",
            "objects": [
              {
                "name": "State",
                "detail": "size=3"
              }
            ]
          },
          {
            "expression": "Verify",
            "objects": [
              {
                "name": "State",
                "detail": "1093 sequences"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "strategy-pipeline",
    "number": "42",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-28",
    "title": "Separate the decision from its replaceable mechanism",
    "subtitle": "Connect semantics, design decisions and measurable evidence.",
    "time": "35 min",
    "tag": "C++ \u00b7 Practical design",
    "keywords": "Separate the decision from its replaceable mechanism iterator erase strategy adapter factory observer state AoS SoA layout",
    "file": "strategy_pipeline.cpp",
    "code": "#include <cassert>\n#include <iostream>\n#include <vector>\nstruct Detector {virtual ~Detector()=default;virtual std::vector<int> scores(int frame_id)=0;};\nclass FixedDetector final:public Detector {\npublic: std::vector<int> scores(int frame_id) override {return {frame_id,80,95};}\n};\nclass RecordingDetector final:public Detector {\npublic: int calls=0,last=-1;std::vector<int> scores(int id) override {++calls;last=id;return {49,50,51};}\n};\nclass Pipeline {\n    Detector& detector; // Borrowed; detector must outlive this pipeline.\n    int threshold;\npublic:\n    Pipeline(Detector& d,int t):detector(d),threshold(t){}\n    unsigned process(int frame){unsigned count=0;for(int score:detector.scores(frame))if(score>=threshold)++count;return count;}\n};\nint main(){\n    FixedDetector detector;Pipeline real(detector,90);\n    std::cout<<\"accepted \"<<real.process(7)<<'\\n';\n    RecordingDetector fake;Pipeline test(fake,50);\n    assert(test.process(42)==2);assert(fake.calls==1&&fake.last==42);\n    std::cout<<\"fake calls \"<<fake.calls<<\" frame \"<<fake.last<<'\\n';\n    for(int threshold=48;threshold<=52;++threshold){RecordingDetector f;Pipeline p(f,threshold);unsigned expected=0;for(int s:{49,50,51})if(s>=threshold)++expected;assert(p.process(0)==expected);}\n    std::cout<<\"checked 5 thresholds\\n\";\n}\n",
    "prerequisites": [
      "vector-lifetime"
    ],
    "quick": "<p><strong>A strategy supplies replaceable behavior behind a narrow contract. A pipeline can be tested using a controlled implementation without invoking camera hardware or inference.</strong></p>",
    "understand": "<p>Analogy: the same inspection station accepts different measuring instruments while keeping its acceptance rule. The instrument interface must still define what its measurements mean.</p><h3>Read the boundary</h3><p>Detector returns integer scores for a frame ID. Pipeline applies the threshold. FixedDetector is a synthetic implementation, not a real model. RecordingDetector returns known scores while recording the call. The test verifies both acceptance logic and the frame ID passed across the boundary.</p><p>Pipeline borrows Detector by reference. In main, the detector is declared before the pipeline, so it outlives the pipeline. The virtual destructor supports correct polymorphic destruction if ownership is later expressed through an owning base handle.</p>",
    "deep": "<h3>Different patterns answer different questions</h3><p>Strategy replaces an algorithm. Adapter translates an existing API into a required interface\u2014for example a vendor result format into project scores. Factory decides which implementation to construct and returns a clear owning result. Observer distributes notifications and requires subscriber-lifetime and callback-removal rules. State changes legal behavior across lifecycle phases such as stopped, running and draining. Do not introduce every pattern merely because its name appears in an architecture diagram.</p><h3>Testability and costs</h3><p>Injecting the detector removes a hidden global dependency and permits deterministic tests. A virtual call has implementation-dependent dispatch cost; measure it in the real workload rather than assuming it dominates inference. Templates or callable parameters can provide compile-time alternatives, but may expose more implementation in headers and increase instantiations. Choose a boundary for ownership, replacement and deployment needs.</p><p>This demonstration returns a vector by value and can allocate. A strict real-time API might use caller-provided storage and return a count/status. That requires an explicit capacity, truncation and failure policy; replacing the vector with a pointer alone is not sufficient.</p><h3>Limits and exercises</h3><p>The score range, error reporting, cancellation and threading policy must be specified before production use. The fake checks collaboration, not GPU correctness or model accuracy. Tests cover the inclusive threshold boundary using 49,50,51 and five thresholds.</p><p>Practice: add a detector that returns no scores, then an explicit failure result. Keep failure distinct from a valid empty result. Introduce an adapter for a different score scale and test conversion independently. Do not retain callbacks that borrow a destroyed pipeline.</p>",
    "quiz": {
      "q": "Does a fake detector prove TensorRT inference correctness?",
      "options": [
        "Yes",
        "No"
      ],
      "answer": 1,
      "why": "It tests the pipeline contract and decision logic, not the real inference backend."
    },
    "cards": [
      [
        "Inject",
        "Pipeline borrows a detector with a documented lifetime."
      ],
      [
        "Call",
        "Forward the frame identifier once."
      ],
      [
        "Decide",
        "Use an inclusive threshold of 50."
      ],
      [
        "Verify",
        "Check output and collaboration separately."
      ]
    ],
    "sources": [],
    "scenarios": [
      {
        "id": "strategy-pipeline",
        "title": "Separate the decision from its replaceable mechanism",
        "file": "strategy_pipeline.cpp",
        "code": "#include <cassert>\n#include <iostream>\n#include <vector>\nstruct Detector {virtual ~Detector()=default;virtual std::vector<int> scores(int frame_id)=0;};\nclass FixedDetector final:public Detector {\npublic: std::vector<int> scores(int frame_id) override {return {frame_id,80,95};}\n};\nclass RecordingDetector final:public Detector {\npublic: int calls=0,last=-1;std::vector<int> scores(int id) override {++calls;last=id;return {49,50,51};}\n};\nclass Pipeline {\n    Detector& detector; // Borrowed; detector must outlive this pipeline.\n    int threshold;\npublic:\n    Pipeline(Detector& d,int t):detector(d),threshold(t){}\n    unsigned process(int frame){unsigned count=0;for(int score:detector.scores(frame))if(score>=threshold)++count;return count;}\n};\nint main(){\n    FixedDetector detector;Pipeline real(detector,90);\n    std::cout<<\"accepted \"<<real.process(7)<<'\\n';\n    RecordingDetector fake;Pipeline test(fake,50);\n    assert(test.process(42)==2);assert(fake.calls==1&&fake.last==42);\n    std::cout<<\"fake calls \"<<fake.calls<<\" frame \"<<fake.last<<'\\n';\n    for(int threshold=48;threshold<=52;++threshold){RecordingDetector f;Pipeline p(f,threshold);unsigned expected=0;for(int s:{49,50,51})if(s>=threshold)++expected;assert(p.process(0)==expected);}\n    std::cout<<\"checked 5 thresholds\\n\";\n}\n",
        "output": "accepted 1\nfake calls 1 frame 42\nchecked 5 thresholds\n",
        "note": "Trace for the supplied code. Edited source executes independently; tests require assertions enabled.",
        "steps": [
          {
            "label": "Inject",
            "detail": "Pipeline borrows a detector with a documented lifetime."
          },
          {
            "label": "Call",
            "detail": "Forward the frame identifier once."
          },
          {
            "label": "Decide",
            "detail": "Use an inclusive threshold of 50."
          },
          {
            "label": "Verify",
            "detail": "Check output and collaboration separately."
          }
        ],
        "frames": [
          {
            "expression": "Inject",
            "objects": [
              {
                "name": "State",
                "detail": "Detector&"
              }
            ]
          },
          {
            "expression": "Call",
            "objects": [
              {
                "name": "State",
                "detail": "frame=42"
              }
            ]
          },
          {
            "expression": "Decide",
            "objects": [
              {
                "name": "State",
                "detail": "49 rejected;50,51 kept"
              }
            ]
          },
          {
            "expression": "Verify",
            "objects": [
              {
                "name": "State",
                "detail": "count=2;calls=1"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "layout-compare",
    "number": "43",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-29",
    "title": "Choose data layout for the fields you actually read",
    "subtitle": "Connect semantics, design decisions and measurable evidence.",
    "time": "35 min",
    "tag": "C++ \u00b7 Practical design",
    "keywords": "Choose data layout for the fields you actually read iterator erase strategy adapter factory observer state AoS SoA layout",
    "file": "layout_compare.cpp",
    "code": "#include <cassert>\n#include <cstddef>\n#include <iostream>\n#include <vector>\nstruct Point {int x,y,z;};\nlong long sum_aos(const std::vector<Point>& p){long long sum=0;for(const auto& v:p)sum+=v.x;return sum;}\nlong long sum_soa(const std::vector<int>& x){long long sum=0;for(int v:x)sum+=v;return sum;}\nint main(){\n    std::vector<Point> points{{1,10,100},{2,20,200},{3,30,300}};\n    std::vector<int> x;for(auto p:points)x.push_back(p.x);\n    std::cout<<\"AoS \"<<sum_aos(points)<<\" SoA \"<<sum_soa(x)<<'\\n';\n    for(std::size_t n=0;n<=256;++n){std::vector<Point> a;std::vector<int> b;\n        for(std::size_t i=0;i<n;++i){int value=int(i%17)-8;a.push_back({value,1,2});b.push_back(value);}\n        assert(sum_aos(a)==sum_soa(b));}\n    std::cout<<\"checked 257 sizes\\n\";\n}\n",
    "prerequisites": [
      "vector-lifetime"
    ],
    "quick": "<p><strong>Array of structures groups fields per object. Structure of arrays groups one field across objects. Their performance depends on access patterns, target hardware and conversion costs.</strong></p>",
    "understand": "<p>Analogy: complete customer folders versus separate columns of names, addresses and scores. Reading one column favors one arrangement; processing whole records can favor another.</p><h3>Same result, different access pattern</h3><p>The AoS vector stores Point objects with x,y,z together. The SoA-style x vector stores only x components for this operation. Both sum to six. Each algorithm visits n values and has O(n) work; big-O alone does not describe cache traffic or vectorization.</p><p>When reading only x, adjacent x values in AoS are separated by sizeof(Point), while the x vector is contiguous. Actual layout can contain padding. This program does not assume a fixed sizeof(int), record size or cache-line width.</p>",
    "deep": "<h3>Do not turn a layout preference into a benchmark claim</h3><p>The executable verifies numerical equivalence, not speed. A smaller useful stride can reduce unnecessary fetched fields and help SIMD, but cache reuse, prefetching, alignment, compiler transformations and memory bandwidth determine the result. If a consumer needs all fields of each point, AoS can offer convenient locality and simpler ownership.</p><p>A complete SoA representation needs coordinated x,y,z lengths and index identity. Inserting or removing one point must update every column consistently. A view of one column still borrows its owner. Conversion has a cost; repeated AoS-to-SoA copies can outweigh a faster kernel.</p><h3>Measure a controlled workload</h3><p>Use the same values, result checks, compiler optimization flags and target architecture. Measure several realistic sizes, warm-up separately, repeat runs and report distribution rather than one best number. Keep output outside the timed loop and consume the result so dead-code elimination cannot erase the work. Decide explicitly whether allocation and conversion belong inside the measured operation.</p><p>Record the actual compiler and flags before discussing assembly or SIMD. A CPU loop does not establish CUDA coalescing, DMA compatibility or Jetson zero-copy behavior. AoSoA tiles are another design option when vector width and multi-field access motivate a compromise; they need their own invariant and evidence.</p><h3>Verification and extension</h3><p>Both implementations are compared for 257 sizes, including empty input and signed values. The bounded integer fixture makes long long accumulation safe; larger real domains still need overflow analysis. Practice: sum x+y+z, compare traffic assumptions, then benchmark both workloads. Add ownership and alignment requirements before replacing vector storage with a pool.</p>",
    "quiz": {
      "q": "Do equal outputs prove SoA is faster?",
      "options": [
        "Yes",
        "No"
      ],
      "answer": 1,
      "why": "Correctness tests establish equivalence; performance requires controlled measurement."
    },
    "cards": [
      [
        "AoS",
        "Read x from each complete Point."
      ],
      [
        "Extract",
        "Create a separate x column; this copies data."
      ],
      [
        "Compute",
        "Both implementations sum the same selected values."
      ],
      [
        "Interpret",
        "Correctness equality does not measure speed."
      ]
    ],
    "sources": [],
    "scenarios": [
      {
        "id": "layout-compare",
        "title": "Choose data layout for the fields you actually read",
        "file": "layout_compare.cpp",
        "code": "#include <cassert>\n#include <cstddef>\n#include <iostream>\n#include <vector>\nstruct Point {int x,y,z;};\nlong long sum_aos(const std::vector<Point>& p){long long sum=0;for(const auto& v:p)sum+=v.x;return sum;}\nlong long sum_soa(const std::vector<int>& x){long long sum=0;for(int v:x)sum+=v;return sum;}\nint main(){\n    std::vector<Point> points{{1,10,100},{2,20,200},{3,30,300}};\n    std::vector<int> x;for(auto p:points)x.push_back(p.x);\n    std::cout<<\"AoS \"<<sum_aos(points)<<\" SoA \"<<sum_soa(x)<<'\\n';\n    for(std::size_t n=0;n<=256;++n){std::vector<Point> a;std::vector<int> b;\n        for(std::size_t i=0;i<n;++i){int value=int(i%17)-8;a.push_back({value,1,2});b.push_back(value);}\n        assert(sum_aos(a)==sum_soa(b));}\n    std::cout<<\"checked 257 sizes\\n\";\n}\n",
        "output": "AoS 6 SoA 6\nchecked 257 sizes\n",
        "note": "Trace for the supplied code. Edited source executes independently; tests require assertions enabled.",
        "steps": [
          {
            "label": "AoS",
            "detail": "Read x from each complete Point."
          },
          {
            "label": "Extract",
            "detail": "Create a separate x column; this copies data."
          },
          {
            "label": "Compute",
            "detail": "Both implementations sum the same selected values."
          },
          {
            "label": "Interpret",
            "detail": "Correctness equality does not measure speed."
          }
        ],
        "frames": [
          {
            "expression": "AoS",
            "objects": [
              {
                "name": "State",
                "detail": "(1,10,100),(2,20,200),(3,30,300)"
              }
            ]
          },
          {
            "expression": "Extract",
            "objects": [
              {
                "name": "State",
                "detail": "1,2,3"
              }
            ]
          },
          {
            "expression": "Compute",
            "objects": [
              {
                "name": "State",
                "detail": "6"
              }
            ]
          },
          {
            "expression": "Interpret",
            "objects": [
              {
                "name": "State",
                "detail": "257 sizes checked"
              }
            ]
          }
        ]
      }
    ]
  }
]);
