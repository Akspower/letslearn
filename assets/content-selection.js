window.STUDIO_DATA.lessons.push(...[
  {
    "id": "detection-reduce",
    "number": "30",
    "path": 1,
    "subject": "cpp",
    "topic": "DSA-01",
    "title": "One winner per ID needs a tie policy",
    "subtitle": "Define identity, ordering and resource costs before optimizing.",
    "time": "35 min",
    "tag": "C++ \u00b7 Selection algorithms",
    "keywords": "hash map unordered_map sort comparator strict weak ordering heap priority_queue top k detection filtering",
    "file": "detection_reduce.cpp",
    "code": "#include <algorithm>\n#include <cassert>\n#include <iostream>\n#include <map>\n#include <unordered_map>\n#include <vector>\nstruct Detection { int id, score, sequence; }; // score: integer 0..100\nstd::vector<Detection> reduce(const std::vector<Detection>& input) {\n    std::unordered_map<int,Detection> best;\n    best.reserve(input.size());\n    for(const auto& d:input) {\n        auto found=best.find(d.id);\n        if(found==best.end()) best.emplace(d.id,d);\n        else if(d.score>found->second.score) found->second=d;\n        // Equal score retains first arrival, independent of sequence value.\n    }\n    std::vector<Detection> out;\n    for(const auto& entry:best) out.push_back(entry.second);\n    std::sort(out.begin(),out.end(),[](const auto& a,const auto& b){return a.id<b.id;});\n    return out;\n}\nint main() {\n    for(auto d:reduce({{2,80,0},{1,90,1},{2,95,2},{1,90,3}}))\n        std::cout<<d.id<<' '<<d.score<<' '<<d.sequence<<'\\n';\n    std::size_t checks=0;\n    for(unsigned n=0;n<=5;++n) {\n        unsigned total=1;for(unsigned i=0;i<n;++i) total*=4;\n        for(unsigned mask=0;mask<total;++mask) {\n            auto digits=mask;std::vector<Detection> in;\n            for(unsigned i=0;i<n;++i){unsigned x=digits%4;digits/=4;in.push_back({int(x/2),int(x%2),int(i)});}\n            auto got=reduce(in);std::map<int,Detection> reference;\n            for(auto d:in){auto it=reference.find(d.id);if(it==reference.end()||d.score>it->second.score)reference.insert_or_assign(d.id,d);}\n            assert(got.size()==reference.size());std::size_t i=0;\n            for(const auto& p:reference){assert(got[i].id==p.second.id&&got[i].score==p.second.score&&got[i].sequence==p.second.sequence);++i;}\n            ++checks;\n        }\n    }\n    std::cout<<\"checked \"<<checks<<\" reductions\\n\";\n}\n",
    "prerequisites": [
      "vector-lifetime"
    ],
    "quick": "<p><strong>Use a key to group; use a rule to choose.</strong> This example retains the highest score for each ID and keeps the first arrival on equal scores. It sorts the final winners by ID so hash-table iteration order never leaks into output.</p><p>Analogy: one scoreboard entry per competitor. Limit: the meaning of an ID is an application contract, not a property of the container.</p>",
    "understand": "<h3>Three independent decisions</h3><p>The key is detection ID. The winner is the highest integer score. The output order is ascending ID. These are separate choices. For ID 2, score 95 replaces 80; for ID 1, the second score 90 does not replace the first.</p><p>find checks existence without inserting. On a missing key, emplace creates the entry; on a better score, assignment replaces its mapped value. operator[] would insert a missing default value, which is often surprising in read-only lookup code.</p><h3>What is an ID?</h3><p>If ID means class label, this filter keeps one detection per class and can discard other real cars. If it means track ID, it keeps one candidate per tracked identity. Neither operation is non-maximum suppression: NMS compares spatial overlap under a separate policy. Pick the meaning before choosing the data structure.</p>",
    "deep": "<h3>Hashing is a contract, not guaranteed constant latency</h3><p>Equivalent keys must produce equal hashes; collisions do not mean keys are equal. Equality resolves collisions. Average lookup is constant time under the container model; worst-case lookup is linear. For n inputs and u unique IDs, this approach has expected O(n + u log u) time including deterministic output sorting, and O(u) stored entries. reserve(input.size()) may allocate bucket capacity proportional to n even when u is smaller: it trades memory for fewer rehashes.</p><p>Rehash invalidates iterators but not pointers/references to surviving elements. Erasing an element invalidates handles to that element. Do not keep an iterator across insertions that can rehash. The example does not retain one between iterations.</p><h3>Ordered versus unordered</h3><p>std::map maintains key ordering with logarithmic operations; unordered_map provides average constant lookup without a sorted iteration contract. Small fixed ID domains can use an indexed array plus an explicit present flag. Benchmark the actual workload, including allocation and cache behavior.</p><h3>Comparator correctness</h3><p>The final sort uses a.id &lt; b.id. Using &lt;= is invalid because an element would compare before itself. A comparator must define a strict weak ordering. For floating scores, define how NaN and nonfinite values are rejected or ordered before sorting; integer test scores avoid that issue here.</p><p>The test enumerates 1,365 sequences and compares winners, scores, tie retention and ordering against an ordered-map reference. Practice: change to last-arrival-wins by changing the tie rule, then change the reference intentionally. For production float confidences, validate their domain and make the tie policy explicit.</p>",
    "quiz": {
      "q": "Does this per-class winner filter perform NMS?",
      "options": [
        "Yes",
        "No"
      ],
      "answer": 1,
      "why": "It compares keys and scores, not bounding-box overlap."
    },
    "cards": [
      [
        "ID 2 arrives",
        "No stored winner; insert score 80."
      ],
      [
        "ID 1 arrives",
        "Insert score 90."
      ],
      [
        "Better ID 2",
        "Replace 80 with 95."
      ],
      [
        "Tie on ID 1",
        "Keep the first arrival, then sort output by ID."
      ]
    ],
    "sources": [
      [
        "C++ working draft",
        "https://eel.is/c++draft/unord.req"
      ]
    ],
    "scenarios": [
      {
        "id": "detection-reduce",
        "title": "One winner per ID needs a tie policy",
        "file": "detection_reduce.cpp",
        "code": "#include <algorithm>\n#include <cassert>\n#include <iostream>\n#include <map>\n#include <unordered_map>\n#include <vector>\nstruct Detection { int id, score, sequence; }; // score: integer 0..100\nstd::vector<Detection> reduce(const std::vector<Detection>& input) {\n    std::unordered_map<int,Detection> best;\n    best.reserve(input.size());\n    for(const auto& d:input) {\n        auto found=best.find(d.id);\n        if(found==best.end()) best.emplace(d.id,d);\n        else if(d.score>found->second.score) found->second=d;\n        // Equal score retains first arrival, independent of sequence value.\n    }\n    std::vector<Detection> out;\n    for(const auto& entry:best) out.push_back(entry.second);\n    std::sort(out.begin(),out.end(),[](const auto& a,const auto& b){return a.id<b.id;});\n    return out;\n}\nint main() {\n    for(auto d:reduce({{2,80,0},{1,90,1},{2,95,2},{1,90,3}}))\n        std::cout<<d.id<<' '<<d.score<<' '<<d.sequence<<'\\n';\n    std::size_t checks=0;\n    for(unsigned n=0;n<=5;++n) {\n        unsigned total=1;for(unsigned i=0;i<n;++i) total*=4;\n        for(unsigned mask=0;mask<total;++mask) {\n            auto digits=mask;std::vector<Detection> in;\n            for(unsigned i=0;i<n;++i){unsigned x=digits%4;digits/=4;in.push_back({int(x/2),int(x%2),int(i)});}\n            auto got=reduce(in);std::map<int,Detection> reference;\n            for(auto d:in){auto it=reference.find(d.id);if(it==reference.end()||d.score>it->second.score)reference.insert_or_assign(d.id,d);}\n            assert(got.size()==reference.size());std::size_t i=0;\n            for(const auto& p:reference){assert(got[i].id==p.second.id&&got[i].score==p.second.score&&got[i].sequence==p.second.sequence);++i;}\n            ++checks;\n        }\n    }\n    std::cout<<\"checked \"<<checks<<\" reductions\\n\";\n}\n",
        "output": "1 90 1\n2 95 2\nchecked 1365 reductions\n",
        "note": "Trace follows the supplied example; arbitrary editor changes run independently.",
        "steps": [
          {
            "label": "ID 2 arrives",
            "detail": "No stored winner; insert score 80."
          },
          {
            "label": "ID 1 arrives",
            "detail": "Insert score 90."
          },
          {
            "label": "Better ID 2",
            "detail": "Replace 80 with 95."
          },
          {
            "label": "Tie on ID 1",
            "detail": "Keep the first arrival, then sort output by ID."
          }
        ],
        "frames": [
          {
            "expression": "ID 2 arrives",
            "objects": [
              {
                "name": "Selection state",
                "detail": "2 \u2192 80"
              }
            ]
          },
          {
            "expression": "ID 1 arrives",
            "objects": [
              {
                "name": "Selection state",
                "detail": "1 \u2192 90; 2 \u2192 80"
              }
            ]
          },
          {
            "expression": "Better ID 2",
            "objects": [
              {
                "name": "Selection state",
                "detail": "1 \u2192 90; 2 \u2192 95"
              }
            ]
          },
          {
            "expression": "Tie on ID 1",
            "objects": [
              {
                "name": "Selection state",
                "detail": "1:90 sequence 1; 2:95 sequence 2"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "top-k-selection",
    "number": "31",
    "path": 1,
    "subject": "cpp",
    "topic": "DSA-02",
    "title": "Keep the strongest candidates with a small heap",
    "subtitle": "Define identity, ordering and resource costs before optimizing.",
    "time": "35 min",
    "tag": "C++ \u00b7 Selection algorithms",
    "keywords": "hash map unordered_map sort comparator strict weak ordering heap priority_queue top k detection filtering",
    "file": "top_k.cpp",
    "code": "#include <algorithm>\n#include <cassert>\n#include <functional>\n#include <iostream>\n#include <queue>\n#include <vector>\nstd::vector<int> top_k(const std::vector<int>& values,std::size_t k) {\n    if(k==0) return {};\n    std::priority_queue<int,std::vector<int>,std::greater<int>> kept;\n    for(int x:values) {\n        if(kept.size()<k) kept.push(x);\n        else if(x>kept.top()){kept.pop();kept.push(x);}\n    }\n    std::vector<int> result;\n    while(!kept.empty()){result.push_back(kept.top());kept.pop();}\n    std::reverse(result.begin(),result.end());return result;\n}\nint main() {\n    for(int v:top_k({8,3,9,9,1},3))std::cout<<v<<' ';\n    std::cout<<'\\n';std::size_t checks=0;\n    for(unsigned n=0;n<=6;++n) {\n        unsigned total=1;for(unsigned i=0;i<n;++i)total*=3;\n        for(unsigned mask=0;mask<total;++mask){\n            auto digits=mask;std::vector<int> values;\n            for(unsigned i=0;i<n;++i){values.push_back(int(digits%3)-1);digits/=3;}\n            for(std::size_t k=0;k<=n+1;++k){\n                auto expected=values;std::sort(expected.begin(),expected.end(),std::greater<int>());\n                expected.resize(std::min(k,expected.size()));assert(top_k(values,k)==expected);++checks;\n            }\n        }\n    }\n    std::cout<<\"checked \"<<checks<<\" selections\\n\";\n}\n",
    "prerequisites": [
      "vector-lifetime"
    ],
    "quick": "<p><strong>Keep a min-heap of at most k values.</strong> Its smallest retained value is the easiest winner to replace. Reject candidates that cannot improve the retained set.</p><p>Analogy: a shortlist with the weakest shortlisted candidate at the door. Limit: tied scores need a separate identity policy when actual detections are retained.</p>",
    "understand": "<h3>The heap direction is intentional</h3><p>priority_queue normally exposes the maximum. std::greater changes this example into a min-heap. For the largest k values, we want quick access to the smallest retained value, not the largest value overall.</p><p>Fill until k entries are retained. Then replace the root only when a stronger value arrives. The invariant: after each input, the heap holds the largest min(k,seen) values, counting duplicates. For 8,3,9,9,1 and k=3, the retained values become 9,9,8.</p><p>k=0 returns immediately, so top is never called on an empty heap. k larger than the input retains all values. Popping yields ascending order; reversing gives the descending result promised by this function.</p>",
    "deep": "<h3>Choose an algorithm for the required result</h3><p>Full sorting costs O(n log n) comparisons and orders everything. A bounded heap processes a stream using O(n log(k+1)) time and O(min(n,k)) working storage, plus O(k log k) extraction when k \u2264 n. partial_sort gives an ordered prefix for a batch. nth_element partitions around a rank with average linear comparisons in its ordinary nonparallel form, but does not sort either partition; sort the selected prefix if ordering is required.</p><p>The returned result itself occupies O(min(n,k)) storage. This function receives a complete vector for convenience, but the heap update can be applied incrementally to a stream.</p><h3>Ties and identity</h3><p>This program stores only integer values, so equal scores are interchangeable. A detection version needs an explicit secondary key, such as input sequence, if reproducible identity selection matters. Do not rely on heap stability; priority_queue is not a stable queue for equivalent priorities.</p><h3>Correctness before optimization</h3><p>Every retained item was seen. Once full, an incoming value no larger than the minimum cannot improve the largest-k multiset. Replacing the minimum with a larger candidate preserves the invariant. Tests enumerate values -1,0,1 for lengths 0..6 and all k from zero through n+1: 8,201 comparisons against full sorting.</p><p>Practice: adapt the algorithm to smallest k by reversing the heap policy. Compare heap, partial_sort and full sort for realistic candidate counts without printing inside the timed loop. Include allocation and output ordering consistently. Top-k is a score-budget operation, not spatial NMS or tracking.</p>",
    "quiz": {
      "q": "For largest-k selection, why keep a min-heap?",
      "options": [
        "To expose the weakest retained value",
        "To expose the strongest retained value"
      ],
      "answer": 0,
      "why": "The weakest retained value is the replacement threshold."
    },
    "cards": [
      [
        "Fill",
        "Keep 8,3,9; weakest is 3."
      ],
      [
        "Improve",
        "Incoming 9 replaces 3."
      ],
      [
        "Reject",
        "Incoming 1 cannot improve the shortlist."
      ],
      [
        "Order output",
        "Pop ascending, then reverse."
      ]
    ],
    "sources": [
      [
        "C++ working draft",
        "https://eel.is/c++draft/alg.sorting"
      ]
    ],
    "scenarios": [
      {
        "id": "top-k-selection",
        "title": "Keep the strongest candidates with a small heap",
        "file": "top_k.cpp",
        "code": "#include <algorithm>\n#include <cassert>\n#include <functional>\n#include <iostream>\n#include <queue>\n#include <vector>\nstd::vector<int> top_k(const std::vector<int>& values,std::size_t k) {\n    if(k==0) return {};\n    std::priority_queue<int,std::vector<int>,std::greater<int>> kept;\n    for(int x:values) {\n        if(kept.size()<k) kept.push(x);\n        else if(x>kept.top()){kept.pop();kept.push(x);}\n    }\n    std::vector<int> result;\n    while(!kept.empty()){result.push_back(kept.top());kept.pop();}\n    std::reverse(result.begin(),result.end());return result;\n}\nint main() {\n    for(int v:top_k({8,3,9,9,1},3))std::cout<<v<<' ';\n    std::cout<<'\\n';std::size_t checks=0;\n    for(unsigned n=0;n<=6;++n) {\n        unsigned total=1;for(unsigned i=0;i<n;++i)total*=3;\n        for(unsigned mask=0;mask<total;++mask){\n            auto digits=mask;std::vector<int> values;\n            for(unsigned i=0;i<n;++i){values.push_back(int(digits%3)-1);digits/=3;}\n            for(std::size_t k=0;k<=n+1;++k){\n                auto expected=values;std::sort(expected.begin(),expected.end(),std::greater<int>());\n                expected.resize(std::min(k,expected.size()));assert(top_k(values,k)==expected);++checks;\n            }\n        }\n    }\n    std::cout<<\"checked \"<<checks<<\" selections\\n\";\n}\n",
        "output": "9 9 8 \nchecked 8201 selections\n",
        "note": "Trace follows the supplied example; arbitrary editor changes run independently.",
        "steps": [
          {
            "label": "Fill",
            "detail": "Keep 8,3,9; weakest is 3."
          },
          {
            "label": "Improve",
            "detail": "Incoming 9 replaces 3."
          },
          {
            "label": "Reject",
            "detail": "Incoming 1 cannot improve the shortlist."
          },
          {
            "label": "Order output",
            "detail": "Pop ascending, then reverse."
          }
        ],
        "frames": [
          {
            "expression": "Fill",
            "objects": [
              {
                "name": "Selection state",
                "detail": "min-root 3; size 3"
              }
            ]
          },
          {
            "expression": "Improve",
            "objects": [
              {
                "name": "Selection state",
                "detail": "retained 8,9,9"
              }
            ]
          },
          {
            "expression": "Reject",
            "objects": [
              {
                "name": "Selection state",
                "detail": "retained 8,9,9"
              }
            ]
          },
          {
            "expression": "Order output",
            "objects": [
              {
                "name": "Selection state",
                "detail": "9,9,8"
              }
            ]
          }
        ]
      }
    ]
  }
]);
