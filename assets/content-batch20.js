window.STUDIO_DATA.lessons.push(...[
  {
    "id": "template-forward",
    "number": "32",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-16",
    "title": "Deduce the type before forwarding",
    "subtitle": "Predict the behavior, trace the invariant, then modify the executable.",
    "time": "35 min",
    "tag": "C++ \u00b7 Core and algorithms",
    "keywords": "Deduce the type before forwarding template optional string_view interval graph BFS",
    "file": "template_forward.cpp",
    "code": "#include <iostream>\n#include <type_traits>\n#include <utility>\nvoid sink(int&){std::cout<<\"mutable lvalue\\n\";}\nvoid sink(const int&){std::cout<<\"const lvalue\\n\";}\nvoid sink(int&&){std::cout<<\"rvalue\\n\";}\ntemplate<class T> void relay(T&& value){sink(std::forward<T>(value));}\ntemplate<class T> void by_value(T){static_assert(std::is_same_v<T,int>);}\ntemplate<class T,std::size_t N> constexpr std::size_t extent(T(&)[N]){return N;}\nint main(){int x=3;const int y=4;by_value(y);relay(x);relay(y);relay(5);int a[3]{};static_assert(extent(a)==3);std::cout<<\"extent \"<<extent(a)<<'\\n';}\n",
    "prerequisites": [
      "value-categories"
    ],
    "quick": "<p><strong>By-value deduction removes top-level const; a deduced T&amp;&amp; forwarding reference can preserve the caller\u2019s value category. std::forward does not extend lifetime.</strong></p><p>An adapter is like a receptionist passing on a caller\u2019s request without changing its access category. The analogy stops at C++ deduction: not every T&amp;&amp; is a forwarding reference.</p>",
    "understand": "<h3>Read the parameter pattern</h3><p>by_value(y) deduces int although y is const int. Its parameter is a new object; const on the caller does not make that copy const. relay(x) deduces T=int&amp;, then reference collapsing makes its parameter int&amp;. relay(y) deduces const int&amp;. relay(5) deduces int and binds int&amp;&amp;.</p><p>Inside relay, the name value is always an lvalue expression. std::forward&lt;T&gt;(value) restores the category encoded by the deduced T, selecting the corresponding sink overload. Using value directly would select an lvalue overload even for relay(5).</p>",
    "deep": "<h3>Forwarding versus moving</h3><p>std::move unconditionally offers an xvalue; std::forward follows the deduced type. Neither transfers ownership by itself. Forward only according to the intended contract; forwarding the same resource twice can expose a moved-from object on the second use.</p><p>const T&amp;&amp; is not the usual forwarding-reference pattern. A class template\u2019s already-fixed T also does not become call-site deduction merely because a member takes T&amp;&amp;. Reference collapsing yields an lvalue reference if either participating reference is &amp;; only &amp;&amp; with &amp;&amp; remains &amp;&amp;.</p><h3>Arrays and diagnostics</h3><p>extent takes a reference to an array, preserving its bound N. A by-value T parameter normally deduces a pointer for an array argument. Templates are instantiated for concrete types; the definition generally needs to be reachable where that instantiation is required, which is why template definitions commonly live in headers.</p><p>Practice: replace forward with value, predict the third line, and compile. Replace it with move and explain why the first call now offers an rvalue. Add a type lacking the required operation and trace the first useful diagnostic back to your call. The deeper sections below extend this example with specialization, dependent names, lookup and constraints.</p>",
    "quiz": {
      "q": "Inside relay, what category is the expression value?",
      "options": [
        "Lvalue",
        "Always rvalue"
      ],
      "answer": 0,
      "why": "A named variable is an lvalue expression even when its declared type is an rvalue reference."
    },
    "cards": [
      [
        "Mutable lvalue",
        "T becomes int&."
      ],
      [
        "Const lvalue",
        "T becomes const int&."
      ],
      [
        "Temporary",
        "T becomes int; forward offers an rvalue."
      ],
      [
        "Array extent",
        "Reference deduction preserves N."
      ]
    ],
    "sources": [
      [
        "C++ working draft",
        "https://eel.is/c++draft/temp.deduct.call"
      ]
    ],
    "scenarios": [
      {
        "id": "template-forward",
        "title": "Deduce the type before forwarding",
        "file": "template_forward.cpp",
        "code": "#include <iostream>\n#include <type_traits>\n#include <utility>\nvoid sink(int&){std::cout<<\"mutable lvalue\\n\";}\nvoid sink(const int&){std::cout<<\"const lvalue\\n\";}\nvoid sink(int&&){std::cout<<\"rvalue\\n\";}\ntemplate<class T> void relay(T&& value){sink(std::forward<T>(value));}\ntemplate<class T> void by_value(T){static_assert(std::is_same_v<T,int>);}\ntemplate<class T,std::size_t N> constexpr std::size_t extent(T(&)[N]){return N;}\nint main(){int x=3;const int y=4;by_value(y);relay(x);relay(y);relay(5);int a[3]{};static_assert(extent(a)==3);std::cout<<\"extent \"<<extent(a)<<'\\n';}\n",
        "output": "mutable lvalue\nconst lvalue\nrvalue\nextent 3\n",
        "note": "Trace describes the supplied example, not arbitrary editor changes. Tests require assertions enabled.",
        "steps": [
          {
            "label": "Mutable lvalue",
            "detail": "T becomes int&."
          },
          {
            "label": "Const lvalue",
            "detail": "T becomes const int&."
          },
          {
            "label": "Temporary",
            "detail": "T becomes int; forward offers an rvalue."
          },
          {
            "label": "Array extent",
            "detail": "Reference deduction preserves N."
          }
        ],
        "frames": [
          {
            "expression": "Mutable lvalue",
            "objects": [
              {
                "name": "State",
                "detail": "sink(int&)"
              }
            ]
          },
          {
            "expression": "Const lvalue",
            "objects": [
              {
                "name": "State",
                "detail": "sink(const int&)"
              }
            ]
          },
          {
            "expression": "Temporary",
            "objects": [
              {
                "name": "State",
                "detail": "sink(int&&)"
              }
            ]
          },
          {
            "expression": "Array extent",
            "objects": [
              {
                "name": "State",
                "detail": "N=3"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "optional-view",
    "number": "33",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-20",
    "title": "Missing data and borrowed data are different",
    "subtitle": "Predict the behavior, trace the invariant, then modify the executable.",
    "time": "35 min",
    "tag": "C++ \u00b7 Core and algorithms",
    "keywords": "Missing data and borrowed data are different template optional string_view interval graph BFS",
    "file": "optional_view.cpp",
    "code": "#include <cassert>\n#include <iostream>\n#include <optional>\n#include <string>\n#include <string_view>\nstd::optional<unsigned> parse_byte(std::string_view s){\n if(s.empty())return std::nullopt;unsigned value=0;\n for(char c:s){if(c<'0'||c>'9')return std::nullopt;unsigned digit=unsigned(c-'0');if(value>(255-digit)/10)return std::nullopt;value=value*10+digit;}return value;\n}\nint main(){\n for(auto s:{\"0\",\"255\",\"256\",\"12x\",\"\"}){auto v=parse_byte(s);std::cout<<'['<<s<<\"] \";if(v)std::cout<<*v;else std::cout<<\"invalid\";std::cout<<'\\n';}\n std::string owner=\"camera\";std::string_view view(owner.data(),3);owner[0]='C';std::cout<<view<<'\\n';\n for(unsigned n=0;n<1000;++n){auto result=parse_byte(std::to_string(n));assert(result.has_value()==(n<=255));if(result)assert(*result==n);}\n assert(!parse_byte(\"-1\"));assert(!parse_byte(\"999999999999999999999\"));std::cout<<\"checked 1000 numbers\\n\";\n}\n",
    "prerequisites": [
      "vector-lifetime"
    ],
    "quick": "<p><strong>optional&lt;T&gt; distinguishes absence from a valid T. string_view carries a borrowed character range, not ownership. An optional containing a view still does not own the characters.</strong></p><p>A numbered ticket can be absent or present with number zero. A window onto a sign can show changing letters but does not own the sign.</p>",
    "understand": "<h3>Zero is valid</h3><p>The parser returns a byte value from 0 through 255, or nullopt. Testing if(result) asks whether a value exists, not whether that value is nonzero. The input 0 therefore succeeds. Empty text, signs, spaces and non-digits are rejected under this deliberately narrow grammar; leading zeroes are allowed.</p><p>Before value*10+digit, the parser checks value \u2264 (255-digit)/10. This rejects overflow before arithmetic rather than hoping a wider accumulator is sufficient.</p><h3>A view observes its owner</h3><p>The three-character view points into owner. Replacing owner[0] without changing storage makes the view print Cam. Copying the view copies its range, not those characters. Appending to owner may reallocate and invalidate the view.</p>",
    "deep": "<h3>Lifetime is still your responsibility</h3><p>Do not return a string_view into a local string. Do not retain a view into a temporary beyond the full expression. parse_byte(std::to_string(n)) is valid here because the parser consumes the view synchronously and returns an owning integer value before the temporary dies.</p><p>A view need not be null-terminated at its end. Passing data() to a C API expecting a terminated string can read beyond the intended slice. Pass pointer and length to an appropriate API or create an owning terminated string.</p><h3>Choosing a result type</h3><p>optional says present or absent; it does not explain why parsing failed. Use a structured error when callers need invalid-character versus range errors. std::variant represents one of several alternatives; std::expected is a C++23 value-or-error facility and is not claimed available in this C++17/20 lab. value() on an empty optional throws in exception-enabled environments; this browser lab checks engagement before dereferencing.</p><p>Tests cover decimal 0..999 plus empty, malformed, negative and very long inputs. Practice: add whitespace acceptance deliberately and test it. Replacing nullopt with zero loses the distinction between missing and valid zero. Adding optional around a borrowed view does not repair lifetime.</p>",
    "quiz": {
      "q": "Does optional<string_view> own the characters?",
      "options": [
        "Yes",
        "No"
      ],
      "answer": 1,
      "why": "It owns a view object, whose character storage remains borrowed."
    },
    "cards": [
      [
        "Parse zero",
        "Present value, even though numeric value is zero."
      ],
      [
        "Parse 256",
        "Range guard rejects before updating accumulator."
      ],
      [
        "Borrow three letters",
        "View covers only the first three characters."
      ],
      [
        "Modify live owner",
        "Same storage, changed character."
      ]
    ],
    "sources": [
      [
        "C++ working draft",
        "https://eel.is/c++draft/string.view"
      ]
    ],
    "scenarios": [
      {
        "id": "optional-view",
        "title": "Missing data and borrowed data are different",
        "file": "optional_view.cpp",
        "code": "#include <cassert>\n#include <iostream>\n#include <optional>\n#include <string>\n#include <string_view>\nstd::optional<unsigned> parse_byte(std::string_view s){\n if(s.empty())return std::nullopt;unsigned value=0;\n for(char c:s){if(c<'0'||c>'9')return std::nullopt;unsigned digit=unsigned(c-'0');if(value>(255-digit)/10)return std::nullopt;value=value*10+digit;}return value;\n}\nint main(){\n for(auto s:{\"0\",\"255\",\"256\",\"12x\",\"\"}){auto v=parse_byte(s);std::cout<<'['<<s<<\"] \";if(v)std::cout<<*v;else std::cout<<\"invalid\";std::cout<<'\\n';}\n std::string owner=\"camera\";std::string_view view(owner.data(),3);owner[0]='C';std::cout<<view<<'\\n';\n for(unsigned n=0;n<1000;++n){auto result=parse_byte(std::to_string(n));assert(result.has_value()==(n<=255));if(result)assert(*result==n);}\n assert(!parse_byte(\"-1\"));assert(!parse_byte(\"999999999999999999999\"));std::cout<<\"checked 1000 numbers\\n\";\n}\n",
        "output": "[0] 0\n[255] 255\n[256] invalid\n[12x] invalid\n[] invalid\nCam\nchecked 1000 numbers\n",
        "note": "Trace describes the supplied example, not arbitrary editor changes. Tests require assertions enabled.",
        "steps": [
          {
            "label": "Parse zero",
            "detail": "Present value, even though numeric value is zero."
          },
          {
            "label": "Parse 256",
            "detail": "Range guard rejects before updating accumulator."
          },
          {
            "label": "Borrow three letters",
            "detail": "View covers only the first three characters."
          },
          {
            "label": "Modify live owner",
            "detail": "Same storage, changed character."
          }
        ],
        "frames": [
          {
            "expression": "Parse zero",
            "objects": [
              {
                "name": "State",
                "detail": "optional{0}"
              }
            ]
          },
          {
            "expression": "Parse 256",
            "objects": [
              {
                "name": "State",
                "detail": "nullopt"
              }
            ]
          },
          {
            "expression": "Borrow three letters",
            "objects": [
              {
                "name": "State",
                "detail": "cam"
              }
            ]
          },
          {
            "expression": "Modify live owner",
            "objects": [
              {
                "name": "State",
                "detail": "Cam"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "merge-intervals",
    "number": "34",
    "path": 1,
    "subject": "cpp",
    "topic": "DSA-02",
    "title": "Merge ranges with one explicit boundary rule",
    "subtitle": "Predict the behavior, trace the invariant, then modify the executable.",
    "time": "35 min",
    "tag": "C++ \u00b7 Core and algorithms",
    "keywords": "Merge ranges with one explicit boundary rule template optional string_view interval graph BFS",
    "file": "merge_intervals.cpp",
    "code": "#include <algorithm>\n#include <cassert>\n#include <iostream>\n#include <utility>\n#include <vector>\nusing Interval=std::pair<int,int>;\n// Half-open intervals; touching ranges coalesce. Reject reversed endpoints.\nstd::vector<Interval> merge(std::vector<Interval> input){\n for(auto p:input)assert(p.first<=p.second);\n std::sort(input.begin(),input.end());std::vector<Interval> out;\n for(auto p:input){if(p.first==p.second)continue;if(out.empty()||out.back().second<p.first)out.push_back(p);else out.back().second=std::max(out.back().second,p.second);}return out;\n}\nint main(){for(auto p:merge({{5,8},{1,3},{3,6},{9,9},{10,12}}))std::cout<<'['<<p.first<<','<<p.second<<\") \";std::cout<<'\\n';\n unsigned checked=0;std::vector<Interval> choices;for(int a=0;a<=4;++a)for(int b=a;b<=4;++b)choices.push_back({a,b});\n for(auto a:choices)for(auto b:choices)for(auto c:choices){std::vector<Interval> in{a,b,c};auto out=merge(in);\n for(int x=0;x<4;++x){bool before=false,after=false;for(auto p:in)before|=p.first<=x&&x<p.second;for(auto p:out)after|=p.first<=x&&x<p.second;assert(before==after);}\n for(std::size_t i=1;i<out.size();++i)assert(out[i-1].second<out[i].first);assert(merge(out)==out);++checked;}\n assert(merge({}).empty());std::cout<<\"checked \"<<checked<<\" interval sets\\n\";}\n",
    "prerequisites": [
      "vector-lifetime"
    ],
    "quick": "<p><strong>Sort by start, then merge each interval with the last result when they overlap or touch. This lesson uses half-open ranges [start,end) and deliberately coalesces touching ranges.</strong></p><p>Combine adjacent booking blocks into one occupied period. Real booking policies can differ; the endpoint convention must be stated first.</p>",
    "understand": "<h3>Why sorting matters</h3><p>After sorting, no later interval begins before the current interval. Only the last output range can overlap it. For [1,3), [3,6), [5,8), extend the current end to 8; [10,12) starts a new range.</p><p>Use max(current_end,next_end), not next_end alone: a nested shorter interval must not shrink the union. Ignore empty ranges [x,x). Reversed endpoints violate the input contract.</p>",
    "deep": "<h3>Proof and cost</h3><p>The output is ordered by start. Each returned interval is nonempty and consecutive intervals have a gap. Empty input or only empty intervals produces an empty result. After processing each prefix, it represents exactly that prefix\u2019s union. Sorting costs O(n log n); the scan costs O(n). This value-taking implementation copies its input when called with an lvalue and allocates an output vector: include those costs in performance decisions.</p><p>Touching half-open ranges do not overlap, but their union can still be represented as one range. If your application must preserve separate records, use a different policy and retain provenance. Do not use end+1 to detect adjacency for large integer endpoints: that can overflow.</p><h3>Application and validation</h3><p>Useful for activity windows, valid timestamp spans and occupied memory ranges, provided units and coordinate spaces match. Merging loses individual event identity. The harness enumerates 3,375 triples over integer endpoints 0..4, verifies coverage at every unit interval, verifies output separation, and checks idempotence. Empty input is also tested.</p><p>Production input validation cannot depend on assert when NDEBUG may be enabled. Practice: preserve touching intervals separately, add invalid-input reporting, and compare normalized output under shuffled input. Interval intersection is a related two-pointer algorithm, not the same operation.</p>",
    "quiz": {
      "q": "Why use max when extending the end?",
      "options": [
        "Nested intervals must not shrink the union",
        "Sorting already guarantees ends increase"
      ],
      "answer": 0,
      "why": "Sorting starts does not guarantee that interval ends increase."
    },
    "cards": [
      [
        "Sort",
        "Order by start then end."
      ],
      [
        "Touch",
        "Coalescing is part of this contract."
      ],
      [
        "Overlap",
        "Extend with max, never shrink."
      ],
      [
        "Gap",
        "Start a new output range."
      ]
    ],
    "sources": [["Boost Interval Container Library, interval combining styles", "https://www.boost.org/doc/libs/latest/libs/icl/doc/html/index.html"], ["C++ working draft, sorting algorithms", "https://eel.is/c++draft/alg.sort"]],
    "scenarios": [
      {
        "id": "merge-intervals",
        "title": "Merge ranges with one explicit boundary rule",
        "file": "merge_intervals.cpp",
        "code": "#include <algorithm>\n#include <cassert>\n#include <iostream>\n#include <utility>\n#include <vector>\nusing Interval=std::pair<int,int>;\n// Half-open intervals; touching ranges coalesce. Reject reversed endpoints.\nstd::vector<Interval> merge(std::vector<Interval> input){\n for(auto p:input)assert(p.first<=p.second);\n std::sort(input.begin(),input.end());std::vector<Interval> out;\n for(auto p:input){if(p.first==p.second)continue;if(out.empty()||out.back().second<p.first)out.push_back(p);else out.back().second=std::max(out.back().second,p.second);}return out;\n}\nint main(){for(auto p:merge({{5,8},{1,3},{3,6},{9,9},{10,12}}))std::cout<<'['<<p.first<<','<<p.second<<\") \";std::cout<<'\\n';\n unsigned checked=0;std::vector<Interval> choices;for(int a=0;a<=4;++a)for(int b=a;b<=4;++b)choices.push_back({a,b});\n for(auto a:choices)for(auto b:choices)for(auto c:choices){std::vector<Interval> in{a,b,c};auto out=merge(in);\n for(int x=0;x<4;++x){bool before=false,after=false;for(auto p:in)before|=p.first<=x&&x<p.second;for(auto p:out)after|=p.first<=x&&x<p.second;assert(before==after);}\n for(std::size_t i=1;i<out.size();++i)assert(out[i-1].second<out[i].first);assert(merge(out)==out);++checked;}\n assert(merge({}).empty());std::cout<<\"checked \"<<checked<<\" interval sets\\n\";}\n",
        "output": "[1,8) [10,12) \nchecked 3375 interval sets\n",
        "note": "Trace describes the supplied example, not arbitrary editor changes. Tests require assertions enabled.",
        "steps": [
          {
            "label": "Sort",
            "detail": "Order by start then end."
          },
          {
            "label": "Touch",
            "detail": "Coalescing is part of this contract."
          },
          {
            "label": "Overlap",
            "detail": "Extend with max, never shrink."
          },
          {
            "label": "Gap",
            "detail": "Start a new output range."
          }
        ],
        "frames": [
          {
            "expression": "Sort",
            "objects": [
              {
                "name": "State",
                "detail": "[1,3),[3,6),[5,8),[10,12)"
              }
            ]
          },
          {
            "expression": "Touch",
            "objects": [
              {
                "name": "State",
                "detail": "[1,6)"
              }
            ]
          },
          {
            "expression": "Overlap",
            "objects": [
              {
                "name": "State",
                "detail": "[1,8)"
              }
            ]
          },
          {
            "expression": "Gap",
            "objects": [
              {
                "name": "State",
                "detail": "[1,8),[10,12)"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "bfs-distances",
    "number": "35",
    "path": 1,
    "subject": "cpp",
    "topic": "DSA-03",
    "title": "Explore a graph one distance layer at a time",
    "subtitle": "Predict the behavior, trace the invariant, then modify the executable.",
    "time": "35 min",
    "tag": "C++ \u00b7 Core and algorithms",
    "keywords": "Explore a graph one distance layer at a time template optional string_view interval graph BFS",
    "file": "bfs_distances.cpp",
    "code": "#include <cassert>\n#include <iostream>\n#include <queue>\n#include <vector>\nstd::vector<int> bfs(const std::vector<std::vector<int>>& g,int start){\n assert(start>=0&&std::size_t(start)<g.size());std::vector<int> distance(g.size(),-1);std::queue<int> q;distance[start]=0;q.push(start);\n while(!q.empty()){int u=q.front();q.pop();for(int v:g[u]){assert(v>=0&&std::size_t(v)<g.size());if(distance[v]==-1){distance[v]=distance[u]+1;q.push(v);}}}return distance;\n}\nint main(){for(int d:bfs({{1,2},{3},{3},{},{}},0))std::cout<<d<<' ';std::cout<<'\\n';unsigned checks=0;\n for(unsigned mask=0;mask<4096;++mask){std::vector<std::vector<int>> g(4);unsigned bit=0;int ref[4][4];for(int i=0;i<4;++i)for(int j=0;j<4;++j){ref[i][j]=i==j?0:100;if(i!=j){if(mask&(1u<<bit)){g[i].push_back(j);ref[i][j]=1;}++bit;}}\n for(int k=0;k<4;++k)for(int i=0;i<4;++i)for(int j=0;j<4;++j)if(ref[i][k]+ref[k][j]<ref[i][j])ref[i][j]=ref[i][k]+ref[k][j];\n for(int s=0;s<4;++s){auto d=bfs(g,s);for(int v=0;v<4;++v)assert(d[v]==(ref[s][v]==100?-1:ref[s][v]));++checks;}}\n std::cout<<\"checked \"<<checks<<\" graph sources\\n\";}\n",
    "prerequisites": [
      "vector-lifetime"
    ],
    "quick": "<p><strong>For an unweighted graph, BFS discovers shortest edge-count distances using a FIFO. Mark a vertex when enqueuing it so cycles and shared neighbors do not repeatedly schedule it.</strong></p><p>Ripples spread one hop at a time. The analogy assumes equal edge cost; weighted travel times do not follow this simple layering.</p>",
    "understand": "<h3>Queue invariant</h3><p>The queue contains discovered vertices awaiting expansion in nondecreasing distance order. Start has distance zero. When expanding u, an undiscovered neighbor gets distance[u]+1 and is enqueued once. The first discovery gives the shortest hop count.</p><p>In the example, vertices 1 and 2 are one hop from 0; both lead to 3, which is two hops away and scheduled only once. Vertex 4 stays -1 because it is unreachable.</p>",
    "deep": "<h3>Representation and complexity</h3><p>The adjacency-list graph takes O(V+E) storage. BFS visits each reachable vertex once and examines its outgoing edges once: O(V+E) upper-bound time and O(V) auxiliary queue/distance storage. With an adjacency matrix, scanning all potential neighbors costs O(V\u00b2). Directed edges are followed only in their stored direction.</p><h3>Do not reuse the proof for a different problem</h3><p>DFS can find reachability but does not generally find shortest hop paths. For nonnegative unequal edge weights, use a suitable weighted shortest-path algorithm such as Dijkstra; simply replacing FIFO behavior changes the correctness argument. Dependency scheduling needs a topological ordering and cycle handling, not just BFS visitation order.</p><p>The example asserts valid vertex indices and a valid start. Production code must validate external graph data. The int distance representation assumes graph size fits its range. To reconstruct a path, store a parent on first discovery and walk backward from the target; check reachability first.</p><h3>Independent reference</h3><p>The harness enumerates all 4,096 directed graphs without self-edges on four vertices. For each of four sources it compares BFS with all-pairs dynamic-programming distances: 16,384 source checks. Cycles, disconnected vertices and multiple routes occur in this set. Practice: add a self-loop and duplicate edge; mark-on-enqueue should still prevent duplicate discovery.</p>",
    "quiz": {
      "q": "When should a vertex be marked discovered?",
      "options": [
        "When enqueued",
        "Only when popped"
      ],
      "answer": 0,
      "why": "Marking on enqueue avoids scheduling the same undiscovered vertex through multiple parents."
    },
    "cards": [
      [
        "Start",
        "Mark before enqueueing."
      ],
      [
        "Layer one",
        "Discover 1 and 2."
      ],
      [
        "Shared neighbor",
        "First route discovers 3; second route skips it."
      ],
      [
        "Unreachable",
        "No path from source to vertex 4."
      ]
    ],
    "sources": [],
    "scenarios": [
      {
        "id": "bfs-distances",
        "title": "Explore a graph one distance layer at a time",
        "file": "bfs_distances.cpp",
        "code": "#include <cassert>\n#include <iostream>\n#include <queue>\n#include <vector>\nstd::vector<int> bfs(const std::vector<std::vector<int>>& g,int start){\n assert(start>=0&&std::size_t(start)<g.size());std::vector<int> distance(g.size(),-1);std::queue<int> q;distance[start]=0;q.push(start);\n while(!q.empty()){int u=q.front();q.pop();for(int v:g[u]){assert(v>=0&&std::size_t(v)<g.size());if(distance[v]==-1){distance[v]=distance[u]+1;q.push(v);}}}return distance;\n}\nint main(){for(int d:bfs({{1,2},{3},{3},{},{}},0))std::cout<<d<<' ';std::cout<<'\\n';unsigned checks=0;\n for(unsigned mask=0;mask<4096;++mask){std::vector<std::vector<int>> g(4);unsigned bit=0;int ref[4][4];for(int i=0;i<4;++i)for(int j=0;j<4;++j){ref[i][j]=i==j?0:100;if(i!=j){if(mask&(1u<<bit)){g[i].push_back(j);ref[i][j]=1;}++bit;}}\n for(int k=0;k<4;++k)for(int i=0;i<4;++i)for(int j=0;j<4;++j)if(ref[i][k]+ref[k][j]<ref[i][j])ref[i][j]=ref[i][k]+ref[k][j];\n for(int s=0;s<4;++s){auto d=bfs(g,s);for(int v=0;v<4;++v)assert(d[v]==(ref[s][v]==100?-1:ref[s][v]));++checks;}}\n std::cout<<\"checked \"<<checks<<\" graph sources\\n\";}\n",
        "output": "0 1 1 2 -1 \nchecked 16384 graph sources\n",
        "note": "Trace describes the supplied example, not arbitrary editor changes. Tests require assertions enabled.",
        "steps": [
          {
            "label": "Start",
            "detail": "Mark before enqueueing."
          },
          {
            "label": "Layer one",
            "detail": "Discover 1 and 2."
          },
          {
            "label": "Shared neighbor",
            "detail": "First route discovers 3; second route skips it."
          },
          {
            "label": "Unreachable",
            "detail": "No path from source to vertex 4."
          }
        ],
        "frames": [
          {
            "expression": "Start",
            "objects": [
              {
                "name": "State",
                "detail": "distance[0]=0"
              }
            ]
          },
          {
            "expression": "Layer one",
            "objects": [
              {
                "name": "State",
                "detail": "distance=1"
              }
            ]
          },
          {
            "expression": "Shared neighbor",
            "objects": [
              {
                "name": "State",
                "detail": "distance[3]=2"
              }
            ]
          },
          {
            "expression": "Unreachable",
            "objects": [
              {
                "name": "State",
                "detail": "distance[4]=-1"
              }
            ]
          }
        ]
      }
    ]
  }
]);

{const lesson=window.STUDIO_DATA.lessons.find(x=>x.id==="template-forward"); if(lesson)lesson.deep+="<h3>Deeper exercise \u00b7 constrain the domain</h3><p>Study <a href=\"native/exercises/constraints.cpp\">checked_area</a> (C++20). Predict (4u,3u), (\u22121,3), (2u,3ul), (true,false): only the first compiles. Distinguish mixed-type deduction failure from signed/bool constraint failure. The overflow guard divides before multiplying and handles zero height first. Add static assertions at the largest accepted product. Run native/exercises/check.py for positive execution and three expected compile failures.</p>";}
