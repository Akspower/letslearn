window.STUDIO_DATA.lessons.push({
  "id": "search-boundary",
  "number": "27",
  "path": 1,
  "subject": "cpp",
  "topic": "DSA-01",
  "title": "Search for a boundary, not a lucky match",
  "subtitle": "Derive binary search from an invariant and check every small duplicate-filled input.",
  "time": "35 min",
  "tag": "C++ \u00b7 Algorithms",
  "keywords": "binary search lower_bound invariant complexity sorted timestamps duplicates half-open overflow",
  "file": "search_boundary.cpp",
  "code": "#include <algorithm>\n#include <cassert>\n#include <cstddef>\n#include <iostream>\n#include <vector>\nstd::size_t first_at_least(const std::vector<int>& a, int key) {\n    std::size_t lo = 0, hi = a.size();\n    while (lo < hi) {\n        const auto mid = lo + (hi - lo) / 2;\n        if (a[mid] < key) lo = mid + 1;\n        else hi = mid;\n    }\n    return lo;\n}\nint main() {\n    const std::vector<int> timestamps{10,20,20,40,70};\n    for (int key : {5,20,21,80}) {\n        const auto i = first_at_least(timestamps,key);\n        std::cout << key << \" -> \" << i;\n        if (i < timestamps.size()) std::cout << \" value \" << timestamps[i];\n        else std::cout << \" end\";\n        std::cout << '\\n';\n    }\n    // Enumerate every nondecreasing array of length 0..6 over {0,1,2}.\n    std::size_t cases = 0;\n    for (std::size_t n = 0; n <= 6; ++n) {\n        std::size_t combinations = 1;\n        for (std::size_t i = 0; i < n; ++i) combinations *= 3;\n        for (std::size_t mask = 0; mask < combinations; ++mask) {\n            auto digits = mask;\n            std::vector<int> a(n);\n            for (auto& x : a) { x = static_cast<int>(digits % 3); digits /= 3; }\n            if (!std::is_sorted(a.begin(),a.end())) continue;\n            for (int key = -1; key <= 3; ++key) {\n                std::size_t reference = 0;\n                while (reference < a.size() && a[reference] < key) ++reference;\n                assert(first_at_least(a,key) == reference);\n                assert(first_at_least(a,key) == static_cast<std::size_t>(\n                    std::lower_bound(a.begin(),a.end(),key)-a.begin()));\n                ++cases;\n            }\n        }\n    }\n    std::cout << \"checked \" << cases << \" cases\\n\";\n}\n",
  "prerequisites": [
    "vector-lifetime"
  ],
  "quick": "<p><strong>lower_bound finds the first element not less than the key.</strong> It can return end. This is a boundary search, not proof that an equal element exists.</p><p>Analogy: find the first passenger old enough for a ride in an age-ordered queue. Limit: the ordering condition must actually hold.</p>",
  "understand": "<h3>The invariant</h3><p>Every index before lo has a value less than key. Every index at or after hi has a value at least key. The unknown elements occupy [lo, hi); the answer boundary is in [lo, hi]. Initially both known regions are empty.</p><p>If a[mid] is too small, discard it and everything before it: lo = mid + 1. Otherwise keep mid as a possible answer: hi = mid. Each branch shortens the unknown interval. When lo equals hi, the boundary is proved.</p><h3>Duplicates and absence</h3><p>For 10,20,20,40,70 and key 20, return index 1. For 21, return index 3, although 21 is absent. For 80, return size: never dereference that result. An exact-match query additionally checks index &lt; size and equality.</p>",
  "deep": "<h3>Why the details matter</h3><p>lo + (hi-lo)/2 avoids overflowing the sum of endpoints under 0 \u2264 lo \u2264 hi \u2264 size. Using hi = mid-1 can underflow an unsigned index and does not match this interval convention. Using lo = mid may fail to make progress. Keep the invariant and update rules together.</p><h3>Cost model</h3><p>On this vector implementation, each step uses constant-time indexing and halves the search interval: O(log n) comparisons, O(1) auxiliary storage. Sorting initially costs O(n log n); include that cost if data is not already ordered. The standard lower_bound also supports forward iterators, where iterator increments can be linear despite logarithmic comparisons.</p><h3>Camera timestamp matching</h3><p>The boundary gives the first timestamp at or after a target. Nearest matching must also examine the predecessor when present, define tie-breaking, enforce tolerance and prevent unwanted frame reuse. Out-of-order arrival must be handled before applying this search. Signed timestamp subtraction can overflow; use a deliberately bounded time representation.</p><h3>Test the contract</h3><p>The program checks all 84 nondecreasing arrays of length 0 through 6 over three values, with five keys each: 420 cases. A simple linear scan and the standard algorithm independently check the result. This covers empty inputs, duplicates and both ends, but is not proof for every possible integer array. The invariant supplies the general argument.</p><p>Practice: implement first strictly greater, changing the comparison and invariant together. Test equality separately. Break lo = mid+1 deliberately and reason about a one-element case before running. Unsorted input violates this lesson\u2019s contract; do not treat a coincidentally correct result as validation.</p><h3>Continue: two boundaries solve duplicate counting</h3><p>The second executable finds both the first value at least key and the first value greater than key. Equal values occupy [first,last); their count is last-first. For an absent key the boundaries coincide. This avoids scanning a long duplicate run after an arbitrary match. Two logarithmic searches remain O(log n) on a vector.</p><p>The upper search discards equality too, so its left known region contains values \u2264 key and its right region contains values &gt; key. Do not change a comparison without changing the proof. The example checks 420 ranges against equal_range and a linear count. Extend it to an inclusive value interval [a,b] using lower_bound(a) and upper_bound(b), rejecting a &gt; b before subtracting unsigned indices.</p>",
  "quiz": {
    "q": "For [10,20,20,40], lower_bound for 21 returns which index?",
    "options": [
      "1",
      "2",
      "3",
      "Not found sentinel -1"
    ],
    "answer": 2,
    "why": "Index 3 contains 40, the first element not less than 21; equality is a separate check."
  },
  "cards": [
    [
      "lower_bound means?",
      "First element not less than the query, or end."
    ],
    [
      "Unknown interval?",
      "[lo,hi); answer boundary can equal hi."
    ],
    [
      "Why mid+1?",
      "mid is proven too small and must be excluded to ensure progress."
    ],
    [
      "Safe midpoint?",
      "lo+(hi-lo)/2 under ordered valid bounds."
    ],
    [
      "Nearest timestamp?",
      "Consider boundary and predecessor, then tolerance and tie/reuse rules."
    ]
  ],
  "sources": [
    [
      "C++ working draft: lower_bound",
      "https://eel.is/c++draft/lower.bound"
    ]
  ],
  "scenarios": [
    {
      "id": "search_boundary",
      "title": "First duplicate at key 20",
      "file": "search_boundary.cpp",
      "code": "#include <algorithm>\n#include <cassert>\n#include <cstddef>\n#include <iostream>\n#include <vector>\nstd::size_t first_at_least(const std::vector<int>& a, int key) {\n    std::size_t lo = 0, hi = a.size();\n    while (lo < hi) {\n        const auto mid = lo + (hi - lo) / 2;\n        if (a[mid] < key) lo = mid + 1;\n        else hi = mid;\n    }\n    return lo;\n}\nint main() {\n    const std::vector<int> timestamps{10,20,20,40,70};\n    for (int key : {5,20,21,80}) {\n        const auto i = first_at_least(timestamps,key);\n        std::cout << key << \" -> \" << i;\n        if (i < timestamps.size()) std::cout << \" value \" << timestamps[i];\n        else std::cout << \" end\";\n        std::cout << '\\n';\n    }\n    // Enumerate every nondecreasing array of length 0..6 over {0,1,2}.\n    std::size_t cases = 0;\n    for (std::size_t n = 0; n <= 6; ++n) {\n        std::size_t combinations = 1;\n        for (std::size_t i = 0; i < n; ++i) combinations *= 3;\n        for (std::size_t mask = 0; mask < combinations; ++mask) {\n            auto digits = mask;\n            std::vector<int> a(n);\n            for (auto& x : a) { x = static_cast<int>(digits % 3); digits /= 3; }\n            if (!std::is_sorted(a.begin(),a.end())) continue;\n            for (int key = -1; key <= 3; ++key) {\n                std::size_t reference = 0;\n                while (reference < a.size() && a[reference] < key) ++reference;\n                assert(first_at_least(a,key) == reference);\n                assert(first_at_least(a,key) == static_cast<std::size_t>(\n                    std::lower_bound(a.begin(),a.end(),key)-a.begin()));\n                ++cases;\n            }\n        }\n    }\n    std::cout << \"checked \" << cases << \" cases\\n\";\n}\n",
      "output": "5 -> 0 value 10\n20 -> 1 value 20\n21 -> 3 value 40\n80 -> 5 end\nchecked 420 cases\n",
      "note": "This trace is for the fixed key 20 example; editor changes execute independently.",
      "steps": [
        {
          "label": "Start",
          "detail": "For key 20, the candidate boundary is between 0 and 5, inclusive."
        },
        {
          "label": "Probe index 2",
          "detail": "20 is not less than 20. Keep index 2 as a possible first match."
        },
        {
          "label": "Probe index 1",
          "detail": "20 is not less than 20. Search farther left."
        },
        {
          "label": "Probe index 0",
          "detail": "10 is less than 20. Discard index zero."
        },
        {
          "label": "Return boundary",
          "detail": "Index 1 is the first element at least 20. Duplicate equality did not terminate early."
        }
      ],
      "frames": [
        {
          "expression": "Start",
          "objects": [
            {
              "name": "Search interval",
              "detail": "lo=0; hi=5"
            }
          ]
        },
        {
          "expression": "Probe index 2",
          "objects": [
            {
              "name": "Search interval",
              "detail": "lo=0; hi=2"
            }
          ]
        },
        {
          "expression": "Probe index 1",
          "objects": [
            {
              "name": "Search interval",
              "detail": "lo=0; hi=1"
            }
          ]
        },
        {
          "expression": "Probe index 0",
          "objects": [
            {
              "name": "Search interval",
              "detail": "lo=1; hi=1"
            }
          ]
        },
        {
          "expression": "Return boundary",
          "objects": [
            {
              "name": "Search interval",
              "detail": "answer=1"
            }
          ]
        }
      ]
    },
    {
      "id": "equal_range_count",
      "title": "Count duplicates with two boundaries",
      "file": "equal_range_count.cpp",
      "code": "#include <algorithm>\n#include <cassert>\n#include <cstddef>\n#include <iostream>\n#include <vector>\nstd::size_t boundary(const std::vector<int>& a, int key, bool upper) {\n    std::size_t lo=0, hi=a.size();\n    while(lo<hi) {\n        const auto mid=lo+(hi-lo)/2;\n        const bool discard=upper ? a[mid]<=key : a[mid]<key;\n        if(discard) lo=mid+1; else hi=mid;\n    }\n    return lo;\n}\nint main() {\n    const std::vector<int> a{10,20,20,20,40};\n    for(int key : {5,20,30,50}) {\n        auto first=boundary(a,key,false), last=boundary(a,key,true);\n        std::cout<<key<<\" range [\"<<first<<\",\"<<last<<\") count \"<<last-first<<'\\n';\n    }\n    std::size_t tests=0;\n    for(std::size_t n=0;n<=6;++n) {\n        std::size_t total=1;\n        for(std::size_t i=0;i<n;++i) total*=3;\n        for(std::size_t mask=0;mask<total;++mask) {\n            auto digits=mask; std::vector<int> v(n);\n            for(auto& x:v){x=static_cast<int>(digits%3);digits/=3;}\n            if(!std::is_sorted(v.begin(),v.end())) continue;\n            for(int key=-1;key<=3;++key) {\n                auto lo=boundary(v,key,false),hi=boundary(v,key,true);\n                auto expected=std::equal_range(v.begin(),v.end(),key);\n                assert(lo==static_cast<std::size_t>(expected.first-v.begin()));\n                assert(hi==static_cast<std::size_t>(expected.second-v.begin()));\n                assert(hi-lo==static_cast<std::size_t>(std::count(v.begin(),v.end(),key)));\n                ++tests;\n            }\n        }\n    }\n    std::cout<<\"checked \"<<tests<<\" ranges\\n\";\n}\n",
      "output": "5 range [0,0) count 0\n20 range [1,4) count 3\n30 range [4,4) count 0\n50 range [5,5) count 0\nchecked 420 ranges\n",
      "note": "Trace explains the fixed example. Arbitrary edits are executed by the compiler.",
      "steps": [
        {
          "label": "Lower boundary",
          "detail": "Discard values strictly less than 20."
        },
        {
          "label": "Upper boundary",
          "detail": "Discard values less than or equal to 20."
        },
        {
          "label": "Count duplicates",
          "detail": "Subtract boundaries, not values."
        },
        {
          "label": "Absent key",
          "detail": "For key 30 both boundaries are 4. Never dereference to test absence."
        }
      ],
      "frames": [
        {
          "expression": "Lower boundary",
          "objects": [
            {
              "name": "Equal range",
              "detail": "first=1"
            }
          ]
        },
        {
          "expression": "Upper boundary",
          "objects": [
            {
              "name": "Equal range",
              "detail": "last=4"
            }
          ]
        },
        {
          "expression": "Count duplicates",
          "objects": [
            {
              "name": "Equal range",
              "detail": "4-1=3"
            }
          ]
        },
        {
          "expression": "Absent key",
          "objects": [
            {
              "name": "Equal range",
              "detail": "[4,4); count=0"
            }
          ]
        }
      ]
    }
  ]
});
