window.STUDIO_DATA.lessons.push(...[
  {
    "id": "python-contracts-not-glue",
    "number": "1",
    "path": 5,
    "subject": "tools",
    "topic": "PY-01",
    "title": "Python scripts with engineering contracts",
    "subtitle": "Types, iteration, exceptions, files and environments that survive bad input",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "PY-01 python-contracts-not-glue Python scripts with engineering contracts Types, iteration, exceptions, files and environments that survive bad input",
    "file": "python_contracts_not_glue.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int capacity=8;for(int seq:{-1,0,7,8})std::cout<<seq<<\": \"<<(seq>=0&&seq<capacity?\"accept\":\"reject\")<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Python names refer to objects; annotations describe a contract but do not enforce input validity. Validate at the boundary, keep transformations pure, close resources and return a meaningful exit status.</p>",
    "understand": "<h3>A script is a small machine</h3><p>Think of a script as a workshop jig: repeated inputs should produce repeatable outputs. This analogy stops at timing: an ordinary Python program does not provide a hard real-time bound. Separate parsing, validation, calculation and presentation. A function that accepts validated records is easier to test than one that also reads a camera, prints logs and mutates global state.</p><h3>Objects, types and iteration</h3><p>Assignment binds another name; it does not copy a mutable list. A shallow copy still shares nested objects. Prefer a new immutable result for each record. Dictionaries associate names with values, sets express uniqueness and generators produce one item at a time. A generator lowers retained memory only if its consumer also streams. Use enumerate for indices and zip with an explicit length contract; silently dropping extra timestamps is dangerous.</p><h3>Functions and error ownership</h3><p>Write a small function such as validate_sample(record) returning a typed result. Reject bool where an integer sequence number is required because bool is an int subclass. Check finite numeric values, units and bounds, not just isinstance. Type hints help static tools and readers but do not execute these checks. Catch expected JSON, value and I/O errors at the CLI boundary, include the line number and return nonzero. Do not catch every exception and report success.</p><h3>Files without half-written results</h3><p>Use pathlib and a with block for deterministic closing, an explicit UTF-8 encoding and a documented newline format. Read JSONL one bounded line at a time; reject oversized lines before parsing. Write the result to a temporary sibling and replace the destination only after successful validation. Atomic rename avoids readers observing a partial file on a compatible filesystem; crash durability additionally needs filesystem-specific fsync and recovery design.</p><h3>Environment and dependency identity</h3><p>Create a venv for the project and run python -m pip through that interpreter. Record Python, package versions, OS and source revision with output artifacts. A requirements file that pins only top-level packages is not a complete transitive lock. A venv separates Python packages, not kernel drivers or system shared libraries. For untrusted inputs, do not use pickle as an interchange format or evaluate strings as code.</p><h3>Connect to embedded C++</h3><p>The companion contracts.py implements a dataclass, validation, streaming reader and atomic writer. engineer.py exposes them through argparse. The C++ editor models the same admissible sequence range, so boundary rules can be compared across languages. Keep Python in orchestration and offline data preparation when a target lacks its runtime; do not move a measured deadline-critical loop across a language boundary without measuring ownership and conversion costs.</p>",
    "deep": "<h3>A script is a small machine</h3><p>Think of a script as a workshop jig: repeated inputs should produce repeatable outputs. This analogy stops at timing: an ordinary Python program does not provide a hard real-time bound. Separate parsing, validation, calculation and presentation. A function that accepts validated records is easier to test than one that also reads a camera, prints logs and mutates global state.</p><h3>Objects, types and iteration</h3><p>Assignment binds another name; it does not copy a mutable list. A shallow copy still shares nested objects. Prefer a new immutable result for each record. Dictionaries associate names with values, sets express uniqueness and generators produce one item at a time. A generator lowers retained memory only if its consumer also streams. Use enumerate for indices and zip with an explicit length contract; silently dropping extra timestamps is dangerous.</p><h3>Functions and error ownership</h3><p>Write a small function such as validate_sample(record) returning a typed result. Reject bool where an integer sequence number is required because bool is an int subclass. Check finite numeric values, units and bounds, not just isinstance. Type hints help static tools and readers but do not execute these checks. Catch expected JSON, value and I/O errors at the CLI boundary, include the line number and return nonzero. Do not catch every exception and report success.</p><h3>Files without half-written results</h3><p>Use pathlib and a with block for deterministic closing, an explicit UTF-8 encoding and a documented newline format. Read JSONL one bounded line at a time; reject oversized lines before parsing. Write the result to a temporary sibling and replace the destination only after successful validation. Atomic rename avoids readers observing a partial file on a compatible filesystem; crash durability additionally needs filesystem-specific fsync and recovery design.</p><h3>Environment and dependency identity</h3><p>Create a venv for the project and run python -m pip through that interpreter. Record Python, package versions, OS and source revision with output artifacts. A requirements file that pins only top-level packages is not a complete transitive lock. A venv separates Python packages, not kernel drivers or system shared libraries. For untrusted inputs, do not use pickle as an interchange format or evaluate strings as code.</p><h3>Connect to embedded C++</h3><p>The companion contracts.py implements a dataclass, validation, streaming reader and atomic writer. engineer.py exposes them through argparse. The C++ editor models the same admissible sequence range, so boundary rules can be compared across languages. Keep Python in orchestration and offline data preparation when a target lacks its runtime; do not move a measured deadline-critical loop across a language boundary without measuring ownership and conversion costs.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-closure/README.md\">Open the practical companion</a> for actual Python, NumPy, model-file, dataset, local-service and test exercises. The editor runs C++; Python runs in the companion environment. Vendor SDKs, licensed tools and boards require their named environment.</p></div><h3>Predict → modify → verify</h3><p>Predict acceptance for sequence numbers -1, 0, 7 and 8 when capacity is 8. Then change capacity to 4. In Python also try true and a missing timestamp.</p><details><summary>Worked answer</summary><p>For capacity8, only0 and7 pass; for capacity4 only0 passes. The companion rejects bool and missing fields rather than coercing them. A C++ integer-only specimen does not reproduce Python dynamic typing.</p></details><h3>Practical source: contracts.py</h3><p>Run this companion in its local environment; the website workbench below executes C++.</p><pre><code>&quot;&quot;&quot;Small boundary contracts; no implicit coercion of external records.&quot;&quot;&quot;\nfrom dataclasses import dataclass\nimport json, math, os, pathlib, tempfile\n\n@dataclass(frozen=True)\nclass Sample:\n    seq: int\n    timestamp_ms: float\n\ndef validate_sample(record: dict) -&gt; Sample:\n    if not isinstance(record, dict):\n        raise ValueError(&#x27;record must be an object&#x27;)\n    seq, stamp = record.get(&#x27;seq&#x27;), record.get(&#x27;timestamp_ms&#x27;)\n    if type(seq) is not int or seq &lt; 0:\n        raise ValueError(&#x27;seq must be a nonnegative integer&#x27;)\n    if type(stamp) not in (int, float) or not math.isfinite(stamp) or stamp &lt; 0:\n        raise ValueError(&#x27;timestamp_ms must be finite and nonnegative&#x27;)\n    return Sample(seq, float(stamp))\n\ndef read_samples(path: pathlib.Path, max_line=4096):\n    with path.open(&#x27;r&#x27;, encoding=&#x27;utf-8&#x27;) as stream:\n        previous = None\n        line_number = 0\n        while True:\n            line = stream.readline(max_line + 1)\n            if not line:\n                break\n            line_number += 1\n            if len(line) &gt; max_line:\n                raise ValueError(f&#x27;line {line_number}: too long&#x27;)\n            try:\n                sample = validate_sample(json.loads(line))\n                if previous and (sample.seq &lt;= previous.seq or sample.timestamp_ms &lt; previous.timestamp_ms):\n                    raise ValueError(&#x27;sequence/time must advance monotonically&#x27;)\n            except (ValueError, TypeError) as error:\n                raise ValueError(f&#x27;line {line_number}: {error}&#x27;) from error\n            previous = sample\n            yield sample\n\ndef atomic_json(path: pathlib.Path, value):\n    &quot;&quot;&quot;Atomic replacement on same filesystem; not a crash-durability promise.&quot;&quot;&quot;\n    name = None\n    try:\n        with tempfile.NamedTemporaryFile(mode=&#x27;w&#x27;, encoding=&#x27;utf-8&#x27;, dir=path.parent, delete=False) as stream:\n            name = stream.name\n# Continue in the linked source file.</code></pre><p><a href=\"native/tools-closure/contracts.py\">Open full contracts.py</a></p>",
    "prerequisites": [
      "build-targets-and-artifacts"
    ],
    "cards": [
      [
        "Does a type hint validate JSON?",
        "No. Parse external data and check its runtime type, units, finiteness and range."
      ],
      [
        "Why use a context manager?",
        "It makes resource cleanup explicit even when a handled operation raises."
      ],
      [
        "When does streaming save memory?",
        "When both producer and consumer avoid collecting the entire stream."
      ],
      [
        "Predict acceptance for sequence numbers -1, 0, 7 and 8 when capacity is 8. Then change capacity to 4. In Python also try true and a missing timestamp.",
        "For capacity8, only0 and7 pass; for capacity4 only0 passes. The companion rejects bool and missing fields rather than coercing them. A C++ integer-only specimen does not reproduce Python dynamic typing."
      ]
    ],
    "quiz": {
      "q": "Which check belongs at the JSON boundary?",
      "options": [
        "Reject nonfinite timestamp values before calculation",
        "Assume annotations converted every field",
        "Catch every error and exit zero"
      ],
      "answer": 0,
      "why": "Annotations are documentation/tool input; boundary validation is executable behavior."
    },
    "sources": [
      [
        "Python tutorial",
        "https://docs.python.org/3.12/tutorial/"
      ],
      [
        "Typing",
        "https://docs.python.org/3.12/library/typing.html"
      ],
      [
        "Pathlib",
        "https://docs.python.org/3.12/library/pathlib.html"
      ]
    ],
    "scenarios": [
      {
        "id": "python-contracts-not-glue-trace",
        "title": "Follow the checked calculation",
        "file": "python_contracts_not_glue.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int capacity=8;for(int seq:{-1,0,7,8})std::cout<<seq<<\": \"<<(seq>=0&&seq<capacity?\"accept\":\"reject\")<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "-1: reject\n0: accept\n7: accept\n8: reject\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Python names refer to objects; annotations describe a contract but do not enforce input validity. Validate at the boundary, keep transformations pure, close resources and return a meaningful exit status."
          },
          {
            "label": "Change",
            "detail": "Predict acceptance for sequence numbers -1, 0, 7 and 8 when capacity is 8. Then change capacity to 4. In Python also try true and a missing timestamp."
          },
          {
            "label": "Reason",
            "detail": "For capacity8, only0 and7 pass; for capacity4 only0 passes. The companion rejects bool and missing fields rather than coercing them. A C++ integer-only specimen does not reproduce Python dynamic typing."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Python names refer to objects; annotations describe a contract but do not enforce input validity. Validate at the boundary, keep transformations pure, close resources and return a meaningful exit status."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Predict acceptance for sequence numbers -1, 0, 7 and 8 when capacity is 8. Then change capacity to 4. In Python also try true and a missing timestamp."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "For capacity8, only0 and7 pass; for capacity4 only0 passes. The companion rejects bool and missing fields rather than coercing them. A C++ integer-only specimen does not reproduce Python dynamic typing."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "numpy-layout-before-speed",
    "number": "2",
    "path": 5,
    "subject": "tools",
    "topic": "PY-02",
    "title": "NumPy shapes, strides and image fixtures",
    "subtitle": "Broadcasting, dtype and views before vectorization",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "PY-02 numpy-layout-before-speed NumPy shapes, strides and image fixtures Broadcasting, dtype and views before vectorization",
    "file": "numpy_layout_before_speed.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<int,3> rgb{255,128,0};std::cout<<std::fixed<<std::setprecision(6);for(auto x:rgb)std::cout<<x/255.0-0.5<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Shape gives logical dimensions; strides give byte steps; dtype gives representation. A legal broadcast can still use the wrong semantic axis. Convert image integers to a suitable float type before normalization.</p>",
    "understand": "<h3>Shelves and addresses</h3><p>Imagine an array as shelves labeled by logical coordinates, with an address map telling you where each item lives. Transpose changes that map without necessarily moving items. The shelf analogy cannot express overlapping views or negative strides safely; inspect shape, strides, dtype and ownership together. For a contiguous float32 array shaped2×3, strides are12 and4 bytes. Its transpose has shape3×2 and strides4 and12.</p><h3>Broadcast by trailing dimensions</h3><p>Align shapes from the right; each paired dimension must be equal or one. For HWC pixels, channel constants shaped(3,) broadcast over the final channel dimension. For NCHW use(1,3,1,1). A vector of length W can accidentally apply along width when W equals the channel count. Name axes and assert shapes at preprocessing boundaries. Broadcasting may avoid materializing the repeated operand, but the result and intermediates can still be enormous.</p><h3>Dtype changes the answer</h3><p>uint8 arithmetic can wrap: 250+10 becomes4 in an eight-bit unsigned array. Cast to float32 before subtracting a mean or scaling. Multiplying two small integers in the original dtype can overflow before a wider reduction sees the result. Compare tolerances in physical or model units. Float32 is often enough for images but not automatically enough for long timestamp accumulations; retain integer nanoseconds where appropriate.</p><h3>Views, copies and foreign APIs</h3><p>Basic slicing often creates a view; modifying it can modify its parent. Fancy indexing generally produces a copy. A crop may retain the original full allocation. A reversed channel view can have a negative stride that a foreign C++ API does not accept. Use ascontiguousarray at a documented boundary when required; do not sprinkle copies everywhere. A copy fixes layout, not BGR/RGB meaning or range.</p><h3>Vectorize measured work</h3><p>Replace a Python pixel loop with array operations, then measure end-to-end time including conversion and allocations. Avoid allocating H×W×K pairwise tensors when a chunked computation can bound memory. Native array operations may release the GIL, but concurrency is operation/build dependent and multiple libraries can oversubscribe threads. Preserve an independent scalar oracle for tiny fixtures before optimizing.</p><h3>Original camera fixture</h3><p>numeric.py creates an original2×3 RGB fixture, converts with OpenCV and checks BGR values, broadcast normalization, transpose strides, parent mutation and a contiguous copy. It runs in Python outside the C++ editor. The portable specimen computes the same channel normalization at one pixel. Connect these contracts to the existing ISP and AI preprocessing lessons before interpreting an inference mismatch.</p>",
    "deep": "<h3>Shelves and addresses</h3><p>Imagine an array as shelves labeled by logical coordinates, with an address map telling you where each item lives. Transpose changes that map without necessarily moving items. The shelf analogy cannot express overlapping views or negative strides safely; inspect shape, strides, dtype and ownership together. For a contiguous float32 array shaped2×3, strides are12 and4 bytes. Its transpose has shape3×2 and strides4 and12.</p><h3>Broadcast by trailing dimensions</h3><p>Align shapes from the right; each paired dimension must be equal or one. For HWC pixels, channel constants shaped(3,) broadcast over the final channel dimension. For NCHW use(1,3,1,1). A vector of length W can accidentally apply along width when W equals the channel count. Name axes and assert shapes at preprocessing boundaries. Broadcasting may avoid materializing the repeated operand, but the result and intermediates can still be enormous.</p><h3>Dtype changes the answer</h3><p>uint8 arithmetic can wrap: 250+10 becomes4 in an eight-bit unsigned array. Cast to float32 before subtracting a mean or scaling. Multiplying two small integers in the original dtype can overflow before a wider reduction sees the result. Compare tolerances in physical or model units. Float32 is often enough for images but not automatically enough for long timestamp accumulations; retain integer nanoseconds where appropriate.</p><h3>Views, copies and foreign APIs</h3><p>Basic slicing often creates a view; modifying it can modify its parent. Fancy indexing generally produces a copy. A crop may retain the original full allocation. A reversed channel view can have a negative stride that a foreign C++ API does not accept. Use ascontiguousarray at a documented boundary when required; do not sprinkle copies everywhere. A copy fixes layout, not BGR/RGB meaning or range.</p><h3>Vectorize measured work</h3><p>Replace a Python pixel loop with array operations, then measure end-to-end time including conversion and allocations. Avoid allocating H×W×K pairwise tensors when a chunked computation can bound memory. Native array operations may release the GIL, but concurrency is operation/build dependent and multiple libraries can oversubscribe threads. Preserve an independent scalar oracle for tiny fixtures before optimizing.</p><h3>Original camera fixture</h3><p>numeric.py creates an original2×3 RGB fixture, converts with OpenCV and checks BGR values, broadcast normalization, transpose strides, parent mutation and a contiguous copy. It runs in Python outside the C++ editor. The portable specimen computes the same channel normalization at one pixel. Connect these contracts to the existing ISP and AI preprocessing lessons before interpreting an inference mismatch.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-closure/README.md\">Open the practical companion</a> for actual Python, NumPy, model-file, dataset, local-service and test exercises. The editor runs C++; Python runs in the companion environment. Vendor SDKs, licensed tools and boards require their named environment.</p></div><h3>Predict → modify → verify</h3><p>Normalize RGB[255,128,0] using x/255-0.5. Then swap red and blue. Why does shape still pass?</p><details><summary>Worked answer</summary><p>The values are[0.5,0.00196078,-0.5]; channel swap gives[-0.5,0.00196078,0.5]. Both have three channels, so shape alone cannot validate color semantics.</p></details><h3>Practical source: numeric.py</h3><p>Run this companion in its local environment; the website workbench below executes C++.</p><pre><code>&quot;&quot;&quot;Original array fixtures; Python runtime, not the browser C++ editor.&quot;&quot;&quot;\nimport numpy as np\nimport cv2\n\ndef experiment():\n    a = np.arange(6, dtype=np.float32).reshape(2,3)\n    t = a.T\n    assert a.strides == (12,4) and t.strides == (4,12)\n    assert np.shares_memory(a,t)\n    t[0,0] = 42\n    assert a[0,0] == 42\n    contiguous = np.ascontiguousarray(t)\n    assert contiguous.flags.c_contiguous and not np.shares_memory(contiguous,a)\n    rgb = np.array([[[255,128,0],[0,1,2],[3,4,5]],[[6,7,8],[9,10,11],[12,13,14]]],dtype=np.uint8)\n    bgr = cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR)\n    assert bgr[0,0].tolist() == [0,128,255]\n    normalized = rgb.astype(np.float32)/255 - np.array([.5,.5,.5],dtype=np.float32)\n    np.testing.assert_allclose(normalized[0,0],[.5,128/255-.5,-.5],atol=1e-7)\n    wrapped = np.array([250],dtype=np.uint8)+np.array([10],dtype=np.uint8)\n    assert wrapped.item() == 4\n    nchw = np.transpose(rgb[None], (0,3,1,2)).astype(np.float32)\n    correct = nchw - np.array([1,2,3],dtype=np.float32).reshape(1,3,1,1)\n    wrong = nchw - np.array([1,2,3],dtype=np.float32)\n    assert correct.shape == wrong.shape and not np.array_equal(correct,wrong)\n    return {&#x27;shape&#x27;:list(rgb.shape),&#x27;transpose_strides&#x27;:list(t.strides),&#x27;normalization&#x27;:normalized[0,0].tolist(),&#x27;wrong_axis_detected&#x27;:True,&#x27;numpy&#x27;:np.__version__,&#x27;opencv&#x27;:cv2.__version__}\nif __name__ == &#x27;__main__&#x27;:\n    print(experiment())</code></pre><p><a href=\"native/tools-closure/numeric.py\">Open full numeric.py</a></p>",
    "prerequisites": [
      "python-contracts-not-glue"
    ],
    "cards": [
      [
        "What does a transpose cost?",
        "Often only a new view; a later operation requiring contiguous storage may force a copy."
      ],
      [
        "Is broadcast success semantic correctness?",
        "No. Matching trailing dimensions can still align the wrong named axes."
      ],
      [
        "Why cast before subtraction?",
        "Unsigned arithmetic can wrap before normalization."
      ],
      [
        "Normalize RGB[255,128,0] using x/255-0.5. Then swap red and blue. Why does shape still pass?",
        "The values are[0.5,0.00196078,-0.5]; channel swap gives[-0.5,0.00196078,0.5]. Both have three channels, so shape alone cannot validate color semantics."
      ]
    ],
    "quiz": {
      "q": "Which fact can detect a BGR/RGB mistake?",
      "options": [
        "Only contiguity",
        "A known colored fixture with expected channel values",
        "Only the number of dimensions"
      ],
      "answer": 1,
      "why": "Shape and layout do not encode channel meaning."
    },
    "sources": [
      [
        "Broadcasting",
        "https://numpy.org/doc/stable/user/basics.broadcasting.html"
      ],
      [
        "Copies and views",
        "https://numpy.org/doc/stable/user/basics.copies.html"
      ],
      [
        "OpenCV color conversion",
        "https://docs.opencv.org/4.x/d8/d01/group__imgproc__color__conversions.html"
      ]
    ],
    "scenarios": [
      {
        "id": "numpy-layout-before-speed-trace",
        "title": "Follow the checked calculation",
        "file": "numpy_layout_before_speed.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<int,3> rgb{255,128,0};std::cout<<std::fixed<<std::setprecision(6);for(auto x:rgb)std::cout<<x/255.0-0.5<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "0.500000\n0.001961\n-0.500000\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Shape gives logical dimensions; strides give byte steps; dtype gives representation. A legal broadcast can still use the wrong semantic axis. Convert image integers to a suitable float type before normalization."
          },
          {
            "label": "Change",
            "detail": "Normalize RGB[255,128,0] using x/255-0.5. Then swap red and blue. Why does shape still pass?"
          },
          {
            "label": "Reason",
            "detail": "The values are[0.5,0.00196078,-0.5]; channel swap gives[-0.5,0.00196078,0.5]. Both have three channels, so shape alone cannot validate color semantics."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Shape gives logical dimensions; strides give byte steps; dtype gives representation. A legal broadcast can still use the wrong semantic axis. Convert image integers to a suitable float type before normalization."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Normalize RGB[255,128,0] using x/255-0.5. Then swap red and blue. Why does shape still pass?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The values are[0.5,0.00196078,-0.5]; channel swap gives[-0.5,0.00196078,0.5]. Both have three channels, so shape alone cannot validate color semantics."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "bounded-python-automation",
    "number": "3",
    "path": 5,
    "subject": "tools",
    "topic": "PY-03",
    "title": "Automation with exits, timeouts and artifacts",
    "subtitle": "Argparse, subprocess, logs, pytest and C++ boundaries",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "PY-03 bounded-python-automation Automation with exits, timeouts and artifacts Argparse, subprocess, logs, pytest and C++ boundaries",
    "file": "bounded_python_automation.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::vector<int> statuses{503,503,200};int attempts=0;for(int s:statuses){++attempts;if(s==200||s<500||attempts==3)break;}std::cout<<\"attempts=\"<<attempts<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Pass subprocess arguments as a list, check the exit code and apply a timeout. Separate machine-readable stdout from diagnostics. Treat a failed stage as failed even when it produced a file.</p>",
    "understand": "<h3>A conductor with a score</h3><p>An automation script resembles a conductor: each tool has inputs, a start condition and a result. It does not improve an instrument by hiding its missed note. Model configure, build, test and package as explicit stages. Record command arguments, tool versions and relevant environment without logging credentials. Only publish an artifact when all required stages succeed.</p><h3>Shell versus argument array</h3><p>subprocess.run([executable, input_path], check=True, timeout=...) passes the path as one argument; spaces and shell punctuation remain data. shell=True introduces an additional language, expansion and injection surface. Avoid building a command by concatenating an external filename. An argument array still needs semantic validation: a filename beginning with a dash may be interpreted as an option unless the tool supports -- or an explicit option value.</p><h3>Time and output are resources</h3><p>A timeout prevents one direct child from running indefinitely; descendants and process groups require additional lifecycle design. capture_output retains output in memory, so redirect verbose tools to a bounded or rotated file in a real pipeline. The companion only captures tiny known probes. Distinguish timeout, nonzero exit, launch failure and malformed output. A partially written artifact after a timeout is not success.</p><h3>CLI, logs and test seams</h3><p>Use argparse for discoverable flags and validation. Emit the final result as JSON on stdout and diagnostics to stderr so another program can consume it. Include a run ID and stage in logs; omit secrets and payloads by default. Dependency-inject a runner or clock for focused tests, but also execute one real subprocess to catch quoting, encoding and exit assumptions. Tests of mocks alone do not establish actual process behavior.</p><h3>Python and C++ integration</h3><p>Begin with a versioned CLI contract when performance permits; it is easy to reproduce independently. For high-frequency arrays, a binding such as pybind11 can avoid process startup but introduces lifetime, dtype, stride, exception and GIL contracts. A NumPy view over C++ memory must retain its owner. Move coarse operations across the boundary rather than one pixel at a time. Measure startup, conversion and compute separately.</p><h3>Practical runner</h3><p>The companion executes this Python interpreter with a literal path-like argument, exercises nonzero exit and timeout, and tests the real CLI on a temporary JSONL file. Pytest stores a JUnit artifact for the requirement checks. The C++ specimen models a bounded retry decision; it is not an OS process launcher in the browser. Change failure policy only after deciding which failures are safe to repeat.</p>",
    "deep": "<h3>A conductor with a score</h3><p>An automation script resembles a conductor: each tool has inputs, a start condition and a result. It does not improve an instrument by hiding its missed note. Model configure, build, test and package as explicit stages. Record command arguments, tool versions and relevant environment without logging credentials. Only publish an artifact when all required stages succeed.</p><h3>Shell versus argument array</h3><p>subprocess.run([executable, input_path], check=True, timeout=...) passes the path as one argument; spaces and shell punctuation remain data. shell=True introduces an additional language, expansion and injection surface. Avoid building a command by concatenating an external filename. An argument array still needs semantic validation: a filename beginning with a dash may be interpreted as an option unless the tool supports -- or an explicit option value.</p><h3>Time and output are resources</h3><p>A timeout prevents one direct child from running indefinitely; descendants and process groups require additional lifecycle design. capture_output retains output in memory, so redirect verbose tools to a bounded or rotated file in a real pipeline. The companion only captures tiny known probes. Distinguish timeout, nonzero exit, launch failure and malformed output. A partially written artifact after a timeout is not success.</p><h3>CLI, logs and test seams</h3><p>Use argparse for discoverable flags and validation. Emit the final result as JSON on stdout and diagnostics to stderr so another program can consume it. Include a run ID and stage in logs; omit secrets and payloads by default. Dependency-inject a runner or clock for focused tests, but also execute one real subprocess to catch quoting, encoding and exit assumptions. Tests of mocks alone do not establish actual process behavior.</p><h3>Python and C++ integration</h3><p>Begin with a versioned CLI contract when performance permits; it is easy to reproduce independently. For high-frequency arrays, a binding such as pybind11 can avoid process startup but introduces lifetime, dtype, stride, exception and GIL contracts. A NumPy view over C++ memory must retain its owner. Move coarse operations across the boundary rather than one pixel at a time. Measure startup, conversion and compute separately.</p><h3>Practical runner</h3><p>The companion executes this Python interpreter with a literal path-like argument, exercises nonzero exit and timeout, and tests the real CLI on a temporary JSONL file. Pytest stores a JUnit artifact for the requirement checks. The C++ specimen models a bounded retry decision; it is not an OS process launcher in the browser. Change failure policy only after deciding which failures are safe to repeat.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-closure/README.md\">Open the practical companion</a> for actual Python, NumPy, model-file, dataset, local-service and test exercises. The editor runs C++; Python runs in the companion environment. Vendor SDKs, licensed tools and boards require their named environment.</p></div><h3>Predict → modify → verify</h3><p>Given statuses503,503,200 and a maximum of3 attempts, how many attempts occur? What if the first status is400?</p><details><summary>Worked answer</summary><p>Three attempts reach success. A permanent400 should stop immediately. Retrying an unsafe operation can duplicate side effects, so the retry contract also needs idempotency.</p></details><h3>Practical source: engineer.py</h3><p>Run this companion in its local environment; the website workbench below executes C++.</p><pre><code>&quot;&quot;&quot;Run: python engineer.py samples.jsonl result.json&quot;&quot;&quot;\nimport argparse, json, pathlib, sys\nfrom contracts import read_samples, atomic_json\n\ndef main():\n    parser = argparse.ArgumentParser(description=&#x27;Validate ordered telemetry and summarize it&#x27;)\n    parser.add_argument(&#x27;input&#x27;, type=pathlib.Path)\n    parser.add_argument(&#x27;output&#x27;, type=pathlib.Path)\n    args = parser.parse_args()\n    try:\n        count = 0\n        first = last = None\n        for sample in read_samples(args.input):\n            first = sample.timestamp_ms if first is None else first\n            last = sample.timestamp_ms\n            count += 1\n        result = {&#x27;schema&#x27;: 1, &#x27;count&#x27;: count, &#x27;span_ms&#x27;: 0 if first is None else last-first}\n        atomic_json(args.output, result)\n        print(json.dumps(result))\n        return 0\n    except (OSError, ValueError) as error:\n        print(f&#x27;validation: {error}&#x27;, file=sys.stderr)\n        return 2\nif __name__ == &#x27;__main__&#x27;:\n    raise SystemExit(main())</code></pre><p><a href=\"native/tools-closure/engineer.py\">Open full engineer.py</a></p>",
    "prerequisites": [
      "numpy-layout-before-speed"
    ],
    "cards": [
      [
        "Does a file prove command success?",
        "No. Check exit status, validate the artifact and record provenance."
      ],
      [
        "Can capture_output exhaust memory?",
        "Yes, if an uncontrolled child writes unbounded output."
      ],
      [
        "Why keep stderr separate?",
        "Diagnostics should not corrupt machine-readable stdout."
      ],
      [
        "Given statuses503,503,200 and a maximum of3 attempts, how many attempts occur? What if the first status is400?",
        "Three attempts reach success. A permanent400 should stop immediately. Retrying an unsafe operation can duplicate side effects, so the retry contract also needs idempotency."
      ]
    ],
    "quiz": {
      "q": "Which result must stop packaging?",
      "options": [
        "A diagnostic on stderr with exit zero",
        "A filename containing spaces",
        "A test command returning a nonzero exit"
      ],
      "answer": 2,
      "why": "Interpret the tool contract: nonzero test exit is failure; stderr is not itself a failure signal."
    },
    "sources": [
      [
        "Subprocess",
        "https://docs.python.org/3.12/library/subprocess.html"
      ],
      [
        "Argparse",
        "https://docs.python.org/3.12/library/argparse.html"
      ],
      [
        "Pytest temporary directories",
        "https://docs.pytest.org/en/stable/how-to/tmp_path.html"
      ]
    ],
    "scenarios": [
      {
        "id": "bounded-python-automation-trace",
        "title": "Follow the checked calculation",
        "file": "bounded_python_automation.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::vector<int> statuses{503,503,200};int attempts=0;for(int s:statuses){++attempts;if(s==200||s<500||attempts==3)break;}std::cout<<\"attempts=\"<<attempts<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "attempts=3\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Pass subprocess arguments as a list, check the exit code and apply a timeout. Separate machine-readable stdout from diagnostics. Treat a failed stage as failed even when it produced a file."
          },
          {
            "label": "Change",
            "detail": "Given statuses503,503,200 and a maximum of3 attempts, how many attempts occur? What if the first status is400?"
          },
          {
            "label": "Reason",
            "detail": "Three attempts reach success. A permanent400 should stop immediately. Retrying an unsafe operation can duplicate side effects, so the retry contract also needs idempotency."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Pass subprocess arguments as a list, check the exit code and apply a timeout. Separate machine-readable stdout from diagnostics. Treat a failed stage as failed even when it produced a file."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Given statuses503,503,200 and a maximum of3 attempts, how many attempts occur? What if the first status is400?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Three attempts reach success. A permanent400 should stop immediately. Retrying an unsafe operation can duplicate side effects, so the retry contract also needs idempotency."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "datasets-you-can-replay",
    "number": "4",
    "path": 5,
    "subject": "tools",
    "topic": "DATA-01",
    "title": "Datasets and artifacts you can reproduce",
    "subtitle": "Manifests, checksums, timestamps, compression and provenance",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "DATA-01 datasets-you-can-replay Datasets and artifacts you can reproduce Manifests, checksums, timestamps, compression and provenance",
    "file": "datasets_you_can_replay.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double speed=2;for(int t:{1000,1033,1066})std::cout<<(t-1000)/speed<<\" ms\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>A dataset is bytes plus meaning. Record schema, units, clock, calibration, split and transformations alongside hashes. A checksum detects byte changes; it does not prove authenticity or annotation correctness.</p>",
    "understand": "<h3>A shipping manifest with meaning</h3><p>A warehouse manifest tells you which boxes belong to a shipment; a data manifest must also say how to interpret them. Include relative logical names, byte size, SHA-256 and schema revision. Preserve original sensor data separately from derived crops or labels. Hash the exact bytes used by training or evaluation rather than a filename that can be overwritten.</p><h3>Record and replay</h3><p>JSONL is convenient for bounded metadata records; binary arrays or media need explicit dtype, dimensions, endianness and encoding. ROS bags and MCAP preserve middleware messages and schemas, but the reader still needs frame/clock semantics. Store capture timestamps and clock domains, not only arrival time. Replay relative to a declared origin. A replay of recorded detections cannot test the camera or network stages it bypasses.</p><h3>Version the derivation</h3><p>Record source dataset hash, conversion source revision, parameters, model hash and environment. A seed helps reproduce a random split but does not replace recording actual sample IDs. Split correlated sequences by scene/drive/subject where needed, not individual adjacent frames. Keep evaluation data independent of training and threshold tuning. Trace an unexpected model metric back to exact input bytes and labels.</p><h3>Compression and integrity</h3><p>Lossless compression preserves recovered bytes; lossy image/video changes pixels and can change model results. Compare decompressed content hashes when container headers are variable. gzip timestamps can make identical payloads produce different archives; the companion sets mtime=0 for a controlled reproducible example. Verify lengths before allocation and cap decompression when reading untrusted data. SHA-256 does not replace a trusted signature or access policy.</p><h3>Failure and recovery</h3><p>Write new immutable objects, validate them, then update a manifest reference. Do not overwrite the only known-good dataset during a conversion. Reject missing members, wrong sizes, hashes or schema versions with a precise error. Resolve paths within the intended dataset root; arbitrary paths in an imported manifest can escape it. Treat retention of raw frames as an explicit policy because camera data may contain personal information.</p><h3>Worked companion</h3><p>artifacts.py generates canonical JSON bytes and a SHA-256 manifest, validates a changed payload and round-trips deterministic gzip. The shared timestamp validator rejects out-of-order replay records. The C++ example shows replay offsets from a common origin. Add a clock reset to the fixture and require an explicit new segment instead of silently sorting away the discontinuity.</p>",
    "deep": "<h3>A shipping manifest with meaning</h3><p>A warehouse manifest tells you which boxes belong to a shipment; a data manifest must also say how to interpret them. Include relative logical names, byte size, SHA-256 and schema revision. Preserve original sensor data separately from derived crops or labels. Hash the exact bytes used by training or evaluation rather than a filename that can be overwritten.</p><h3>Record and replay</h3><p>JSONL is convenient for bounded metadata records; binary arrays or media need explicit dtype, dimensions, endianness and encoding. ROS bags and MCAP preserve middleware messages and schemas, but the reader still needs frame/clock semantics. Store capture timestamps and clock domains, not only arrival time. Replay relative to a declared origin. A replay of recorded detections cannot test the camera or network stages it bypasses.</p><h3>Version the derivation</h3><p>Record source dataset hash, conversion source revision, parameters, model hash and environment. A seed helps reproduce a random split but does not replace recording actual sample IDs. Split correlated sequences by scene/drive/subject where needed, not individual adjacent frames. Keep evaluation data independent of training and threshold tuning. Trace an unexpected model metric back to exact input bytes and labels.</p><h3>Compression and integrity</h3><p>Lossless compression preserves recovered bytes; lossy image/video changes pixels and can change model results. Compare decompressed content hashes when container headers are variable. gzip timestamps can make identical payloads produce different archives; the companion sets mtime=0 for a controlled reproducible example. Verify lengths before allocation and cap decompression when reading untrusted data. SHA-256 does not replace a trusted signature or access policy.</p><h3>Failure and recovery</h3><p>Write new immutable objects, validate them, then update a manifest reference. Do not overwrite the only known-good dataset during a conversion. Reject missing members, wrong sizes, hashes or schema versions with a precise error. Resolve paths within the intended dataset root; arbitrary paths in an imported manifest can escape it. Treat retention of raw frames as an explicit policy because camera data may contain personal information.</p><h3>Worked companion</h3><p>artifacts.py generates canonical JSON bytes and a SHA-256 manifest, validates a changed payload and round-trips deterministic gzip. The shared timestamp validator rejects out-of-order replay records. The C++ example shows replay offsets from a common origin. Add a clock reset to the fixture and require an explicit new segment instead of silently sorting away the discontinuity.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-closure/README.md\">Open the practical companion</a> for actual Python, NumPy, model-file, dataset, local-service and test exercises. The editor runs C++; Python runs in the companion environment. Vendor SDKs, licensed tools and boards require their named environment.</p></div><h3>Predict → modify → verify</h3><p>Replay timestamps1000,1033,1066ms relative to1000ms, at2× speed. What are the output offsets?</p><details><summary>Worked answer</summary><p>The offsets are0,16.5,33ms. These are schedule targets, not proof a scheduler met them. A negative offset or changed clock domain needs a policy, not an unsigned cast.</p></details><h3>Practical source: artifacts.py</h3><p>Run this companion in its local environment; the website workbench below executes C++.</p><pre><code>&quot;&quot;&quot;Content identity and deterministic compression; not signature validation.&quot;&quot;&quot;\nimport hashlib, gzip, json, platform, sys, importlib.metadata\n\ndef digest(data):\n    return hashlib.sha256(data).hexdigest()\n\ndef manifest(data):\n    return {&#x27;schema&#x27;:1,&#x27;size&#x27;:len(data),&#x27;sha256&#x27;:digest(data),&#x27;encoding&#x27;:&#x27;utf-8-json&#x27;}\n\ndef verify(data, record):\n    return record.get(&#x27;schema&#x27;) == 1 and record.get(&#x27;size&#x27;) == len(data) and record.get(&#x27;sha256&#x27;) == digest(data)\n\ndef canonical(value):\n    return json.dumps(value,sort_keys=True,separators=(&#x27;,&#x27;,&#x27;:&#x27;),allow_nan=False).encode()\n\ndef experiment():\n    payload = canonical({&#x27;clock&#x27;:&#x27;fixture-ms&#x27;,&#x27;samples&#x27;:[0,20,40],&#x27;schema&#x27;:1})\n    record = manifest(payload)\n    packed = gzip.compress(payload,mtime=0)\n    assert packed == gzip.compress(payload,mtime=0)\n    assert gzip.decompress(packed) == payload\n    assert verify(payload,record) and not verify(payload+b&#x27; &#x27;,record)\n    return {&#x27;manifest&#x27;:record,&#x27;compressed_bytes&#x27;:len(packed),&#x27;roundtrip&#x27;:True,&#x27;deterministic_in_recorded_environment&#x27;:True}\n\ndef environment_record():\n    return {&#x27;python&#x27;:sys.version.split()[0],&#x27;platform&#x27;:platform.platform(),&#x27;packages&#x27;:{name:importlib.metadata.version(name) for name in [&#x27;numpy&#x27;,&#x27;onnx&#x27;,&#x27;onnxruntime&#x27;,&#x27;pytest&#x27;,&#x27;coverage&#x27;,&#x27;opencv-python-headless&#x27;]}}</code></pre><p><a href=\"native/tools-closure/artifacts.py\">Open full artifacts.py</a></p>",
    "prerequisites": [
      "bounded-python-automation"
    ],
    "cards": [
      [
        "Is SHA-256 a signature?",
        "No. It checks content identity; authenticity requires a trusted origin or signature system."
      ],
      [
        "Why keep raw and derived data separate?",
        "So preprocessing changes can be reproduced without destroying the original evidence."
      ],
      [
        "Why group adjacent frames in a split?",
        "Temporal similarity can leak information across train and evaluation sets."
      ],
      [
        "Replay timestamps1000,1033,1066ms relative to1000ms, at2× speed. What are the output offsets?",
        "The offsets are0,16.5,33ms. These are schedule targets, not proof a scheduler met them. A negative offset or changed clock domain needs a policy, not an unsigned cast."
      ]
    ],
    "quiz": {
      "q": "What best identifies the data used in an evaluation?",
      "options": [
        "Exact sample IDs and content hashes with preprocessing provenance",
        "The current contents of a mutable folder",
        "Only the random seed"
      ],
      "answer": 0,
      "why": "A seed does not identify mutable source files or every nondeterministic transformation."
    },
    "sources": [
      [
        "Hashlib",
        "https://docs.python.org/3.12/library/hashlib.html"
      ],
      [
        "Gzip",
        "https://docs.python.org/3.12/library/gzip.html"
      ],
      [
        "MCAP specification",
        "https://mcap.dev/spec"
      ]
    ],
    "scenarios": [
      {
        "id": "datasets-you-can-replay-trace",
        "title": "Follow the checked calculation",
        "file": "datasets_you_can_replay.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double speed=2;for(int t:{1000,1033,1066})std::cout<<(t-1000)/speed<<\" ms\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "0 ms\n16.5 ms\n33 ms\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A dataset is bytes plus meaning. Record schema, units, clock, calibration, split and transformations alongside hashes. A checksum detects byte changes; it does not prove authenticity or annotation correctness."
          },
          {
            "label": "Change",
            "detail": "Replay timestamps1000,1033,1066ms relative to1000ms, at2× speed. What are the output offsets?"
          },
          {
            "label": "Reason",
            "detail": "The offsets are0,16.5,33ms. These are schedule targets, not proof a scheduler met them. A negative offset or changed clock domain needs a policy, not an unsigned cast."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A dataset is bytes plus meaning. Record schema, units, clock, calibration, split and transformations alongside hashes. A checksum detects byte changes; it does not prove authenticity or annotation correctness."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Replay timestamps1000,1033,1066ms relative to1000ms, at2× speed. What are the output offsets?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The offsets are0,16.5,33ms. These are schedule targets, not proof a scheduler met them. A negative offset or changed clock domain needs a policy, not an unsigned cast."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "local-object-store-contract",
    "number": "5",
    "path": 5,
    "subject": "tools",
    "topic": "DATA-02",
    "title": "Object storage without hidden side effects",
    "subtitle": "Permissions, retries, retention and a local HTTP substitute",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "DATA-02 local-object-store-contract Object storage without hidden side effects Permissions, retries, retention and a local HTTP substitute",
    "file": "local_object_store_contract.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int attempts=3,wait=100,total=0;for(int i=1;i<attempts;i++){total+=wait;wait*=2;}std::cout<<\"wait_ms=\"<<total<<\" maximum_model_ms=\"<<total+attempts*200<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Use immutable content keys, bounded retries and least-privilege credentials. Treat timeout as an unknown result, not proof of failure. The local companion teaches the contract without opening a cloud account.</p>",
    "understand": "<h3>A warehouse counter</h3><p>An object store resembles a counter where you submit a named parcel and later request it by key. It is not a POSIX directory: rename, locking, append and consistency guarantees depend on the service. A key containing slashes is often just a string. Keep dataset metadata in a manifest and store payloads by hash so repeated submission can be recognized.</p><h3>Idempotency under uncertainty</h3><p>A request may succeed on the server while its response is lost. Retry using the same operation identity and same payload. In the companion, PUT to a SHA-256 key verifies the body hash and repeating identical bytes is safe. Reusing an event ID with different data is a conflict. A provider multipart upload has its own initiation, part and completion rules; do not infer them from this small server.</p><h3>Bounded retry policy</h3><p>Retry transient network failures, selected5xx and throttling according to the provider contract. Respect Retry-After where applicable, use exponential backoff with jitter and set both per-attempt and overall budgets. Do not repeatedly retry a bad credential, invalid payload or permission denial. Three attempts imply two waits, not three. Before retries, decide whether the operation is idempotent and how a client discovers a completed upload.</p><h3>Authentication versus permissions</h3><p>Authentication identifies a principal; authorization limits its actions and resources. The educational loopback service uses an in-memory bearer token with read and write roles, never a hardcoded real key. It has no TLS and is not suitable for remote exposure. Production clients use the provider identity flow, short-lived credentials where supported, transport security and audited policy. Never put secrets in URLs, screenshots, examples, Git or build logs.</p><h3>Costs and lifecycle</h3><p>Model stored byte-months, request counts, retrieval, network egress and replication separately. Use current provider prices only when estimating a real bill. An assumed price of2 units per GiB-month and3GiB for half a month gives3 units of storage cost, excluding other charges. Retention and deletion apply to versions, replicas, multipart leftovers and logs too; deleting a manifest does not necessarily remove objects.</p><h3>Actual local exercise</h3><p>local_service.py binds to127.0.0.1 on an ephemeral port. Tests exercise unauthorized requests, read-only denial, a simulated503, bounded retry, hash mismatch and exact retrieval. Payload size is capped. The service is intentionally small and in-memory: no cloud compatibility, durability, TLS, quotas or production concurrency guarantee is claimed. These omissions become explicit migration questions before selecting a real provider.</p>",
    "deep": "<h3>A warehouse counter</h3><p>An object store resembles a counter where you submit a named parcel and later request it by key. It is not a POSIX directory: rename, locking, append and consistency guarantees depend on the service. A key containing slashes is often just a string. Keep dataset metadata in a manifest and store payloads by hash so repeated submission can be recognized.</p><h3>Idempotency under uncertainty</h3><p>A request may succeed on the server while its response is lost. Retry using the same operation identity and same payload. In the companion, PUT to a SHA-256 key verifies the body hash and repeating identical bytes is safe. Reusing an event ID with different data is a conflict. A provider multipart upload has its own initiation, part and completion rules; do not infer them from this small server.</p><h3>Bounded retry policy</h3><p>Retry transient network failures, selected5xx and throttling according to the provider contract. Respect Retry-After where applicable, use exponential backoff with jitter and set both per-attempt and overall budgets. Do not repeatedly retry a bad credential, invalid payload or permission denial. Three attempts imply two waits, not three. Before retries, decide whether the operation is idempotent and how a client discovers a completed upload.</p><h3>Authentication versus permissions</h3><p>Authentication identifies a principal; authorization limits its actions and resources. The educational loopback service uses an in-memory bearer token with read and write roles, never a hardcoded real key. It has no TLS and is not suitable for remote exposure. Production clients use the provider identity flow, short-lived credentials where supported, transport security and audited policy. Never put secrets in URLs, screenshots, examples, Git or build logs.</p><h3>Costs and lifecycle</h3><p>Model stored byte-months, request counts, retrieval, network egress and replication separately. Use current provider prices only when estimating a real bill. An assumed price of2 units per GiB-month and3GiB for half a month gives3 units of storage cost, excluding other charges. Retention and deletion apply to versions, replicas, multipart leftovers and logs too; deleting a manifest does not necessarily remove objects.</p><h3>Actual local exercise</h3><p>local_service.py binds to127.0.0.1 on an ephemeral port. Tests exercise unauthorized requests, read-only denial, a simulated503, bounded retry, hash mismatch and exact retrieval. Payload size is capped. The service is intentionally small and in-memory: no cloud compatibility, durability, TLS, quotas or production concurrency guarantee is claimed. These omissions become explicit migration questions before selecting a real provider.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-closure/README.md\">Open the practical companion</a> for actual Python, NumPy, model-file, dataset, local-service and test exercises. The editor runs C++; Python runs in the companion environment. Vendor SDKs, licensed tools and boards require their named environment.</p></div><h3>Predict → modify → verify</h3><p>With3 attempts, initial wait100ms and doubling, what is total waiting before the third attempt? Add a200ms per-attempt timeout.</p><details><summary>Worked answer</summary><p>Two waits total300ms. Three full attempt timeouts add600ms, giving a900ms bound before overhead in this simplified model. DNS, scheduling and cancellation semantics still need a real total-deadline mechanism.</p></details><h3>Practical source: local_service.py</h3><p>Run this companion in its local environment; the website workbench below executes C++.</p><pre><code>&quot;&quot;&quot;Loopback-only educational HTTP service. No TLS/durability/cloud compatibility.\nState is private to each test server; token roles are supplied at construction.\n&quot;&quot;&quot;\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nimport hashlib, json, re\nfrom contracts import validate_sample\n\nMAX_BODY=4096\n\ndef make_server(tokens):\n    objects, events = {}, {}\n    state = {&#x27;transient_remaining&#x27;:0,&#x27;requests&#x27;:0}\n    class Handler(BaseHTTPRequestHandler):\n        def log_message(self, *args):\n            pass  # Never print bearer tokens or payloads.\n        def reply(self, status, payload):\n            encoded = json.dumps(payload,allow_nan=False).encode()\n            self.send_response(status)\n            self.send_header(&#x27;Content-Type&#x27;,&#x27;application/json&#x27;)\n            self.send_header(&#x27;Content-Length&#x27;,str(len(encoded)))\n            self.end_headers()\n            self.wfile.write(encoded)\n        def authorized(self, write=False):\n            role = tokens.get(self.headers.get(&#x27;Authorization&#x27;,&#x27;&#x27;))\n            if role is None:\n                self.reply(401,{&#x27;error&#x27;:&#x27;unauthorized&#x27;})\n                return False\n            if write and role != &#x27;write&#x27;:\n                self.reply(403,{&#x27;error&#x27;:&#x27;forbidden&#x27;})\n                return False\n            return True\n        def body(self):\n            if self.headers.get(&#x27;Transfer-Encoding&#x27;):\n                raise ValueError(&#x27;transfer encoding unsupported&#x27;)\n            raw = self.headers.get(&#x27;Content-Length&#x27;,&#x27;&#x27;)\n            if not raw.isdecimal() or not 0 &lt;= int(raw) &lt;= MAX_BODY:\n                raise ValueError(&#x27;invalid body length&#x27;)\n            self.connection.settimeout(2)\n            result = self.rfile.read(int(raw))\n            if len(result) != int(raw):\n                raise ValueError(&#x27;short body&#x27;)\n            return result\n        def do_GET(self):\n            state[&#x27;requests&#x27;] += 1\n            if self.path == &#x27;/health&#x27;:\n# Continue in the linked source file.</code></pre><p><a href=\"native/tools-closure/local_service.py\">Open full local_service.py</a></p>",
    "prerequisites": [
      "datasets-you-can-replay"
    ],
    "cards": [
      [
        "Does timeout mean upload failed?",
        "No. The server may have committed it; use idempotency and verification."
      ],
      [
        "Why separate read and write roles?",
        "A consumer should not need authority to replace or delete datasets."
      ],
      [
        "Does a local HTTP fixture emulate cloud storage?",
        "Only its explicitly implemented contract, not provider durability or billing semantics."
      ],
      [
        "With3 attempts, initial wait100ms and doubling, what is total waiting before the third attempt? Add a200ms per-attempt timeout.",
        "Two waits total300ms. Three full attempt timeouts add600ms, giving a900ms bound before overhead in this simplified model. DNS, scheduling and cancellation semantics still need a real total-deadline mechanism."
      ]
    ],
    "quiz": {
      "q": "Which response should not be blindly retried?",
      "options": [
        "A throttling response with a retry policy",
        "Permission denied for the current identity",
        "A documented transient service error"
      ],
      "answer": 1,
      "why": "Permissions require correcting authorization, not multiplying the same failed operation."
    },
    "sources": [
      [
        "HTTP server limitations",
        "https://docs.python.org/3.12/library/http.server.html"
      ],
      [
        "S3 object keys",
        "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html"
      ],
      [
        "AWS retry behavior",
        "https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html"
      ]
    ],
    "scenarios": [
      {
        "id": "local-object-store-contract-trace",
        "title": "Follow the checked calculation",
        "file": "local_object_store_contract.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int attempts=3,wait=100,total=0;for(int i=1;i<attempts;i++){total+=wait;wait*=2;}std::cout<<\"wait_ms=\"<<total<<\" maximum_model_ms=\"<<total+attempts*200<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "wait_ms=300 maximum_model_ms=900\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Use immutable content keys, bounded retries and least-privilege credentials. Treat timeout as an unknown result, not proof of failure. The local companion teaches the contract without opening a cloud account."
          },
          {
            "label": "Change",
            "detail": "With3 attempts, initial wait100ms and doubling, what is total waiting before the third attempt? Add a200ms per-attempt timeout."
          },
          {
            "label": "Reason",
            "detail": "Two waits total300ms. Three full attempt timeouts add600ms, giving a900ms bound before overhead in this simplified model. DNS, scheduling and cancellation semantics still need a real total-deadline mechanism."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Use immutable content keys, bounded retries and least-privilege credentials. Treat timeout as an unknown result, not proof of failure. The local companion teaches the contract without opening a cloud account."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "With3 attempts, initial wait100ms and doubling, what is total waiting before the third attempt? Add a200ms per-attempt timeout."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Two waits total300ms. Three full attempt timeouts add600ms, giving a900ms bound before overhead in this simplified model. DNS, scheduling and cancellation semantics still need a real total-deadline mechanism."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "services-observable-by-contract",
    "number": "6",
    "path": 5,
    "subject": "tools",
    "topic": "DATA-03",
    "title": "Small services with observable behavior",
    "subtitle": "REST, telemetry, CI, deployment and secrets",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "DATA-03 services-observable-by-contract Small services with observable behavior REST, telemetry, CI, deployment and secrets",
    "file": "services_observable_by_contract.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::vector<int>s{10,11,14,15};int gaps=0;for(std::size_t i=1;i<s.size();i++)gaps+=std::max(0,s[i]-s[i-1]-1);std::cout<<\"missing_sequences=\"<<gaps<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>An endpoint needs a schema, error contract, idempotency policy and observability. HTTP success alone does not establish fresh or correct sensor data. Separate liveness from readiness and client identity from event identity.</p>",
    "understand": "<h3>A receptionist and a work order</h3><p>A service resembles a receptionist accepting work orders. Receiving a form is different from completing the work. Decide whether200 means finished or202 means accepted for later processing, and expose state accordingly. Use a request ID for tracing and a separate stable event ID for deduplication; a retried request can have a new trace while representing the same event.</p><h3>Resource and payload contract</h3><p>Specify method, path, content type, schema version, field ranges and maximum body size. Reject malformed JSON and unsupported versions rather than guessing. Return structured errors with stable codes while keeping internal stack traces out of public responses. The local fixture accepts a bounded telemetry event with event_id, seq and timestamp_ms, validates finite values and rejects conflicting reuse of an ID.</p><h3>Telemetry and time</h3><p>Track request count, failures, queue depth and latency distributions, not only averages. Report sensor observation age separately from service processing duration. Common-clock timestamps can be compared; unrelated device clocks require mapping and uncertainty. Avoid high-cardinality metrics such as one label per frame. Structured logs carry correlation fields and error category, not bearer tokens or raw private payloads.</p><h3>Liveness, readiness and overload</h3><p>Liveness asks whether a process can make progress; readiness asks whether it can serve its contract. Restarting on a downstream outage may amplify failure. Bound queues, timeouts and payloads, then choose reject, drop or backpressure behavior. The companion health endpoint is a deliberately simple process check, not a deployment orchestrator or durable queue. A successful health response does not validate model accuracy.</p><h3>Build and delivery chain</h3><p>CI should run validation and package an immutable artifact associated with source revision and dependency versions. Deploy that artifact rather than rebuilding a mutable branch differently on each host. Keep configuration and secrets outside the image; use environment/secret mounts appropriate to the platform and avoid logging them. Record a rollback reference before rollout. Observe error/latency and domain metrics before expanding a release.</p><h3>Practical request sequence</h3><p>The companion starts and stops a real loopback HTTP server within the test. Send an event, repeat it unchanged and then reuse its ID with a changed timestamp. Expect acceptance, idempotent success and conflict. The C++ specimen demonstrates sequence gaps; a gap is evidence to investigate, not a proof of packet loss because producers can skip IDs intentionally. Connect it to the system-design queue and freshness lessons.</p>",
    "deep": "<h3>A receptionist and a work order</h3><p>A service resembles a receptionist accepting work orders. Receiving a form is different from completing the work. Decide whether200 means finished or202 means accepted for later processing, and expose state accordingly. Use a request ID for tracing and a separate stable event ID for deduplication; a retried request can have a new trace while representing the same event.</p><h3>Resource and payload contract</h3><p>Specify method, path, content type, schema version, field ranges and maximum body size. Reject malformed JSON and unsupported versions rather than guessing. Return structured errors with stable codes while keeping internal stack traces out of public responses. The local fixture accepts a bounded telemetry event with event_id, seq and timestamp_ms, validates finite values and rejects conflicting reuse of an ID.</p><h3>Telemetry and time</h3><p>Track request count, failures, queue depth and latency distributions, not only averages. Report sensor observation age separately from service processing duration. Common-clock timestamps can be compared; unrelated device clocks require mapping and uncertainty. Avoid high-cardinality metrics such as one label per frame. Structured logs carry correlation fields and error category, not bearer tokens or raw private payloads.</p><h3>Liveness, readiness and overload</h3><p>Liveness asks whether a process can make progress; readiness asks whether it can serve its contract. Restarting on a downstream outage may amplify failure. Bound queues, timeouts and payloads, then choose reject, drop or backpressure behavior. The companion health endpoint is a deliberately simple process check, not a deployment orchestrator or durable queue. A successful health response does not validate model accuracy.</p><h3>Build and delivery chain</h3><p>CI should run validation and package an immutable artifact associated with source revision and dependency versions. Deploy that artifact rather than rebuilding a mutable branch differently on each host. Keep configuration and secrets outside the image; use environment/secret mounts appropriate to the platform and avoid logging them. Record a rollback reference before rollout. Observe error/latency and domain metrics before expanding a release.</p><h3>Practical request sequence</h3><p>The companion starts and stops a real loopback HTTP server within the test. Send an event, repeat it unchanged and then reuse its ID with a changed timestamp. Expect acceptance, idempotent success and conflict. The C++ specimen demonstrates sequence gaps; a gap is evidence to investigate, not a proof of packet loss because producers can skip IDs intentionally. Connect it to the system-design queue and freshness lessons.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-closure/README.md\">Open the practical companion</a> for actual Python, NumPy, model-file, dataset, local-service and test exercises. The editor runs C++; Python runs in the companion environment. Vendor SDKs, licensed tools and boards require their named environment.</p></div><h3>Predict → modify → verify</h3><p>Sequences10,11,14,15 arrive in order. How many missing sequence values are observed? Can this prove a network fault?</p><details><summary>Worked answer</summary><p>Two values12 and13 are absent. Producer filtering, restart or sampling could explain the gap; use capture and producer logs before assigning the fault to transport.</p></details><h3>Practical source: local_service.py</h3><p>Run this companion in its local environment; the website workbench below executes C++.</p><pre><code>&quot;&quot;&quot;Loopback-only educational HTTP service. No TLS/durability/cloud compatibility.\nState is private to each test server; token roles are supplied at construction.\n&quot;&quot;&quot;\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nimport hashlib, json, re\nfrom contracts import validate_sample\n\nMAX_BODY=4096\n\ndef make_server(tokens):\n    objects, events = {}, {}\n    state = {&#x27;transient_remaining&#x27;:0,&#x27;requests&#x27;:0}\n    class Handler(BaseHTTPRequestHandler):\n        def log_message(self, *args):\n            pass  # Never print bearer tokens or payloads.\n        def reply(self, status, payload):\n            encoded = json.dumps(payload,allow_nan=False).encode()\n            self.send_response(status)\n            self.send_header(&#x27;Content-Type&#x27;,&#x27;application/json&#x27;)\n            self.send_header(&#x27;Content-Length&#x27;,str(len(encoded)))\n            self.end_headers()\n            self.wfile.write(encoded)\n        def authorized(self, write=False):\n            role = tokens.get(self.headers.get(&#x27;Authorization&#x27;,&#x27;&#x27;))\n            if role is None:\n                self.reply(401,{&#x27;error&#x27;:&#x27;unauthorized&#x27;})\n                return False\n            if write and role != &#x27;write&#x27;:\n                self.reply(403,{&#x27;error&#x27;:&#x27;forbidden&#x27;})\n                return False\n            return True\n        def body(self):\n            if self.headers.get(&#x27;Transfer-Encoding&#x27;):\n                raise ValueError(&#x27;transfer encoding unsupported&#x27;)\n            raw = self.headers.get(&#x27;Content-Length&#x27;,&#x27;&#x27;)\n            if not raw.isdecimal() or not 0 &lt;= int(raw) &lt;= MAX_BODY:\n                raise ValueError(&#x27;invalid body length&#x27;)\n            self.connection.settimeout(2)\n            result = self.rfile.read(int(raw))\n            if len(result) != int(raw):\n                raise ValueError(&#x27;short body&#x27;)\n            return result\n        def do_GET(self):\n            state[&#x27;requests&#x27;] += 1\n            if self.path == &#x27;/health&#x27;:\n# Continue in the linked source file.</code></pre><p><a href=\"native/tools-closure/local_service.py\">Open full local_service.py</a></p>",
    "prerequisites": [
      "local-object-store-contract"
    ],
    "cards": [
      [
        "Is readiness the same as liveness?",
        "No. A living process may temporarily be unable to serve its dependencies or contract."
      ],
      [
        "Why use immutable release artifacts?",
        "The evaluated bytes can be deployed and rolled back without rebuilding a moving source state."
      ],
      [
        "Which metric helps stale perception?",
        "Observation age with clock semantics, alongside processing and queue time."
      ],
      [
        "Sequences10,11,14,15 arrive in order. How many missing sequence values are observed? Can this prove a network fault?",
        "Two values12 and13 are absent. Producer filtering, restart or sampling could explain the gap; use capture and producer logs before assigning the fault to transport."
      ]
    ],
    "quiz": {
      "q": "A repeated event ID contains different data. What should the contract do?",
      "options": [
        "Treat it as an identical retry",
        "Always generate a new event ID on the server",
        "Reject the conflict rather than silently replacing the first event"
      ],
      "answer": 2,
      "why": "Idempotency must bind identity to the same operation or payload."
    },
    "sources": [
      [
        "HTTP semantics",
        "https://www.rfc-editor.org/rfc/rfc9110"
      ],
      [
        "OpenTelemetry concepts",
        "https://opentelemetry.io/docs/concepts/"
      ],
      [
        "Python JSON",
        "https://docs.python.org/3.12/library/json.html"
      ]
    ],
    "scenarios": [
      {
        "id": "services-observable-by-contract-trace",
        "title": "Follow the checked calculation",
        "file": "services_observable_by_contract.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::vector<int>s{10,11,14,15};int gaps=0;for(std::size_t i=1;i<s.size();i++)gaps+=std::max(0,s[i]-s[i-1]-1);std::cout<<\"missing_sequences=\"<<gaps<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "missing_sequences=2\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "An endpoint needs a schema, error contract, idempotency policy and observability. HTTP success alone does not establish fresh or correct sensor data. Separate liveness from readiness and client identity from event identity."
          },
          {
            "label": "Change",
            "detail": "Sequences10,11,14,15 arrive in order. How many missing sequence values are observed? Can this prove a network fault?"
          },
          {
            "label": "Reason",
            "detail": "Two values12 and13 are absent. Producer filtering, restart or sampling could explain the gap; use capture and producer logs before assigning the fault to transport."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "An endpoint needs a schema, error contract, idempotency policy and observability. HTTP success alone does not establish fresh or correct sensor data. Separate liveness from readiness and client identity from event identity."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Sequences10,11,14,15 arrive in order. How many missing sequence values are observed? Can this prove a network fault?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Two values12 and13 are absent. Producer filtering, restart or sampling could explain the gap; use capture and producer logs before assigning the fault to transport."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "inspect-models-before-deploying",
    "number": "7",
    "path": 5,
    "subject": "tools",
    "topic": "TOOL-06",
    "title": "Inspect models before deploying them",
    "subtitle": "PyTorch, ONNX, Netron, evaluation and experiment records",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "TOOL-06 inspect-models-before-deploying Inspect models before deploying them PyTorch, ONNX, Netron, evaluation and experiment records",
    "file": "inspect_models_before_deploying.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<double,3>a{1,2,4},b{1.01,1.98,4.04};double e=0;for(std::size_t i=0;i<a.size();i++)e=std::max(e,std::abs(a[i]-b[i]));std::cout<<std::fixed<<std::setprecision(3)<<\"max_abs=\"<<e<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Inspect input semantics, shapes, graph operators and outputs before optimizing. A valid ONNX graph can still implement the wrong preprocessing or decision rule. Compare fixed inputs and intermediate results across the conversion boundary.</p>",
    "understand": "<h3>A graph is a recipe</h3><p>A graph resembles a recipe listing operations and ingredients; a runtime chooses how to cook it on a machine. A graph viewer explains structure, not numerical correctness or target latency. Start with a named input, shape range, dtype, color order, normalization and output meaning. Exporting a classifier does not automatically export resizing, thresholding or label lookup performed outside the model.</p><h3>PyTorch state and reproducibility</h3><p>Use model.eval() for evaluation behavior and inference_mode or no_grad when gradients are unnecessary; these address different concerns. A checkpoint should identify model architecture, state_dict, optimizer/scheduler state when resuming training, source revision and data split. Seeds alone do not guarantee identical results across kernels, devices and library releases. Compare repeated runs under a recorded environment before attributing variation to a model change.</p><h3>ONNX inspection ladder</h3><p>Load a trusted model, run the checker and inspect graph inputs, outputs, initializers, opset and IR version. Shape inference propagates known shape facts but does not establish every dynamic shape or numerical property. Export support depends on framework/exporter/version and operator. Netron is useful for following branches and tensor names. A checker success does not prove the destination runtime has a kernel for every node.</p><h3>Original executable graph</h3><p>model_lab.py constructs a tiny original MatMul→Add→Relu graph with known weights and explicit opset13/IR8, checks it and executes ONNX Runtime CPU. For input[1,2], W=[[1,-1],[2,1]] and bias[-1,0.5], preactivation is[4,1.5]. Compare with a separate NumPy expression and a negative-input fixture. The emitted tiny.onnx can be opened in Netron. No PyTorch export or graphical viewer run is claimed by that check.</p><h3>Evaluate the task, not only a tensor</h3><p>Use maximum absolute and relative error with an appropriate denominator floor, then measure task metrics on held-out data. A tiny tensor difference near a threshold can change a detection decision. For classification compare confusion matrices and class coverage; for detection preserve image resize, score/NMS and label mapping. Compare the same checkpoint and sample IDs before diagnosing a converter. Track runs locally with immutable JSON records before adding a tracking service.</p><h3>Isolation workflow</h3><p>If outputs diverge, freeze one input and compare preprocessing first, then graph input, intermediate activations and final postprocessing. Disable optional optimization only as a diagnostic experiment with recorded settings. Inspect unsupported operators and dynamic axes rather than blindly changing opset. The C++ example computes an error summary; the companion records input/model hashes, package versions and measured CPU output. Extend it to PyTorch with the optional source recipe when installed.</p>",
    "deep": "<h3>A graph is a recipe</h3><p>A graph resembles a recipe listing operations and ingredients; a runtime chooses how to cook it on a machine. A graph viewer explains structure, not numerical correctness or target latency. Start with a named input, shape range, dtype, color order, normalization and output meaning. Exporting a classifier does not automatically export resizing, thresholding or label lookup performed outside the model.</p><h3>PyTorch state and reproducibility</h3><p>Use model.eval() for evaluation behavior and inference_mode or no_grad when gradients are unnecessary; these address different concerns. A checkpoint should identify model architecture, state_dict, optimizer/scheduler state when resuming training, source revision and data split. Seeds alone do not guarantee identical results across kernels, devices and library releases. Compare repeated runs under a recorded environment before attributing variation to a model change.</p><h3>ONNX inspection ladder</h3><p>Load a trusted model, run the checker and inspect graph inputs, outputs, initializers, opset and IR version. Shape inference propagates known shape facts but does not establish every dynamic shape or numerical property. Export support depends on framework/exporter/version and operator. Netron is useful for following branches and tensor names. A checker success does not prove the destination runtime has a kernel for every node.</p><h3>Original executable graph</h3><p>model_lab.py constructs a tiny original MatMul→Add→Relu graph with known weights and explicit opset13/IR8, checks it and executes ONNX Runtime CPU. For input[1,2], W=[[1,-1],[2,1]] and bias[-1,0.5], preactivation is[4,1.5]. Compare with a separate NumPy expression and a negative-input fixture. The emitted tiny.onnx can be opened in Netron. No PyTorch export or graphical viewer run is claimed by that check.</p><h3>Evaluate the task, not only a tensor</h3><p>Use maximum absolute and relative error with an appropriate denominator floor, then measure task metrics on held-out data. A tiny tensor difference near a threshold can change a detection decision. For classification compare confusion matrices and class coverage; for detection preserve image resize, score/NMS and label mapping. Compare the same checkpoint and sample IDs before diagnosing a converter. Track runs locally with immutable JSON records before adding a tracking service.</p><h3>Isolation workflow</h3><p>If outputs diverge, freeze one input and compare preprocessing first, then graph input, intermediate activations and final postprocessing. Disable optional optimization only as a diagnostic experiment with recorded settings. Inspect unsupported operators and dynamic axes rather than blindly changing opset. The C++ example computes an error summary; the companion records input/model hashes, package versions and measured CPU output. Extend it to PyTorch with the optional source recipe when installed.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-closure/README.md\">Open the practical companion</a> for actual Python, NumPy, model-file, dataset, local-service and test exercises. The editor runs C++; Python runs in the companion environment. Vendor SDKs, licensed tools and boards require their named environment.</p></div><h3>Predict → modify → verify</h3><p>Reference[1,2,4] and candidate[1.01,1.98,4.04] differ by what maximum absolute error? Why is one threshold insufficient?</p><details><summary>Worked answer</summary><p>The maximum absolute error is0.04. Its significance depends on units, magnitude and downstream threshold margins; report relative errors and task metrics too.</p></details><h3>Practical source: model_lab.py</h3><p>Run this companion in its local environment; the website workbench below executes C++.</p><pre><code>&quot;&quot;&quot;Create and run a tiny original ONNX graph on CPU; no pretrained weights.&quot;&quot;&quot;\nimport numpy as np\nimport onnx\nfrom onnx import helper, TensorProto, numpy_helper\nimport onnxruntime as ort\nfrom artifacts import digest\n\ndef experiment(directory):\n    weights=np.array([[1,-1],[2,1]],dtype=np.float32)\n    bias=np.array([-1,.5],dtype=np.float32)\n    graph=helper.make_graph([\n        helper.make_node(&#x27;MatMul&#x27;,[&#x27;x&#x27;,&#x27;w&#x27;],[&#x27;product&#x27;]),\n        helper.make_node(&#x27;Add&#x27;,[&#x27;product&#x27;,&#x27;b&#x27;],[&#x27;preactivation&#x27;]),\n        helper.make_node(&#x27;Relu&#x27;,[&#x27;preactivation&#x27;],[&#x27;y&#x27;])],\n        &#x27;fieldwork_original&#x27;,\n        [helper.make_tensor_value_info(&#x27;x&#x27;,TensorProto.FLOAT,[1,2])],\n        [helper.make_tensor_value_info(&#x27;y&#x27;,TensorProto.FLOAT,[1,2])],\n        [numpy_helper.from_array(weights,&#x27;w&#x27;),numpy_helper.from_array(bias,&#x27;b&#x27;)])\n    model=helper.make_model(graph,opset_imports=[helper.make_opsetid(&#x27;&#x27;,13)],ir_version=8)\n    onnx.checker.check_model(model)\n    path=directory/&#x27;tiny.onnx&#x27;;onnx.save(model,str(path))\n    session=ort.InferenceSession(str(path),providers=[&#x27;CPUExecutionProvider&#x27;])\n    comparisons=[]\n    for values in [[1,2],[-1,-2],[0,0]]:\n        x=np.array([values],dtype=np.float32)\n        expected=np.maximum(x@weights+bias,0)\n        output=session.run([&#x27;y&#x27;],{&#x27;x&#x27;:x})[0]\n        np.testing.assert_allclose(output,expected,atol=1e-6,rtol=1e-6)\n        comparisons.append({&#x27;input&#x27;:values,&#x27;output&#x27;:output.tolist(),&#x27;max_abs&#x27;:float(np.max(np.abs(output-expected)))})\n    return {&#x27;sha256&#x27;:digest(path.read_bytes()),&#x27;operators&#x27;:[n.op_type for n in model.graph.node],&#x27;opset&#x27;:13,&#x27;ir&#x27;:8,&#x27;providers&#x27;:session.get_providers(),&#x27;comparisons&#x27;:comparisons,&#x27;onnx&#x27;:onnx.__version__,&#x27;onnxruntime&#x27;:ort.__version__}</code></pre><p><a href=\"native/tools-closure/model_lab.py\">Open full model_lab.py</a></p>",
    "prerequisites": [
      "numpy-layout-before-speed"
    ],
    "cards": [
      [
        "Does eval() disable gradients?",
        "No; evaluation mode and autograd controls have different roles."
      ],
      [
        "Does Netron establish runtime support?",
        "No. It visualizes graph structure; the destination runtime must validate and execute it."
      ],
      [
        "Why compare preprocessing first?",
        "An axis, color or scaling mismatch can dominate all later numerical differences."
      ],
      [
        "Reference[1,2,4] and candidate[1.01,1.98,4.04] differ by what maximum absolute error? Why is one threshold insufficient?",
        "The maximum absolute error is0.04. Its significance depends on units, magnitude and downstream threshold margins; report relative errors and task metrics too."
      ]
    ],
    "quiz": {
      "q": "A checker passes but target execution fails. What remains possible?",
      "options": [
        "The target runtime lacks a supported kernel or shape configuration",
        "The checker proved accelerator execution",
        "All input preprocessing must be correct"
      ],
      "answer": 0,
      "why": "Graph validity is separate from target implementation and semantic validation."
    },
    "sources": [
      [
        "PyTorch reproducibility",
        "https://docs.pytorch.org/docs/stable/notes/randomness.html"
      ],
      [
        "ONNX checker",
        "https://onnx.ai/onnx/api/checker.html"
      ],
      [
        "ONNX Runtime Python",
        "https://onnxruntime.ai/docs/api/python/api_summary.html"
      ],
      [
        "Netron",
        "https://github.com/lutzroeder/netron"
      ]
    ],
    "scenarios": [
      {
        "id": "inspect-models-before-deploying-trace",
        "title": "Follow the checked calculation",
        "file": "inspect_models_before_deploying.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<double,3>a{1,2,4},b{1.01,1.98,4.04};double e=0;for(std::size_t i=0;i<a.size();i++)e=std::max(e,std::abs(a[i]-b[i]));std::cout<<std::fixed<<std::setprecision(3)<<\"max_abs=\"<<e<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "max_abs=0.040\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Inspect input semantics, shapes, graph operators and outputs before optimizing. A valid ONNX graph can still implement the wrong preprocessing or decision rule. Compare fixed inputs and intermediate results across the conversion boundary."
          },
          {
            "label": "Change",
            "detail": "Reference[1,2,4] and candidate[1.01,1.98,4.04] differ by what maximum absolute error? Why is one threshold insufficient?"
          },
          {
            "label": "Reason",
            "detail": "The maximum absolute error is0.04. Its significance depends on units, magnitude and downstream threshold margins; report relative errors and task metrics too."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Inspect input semantics, shapes, graph operators and outputs before optimizing. A valid ONNX graph can still implement the wrong preprocessing or decision rule. Compare fixed inputs and intermediate results across the conversion boundary."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Reference[1,2,4] and candidate[1.01,1.98,4.04] differ by what maximum absolute error? Why is one threshold insufficient?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The maximum absolute error is0.04. Its significance depends on units, magnitude and downstream threshold margins; report relative errors and task metrics too."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vendor-inference-evidence-chain",
    "number": "8",
    "path": 5,
    "subject": "tools",
    "topic": "TOOL-07",
    "title": "Vendor inference tools and the evidence chain",
    "subtitle": "TensorRT, QAIRT/QNN and Renesas HyCo without guessed compatibility",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "TOOL-07 vendor-inference-evidence-chain Vendor inference tools and the evidence chain TensorRT, QAIRT/QNN and Renesas HyCo without guessed compatibility",
    "file": "vendor_inference_evidence_chain.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double accelerator=4,fallback=2,crossing=.8;int boundaries=2;std::cout<<\"total_ms=\"<<accelerator+fallback+boundaries*crossing<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Match board, BSP, driver, SDK, model format, shape and precision before conversion. Measure end-to-end latency and accuracy on the target. A converted artifact is not evidence that all operations run on the accelerator.</p>",
    "understand": "<h3>Three workshops, different machines</h3><p>NVIDIA, Qualcomm and Renesas toolchains are like workshops with different machine fixtures. A part that fits one fixture cannot be assumed to fit another. Keep a compatibility record containing exact board/module, OS/BSP, kernel/driver, SDK/runtime, compiler options, operator support and model/data hashes. Compatibility is not implied by all devices running Linux or using an Arm CPU.</p><h3>NVIDIA workflow</h3><p>For Jetson AGX Orin, begin with the supported JetPack/L4T and bundled CUDA/TensorRT pairing for the actual module. Inspect the ONNX model, build within documented shape/precision constraints, retain build logs and compare known inputs. trtexec is a useful build/benchmark tool, but flags and engine portability depend on its release. Record warmup, transfers, synchronization, batch and concurrency. TensorRT plan reuse across platforms/versions requires the documented compatibility modes and constraints; do not treat a plan as a universal model.</p><h3>Qualcomm workflow</h3><p>For Dragonwing IQ-9075 EVK, record the supported Linux BSP and QAIRT/QNN package before choosing backend and conversion flow. Inspect operator and precision support, calibration requirements and generated artifacts using that release documentation. Verify the loaded backend and partitioning from actual logs. A CPU fallback can make inference appear successful while violating the latency/power goal. Do not copy command flags from an unrelated Snapdragon platform and assume equivalence.</p><h3>Renesas workflow</h3><p>For R-Car V4H/White Hawk, use the supported SDK and current HyCo toolchain access path. The older R-Car DNN Compiler page is discontinued; HyCo uses a common frontend with SoC-specific backend integration. RoX AI Studio is a related evaluation workflow, not proof of local installed support. Record licenses, host requirements, operator support and target runtime from the delivered package. Keep compiler acceptance, host simulation and actual V4H execution as distinct results.</p><h3>Precision and partition cost</h3><p>Quantization needs representative calibration and task-level evaluation. A supported INT8 operator does not guarantee an entire network stays INT8. Count device/CPU crossings, synchronization and layout conversions; two0.8ms transfers can erase a1ms kernel gain. Inspect peak-live memory and buffer ownership. Warm and cold latency, p50/p95 and thermal/power mode answer different deployment questions; choose units and measurement boundaries before comparing vendors.</p><h3>Safe practical preflight</h3><p>deployment.py compares a required target/BSP/runtime tuple against a supplied observation and verifies the model content hash. Unknown or mismatched fields fail closed. This checks metadata consistency, not vendor support or a signature. The portable lab sums partition costs. To execute on a board, follow its completed board lesson, load a known input, retain actual SDK output and compare both numerical and domain metrics. No proprietary SDK output is fabricated here.</p>",
    "deep": "<h3>Three workshops, different machines</h3><p>NVIDIA, Qualcomm and Renesas toolchains are like workshops with different machine fixtures. A part that fits one fixture cannot be assumed to fit another. Keep a compatibility record containing exact board/module, OS/BSP, kernel/driver, SDK/runtime, compiler options, operator support and model/data hashes. Compatibility is not implied by all devices running Linux or using an Arm CPU.</p><h3>NVIDIA workflow</h3><p>For Jetson AGX Orin, begin with the supported JetPack/L4T and bundled CUDA/TensorRT pairing for the actual module. Inspect the ONNX model, build within documented shape/precision constraints, retain build logs and compare known inputs. trtexec is a useful build/benchmark tool, but flags and engine portability depend on its release. Record warmup, transfers, synchronization, batch and concurrency. TensorRT plan reuse across platforms/versions requires the documented compatibility modes and constraints; do not treat a plan as a universal model.</p><h3>Qualcomm workflow</h3><p>For Dragonwing IQ-9075 EVK, record the supported Linux BSP and QAIRT/QNN package before choosing backend and conversion flow. Inspect operator and precision support, calibration requirements and generated artifacts using that release documentation. Verify the loaded backend and partitioning from actual logs. A CPU fallback can make inference appear successful while violating the latency/power goal. Do not copy command flags from an unrelated Snapdragon platform and assume equivalence.</p><h3>Renesas workflow</h3><p>For R-Car V4H/White Hawk, use the supported SDK and current HyCo toolchain access path. The older R-Car DNN Compiler page is discontinued; HyCo uses a common frontend with SoC-specific backend integration. RoX AI Studio is a related evaluation workflow, not proof of local installed support. Record licenses, host requirements, operator support and target runtime from the delivered package. Keep compiler acceptance, host simulation and actual V4H execution as distinct results.</p><h3>Precision and partition cost</h3><p>Quantization needs representative calibration and task-level evaluation. A supported INT8 operator does not guarantee an entire network stays INT8. Count device/CPU crossings, synchronization and layout conversions; two0.8ms transfers can erase a1ms kernel gain. Inspect peak-live memory and buffer ownership. Warm and cold latency, p50/p95 and thermal/power mode answer different deployment questions; choose units and measurement boundaries before comparing vendors.</p><h3>Safe practical preflight</h3><p>deployment.py compares a required target/BSP/runtime tuple against a supplied observation and verifies the model content hash. Unknown or mismatched fields fail closed. This checks metadata consistency, not vendor support or a signature. The portable lab sums partition costs. To execute on a board, follow its completed board lesson, load a known input, retain actual SDK output and compare both numerical and domain metrics. No proprietary SDK output is fabricated here.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-closure/README.md\">Open the practical companion</a> for actual Python, NumPy, model-file, dataset, local-service and test exercises. The editor runs C++; Python runs in the companion environment. Vendor SDKs, licensed tools and boards require their named environment.</p></div><h3>Predict → modify → verify</h3><p>A graph takes4ms on an accelerator,2ms in fallback and crosses the boundary twice at0.8ms each. What is the modeled total? Compare a7ms CPU implementation.</p><details><summary>Worked answer</summary><p>The modeled total is7.6ms before additional overhead, slower than7ms. Reducing kernel time alone is not sufficient; remove crossings or fallback only when semantics and support permit.</p></details><h3>Practical source: deployment.py</h3><p>Run this companion in its local environment; the website workbench below executes C++.</p><pre><code>&quot;&quot;&quot;Metadata consistency and rollback model; never touches a device.&quot;&quot;&quot;\nfrom artifacts import digest\n\ndef compatible(required, observed, payload):\n    keys=(&#x27;target&#x27;,&#x27;bsp&#x27;,&#x27;runtime&#x27;)\n    return all(isinstance(required.get(k),str) and required[k] and required[k] == observed.get(k) for k in keys) and required.get(&#x27;sha256&#x27;) == digest(payload)\n\ndef select_slot(trial_results, budget, known_good):\n    if type(budget) is not int or budget &lt; 1 or not known_good:\n        raise ValueError(&#x27;trial budget and known-good reference required&#x27;)\n    for healthy in trial_results[:budget]:\n        if type(healthy) is not bool:\n            raise ValueError(&#x27;health result must be boolean&#x27;)\n        if healthy:\n            return &#x27;new&#x27;\n    return known_good</code></pre><p><a href=\"native/tools-closure/deployment.py\">Open full deployment.py</a></p>",
    "prerequisites": [
      "inspect-models-before-deploying"
    ],
    "cards": [
      [
        "Does conversion success prove acceleration?",
        "No. Inspect partitions/backend and profile actual target execution."
      ],
      [
        "What must a calibration set represent?",
        "The expected input distribution and preprocessing, including relevant operating conditions."
      ],
      [
        "Can an engine be copied to any GPU?",
        "Only within documented compatibility constraints; verify exact target and runtime."
      ],
      [
        "A graph takes4ms on an accelerator,2ms in fallback and crosses the boundary twice at0.8ms each. What is the modeled total? Compare a7ms CPU implementation.",
        "The modeled total is7.6ms before additional overhead, slower than7ms. Reducing kernel time alone is not sufficient; remove crossings or fallback only when semantics and support permit."
      ]
    ],
    "quiz": {
      "q": "Which is the strongest deployment evidence?",
      "options": [
        "A model filename containing INT8",
        "Known-input output and measured target profile with exact versions",
        "A converter exit code alone"
      ],
      "answer": 1,
      "why": "Target behavior and versioned evidence are needed beyond artifact generation."
    },
    "sources": [
      [
        "TensorRT documentation",
        "https://docs.nvidia.com/deeplearning/tensorrt/latest/"
      ],
      [
        "IQ-9075 overview",
        "https://dragonwingdocs.qualcomm.com/Linux/devices/iq9075-evk/device-overview"
      ],
      [
        "Renesas HyCo",
        "https://www.renesas.com/en/software-tool/hybrid-compiler-hyco"
      ]
    ],
    "scenarios": [
      {
        "id": "vendor-inference-evidence-chain-trace",
        "title": "Follow the checked calculation",
        "file": "vendor_inference_evidence_chain.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double accelerator=4,fallback=2,crossing=.8;int boundaries=2;std::cout<<\"total_ms=\"<<accelerator+fallback+boundaries*crossing<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "total_ms=7.6\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Match board, BSP, driver, SDK, model format, shape and precision before conversion. Measure end-to-end latency and accuracy on the target. A converted artifact is not evidence that all operations run on the accelerator."
          },
          {
            "label": "Change",
            "detail": "A graph takes4ms on an accelerator,2ms in fallback and crosses the boundary twice at0.8ms each. What is the modeled total? Compare a7ms CPU implementation."
          },
          {
            "label": "Reason",
            "detail": "The modeled total is7.6ms before additional overhead, slower than7ms. Reducing kernel time alone is not sufficient; remove crossings or fallback only when semantics and support permit."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Match board, BSP, driver, SDK, model format, shape and precision before conversion. Measure end-to-end latency and accuracy on the target. A converted artifact is not evidence that all operations run on the accelerator."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A graph takes4ms on an accelerator,2ms in fallback and crosses the boundary twice at0.8ms each. What is the modeled total? Compare a7ms CPU implementation."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The modeled total is7.6ms before additional overhead, slower than7ms. Reducing kernel time alone is not sufficient; remove crossings or fallback only when semantics and support permit."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "protocol-tools-by-layer",
    "number": "9",
    "path": 5,
    "subject": "tools",
    "topic": "TOOL-08",
    "title": "Protocol tools by layer and question",
    "subtitle": "PCAP, Wireshark, SocketCAN and licensed vehicle-network tools",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "TOOL-08 protocol-tools-by-layer Protocol tools by layer and question PCAP, Wireshark, SocketCAN and licensed vehicle-network tools",
    "file": "protocol_tools_by_layer.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<unsigned,2>b{0x34,0x12};unsigned raw=b[0]|(b[1]<<8);std::cout<<\"raw=\"<<raw<<\" scaled=\"<<raw*.01<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Capture at a known interface and layer, preserve timestamps and truncation metadata, then decode fields with explicit byte order. A decoded packet does not prove an application used it correctly.</p>",
    "understand": "<h3>An envelope inside an envelope</h3><p>Ethernet, IP, UDP and application data resemble nested envelopes. Each has its own length and interpretation. The analogy stops at offload and fragmentation: a host capture may show packets before hardware fills checksums, and a full application message may span several packets. Identify capture location, link type, snap length, clock source and dropped-packet counters before drawing conclusions.</p><h3>Capture and display filters</h3><p>tcpdump/libpcap capture filters decide what is retained; Wireshark display filters select from already retained packets and use a different syntax. Preserve the original capture, then create focused views. In an authorized lab, tcpdump -i INTERFACE -s 0 -w capture.pcap records an interface; select scope and permissions deliberately. tshark -r capture.pcap can decode offline. A checksum warning in a transmitting-host capture may be offload-related, so compare another observation point.</p><h3>Original PCAP exercise</h3><p>packet_lab.py writes one original Ethernet/IPv4/UDP packet to classic PCAP, computes the IPv4 header checksum and deliberately uses the permitted zero UDP checksum for this IPv4 fixture. It validates link type, captured/original lengths, header length, total length, protocol and UDP length before reading payload. Mutating a length or truncating the packet must fail. This constrained parser is not a general Wireshark replacement and does not handle VLANs, IPv6 or IP fragments.</p><h3>SocketCAN frame meaning</h3><p>SocketCAN exposes CAN through Linux network interfaces and sockets. can_id includes flags; mask the arbitration identifier correctly and distinguish standard/extended, error and remote frames. Classical CAN payload length differs from CAN FD capacity; do not conflate payload bytes with encoded DLC. candump records frames; cansend and cangen transmit and belong only on an authorized isolated test bus. vcan can test software exchange but not physical arbitration timing or transceiver faults.</p><h3>Vehicle tools and databases</h3><p>CANoe and CANalyzer capabilities depend on licensed options, hardware and configuration. Use an approved database version to decode signal byte order, bit offsets, signedness, scaling and units. A decoded speed value is not proof of the correct DBC revision. Record channel mapping, bitrate, termination and timestamps when investigating bus errors. UDS/ISO-TP sessions and security are application/transport contracts above raw frames; leave destructive routines outside a passive capture exercise.</p><h3>Fault isolation</h3><p>If a value is wrong, compare raw bytes, decoded signal, application variable and actuator decision. Reproduce a small known sequence before adding load. If raw frames disappear, examine capture drops, bus counters and producer timing; if raw bytes are correct but values differ, inspect endian/scaling/schema. The C++ example decodes a little-endian unsigned value with0.01 scaling. The practical host capture is generated data, not observed vehicle traffic.</p>",
    "deep": "<h3>An envelope inside an envelope</h3><p>Ethernet, IP, UDP and application data resemble nested envelopes. Each has its own length and interpretation. The analogy stops at offload and fragmentation: a host capture may show packets before hardware fills checksums, and a full application message may span several packets. Identify capture location, link type, snap length, clock source and dropped-packet counters before drawing conclusions.</p><h3>Capture and display filters</h3><p>tcpdump/libpcap capture filters decide what is retained; Wireshark display filters select from already retained packets and use a different syntax. Preserve the original capture, then create focused views. In an authorized lab, tcpdump -i INTERFACE -s 0 -w capture.pcap records an interface; select scope and permissions deliberately. tshark -r capture.pcap can decode offline. A checksum warning in a transmitting-host capture may be offload-related, so compare another observation point.</p><h3>Original PCAP exercise</h3><p>packet_lab.py writes one original Ethernet/IPv4/UDP packet to classic PCAP, computes the IPv4 header checksum and deliberately uses the permitted zero UDP checksum for this IPv4 fixture. It validates link type, captured/original lengths, header length, total length, protocol and UDP length before reading payload. Mutating a length or truncating the packet must fail. This constrained parser is not a general Wireshark replacement and does not handle VLANs, IPv6 or IP fragments.</p><h3>SocketCAN frame meaning</h3><p>SocketCAN exposes CAN through Linux network interfaces and sockets. can_id includes flags; mask the arbitration identifier correctly and distinguish standard/extended, error and remote frames. Classical CAN payload length differs from CAN FD capacity; do not conflate payload bytes with encoded DLC. candump records frames; cansend and cangen transmit and belong only on an authorized isolated test bus. vcan can test software exchange but not physical arbitration timing or transceiver faults.</p><h3>Vehicle tools and databases</h3><p>CANoe and CANalyzer capabilities depend on licensed options, hardware and configuration. Use an approved database version to decode signal byte order, bit offsets, signedness, scaling and units. A decoded speed value is not proof of the correct DBC revision. Record channel mapping, bitrate, termination and timestamps when investigating bus errors. UDS/ISO-TP sessions and security are application/transport contracts above raw frames; leave destructive routines outside a passive capture exercise.</p><h3>Fault isolation</h3><p>If a value is wrong, compare raw bytes, decoded signal, application variable and actuator decision. Reproduce a small known sequence before adding load. If raw frames disappear, examine capture drops, bus counters and producer timing; if raw bytes are correct but values differ, inspect endian/scaling/schema. The C++ example decodes a little-endian unsigned value with0.01 scaling. The practical host capture is generated data, not observed vehicle traffic.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-closure/README.md\">Open the practical companion</a> for actual Python, NumPy, model-file, dataset, local-service and test exercises. The editor runs C++; Python runs in the companion environment. Vendor SDKs, licensed tools and boards require their named environment.</p></div><h3>Predict → modify → verify</h3><p>Bytes34 12 hexadecimal represent what little-endian unsigned value? With0.01 units/count, what is the physical value?</p><details><summary>Worked answer</summary><p>The raw value is0x1234=4660 and the scaled value is46.6 units. A signed or differently ordered schema changes interpretation; the bytes alone do not identify the physical signal.</p></details><h3>Practical source: packet_lab.py</h3><p>Run this companion in its local environment; the website workbench below executes C++.</p><pre><code>&quot;&quot;&quot;One Ethernet IPv4 UDP fixture. No live capture or general packet parser.&quot;&quot;&quot;\nimport struct\n\ndef checksum(data):\n    if len(data)%2:data+=b&#x27;\\0&#x27;\n    total=sum(struct.unpack(&#x27;!&#x27;+str(len(data)//2)+&#x27;H&#x27;,data))\n    while total&gt;&gt;16:total=(total&amp;65535)+(total&gt;&gt;16)\n    return (~total)&amp;65535\n\ndef make_capture():\n    payload=b&#x27;frame=7&#x27;\n    udp=struct.pack(&#x27;!HHHH&#x27;,12345,9000,8+len(payload),0)+payload\n    ip=struct.pack(&#x27;!BBHHHBBH4s4s&#x27;,0x45,0,20+len(udp),1,0,64,17,0,b&#x27;\\xc0\\x00\\x02\\x01&#x27;,b&#x27;\\xc0\\x00\\x02\\x02&#x27;)\n    ip=ip[:10]+struct.pack(&#x27;!H&#x27;,checksum(ip))+ip[12:]\n    frame=bytes.fromhex(&#x27;0200000000020200000000010800&#x27;)+ip+udp\n    header=struct.pack(&#x27;&lt;IHHIIII&#x27;,0xa1b2c3d4,2,4,0,0,65535,1)\n    return header+struct.pack(&#x27;&lt;IIII&#x27;,1,0,len(frame),len(frame))+frame\n\ndef parse_capture(data):\n    if len(data)&lt;40:raise ValueError(&#x27;short pcap&#x27;)\n    magic,major,minor,zone,sig,snap,link=struct.unpack(&#x27;&lt;IHHIIII&#x27;,data[:24])\n    if (magic,major,minor,link)!=(0xa1b2c3d4,2,4,1):raise ValueError(&#x27;unsupported pcap&#x27;)\n    seconds,microseconds,captured,original=struct.unpack(&#x27;&lt;IIII&#x27;,data[24:40])\n    if microseconds&gt;=1000000 or captured!=original or captured&gt;snap or len(data)!=40+captured:raise ValueError(&#x27;truncated/extra packet&#x27;)\n    frame=data[40:]\n    if len(frame)&lt;42 or frame[12:14]!=b&#x27;\\x08\\x00&#x27;:raise ValueError(&#x27;not fixture Ethernet IPv4&#x27;)\n    ip=frame[14:]\n    if ip[0]!=0x45 or checksum(ip[:20])!=0 or ip[9]!=17:raise ValueError(&#x27;IPv4 header&#x27;)\n    length=struct.unpack(&#x27;!H&#x27;,ip[2:4])[0]\n    if length!=len(ip) or struct.unpack(&#x27;!H&#x27;,ip[6:8])[0]!=0:raise ValueError(&#x27;length or fragmentation&#x27;)\n    source,destination,size,check=struct.unpack(&#x27;!HHHH&#x27;,ip[20:28])\n    if size!=len(ip)-20 or size&lt;8 or check!=0:raise ValueError(&#x27;UDP fixture contract&#x27;)\n    return {&#x27;source_port&#x27;:source,&#x27;destination_port&#x27;:destination,&#x27;payload&#x27;:ip[28:].decode(&#x27;ascii&#x27;),&#x27;timestamp_us&#x27;:seconds*1000000+microseconds}\n\ndef can_standard_id(raw):\n    if type(raw) is not int or not 0&lt;=raw&lt;=0xffffffff or raw &amp; 0xe0000000 or raw &amp; ~0x7ff:\n        raise ValueError(&#x27;only standard data identifiers supported&#x27;)\n    return raw</code></pre><p><a href=\"native/tools-closure/packet_lab.py\">Open full packet_lab.py</a></p>",
    "prerequisites": [
      "services-observable-by-contract"
    ],
    "cards": [
      [
        "Is a display filter a capture filter?",
        "No. They operate at different stages and use different languages."
      ],
      [
        "Does vcan validate the physical bus?",
        "No. It exercises a software path without transceiver or arbitration timing evidence."
      ],
      [
        "Why preserve snap length?",
        "Truncated captures may omit data even when the original packet was complete."
      ],
      [
        "Bytes34 12 hexadecimal represent what little-endian unsigned value? With0.01 units/count, what is the physical value?",
        "The raw value is0x1234=4660 and the scaled value is46.6 units. A signed or differently ordered schema changes interpretation; the bytes alone do not identify the physical signal."
      ]
    ],
    "quiz": {
      "q": "Correct raw bytes but wrong decoded speed first suggest checking what?",
      "options": [
        "Only replacing the network cable",
        "Assuming every checksum warning means corruption",
        "Database revision, signedness, byte order and scale"
      ],
      "answer": 2,
      "why": "Decode semantics must agree before assigning a physical network fault."
    },
    "sources": [
      [
        "SocketCAN",
        "https://docs.kernel.org/networking/can.html"
      ],
      [
        "Wireshark guide",
        "https://www.wireshark.org/docs/wsug_html_chunked/"
      ],
      [
        "can-utils",
        "https://github.com/linux-can/can-utils"
      ],
      [
        "Vector CANoe",
        "https://www.vector.com/int/en/products/products-a-z/software/canoe/"
      ]
    ],
    "scenarios": [
      {
        "id": "protocol-tools-by-layer-trace",
        "title": "Follow the checked calculation",
        "file": "protocol_tools_by_layer.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<unsigned,2>b{0x34,0x12};unsigned raw=b[0]|(b[1]<<8);std::cout<<\"raw=\"<<raw<<\" scaled=\"<<raw*.01<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "raw=4660 scaled=46.6\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Capture at a known interface and layer, preserve timestamps and truncation metadata, then decode fields with explicit byte order. A decoded packet does not prove an application used it correctly."
          },
          {
            "label": "Change",
            "detail": "Bytes34 12 hexadecimal represent what little-endian unsigned value? With0.01 units/count, what is the physical value?"
          },
          {
            "label": "Reason",
            "detail": "The raw value is0x1234=4660 and the scaled value is46.6 units. A signed or differently ordered schema changes interpretation; the bytes alone do not identify the physical signal."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Capture at a known interface and layer, preserve timestamps and truncation metadata, then decode fields with explicit byte order. A decoded packet does not prove an application used it correctly."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Bytes34 12 hexadecimal represent what little-endian unsigned value? With0.01 units/count, what is the physical value?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The raw value is0x1234=4660 and the scaled value is46.6 units. A signed or differently ordered schema changes interpretation; the bytes alone do not identify the physical signal."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "requirements-to-test-evidence",
    "number": "10",
    "path": 5,
    "subject": "tools",
    "topic": "TOOL-09",
    "title": "From a requirement to test evidence",
    "subtitle": "Unit tools, coverage, property checks and qualified workflows",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "TOOL-09 requirements-to-test-evidence From a requirement to test evidence Unit tools, coverage, property checks and qualified workflows",
    "file": "requirements_to_test_evidence.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<bool,4> covered{true,true,false,true};int n=std::count(covered.begin(),covered.end(),true);std::cout<<\"requirements=\"<<n<<\"/4 percent=\"<<n*100.0/4<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Write an observable requirement and an independent expected result before choosing a test tool. Coverage reports execution, not correctness. Preserve failing evidence and distinguish a test defect from a product defect.</p>",
    "understand": "<h3>A ruler with a stated unit</h3><p>A test is like a ruler: it is useful only when its scale and the quantity being measured are known. Requirement R1 here says accepted samples have a nonnegative integer sequence and finite nonnegative timestamp. Boundary cases include zero, negative, bool and nonfinite values. A test that calls a function and asserts its result equals itself has no independent oracle.</p><h3>Choose the layer</h3><p>GoogleTest and Catch2 provide C++ test facilities; CTest orchestrates test executables and reports exits. Pytest provides Python discovery, assertions, fixtures and parameterization. Unit tests isolate logic, integration tests exercise real boundaries and system tests check complete behavior. Mocks make failures controllable but can drift from reality. The earlier native CMake project supplies real CTest execution; this companion adds actual pytest/JUnit and a real local HTTP boundary.</p><h3>Properties, fuzzing and mutation</h3><p>An example checks one input; a property states an invariant across many. For manifest integrity, changing any tested byte must invalidate the old hash. Generate deterministic small cases for reproducibility, then use a fuzz engine for broader malformed inputs under resource limits. Preserve the minimized failing input. A deliberate mutant replacing &gt;=0 with &gt;0 should be killed by the zero boundary test; a surviving mutant reveals a missing assertion or equivalent behavior, not automatically a production bug.</p><h3>Coverage interpretation</h3><p>Statement coverage counts executed statements; branch coverage distinguishes decision outcomes. Neither establishes MC/DC, requirements coverage or correctness. Excluding code changes the denominator and must be justified. coverage.py records the Python run here; compiler instrumentation is needed for C++ coverage. Sanitizers detect certain executed defects, static analysis reasons about possible paths and reviews assess design/requirements; they complement each other rather than interchangeable pass badges.</p><h3>VectorCAST and safety evidence</h3><p>VectorCAST is a licensed environment with capabilities depending on product/options and target integration. A regulated workflow may require tool qualification evidence, configuration control, requirement traceability, reviewed expected results and independence. Do not infer certification from using a named tool or achieving100% coverage. Record compiler flags, target/stub configuration and instrumentation effects. The broader Testing/V&amp;V subject retains standards, IV&amp;V and coverage-depth work; this lesson teaches tool selection and evidence handling.</p><h3>Executable traceability</h3><p>test_contracts.py names R1–R5 in tests, covers acceptance/rejection, deterministic corruption cases and preflight mismatch. verify.py runs pytest with a JUnit report and coverage JSON, then runs a separate expected-failure mutant probe. Results include actual exit codes and tool versions. The C++ specimen estimates requirement coverage for a toy ledger; do not confuse that calculation with measured code coverage.</p>",
    "deep": "<h3>A ruler with a stated unit</h3><p>A test is like a ruler: it is useful only when its scale and the quantity being measured are known. Requirement R1 here says accepted samples have a nonnegative integer sequence and finite nonnegative timestamp. Boundary cases include zero, negative, bool and nonfinite values. A test that calls a function and asserts its result equals itself has no independent oracle.</p><h3>Choose the layer</h3><p>GoogleTest and Catch2 provide C++ test facilities; CTest orchestrates test executables and reports exits. Pytest provides Python discovery, assertions, fixtures and parameterization. Unit tests isolate logic, integration tests exercise real boundaries and system tests check complete behavior. Mocks make failures controllable but can drift from reality. The earlier native CMake project supplies real CTest execution; this companion adds actual pytest/JUnit and a real local HTTP boundary.</p><h3>Properties, fuzzing and mutation</h3><p>An example checks one input; a property states an invariant across many. For manifest integrity, changing any tested byte must invalidate the old hash. Generate deterministic small cases for reproducibility, then use a fuzz engine for broader malformed inputs under resource limits. Preserve the minimized failing input. A deliberate mutant replacing &gt;=0 with &gt;0 should be killed by the zero boundary test; a surviving mutant reveals a missing assertion or equivalent behavior, not automatically a production bug.</p><h3>Coverage interpretation</h3><p>Statement coverage counts executed statements; branch coverage distinguishes decision outcomes. Neither establishes MC/DC, requirements coverage or correctness. Excluding code changes the denominator and must be justified. coverage.py records the Python run here; compiler instrumentation is needed for C++ coverage. Sanitizers detect certain executed defects, static analysis reasons about possible paths and reviews assess design/requirements; they complement each other rather than interchangeable pass badges.</p><h3>VectorCAST and safety evidence</h3><p>VectorCAST is a licensed environment with capabilities depending on product/options and target integration. A regulated workflow may require tool qualification evidence, configuration control, requirement traceability, reviewed expected results and independence. Do not infer certification from using a named tool or achieving100% coverage. Record compiler flags, target/stub configuration and instrumentation effects. The broader Testing/V&amp;V subject retains standards, IV&amp;V and coverage-depth work; this lesson teaches tool selection and evidence handling.</p><h3>Executable traceability</h3><p>test_contracts.py names R1–R5 in tests, covers acceptance/rejection, deterministic corruption cases and preflight mismatch. verify.py runs pytest with a JUnit report and coverage JSON, then runs a separate expected-failure mutant probe. Results include actual exit codes and tool versions. The C++ specimen estimates requirement coverage for a toy ledger; do not confuse that calculation with measured code coverage.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-closure/README.md\">Open the practical companion</a> for actual Python, NumPy, model-file, dataset, local-service and test exercises. The editor runs C++; Python runs in the companion environment. Vendor SDKs, licensed tools and boards require their named environment.</p></div><h3>Predict → modify → verify</h3><p>Four requirements exist. Tests exercise R1,R2,R2,R4. What is requirement coverage? Does four passing tests mean100%?</p><details><summary>Worked answer</summary><p>Three distinct requirements are covered:75%. Test count alone hides missing R3 and says nothing about whether the oracles are adequate.</p></details><h3>Practical source: test_contracts.py</h3><p>Run this companion in its local environment; the website workbench below executes C++.</p><pre><code>import pytest\nfrom contracts import validate_sample,fresh\nfrom artifacts import manifest,verify\nfrom deployment import compatible,select_slot\nfrom packet_lab import make_capture,parse_capture,can_standard_id\n\n@pytest.mark.parametrize(&#x27;seq&#x27;,[0,1,100])\ndef test_R1_accept_nonnegative(seq):\n    assert validate_sample({&#x27;seq&#x27;:seq,&#x27;timestamp_ms&#x27;:0}).seq == seq\n\n@pytest.mark.parametrize(&#x27;record&#x27;,[{}, {&#x27;seq&#x27;:True,&#x27;timestamp_ms&#x27;:0},{&#x27;seq&#x27;:-1,&#x27;timestamp_ms&#x27;:0},{&#x27;seq&#x27;:0,&#x27;timestamp_ms&#x27;:float(&#x27;nan&#x27;)},{&#x27;seq&#x27;:0,&#x27;timestamp_ms&#x27;:float(&#x27;inf&#x27;)},{&#x27;seq&#x27;:0,&#x27;timestamp_ms&#x27;:-1}])\ndef test_R1_reject_invalid(record):\n    with pytest.raises(ValueError):validate_sample(record)\n\ndef test_R2_each_single_byte_corruption_detected():\n    payload=b&#x27;original sensor fixture&#x27;;m=manifest(payload)\n    assert verify(payload,m)\n    for i in range(len(payload)):\n        changed=bytearray(payload);changed[i]^=1\n        assert not verify(bytes(changed),m)\n\n@pytest.mark.parametrize(&#x27;stamp,expected&#x27;,[(0,False),(15,True),(20,True),(40,True),(46,False)])\ndef test_R3_common_clock_freshness(stamp,expected):\n    assert fresh(stamp,45,30) is expected\n\ndef test_R4_preflight_and_rollback():\n    payload=b&#x27;model&#x27;;r={&#x27;target&#x27;:&#x27;fixture&#x27;,&#x27;bsp&#x27;:&#x27;b1&#x27;,&#x27;runtime&#x27;:&#x27;r1&#x27;,**manifest(payload)}\n    assert compatible(r,r,payload)\n    for key in [&#x27;target&#x27;,&#x27;bsp&#x27;,&#x27;runtime&#x27;]:\n        bad={**r,key:&#x27;wrong&#x27;};assert not compatible(r,bad,payload)\n    assert not compatible(r,r,b&#x27;changed&#x27;)\n    assert select_slot([False,False,True],2,&#x27;old&#x27;)==&#x27;old&#x27;\n    assert select_slot([False,True],2,&#x27;old&#x27;)==&#x27;new&#x27;\n    with pytest.raises(ValueError):select_slot([False],0,&#x27;old&#x27;)\n\ndef test_R5_capture_bounds_and_can_flags():\n    p=make_capture();assert parse_capture(p)[&#x27;payload&#x27;]==&#x27;frame=7&#x27;\n    for bad in [p[:-1],p+b&#x27;x&#x27;,b&#x27;&#x27;,p[:36]+b&#x27;\\0\\0\\0\\0&#x27;+p[40:]]:\n        with pytest.raises(ValueError):parse_capture(bad)\n    assert can_standard_id(0x123)==0x123\n    for bad in [0x80000123,0x20000123,0x1234,-1]:\n        with pytest.raises(ValueError):can_standard_id(bad)</code></pre><p><a href=\"native/tools-closure/test_contracts.py\">Open full test_contracts.py</a></p>",
    "prerequisites": [
      "bounded-python-automation"
    ],
    "cards": [
      [
        "What does line coverage establish?",
        "That instrumented lines executed under that run, not correctness or requirement adequacy."
      ],
      [
        "Why intentionally mutate code?",
        "To see whether a relevant test detects a plausible behavioral defect."
      ],
      [
        "Does CTest replace GoogleTest?",
        "CTest orchestrates executables; a test framework implements assertions and cases inside them."
      ],
      [
        "Four requirements exist. Tests exercise R1,R2,R2,R4. What is requirement coverage? Does four passing tests mean100%?",
        "Three distinct requirements are covered:75%. Test count alone hides missing R3 and says nothing about whether the oracles are adequate."
      ]
    ],
    "quiz": {
      "q": "What does a surviving non-equivalent mutant suggest?",
      "options": [
        "The tested assertions may miss that behavioral change",
        "The original program is certified",
        "More passing test count guarantees detection"
      ],
      "answer": 0,
      "why": "Inspect the mutation and oracle; coverage percentage alone is insufficient."
    },
    "sources": [
      [
        "Pytest assertions",
        "https://docs.pytest.org/en/stable/how-to/assert.html"
      ],
      [
        "Coverage.py branch measurement",
        "https://coverage.readthedocs.io/en/latest/branch.html"
      ],
      [
        "GoogleTest primer",
        "https://google.github.io/googletest/primer.html"
      ],
      [
        "VectorCAST",
        "https://www.vector.com/int/en/products/products-a-z/software/vectorcast/"
      ]
    ],
    "scenarios": [
      {
        "id": "requirements-to-test-evidence-trace",
        "title": "Follow the checked calculation",
        "file": "requirements_to_test_evidence.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<bool,4> covered{true,true,false,true};int n=std::count(covered.begin(),covered.end(),true);std::cout<<\"requirements=\"<<n<<\"/4 percent=\"<<n*100.0/4<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "requirements=3/4 percent=75\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Write an observable requirement and an independent expected result before choosing a test tool. Coverage reports execution, not correctness. Preserve failing evidence and distinguish a test defect from a product defect."
          },
          {
            "label": "Change",
            "detail": "Four requirements exist. Tests exercise R1,R2,R2,R4. What is requirement coverage? Does four passing tests mean100%?"
          },
          {
            "label": "Reason",
            "detail": "Three distinct requirements are covered:75%. Test count alone hides missing R3 and says nothing about whether the oracles are adequate."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Write an observable requirement and an independent expected result before choosing a test tool. Coverage reports execution, not correctness. Preserve failing evidence and distinguish a test defect from a product defect."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Four requirements exist. Tests exercise R1,R2,R2,R4. What is requirement coverage? Does four passing tests mean100%?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Three distinct requirements are covered:75%. Test count alone hides missing R3 and says nothing about whether the oracles are adequate."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "simulation-tools-one-scenario",
    "number": "11",
    "path": 5,
    "subject": "tools",
    "topic": "TOOL-10",
    "title": "One scenario across robotics and simulation tools",
    "subtitle": "ROS2, TF, bags, RViz and simulator ownership",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "TOOL-10 simulation-tools-one-scenario One scenario across robotics and simulation tools ROS2, TF, bags, RViz and simulator ownership",
    "file": "simulation_tools_one_scenario.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int now=45,limit=30;for(int t:{0,20,40}){int age=now-t;std::cout<<\"age=\"<<age<<\" \"<<(age>=0&&age<=limit?\"fresh\":\"reject\")<<'\\n';}}\n",
    "quick": "<h3>Recall in one minute</h3><p>Declare what is simulated, what code actually runs and which clock/frame drives the result. Reproduce a bounded scenario with a seed, configuration and oracle before adding visual realism.</p>",
    "understand": "<h3>A stage and its crew</h3><p>A simulator is a stage; middleware carries messages and a viewer shows a perspective. Gazebo, CARLA and Isaac Sim do not become interchangeable because all can display a vehicle. Name who owns dynamics, sensors, clock, controllers and scoring. A rendered scene is not evidence that control timing or sensor noise matches a physical system.</p><h3>ROS2 observation tools</h3><p>Use ros2 node/topic/service/action commands to inspect the graph and contracts; check QoS, type, rate and timestamps. Launch files coordinate nodes and parameters, not guaranteed readiness or deterministic scheduling. TF requires frame names and time-valid transforms; a current transform may be wrong for an older image. RViz visualizes messages and transforms, but a correct-looking display can hide unit or time errors. Bags preserve recorded messages with the storage and metadata of the selected version.</p><h3>Choose a pinned simulator baseline</h3><p>Use the existing ROS2 Jazzy/Gazebo Harmonic teaching baseline where that pairing is supported; do not silently combine arbitrary releases. CARLA synchronous mode and fixed timestep help bound a driving scenario, but sensor tick, physics settings and client stepping still matter. Isaac Sim/ROS/Lab have separate roles in simulation, accelerated robotics and robot learning; record the supported OS/GPU/driver/ROS combinations. MATLAB/Simulink and CarSim require their own licenses and interface/solver configuration.</p><h3>A small scenario with an oracle</h3><p>The companion generates observations at0,20,40ms and evaluates them at45ms under a30ms maximum-age policy. Two are fresh; one is stale. A reversed timestamp must fail the replay contract. This host scenario validates timestamp and policy logic only. To extend it, record the same schema from a real ROS node, replay a bag with declared clock behavior, then compare decisions and TF lookup times against the oracle.</p><h3>Faults and deterministic limits</h3><p>Inject one missing message, stale transform, delayed frame or clock jump at a time. Freeze seeds, configuration and input artifacts; retain actual output IDs and timestamps. Fixed timestep does not guarantee bit-identical physics across platforms. Separate simulator time from wall-time throughput and real-time factor. Replay bypassing raw sensor rendering cannot establish camera optics or perception robustness.</p><h3>Tool boundaries</h3><p>Use RViz to diagnose frame alignment, a bag reader to inspect recorded payloads and a profiler to locate callback/queue delays. Use simulator-native tooling to inspect collisions or sensor configuration. Co-simulation needs a master step policy, interpolation and overrun handling; two independent clocks can produce plausible but inconsistent plots. Reuse the completed robotics native sources and run only in the named environment; this tools lesson does not claim a simulator was installed here.</p>",
    "deep": "<h3>A stage and its crew</h3><p>A simulator is a stage; middleware carries messages and a viewer shows a perspective. Gazebo, CARLA and Isaac Sim do not become interchangeable because all can display a vehicle. Name who owns dynamics, sensors, clock, controllers and scoring. A rendered scene is not evidence that control timing or sensor noise matches a physical system.</p><h3>ROS2 observation tools</h3><p>Use ros2 node/topic/service/action commands to inspect the graph and contracts; check QoS, type, rate and timestamps. Launch files coordinate nodes and parameters, not guaranteed readiness or deterministic scheduling. TF requires frame names and time-valid transforms; a current transform may be wrong for an older image. RViz visualizes messages and transforms, but a correct-looking display can hide unit or time errors. Bags preserve recorded messages with the storage and metadata of the selected version.</p><h3>Choose a pinned simulator baseline</h3><p>Use the existing ROS2 Jazzy/Gazebo Harmonic teaching baseline where that pairing is supported; do not silently combine arbitrary releases. CARLA synchronous mode and fixed timestep help bound a driving scenario, but sensor tick, physics settings and client stepping still matter. Isaac Sim/ROS/Lab have separate roles in simulation, accelerated robotics and robot learning; record the supported OS/GPU/driver/ROS combinations. MATLAB/Simulink and CarSim require their own licenses and interface/solver configuration.</p><h3>A small scenario with an oracle</h3><p>The companion generates observations at0,20,40ms and evaluates them at45ms under a30ms maximum-age policy. Two are fresh; one is stale. A reversed timestamp must fail the replay contract. This host scenario validates timestamp and policy logic only. To extend it, record the same schema from a real ROS node, replay a bag with declared clock behavior, then compare decisions and TF lookup times against the oracle.</p><h3>Faults and deterministic limits</h3><p>Inject one missing message, stale transform, delayed frame or clock jump at a time. Freeze seeds, configuration and input artifacts; retain actual output IDs and timestamps. Fixed timestep does not guarantee bit-identical physics across platforms. Separate simulator time from wall-time throughput and real-time factor. Replay bypassing raw sensor rendering cannot establish camera optics or perception robustness.</p><h3>Tool boundaries</h3><p>Use RViz to diagnose frame alignment, a bag reader to inspect recorded payloads and a profiler to locate callback/queue delays. Use simulator-native tooling to inspect collisions or sensor configuration. Co-simulation needs a master step policy, interpolation and overrun handling; two independent clocks can produce plausible but inconsistent plots. Reuse the completed robotics native sources and run only in the named environment; this tools lesson does not claim a simulator was installed here.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-closure/README.md\">Open the practical companion</a> for actual Python, NumPy, model-file, dataset, local-service and test exercises. The editor runs C++; Python runs in the companion environment. Vendor SDKs, licensed tools and boards require their named environment.</p></div><h3>Predict → modify → verify</h3><p>At45ms, observations0,20,40ms have what ages? Under a30ms inclusive limit, which are usable?</p><details><summary>Worked answer</summary><p>Ages45,25,5ms. The20ms and40ms observations pass. This assumes a common clock and no additional required transform/calibration validity check.</p></details><h3>Practical source: contracts.py</h3><p>Run this companion in its local environment; the website workbench below executes C++.</p><pre><code>&quot;&quot;&quot;Small boundary contracts; no implicit coercion of external records.&quot;&quot;&quot;\nfrom dataclasses import dataclass\nimport json, math, os, pathlib, tempfile\n\n@dataclass(frozen=True)\nclass Sample:\n    seq: int\n    timestamp_ms: float\n\ndef validate_sample(record: dict) -&gt; Sample:\n    if not isinstance(record, dict):\n        raise ValueError(&#x27;record must be an object&#x27;)\n    seq, stamp = record.get(&#x27;seq&#x27;), record.get(&#x27;timestamp_ms&#x27;)\n    if type(seq) is not int or seq &lt; 0:\n        raise ValueError(&#x27;seq must be a nonnegative integer&#x27;)\n    if type(stamp) not in (int, float) or not math.isfinite(stamp) or stamp &lt; 0:\n        raise ValueError(&#x27;timestamp_ms must be finite and nonnegative&#x27;)\n    return Sample(seq, float(stamp))\n\ndef read_samples(path: pathlib.Path, max_line=4096):\n    with path.open(&#x27;r&#x27;, encoding=&#x27;utf-8&#x27;) as stream:\n        previous = None\n        line_number = 0\n        while True:\n            line = stream.readline(max_line + 1)\n            if not line:\n                break\n            line_number += 1\n            if len(line) &gt; max_line:\n                raise ValueError(f&#x27;line {line_number}: too long&#x27;)\n            try:\n                sample = validate_sample(json.loads(line))\n                if previous and (sample.seq &lt;= previous.seq or sample.timestamp_ms &lt; previous.timestamp_ms):\n                    raise ValueError(&#x27;sequence/time must advance monotonically&#x27;)\n            except (ValueError, TypeError) as error:\n                raise ValueError(f&#x27;line {line_number}: {error}&#x27;) from error\n            previous = sample\n            yield sample\n\ndef atomic_json(path: pathlib.Path, value):\n    &quot;&quot;&quot;Atomic replacement on same filesystem; not a crash-durability promise.&quot;&quot;&quot;\n    name = None\n    try:\n        with tempfile.NamedTemporaryFile(mode=&#x27;w&#x27;, encoding=&#x27;utf-8&#x27;, dir=path.parent, delete=False) as stream:\n            name = stream.name\n# Continue in the linked source file.</code></pre><p><a href=\"native/tools-closure/contracts.py\">Open full contracts.py</a></p>",
    "prerequisites": [
      "robot-bench-observation-contract"
    ],
    "cards": [
      [
        "Does RViz prove sensor accuracy?",
        "No. It visualizes supplied data and transforms."
      ],
      [
        "What must a replay declare?",
        "Clock origin/domain, speed, ordering, injected layer and expected decisions."
      ],
      [
        "Does a fixed timestep guarantee bit identity?",
        "No. Solver, implementation, hardware and execution details can still differ."
      ],
      [
        "At45ms, observations0,20,40ms have what ages? Under a30ms inclusive limit, which are usable?",
        "Ages45,25,5ms. The20ms and40ms observations pass. This assumes a common clock and no additional required transform/calibration validity check."
      ]
    ],
    "quiz": {
      "q": "What is required before subtracting two timestamps?",
      "options": [
        "Only both values being positive",
        "Compatible clock domains or a documented mapping",
        "Only equal numeric units"
      ],
      "answer": 1,
      "why": "Units alone do not establish a common epoch or clock behavior."
    },
    "sources": [
      [
        "ROS2 Jazzy concepts",
        "https://docs.ros.org/en/jazzy/Concepts.html"
      ],
      [
        "CARLA synchrony",
        "https://carla.readthedocs.io/en/0.9.15/adv_synchrony_timestep/"
      ],
      [
        "Isaac Sim requirements",
        "https://docs.isaacsim.omniverse.nvidia.com/latest/installation/requirements.html"
      ],
      [
        "Gazebo Harmonic",
        "https://gazebosim.org/docs/harmonic/"
      ]
    ],
    "scenarios": [
      {
        "id": "simulation-tools-one-scenario-trace",
        "title": "Follow the checked calculation",
        "file": "simulation_tools_one_scenario.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int now=45,limit=30;for(int t:{0,20,40}){int age=now-t;std::cout<<\"age=\"<<age<<\" \"<<(age>=0&&age<=limit?\"fresh\":\"reject\")<<'\\n';}}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "age=45 reject\nage=25 fresh\nage=5 fresh\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Declare what is simulated, what code actually runs and which clock/frame drives the result. Reproduce a bounded scenario with a seed, configuration and oracle before adding visual realism."
          },
          {
            "label": "Change",
            "detail": "At45ms, observations0,20,40ms have what ages? Under a30ms inclusive limit, which are usable?"
          },
          {
            "label": "Reason",
            "detail": "Ages45,25,5ms. The20ms and40ms observations pass. This assumes a common clock and no additional required transform/calibration validity check."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Declare what is simulated, what code actually runs and which clock/frame drives the result. Reproduce a bounded scenario with a seed, configuration and oracle before adding visual realism."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "At45ms, observations0,20,40ms have what ages? Under a30ms inclusive limit, which are usable?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Ages45,25,5ms. The20ms and40ms observations pass. This assumes a common clock and no additional required transform/calibration validity check."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "reproducible-environment-artifacts",
    "number": "12",
    "path": 5,
    "subject": "tools",
    "topic": "TOOL-11",
    "title": "Reproducible environments and artifact movement",
    "subtitle": "Venv, containers, dependency identity and local delivery",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "TOOL-11 reproducible-environment-artifacts Reproducible environments and artifact movement Venv, containers, dependency identity and local delivery",
    "file": "reproducible_environment_artifacts.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<int,3>cost{10,20,30};int firstChanged=2,total=0;for(int x:cost)total+=x;int rebuild=std::accumulate(cost.begin()+firstChanged,cost.end(),0);std::cout<<\"clean_s=\"<<total<<\" rebuild_s=\"<<rebuild<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>A container packages user-space dependencies, not the host kernel or every device driver. Pin and record inputs, verify artifacts and separate secrets. Reproducibility is an observed property, not a filename.</p>",
    "understand": "<h3>A packed toolbox</h3><p>A container image is a packed toolbox, but the workbench is still supplied by the host. On Linux, containers share the host kernel; Docker Desktop commonly adds a Linux VM on other hosts. Device access and driver compatibility remain host responsibilities. A Python venv isolates packages within an interpreter environment, not the operating system. Choose the smallest isolation boundary that actually addresses the dependency problem.</p><h3>Pin the whole dependency chain</h3><p>Record Python/interpreter, package versions, source revision, build arguments and base image digest. Tags such as python:3.12-slim can move. A digest fixes bytes but still needs vulnerability and support review over time. A lock file should include transitive dependencies and approved artifact hashes for the relevant platform. pip freeze documents an observed environment; it is not automatically a portable reproducible lock.</p><h3>Build context and runtime contract</h3><p>Keep secrets, private datasets, caches and local environments outside the Docker build context with .dockerignore. Use a non-root runtime identity where practical and mount only required paths. Separate build tools from runtime files with a multi-stage build when useful. Avoid baking access tokens into build arguments or layers; deleting a secret in a later layer does not remove it from earlier history.</p><h3>Artifact handoff</h3><p>Build once, test the artifact, calculate hashes and move those same bytes. A local store can reproduce naming, integrity and retry decisions without representing a cloud provider. Include an environment record beside a dataset/model artifact and verify both during consumption. Paths and object names are identifiers, not proof of content identity. Distinguish source, binary, model and dataset licenses before redistribution.</p><h3>CI and cache correctness</h3><p>Cache keys need the dependency inputs that affect outputs, not only branch names. A cache hit saves work but does not exempt validation of the produced artifact. Keep untrusted pull-request execution away from privileged deployment secrets. In this project, local checks produce reports and a ZIP; publication remains an explicit separate action. Record failure artifacts without leaking tokens or raw private camera frames.</p><h3>Companion scope</h3><p>Dockerfile demonstrates a non-root standard-library CLI image, with a required base-image argument so the operator chooses an approved digest. It is source-reviewed and not built when Docker is absent. environment_record() records the actual Python/package/platform/source identity used by the host exercises. The C++ lab models layer reuse; byte-identical builds still require controlled timestamps, paths, toolchains and nondeterministic inputs.</p>",
    "deep": "<h3>A packed toolbox</h3><p>A container image is a packed toolbox, but the workbench is still supplied by the host. On Linux, containers share the host kernel; Docker Desktop commonly adds a Linux VM on other hosts. Device access and driver compatibility remain host responsibilities. A Python venv isolates packages within an interpreter environment, not the operating system. Choose the smallest isolation boundary that actually addresses the dependency problem.</p><h3>Pin the whole dependency chain</h3><p>Record Python/interpreter, package versions, source revision, build arguments and base image digest. Tags such as python:3.12-slim can move. A digest fixes bytes but still needs vulnerability and support review over time. A lock file should include transitive dependencies and approved artifact hashes for the relevant platform. pip freeze documents an observed environment; it is not automatically a portable reproducible lock.</p><h3>Build context and runtime contract</h3><p>Keep secrets, private datasets, caches and local environments outside the Docker build context with .dockerignore. Use a non-root runtime identity where practical and mount only required paths. Separate build tools from runtime files with a multi-stage build when useful. Avoid baking access tokens into build arguments or layers; deleting a secret in a later layer does not remove it from earlier history.</p><h3>Artifact handoff</h3><p>Build once, test the artifact, calculate hashes and move those same bytes. A local store can reproduce naming, integrity and retry decisions without representing a cloud provider. Include an environment record beside a dataset/model artifact and verify both during consumption. Paths and object names are identifiers, not proof of content identity. Distinguish source, binary, model and dataset licenses before redistribution.</p><h3>CI and cache correctness</h3><p>Cache keys need the dependency inputs that affect outputs, not only branch names. A cache hit saves work but does not exempt validation of the produced artifact. Keep untrusted pull-request execution away from privileged deployment secrets. In this project, local checks produce reports and a ZIP; publication remains an explicit separate action. Record failure artifacts without leaking tokens or raw private camera frames.</p><h3>Companion scope</h3><p>Dockerfile demonstrates a non-root standard-library CLI image, with a required base-image argument so the operator chooses an approved digest. It is source-reviewed and not built when Docker is absent. environment_record() records the actual Python/package/platform/source identity used by the host exercises. The C++ lab models layer reuse; byte-identical builds still require controlled timestamps, paths, toolchains and nondeterministic inputs.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-closure/README.md\">Open the practical companion</a> for actual Python, NumPy, model-file, dataset, local-service and test exercises. The editor runs C++; Python runs in the companion environment. Vendor SDKs, licensed tools and boards require their named environment.</p></div><h3>Predict → modify → verify</h3><p>A build has layers of10,20,30 seconds. Changing only the last layer allows the first two to be reused. What time remains, ignoring cache lookup and transfer?</p><details><summary>Worked answer</summary><p>30 seconds remain, a2× ideal speedup over60 seconds. Changing an earlier dependency can invalidate later layers; a warm-cache timing is not a clean-build measurement.</p></details><h3>Practical source: Dockerfile</h3><p>Run this companion in its local environment; the website workbench below executes C++.</p><pre><code># Supply an approved python image digest, e.g. via --build-arg PYTHON_BASE=...\n# No default mutable tag; resolve a supported image in your own environment.\nARG PYTHON_BASE\nFROM ${PYTHON_BASE}\nWORKDIR /app\nCOPY contracts.py engineer.py ./\nUSER 65532:65532\nENTRYPOINT [&quot;python&quot;, &quot;engineer.py&quot;]\n# Mount readable input and a writable output directory for this UID.</code></pre><p><a href=\"native/tools-closure/Dockerfile\">Open full Dockerfile</a></p>",
    "prerequisites": [
      "local-object-store-contract"
    ],
    "cards": [
      [
        "Does a container bundle the kernel?",
        "Ordinary Linux containers share the host kernel; a VM is a different boundary."
      ],
      [
        "Why prefer a digest over a tag for a release?",
        "It identifies fixed image bytes, while tags can change."
      ],
      [
        "Does deleting a secret in a later layer remove it?",
        "No. Earlier image history can still contain it."
      ],
      [
        "A build has layers of10,20,30 seconds. Changing only the last layer allows the first two to be reused. What time remains, ignoring cache lookup and transfer?",
        "30 seconds remain, a2× ideal speedup over60 seconds. Changing an earlier dependency can invalidate later layers; a warm-cache timing is not a clean-build measurement."
      ]
    ],
    "quiz": {
      "q": "Which dependency remains outside an ordinary container image?",
      "options": [
        "Every user-space shared library",
        "All Python source files",
        "The running host kernel and its device support"
      ],
      "answer": 2,
      "why": "An image packages user space; host kernel/device compatibility must still be established."
    },
    "sources": [
      [
        "Docker build practices",
        "https://docs.docker.com/build/building/best-practices/"
      ],
      [
        "Python venv",
        "https://docs.python.org/3.12/library/venv.html"
      ],
      [
        "pip repeatable installs",
        "https://pip.pypa.io/en/stable/topics/repeatable-installs/"
      ]
    ],
    "scenarios": [
      {
        "id": "reproducible-environment-artifacts-trace",
        "title": "Follow the checked calculation",
        "file": "reproducible_environment_artifacts.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<int,3>cost{10,20,30};int firstChanged=2,total=0;for(int x:cost)total+=x;int rebuild=std::accumulate(cost.begin()+firstChanged,cost.end(),0);std::cout<<\"clean_s=\"<<total<<\" rebuild_s=\"<<rebuild<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "clean_s=60 rebuild_s=30\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A container packages user-space dependencies, not the host kernel or every device driver. Pin and record inputs, verify artifacts and separate secrets. Reproducibility is an observed property, not a filename."
          },
          {
            "label": "Change",
            "detail": "A build has layers of10,20,30 seconds. Changing only the last layer allows the first two to be reused. What time remains, ignoring cache lookup and transfer?"
          },
          {
            "label": "Reason",
            "detail": "30 seconds remain, a2× ideal speedup over60 seconds. Changing an earlier dependency can invalidate later layers; a warm-cache timing is not a clean-build measurement."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A container packages user-space dependencies, not the host kernel or every device driver. Pin and record inputs, verify artifacts and separate secrets. Reproducibility is an observed property, not a filename."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A build has layers of10,20,30 seconds. Changing only the last layer allows the first two to be reused. What time remains, ignoring cache lookup and transfer?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "30 seconds remain, a2× ideal speedup over60 seconds. Changing an earlier dependency can invalidate later layers; a warm-cache timing is not a clean-build measurement."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "board-update-recovery-evidence",
    "number": "13",
    "path": 5,
    "subject": "tools",
    "topic": "TOOL-12",
    "title": "Board provisioning with a recovery plan",
    "subtitle": "BSP builds, target identity, tracing and recoverable updates",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "TOOL-12 board-update-recovery-evidence Board provisioning with a recovery plan BSP builds, target identity, tracing and recoverable updates",
    "file": "board_update_recovery_evidence.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int remaining=2;bool healthy=false;while(remaining>0&&!healthy){--remaining;std::cout<<\"trial failed; remaining=\"<<remaining<<'\\n';}std::cout<<(healthy?\"accept new slot\":\"select known-good slot\")<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Identify the exact board and image before modifying it. Preserve known-good boot/recovery information and distinguish preflight, update, trial boot and acceptance. A host model never proves a physical recovery path.</p>",
    "understand": "<h3>Changing an engine with a spare route</h3><p>An update resembles replacing a machine component while keeping a way back to a known-good state. The analogy fails if the boot chain cannot recover the affected component: an A/B root filesystem cannot automatically repair every bootloader or firmware fault. Read the actual board/module/carrier revision, boot media, BSP release and recovery procedure before proposing a change.</p><h3>Provisioning evidence</h3><p>Record image origin, content hash, supported target matrix, partition layout, bootloader/kernel/device-tree/rootfs versions and operator procedure. Verify the artifact against trusted vendor evidence; a local hash alone cannot authenticate an image. Back up device-specific calibration/configuration where the vendor procedure permits. Confirm console access and the documented recovery path with authorized hardware work before relying on it. Do not infer recovery capability from a visible UART prompt.</p><h3>Build the matching BSP</h3><p>Kernel, modules, device tree and root filesystem must agree with the vendor BSP and toolchain/sysroot. Preserve configuration, patches, compiler identity and build logs. A module built for a similar kernel version can still have incompatible configuration or symbols. Yocto/Buildroot describe reproducible build inputs, but external downloads, layers and host dependencies must be pinned. Cross-build success does not establish boot or peripheral behavior.</p><h3>Observe before optimizing</h3><p>Begin with read-only identity and diagnostic records such as uname, kernel command line, boot logs and documented thermal/clock interfaces. Correlate tracing/profiling with the workload and measurement boundary. Kernel tracing needs permissions and can perturb timing. Capture cold boot, device enumeration, camera formats, accelerator loading and memory pressure as relevant; do not use a single FPS number as the whole board acceptance criterion.</p><h3>Trial and rollback state</h3><p>A/B designs may stage an inactive slot, verify it, select a limited trial and mark it good only after health criteria. Boot-attempt counters, watchdog ownership, anti-rollback policy and persistent state migrations need explicit design. Power loss can occur at every transition. Never promise a rollback if the old software cannot read the new persistent data. Firmware, secure boot and fuses have additional constraints; this teaching model performs no device operation.</p><h3>Practical boundary</h3><p>deployment.py checks exact metadata and content hash, then models a trial budget that eventually selects a known-good slot. Fault fixtures include wrong board, stale BSP, changed model bytes and exhausted trial attempts. The supplied record template links to the completed Jetson, IQ-9075 and V4H material. No bootloader, kernel, module or firmware is flashed or loaded by this companion. Real completion requires authorized target observations and recovery evidence.</p>",
    "deep": "<h3>Changing an engine with a spare route</h3><p>An update resembles replacing a machine component while keeping a way back to a known-good state. The analogy fails if the boot chain cannot recover the affected component: an A/B root filesystem cannot automatically repair every bootloader or firmware fault. Read the actual board/module/carrier revision, boot media, BSP release and recovery procedure before proposing a change.</p><h3>Provisioning evidence</h3><p>Record image origin, content hash, supported target matrix, partition layout, bootloader/kernel/device-tree/rootfs versions and operator procedure. Verify the artifact against trusted vendor evidence; a local hash alone cannot authenticate an image. Back up device-specific calibration/configuration where the vendor procedure permits. Confirm console access and the documented recovery path with authorized hardware work before relying on it. Do not infer recovery capability from a visible UART prompt.</p><h3>Build the matching BSP</h3><p>Kernel, modules, device tree and root filesystem must agree with the vendor BSP and toolchain/sysroot. Preserve configuration, patches, compiler identity and build logs. A module built for a similar kernel version can still have incompatible configuration or symbols. Yocto/Buildroot describe reproducible build inputs, but external downloads, layers and host dependencies must be pinned. Cross-build success does not establish boot or peripheral behavior.</p><h3>Observe before optimizing</h3><p>Begin with read-only identity and diagnostic records such as uname, kernel command line, boot logs and documented thermal/clock interfaces. Correlate tracing/profiling with the workload and measurement boundary. Kernel tracing needs permissions and can perturb timing. Capture cold boot, device enumeration, camera formats, accelerator loading and memory pressure as relevant; do not use a single FPS number as the whole board acceptance criterion.</p><h3>Trial and rollback state</h3><p>A/B designs may stage an inactive slot, verify it, select a limited trial and mark it good only after health criteria. Boot-attempt counters, watchdog ownership, anti-rollback policy and persistent state migrations need explicit design. Power loss can occur at every transition. Never promise a rollback if the old software cannot read the new persistent data. Firmware, secure boot and fuses have additional constraints; this teaching model performs no device operation.</p><h3>Practical boundary</h3><p>deployment.py checks exact metadata and content hash, then models a trial budget that eventually selects a known-good slot. Fault fixtures include wrong board, stale BSP, changed model bytes and exhausted trial attempts. The supplied record template links to the completed Jetson, IQ-9075 and V4H material. No bootloader, kernel, module or firmware is flashed or loaded by this companion. Real completion requires authorized target observations and recovery evidence.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-closure/README.md\">Open the practical companion</a> for actual Python, NumPy, model-file, dataset, local-service and test exercises. The editor runs C++; Python runs in the companion environment. Vendor SDKs, licensed tools and boards require their named environment.</p></div><h3>Predict → modify → verify</h3><p>A new slot has a trial budget of2. Both trial boots fail their health criteria. What should the modeled selector choose next, assuming a verified old slot?</p><details><summary>Worked answer</summary><p>The known-good old slot. That assumption is essential: a corrupted old slot, incompatible migrated state or broken bootloader defeats this simple model.</p></details><h3>Practical source: deployment.py</h3><p>Run this companion in its local environment; the website workbench below executes C++.</p><pre><code>&quot;&quot;&quot;Metadata consistency and rollback model; never touches a device.&quot;&quot;&quot;\nfrom artifacts import digest\n\ndef compatible(required, observed, payload):\n    keys=(&#x27;target&#x27;,&#x27;bsp&#x27;,&#x27;runtime&#x27;)\n    return all(isinstance(required.get(k),str) and required[k] and required[k] == observed.get(k) for k in keys) and required.get(&#x27;sha256&#x27;) == digest(payload)\n\ndef select_slot(trial_results, budget, known_good):\n    if type(budget) is not int or budget &lt; 1 or not known_good:\n        raise ValueError(&#x27;trial budget and known-good reference required&#x27;)\n    for healthy in trial_results[:budget]:\n        if type(healthy) is not bool:\n            raise ValueError(&#x27;health result must be boolean&#x27;)\n        if healthy:\n            return &#x27;new&#x27;\n    return known_good</code></pre><p><a href=\"native/tools-closure/deployment.py\">Open full deployment.py</a></p>",
    "prerequisites": [
      "vendor-inference-evidence-chain"
    ],
    "cards": [
      [
        "Does rootfs A/B cover every failure?",
        "No. Bootloader, firmware, shared partitions and state compatibility need separate recovery design."
      ],
      [
        "When should a trial be marked good?",
        "After the declared target health criteria pass, not merely after power-on."
      ],
      [
        "Why record device-tree identity?",
        "Peripheral descriptions and hardware revisions must agree with the kernel and board."
      ],
      [
        "A new slot has a trial budget of2. Both trial boots fail their health criteria. What should the modeled selector choose next, assuming a verified old slot?",
        "The known-good old slot. That assumption is essential: a corrupted old slot, incompatible migrated state or broken bootloader defeats this simple model."
      ]
    ],
    "quiz": {
      "q": "When is a successful cross-build sufficient proof of board readiness?",
      "options": [
        "Never by itself; boot, peripherals and recovery need target evidence",
        "Whenever the CPU architecture matches",
        "Whenever an output image exists"
      ],
      "answer": 0,
      "why": "Build evidence does not establish target execution or recoverability."
    },
    "sources": [
      [
        "Jetson Linux documentation",
        "https://docs.nvidia.com/jetson/archives/r36.4.3/DeveloperGuide/"
      ],
      [
        "IQ-9075 overview",
        "https://dragonwingdocs.qualcomm.com/Linux/devices/iq9075-evk/device-overview"
      ],
      [
        "Yocto documentation",
        "https://docs.yoctoproject.org/"
      ],
      [
        "RAUC update concepts",
        "https://rauc.readthedocs.io/en/latest/basic.html"
      ]
    ],
    "scenarios": [
      {
        "id": "board-update-recovery-evidence-trace",
        "title": "Follow the checked calculation",
        "file": "board_update_recovery_evidence.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int remaining=2;bool healthy=false;while(remaining>0&&!healthy){--remaining;std::cout<<\"trial failed; remaining=\"<<remaining<<'\\n';}std::cout<<(healthy?\"accept new slot\":\"select known-good slot\")<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "trial failed; remaining=1\ntrial failed; remaining=0\nselect known-good slot\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Identify the exact board and image before modifying it. Preserve known-good boot/recovery information and distinguish preflight, update, trial boot and acceptance. A host model never proves a physical recovery path."
          },
          {
            "label": "Change",
            "detail": "A new slot has a trial budget of2. Both trial boots fail their health criteria. What should the modeled selector choose next, assuming a verified old slot?"
          },
          {
            "label": "Reason",
            "detail": "The known-good old slot. That assumption is essential: a corrupted old slot, incompatible migrated state or broken bootloader defeats this simple model."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Identify the exact board and image before modifying it. Preserve known-good boot/recovery information and distinguish preflight, update, trial boot and acceptance. A host model never proves a physical recovery path."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A new slot has a trial budget of2. Both trial boots fail their health criteria. What should the modeled selector choose next, assuming a verified old slot?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The known-good old slot. That assumption is essential: a corrupted old slot, incompatible migrated state or broken bootloader defeats this simple model."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  }
]);
