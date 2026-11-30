window.STUDIO_DATA.lessons.push(...[
  {
    "id": "dp-paths",
    "number": "36",
    "path": 1,
    "subject": "cpp",
    "topic": "DSA-04",
    "title": "Remember a subproblem instead of solving it again",
    "subtitle": "Derive the state and invariant before selecting an implementation.",
    "time": "35 min",
    "tag": "C++ \u00b7 Algorithms",
    "keywords": "Remember a subproblem instead of solving it again recursion dynamic programming memoization tabulation topological graph cycle",
    "file": "dp_paths.cpp",
    "code": "#include <cassert>\n#include <cstdint>\n#include <iostream>\n#include <vector>\n// Tiny bounded grid; true cells are blocked. Move only right or down.\nusing Grid=std::vector<std::vector<bool>>;\nstd::uint64_t recursive(const Grid& g,std::size_t y,std::size_t x){\n    if(y>=g.size()||x>=g[0].size()||g[y][x]) return 0;\n    if(y+1==g.size()&&x+1==g[0].size()) return 1;\n    return recursive(g,y+1,x)+recursive(g,y,x+1);\n}\nstd::uint64_t paths(const Grid& g){\n    if(g.empty()||g[0].empty()) return 0;\n    const auto width=g[0].size();\n    std::vector<std::uint64_t> row(width,0);row[0]=1;\n    for(const auto& cells:g){\n        assert(cells.size()==width);\n        for(std::size_t x=0;x<width;++x){\n            if(cells[x]) row[x]=0;\n            else if(x>0) row[x]+=row[x-1];\n        }\n    }\n    return row.back();\n}\nint main(){\n    Grid demo(3,std::vector<bool>(3,false));demo[1][1]=true;\n    std::cout<<\"paths around center \"<<paths(demo)<<'\\n';\n    unsigned checked=0;\n    for(unsigned mask=0;mask<512;++mask){\n        Grid g(3,std::vector<bool>(3,false));\n        for(unsigned bit=0;bit<9;++bit) g[bit/3][bit%3]=(mask&(1u<<bit))!=0;\n        assert(paths(g)==recursive(g,0,0));++checked;\n    }\n    assert(paths({})==0);assert(paths({{false}})==1);assert(paths({{true}})==0);\n    std::cout<<\"checked \"<<checked<<\" obstacle grids\\n\";\n}\n",
    "prerequisites": [
      "bfs-distances"
    ],
    "quick": "<p><strong>Dynamic programming reuses solutions to repeated subproblems.</strong> For right/down paths, the count at a free cell is the count from above plus the count from the left; a blocked cell contributes zero.</p><p>Analogy: keep a ledger of routes reaching each junction instead of retracing every route. The ledger is valid only when the state contains everything that affects future choices.</p>",
    "understand": "<h3>Start with a precise state</h3><p>Define ways(y,x) as the number of valid paths from the origin to cell (y,x). Moves are only right or down, so every arrival comes from above or left. Obstacles contribute zero. A free origin has one path: the empty sequence of moves.</p><p>The slow reference recursively counts routes from the current cell to the destination. It branches in two directions, repeating work. It is intentionally used only for tiny test grids.</p><h3>Compress the table carefully</h3><p>Before updating row[x], it holds the previous row\u2019s answer: the contribution from above. After updating row[x-1], that entry holds the current row\u2019s contribution from the left. Therefore scan left to right. A blocked cell resets row[x] to zero so an obsolete path count cannot pass through it.</p>",
    "deep": "<h3>Recursion, memoization and tabulation</h3><p>Recursion expresses a recurrence but does not automatically cache work. Memoization caches each state on demand; a separate visited marker distinguishes an uncomputed entry from a valid zero. Tabulation chooses an order in which dependencies are already available. This rolling-row implementation uses O(height\u00d7width) time and O(width) auxiliary storage.</p><p>Naive recursion can branch exponentially in path length and consumes call-stack depth. Memoization would need O(height\u00d7width) cache storage plus stack. Rolling storage works because only the previous row and current left neighbor are needed. It loses the full table needed by some reconstruction tasks.</p><h3>Limits that matter</h3><p>The executable is a tiny-grid teaching model. uint64_t can overflow on large open grids; a production API needs checked addition, a documented modulus or arbitrary precision. The grid must be rectangular. Assertions are not production validation when disabled. Empty grids return zero; a free one-cell grid returns one; a blocked origin or destination gives zero.</p><p>This counts paths, not shortest distance or collision-safe vehicle trajectories. If movements include cycles, the current acyclic recurrence no longer applies. State must also expand if the answer depends on heading, remaining budget or time.</p><h3>Verification and edits</h3><p>All 512 obstacle masks on a 3\u00d73 grid are compared against recursive enumeration. Empty and one-cell grids are tested separately. Change the sweep to right-to-left and identify which dependency becomes stale. Add a diagonal move by deriving the new recurrence and preserving the old diagonal before overwriting it. Do not add a recurrence term without updating the state invariant.</p>",
    "quiz": {
      "q": "Why scan the rolling row left to right?",
      "options": [
        "Left must already represent the current row",
        "It is merely a style preference"
      ],
      "answer": 0,
      "why": "row[x] supplies the old above count; row[x-1] must supply the new left count."
    },
    "cards": [
      [
        "Initialize",
        "Seed one route at the origin before processing cells."
      ],
      [
        "First row",
        "Paths can only arrive from the left."
      ],
      [
        "Blocked center",
        "Reset the center count; continue down the sides."
      ],
      [
        "Last row",
        "Combine contributions around both sides."
      ]
    ],
    "sources": [],
    "scenarios": [
      {
        "id": "dp-paths",
        "title": "Remember a subproblem instead of solving it again",
        "file": "dp_paths.cpp",
        "code": "#include <cassert>\n#include <cstdint>\n#include <iostream>\n#include <vector>\n// Tiny bounded grid; true cells are blocked. Move only right or down.\nusing Grid=std::vector<std::vector<bool>>;\nstd::uint64_t recursive(const Grid& g,std::size_t y,std::size_t x){\n    if(y>=g.size()||x>=g[0].size()||g[y][x]) return 0;\n    if(y+1==g.size()&&x+1==g[0].size()) return 1;\n    return recursive(g,y+1,x)+recursive(g,y,x+1);\n}\nstd::uint64_t paths(const Grid& g){\n    if(g.empty()||g[0].empty()) return 0;\n    const auto width=g[0].size();\n    std::vector<std::uint64_t> row(width,0);row[0]=1;\n    for(const auto& cells:g){\n        assert(cells.size()==width);\n        for(std::size_t x=0;x<width;++x){\n            if(cells[x]) row[x]=0;\n            else if(x>0) row[x]+=row[x-1];\n        }\n    }\n    return row.back();\n}\nint main(){\n    Grid demo(3,std::vector<bool>(3,false));demo[1][1]=true;\n    std::cout<<\"paths around center \"<<paths(demo)<<'\\n';\n    unsigned checked=0;\n    for(unsigned mask=0;mask<512;++mask){\n        Grid g(3,std::vector<bool>(3,false));\n        for(unsigned bit=0;bit<9;++bit) g[bit/3][bit%3]=(mask&(1u<<bit))!=0;\n        assert(paths(g)==recursive(g,0,0));++checked;\n    }\n    assert(paths({})==0);assert(paths({{false}})==1);assert(paths({{true}})==0);\n    std::cout<<\"checked \"<<checked<<\" obstacle grids\\n\";\n}\n",
        "output": "paths around center 2\nchecked 512 obstacle grids\n",
        "note": "Trace follows the fixed example; edited source executes independently. Assertions must remain enabled for the test harness.",
        "steps": [
          {
            "label": "Initialize",
            "detail": "Seed one route at the origin before processing cells."
          },
          {
            "label": "First row",
            "detail": "Paths can only arrive from the left."
          },
          {
            "label": "Blocked center",
            "detail": "Reset the center count; continue down the sides."
          },
          {
            "label": "Last row",
            "detail": "Combine contributions around both sides."
          }
        ],
        "frames": [
          {
            "expression": "Initialize",
            "objects": [
              {
                "name": "Algorithm state",
                "detail": "row=[1,0,0]"
              }
            ]
          },
          {
            "expression": "First row",
            "objects": [
              {
                "name": "Algorithm state",
                "detail": "row=[1,1,1]"
              }
            ]
          },
          {
            "expression": "Blocked center",
            "objects": [
              {
                "name": "Algorithm state",
                "detail": "row=[1,0,1]"
              }
            ]
          },
          {
            "expression": "Last row",
            "objects": [
              {
                "name": "Algorithm state",
                "detail": "row=[1,1,2]"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "dependency-order",
    "number": "37",
    "path": 1,
    "subject": "cpp",
    "topic": "DSA-03",
    "title": "A runnable stage has no unfinished prerequisites",
    "subtitle": "Derive the state and invariant before selecting an implementation.",
    "time": "35 min",
    "tag": "C++ \u00b7 Algorithms",
    "keywords": "A runnable stage has no unfinished prerequisites recursion dynamic programming memoization tabulation topological graph cycle",
    "file": "dependency_order.cpp",
    "code": "#include <algorithm>\n#include <cassert>\n#include <cstddef>\n#include <functional>\n#include <iostream>\n#include <optional>\n#include <queue>\n#include <vector>\nusing Graph=std::vector<std::vector<int>>;\nstd::optional<std::vector<int>> order(const Graph& g){\n    std::vector<std::size_t> degree(g.size(),0);\n    for(const auto& edges:g) for(int v:edges){assert(v>=0&&std::size_t(v)<g.size());++degree[v];}\n    std::priority_queue<int,std::vector<int>,std::greater<int>> ready;\n    for(std::size_t i=0;i<g.size();++i) if(degree[i]==0) ready.push(static_cast<int>(i));\n    std::vector<int> result;\n    while(!ready.empty()){\n        int u=ready.top();ready.pop();result.push_back(u);\n        for(int v:g[u]) if(--degree[v]==0) ready.push(v);\n    }\n    if(result.size()!=g.size()) return std::nullopt;\n    return result;\n}\nbool valid(const Graph& g,const std::vector<int>& candidate){\n    if(candidate.size()!=g.size()) return false;\n    std::vector<std::size_t> position(g.size());\n    for(std::size_t i=0;i<candidate.size();++i) position[candidate[i]]=i;\n    for(std::size_t u=0;u<g.size();++u) for(int v:g[u]) if(position[u]>=position[v]) return false;\n    return true;\n}\nint main(){\n    auto result=order({{2},{2},{3},{}});assert(result);\n    for(int v:*result) std::cout<<v<<' ';std::cout<<'\\n';\n    std::cout<<\"cycle accepted \"<<order({{1},{0}}).has_value()<<'\\n';\n    unsigned checked=0;\n    for(unsigned mask=0;mask<4096;++mask){\n        Graph g(4);unsigned bit=0;\n        for(int u=0;u<4;++u) for(int v=0;v<4;++v) if(u!=v){if(mask&(1u<<bit)) g[u].push_back(v);++bit;}\n        std::vector<int> permutation{0,1,2,3};bool possible=false;\n        do{if(valid(g,permutation)){possible=true;break;}}while(std::next_permutation(permutation.begin(),permutation.end()));\n        auto got=order(g);assert(got.has_value()==possible);if(got) assert(valid(g,*got));++checked;\n    }\n    assert(order({})->empty());assert(!order({{0}}));\n    std::cout<<\"checked \"<<checked<<\" dependency graphs\\n\";\n}\n",
    "prerequisites": [
      "bfs-distances"
    ],
    "quick": "<p><strong>Topological ordering places every prerequisite before its dependents.</strong> Repeatedly take a vertex with zero remaining incoming edges. If vertices remain but none are ready, the graph contains a cycle.</p><p>Analogy: assemble parts only after their prerequisites are available. The graph expresses dependencies; it does not by itself model resource contention or task duration.</p>",
    "understand": "<h3>Define edge direction</h3><p>An edge u \u2192 v means u must precede v. Count incoming edges into every vertex. Initially enqueue every vertex with indegree zero. Removing u satisfies each outgoing dependency, reducing its destination\u2019s count; enqueue a destination exactly when its count reaches zero.</p><p>For 0 \u2192 2, 1 \u2192 2, 2 \u2192 3, both 0 and 1 are initially ready. The min-heap chooses smaller IDs first, producing 0,1,2,3 reproducibly. A FIFO could produce a different valid order depending on insertion order.</p><h3>Detect failure without publishing a partial schedule</h3><p>If fewer than V vertices were processed, return nullopt. A prefix may be valid for one component while another component contains a cycle. Returning that prefix as a complete successful ordering would hide the failure. An empty graph succeeds with an empty vector; that differs from nullopt.</p>",
    "deep": "<h3>Complexity and invariants</h3><p>Each edge is counted and removed once. The min-heap adds O(V log V) work, for O(E + V log V) time and O(V) auxiliary storage beyond the adjacency list. A FIFO implementation can achieve O(V+E), but tie order depends on insertion policy. Readiness means remaining incoming dependencies are zero, not merely that the vertex was visited.</p><p>A self-loop is a cycle. Parallel edges are counted and decremented separately by this implementation. Vertex indices must be valid; the int representation assumes the vertex count fits. Assertions document this teaching contract and must be replaced with deliberate validation for untrusted input.</p><h3>Connection to a camera pipeline</h3><p>A static task DAG can order setup or processing stages. In a real asynchronous scheduler, a dependency is satisfied when the required work completes, not just when it is submitted. CUDA events, CPU futures and buffer ownership need their own execution contract. This single-threaded graph program does not execute or synchronize hardware work.</p><h3>Reference and extensions</h3><p>For every one of 4,096 directed four-vertex graphs without self-edges, the harness enumerates permutations to check whether any valid ordering exists. It then checks the produced ordering against every edge. Empty graph and self-loop cases are separate. The validity helper is an internal oracle for permutations, not a validator for arbitrary malformed vertex lists.</p><p>Practice: return the vertices left with nonzero indegree, but explain that some can be downstream of a cycle rather than inside it. Use DFS recursion-stack tracking or strongly connected components when a precise cycle witness is required. Add durations only after defining whether you want critical-path length, resource scheduling or a valid order.</p>",
    "quiz": {
      "q": "What does an empty successful graph return?",
      "options": [
        "An engaged optional containing an empty vector",
        "nullopt"
      ],
      "answer": 0,
      "why": "Empty success differs from a failed cyclic ordering."
    },
    "cards": [
      [
        "Ready",
        "Vertices 0 and 1 have no incoming dependencies."
      ],
      [
        "Process 0",
        "Vertex 2 still waits for 1."
      ],
      [
        "Process 1",
        "Vertex 2 becomes ready."
      ],
      [
        "Finish",
        "Process 2, then 3; all vertices emitted."
      ]
    ],
    "sources": [["A. B. Kahn, Topological sorting of large networks", "https://doi.org/10.1145/368996.369025"], ["Boost Graph Library, topological ordering and cycle detection", "https://www.boost.org/doc/libs/latest/libs/graph/doc/html/graph/algorithms/topological_sort/topological_sort_overview.html"]],
    "scenarios": [
      {
        "id": "dependency-order",
        "title": "A runnable stage has no unfinished prerequisites",
        "file": "dependency_order.cpp",
        "code": "#include <algorithm>\n#include <cassert>\n#include <cstddef>\n#include <functional>\n#include <iostream>\n#include <optional>\n#include <queue>\n#include <vector>\nusing Graph=std::vector<std::vector<int>>;\nstd::optional<std::vector<int>> order(const Graph& g){\n    std::vector<std::size_t> degree(g.size(),0);\n    for(const auto& edges:g) for(int v:edges){assert(v>=0&&std::size_t(v)<g.size());++degree[v];}\n    std::priority_queue<int,std::vector<int>,std::greater<int>> ready;\n    for(std::size_t i=0;i<g.size();++i) if(degree[i]==0) ready.push(static_cast<int>(i));\n    std::vector<int> result;\n    while(!ready.empty()){\n        int u=ready.top();ready.pop();result.push_back(u);\n        for(int v:g[u]) if(--degree[v]==0) ready.push(v);\n    }\n    if(result.size()!=g.size()) return std::nullopt;\n    return result;\n}\nbool valid(const Graph& g,const std::vector<int>& candidate){\n    if(candidate.size()!=g.size()) return false;\n    std::vector<std::size_t> position(g.size());\n    for(std::size_t i=0;i<candidate.size();++i) position[candidate[i]]=i;\n    for(std::size_t u=0;u<g.size();++u) for(int v:g[u]) if(position[u]>=position[v]) return false;\n    return true;\n}\nint main(){\n    auto result=order({{2},{2},{3},{}});assert(result);\n    for(int v:*result) std::cout<<v<<' ';std::cout<<'\\n';\n    std::cout<<\"cycle accepted \"<<order({{1},{0}}).has_value()<<'\\n';\n    unsigned checked=0;\n    for(unsigned mask=0;mask<4096;++mask){\n        Graph g(4);unsigned bit=0;\n        for(int u=0;u<4;++u) for(int v=0;v<4;++v) if(u!=v){if(mask&(1u<<bit)) g[u].push_back(v);++bit;}\n        std::vector<int> permutation{0,1,2,3};bool possible=false;\n        do{if(valid(g,permutation)){possible=true;break;}}while(std::next_permutation(permutation.begin(),permutation.end()));\n        auto got=order(g);assert(got.has_value()==possible);if(got) assert(valid(g,*got));++checked;\n    }\n    assert(order({})->empty());assert(!order({{0}}));\n    std::cout<<\"checked \"<<checked<<\" dependency graphs\\n\";\n}\n",
        "output": "0 1 2 3 \ncycle accepted 0\nchecked 4096 dependency graphs\n",
        "note": "Trace follows the fixed example; edited source executes independently. Assertions must remain enabled for the test harness.",
        "steps": [
          {
            "label": "Ready",
            "detail": "Vertices 0 and 1 have no incoming dependencies."
          },
          {
            "label": "Process 0",
            "detail": "Vertex 2 still waits for 1."
          },
          {
            "label": "Process 1",
            "detail": "Vertex 2 becomes ready."
          },
          {
            "label": "Finish",
            "detail": "Process 2, then 3; all vertices emitted."
          }
        ],
        "frames": [
          {
            "expression": "Ready",
            "objects": [
              {
                "name": "Algorithm state",
                "detail": "heap=[0,1]"
              }
            ]
          },
          {
            "expression": "Process 0",
            "objects": [
              {
                "name": "Algorithm state",
                "detail": "indegree[2]=1"
              }
            ]
          },
          {
            "expression": "Process 1",
            "objects": [
              {
                "name": "Algorithm state",
                "detail": "indegree[2]=0"
              }
            ]
          },
          {
            "expression": "Finish",
            "objects": [
              {
                "name": "Algorithm state",
                "detail": "order=0,1,2,3"
              }
            ]
          }
        ]
      }
    ]
  }
]);
