window.STUDIO_DATA.lessons.push(...[
  {
    "id": "vfy-drive-splits",
    "number": "10",
    "topic": "VFY-10",
    "subject": "testing",
    "path": 5,
    "title": "Evaluate a detector one drive at a time",
    "subtitle": "Split identity, slices, thresholds and uncertainty",
    "tag": "Testing · Practical validation",
    "time": "25 min",
    "keywords": "VFY-10 Evaluate a detector one drive at a time Split identity, slices, thresholds and uncertainty",
    "file": "vfy_drive_splits.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main() {\n    // Held-out validation observations: score, label. Order: two day then two night.\n    const std::array<double,4> p{.8,.6,.45,.2}; const int y[]{1,0,1,0};\n    for(double t : {.4,.5,.7}) {\n        int tp=0,fp=0,fn=0,tn=0;\n        for(std::size_t i=0;i<p.size();++i) {\n            if(p[i]>=t) (y[i]?tp:fp)++; else (y[i]?fn:tn)++;\n        }\n        std::cout<<\"t=\"<<t<<\" TP FP FN TN: \"<<tp<<\" \"<<fp<<\" \"<<fn<<\" \"<<tn<<\"\\n\";\n    }\n    double sum=0; for(int i=0;i<4;++i)sum+=(p[i]-y[i])*(p[i]-y[i]);\n    std::cout<<\"Brier mean squared error=\"<<sum/4<<\"\\n\";\n}\n",
    "quick": "<h3>One-minute recall</h3><p>Keep an entire drive on one side of the split. Tune on validation, freeze the threshold, then open the test set once. Report how many independent scenes support each result.</p>",
    "understand": "<h3>Why a shuffled frame split leaks</h3><p>Two neighboring frames can be as similar as two prints from the same negative. A detector can recognize the background rather than the event. Assign a stable drive, subject or vehicle ID before sampling frames. Audit exact duplicates by content hash and near-duplicates by time or similarity; review their labels and provenance. A unique filename provides no protection.</p><h3>Read the four cells</h3><p>Consider validation scores 0.80 and 0.45 for two positives, 0.60 and 0.20 for two negatives. At threshold 0.50, TP=1, FP=1, FN=1, TN=1. At 0.40, recall rises to 2/2 but one false alert remains. Below every score, recall alone looks perfect. Count alerts per hour or misses per event when that matches the downstream decision. Define zero-denominator behavior explicitly.</p><h3>Accuracy, calibration and novelty answer different questions</h3><p>Separate day, night, occlusion and camera-position slices. Show counts with each metric. A score of 0.8 is calibrated only if roughly eight out of ten comparable predictions near that score are positive. Use reliability bins and Brier error; bin counts matter. Good ranking can coexist with poor calibration. A new tunnel scene is a shift probe, not proof of robustness to every unseen road.</p><h3>How to audit the claim</h3><p>Freeze labels, schema, sample IDs, split policy, model version and threshold. Blind-review disagreements and borderline annotations. Compute uncertainty by resampling independent drives, not thousands of adjacent frames. A slice supported by one drive deserves a descriptive result and more data, not a confident interval. The host exercise injects one repeated drive and independently checks that the audit finds it.</p>",
    "deep": "<h3>Why a shuffled frame split leaks</h3><p>Two neighboring frames can be as similar as two prints from the same negative. A detector can recognize the background rather than the event. Assign a stable drive, subject or vehicle ID before sampling frames. Audit exact duplicates by content hash and near-duplicates by time or similarity; review their labels and provenance. A unique filename provides no protection.</p><h3>Read the four cells</h3><p>Consider validation scores 0.80 and 0.45 for two positives, 0.60 and 0.20 for two negatives. At threshold 0.50, TP=1, FP=1, FN=1, TN=1. At 0.40, recall rises to 2/2 but one false alert remains. Below every score, recall alone looks perfect. Count alerts per hour or misses per event when that matches the downstream decision. Define zero-denominator behavior explicitly.</p><h3>Accuracy, calibration and novelty answer different questions</h3><p>Separate day, night, occlusion and camera-position slices. Show counts with each metric. A score of 0.8 is calibrated only if roughly eight out of ten comparable predictions near that score are positive. Use reliability bins and Brier error; bin counts matter. Good ranking can coexist with poor calibration. A new tunnel scene is a shift probe, not proof of robustness to every unseen road.</p><h3>How to audit the claim</h3><p>Freeze labels, schema, sample IDs, split policy, model version and threshold. Blind-review disagreements and borderline annotations. Compute uncertainty by resampling independent drives, not thousands of adjacent frames. A slice supported by one drive deserves a descriptive result and more data, not a confident interval. The host exercise injects one repeated drive and independently checks that the audit finds it.</p><h3>Inspect by independent drive</h3><p>The fixture contains two training drives, two validation drives and one held-out tunnel drive. The injected duplicate drive ID is caught. At threshold 0.5 the validation confusion counts are 1/1/1/1; the held-out tunnel counts are 0/1/1/0 (TP/FP/FN/TN).</p><h3>Repeat the experiment</h3><p>Select thresholds on validation, then freeze them. Repeat on more independent drives before estimating uncertainty.</p><p><a href=\"native/testing-closure/README.md\">Open host commands and evidence</a></p><h3>Predict before running</h3><p>Predict precision and recall at 0.70. Does an apparently perfect precision validate night detection?</p><details><summary>Worked answer</summary><p>Only score 0.80 is accepted: precision 1/1, recall 1/2. The only night positive is missed; the overall precision hides that failure.</p></details>",
    "prerequisites": [
      "vfy-training-sanity"
    ],
    "cards": [
      [
        "Why group by drive?",
        "Frame correlations violate the independence assumed by a random frame split."
      ],
      [
        "Predict precision and recall at 0.70. Does an apparently perfect precision validate night detection?",
        "Only score 0.80 is accepted: precision 1/1, recall 1/2. The only night positive is missed; the overall precision hides that failure."
      ],
      [
        "Which threshold can be reported as untouched test evidence?",
        "Keep model selection and final evaluation on separate data."
      ]
    ],
    "quiz": {
      "q": "Which threshold can be reported as untouched test evidence?",
      "options": [
        "One frozen before looking at the held-out scenes",
        "The best one found on the test scenes",
        "One tuned separately on each test image"
      ],
      "answer": 0,
      "why": "Keep model selection and final evaluation on separate data."
    },
    "sources": [
      [
        "scikit-learn: calibration",
        "https://scikit-learn.org/stable/modules/calibration.html"
      ],
      [
        "GroupKFold",
        "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html"
      ]
    ],
    "scenarios": [
      {
        "id": "vfy-drive-splits-trace",
        "title": "Reason through the supplied example",
        "file": "vfy_drive_splits.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main() {\n    // Held-out validation observations: score, label. Order: two day then two night.\n    const std::array<double,4> p{.8,.6,.45,.2}; const int y[]{1,0,1,0};\n    for(double t : {.4,.5,.7}) {\n        int tp=0,fp=0,fn=0,tn=0;\n        for(std::size_t i=0;i<p.size();++i) {\n            if(p[i]>=t) (y[i]?tp:fp)++; else (y[i]?fn:tn)++;\n        }\n        std::cout<<\"t=\"<<t<<\" TP FP FN TN: \"<<tp<<\" \"<<fp<<\" \"<<fn<<\" \"<<tn<<\"\\n\";\n    }\n    double sum=0; for(int i=0;i<4;++i)sum+=(p[i]-y[i])*(p[i]-y[i]);\n    std::cout<<\"Brier mean squared error=\"<<sum/4<<\"\\n\";\n}\n",
        "standard": "c++17",
        "output": "t=0.4 TP FP FN TN: 2 1 0 1\nt=0.5 TP FP FN TN: 1 1 1 1\nt=0.7 TP FP FN TN: 1 0 1 2\nBrier mean squared error=0.185625\n",
        "note": "Explained trace for the original source. Run edited code for new observations.",
        "steps": [
          {
            "label": "Question",
            "detail": "Predict precision and recall at 0.70. Does an apparently perfect precision validate night detection?"
          },
          {
            "label": "Prediction",
            "detail": "Only score 0.80 is accepted: precision 1/1, recall 1/2. The only night positive is missed; the overall precision hides that failure."
          },
          {
            "label": "Host observation",
            "detail": "The fixture contains two training drives, two validation drives and one held-out tunnel drive. The injected duplicate drive ID is caught. At threshold 0.5 the validation confusion counts are 1/1/1/1; the held-out tunnel counts are 0/1/1/0 (TP/FP/FN/TN)."
          }
        ],
        "frames": [
          {
            "expression": "Question",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Predict precision and recall at 0.70. Does an apparently perfect precision validate night detection?"
              }
            ]
          },
          {
            "expression": "Prediction",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Only score 0.80 is accepted: precision 1/1, recall 1/2. The only night positive is missed; the overall precision hides that failure."
              }
            ]
          },
          {
            "expression": "Host observation",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "The fixture contains two training drives, two validation drives and one held-out tunnel drive. The injected duplicate drive ID is caught. At threshold 0.5 the validation confusion counts are 1/1/1/1; the held-out tunnel counts are 0/1/1/0 (TP/FP/FN/TN)."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-backend-parity",
    "number": "11",
    "topic": "VFY-11",
    "subject": "testing",
    "path": 5,
    "title": "Find the first tensor that disagrees",
    "subtitle": "Export, quantization and deployment decisions",
    "tag": "Testing · Practical validation",
    "time": "25 min",
    "keywords": "VFY-11 Find the first tensor that disagrees Export, quantization and deployment decisions",
    "file": "vfy_backend_parity.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    const double scale=.5,threshold=.1;int flips=0;\n    for(double pixel:{120.,127.,128.,129.,140.}){\n        double center=pixel-128, ref=center/8;\n        // Round to nearest, ties to even for these inputs under the default rounding mode.\n        int code=std::clamp(static_cast<int>(std::nearbyint(ref/scale)),-128,127);\n        double restored=scale*code; bool changed=(ref>=threshold)!=(restored>=threshold);\n        flips+=changed;\n        std::cout<<\"pixel \"<<pixel<<\" center \"<<center<<\" ref \"<<ref<<\" restored \"<<restored<<\" flip \"<<changed<<\"\\n\";\n    }\n    std::cout<<\"changed decisions=\"<<flips<<\"\\n\";\n}\n",
    "quick": "<h3>One-minute recall</h3><p>Compare the same bytes at each boundary: input → preprocessing → graph → postprocessing. Record shapes, scales, operators and execution providers before interpreting a final label.</p>",
    "understand": "<h3>Build a small graph you can solve</h3><p>Imagine tracing a wrong invoice to the first incorrect subtotal. In the host exercise an ONNX graph computes center = pixel − 128, then score = center / 8. It exports both intermediate and final outputs. Pixel 129 should give 1 and 0.125. Repeating with batch sizes one and five checks the declared dynamic dimension; it does not verify every dynamic resolution or memory profile.</p><h3>First mismatch, not biggest difference</h3><p>Feed identical input bytes and log layout, dtype, channel order, normalization and resize convention. If the input is divided by 255 before this graph, center is already wrong. Fixing an output threshold would conceal the input error. For YOLO, compare box coordinate conventions, confidence calculation, NMS order and inverse letterbox mapping after raw head parity.</p><h3>Quantization can change a decision</h3><p>For symmetric INT8, code = clip(round(real / scale), −128, 127); reconstruct with scale × code. For asymmetric quantization add the zero point before clipping and subtract it when reconstructing. Use the backend’s rounding rule, channel axis and actual calibration ranges. A score of 0.125 rounds to zero with scale 0.5; at threshold 0.1 the decision flips despite a small absolute error. Record saturation counts and task-level changes.</p><h3>What actually executed?</h3><p>The companion serializes the graph, checks it and runs ONNX Runtime with the CPU provider. Its INT8 calculation is a separate reference. For TensorRT or QNN, inspect provider partitioning or profiling for unsupported nodes, CPU fallback and transfers. Compare outputs for each supported shape and measure latency only after identifying the executing device. A session successfully opening is insufficient to establish accelerator execution.</p>",
    "deep": "<h3>Build a small graph you can solve</h3><p>Imagine tracing a wrong invoice to the first incorrect subtotal. In the host exercise an ONNX graph computes center = pixel − 128, then score = center / 8. It exports both intermediate and final outputs. Pixel 129 should give 1 and 0.125. Repeating with batch sizes one and five checks the declared dynamic dimension; it does not verify every dynamic resolution or memory profile.</p><h3>First mismatch, not biggest difference</h3><p>Feed identical input bytes and log layout, dtype, channel order, normalization and resize convention. If the input is divided by 255 before this graph, center is already wrong. Fixing an output threshold would conceal the input error. For YOLO, compare box coordinate conventions, confidence calculation, NMS order and inverse letterbox mapping after raw head parity.</p><h3>Quantization can change a decision</h3><p>For symmetric INT8, code = clip(round(real / scale), −128, 127); reconstruct with scale × code. For asymmetric quantization add the zero point before clipping and subtract it when reconstructing. Use the backend’s rounding rule, channel axis and actual calibration ranges. A score of 0.125 rounds to zero with scale 0.5; at threshold 0.1 the decision flips despite a small absolute error. Record saturation counts and task-level changes.</p><h3>What actually executed?</h3><p>The companion serializes the graph, checks it and runs ONNX Runtime with the CPU provider. Its INT8 calculation is a separate reference. For TensorRT or QNN, inspect provider partitioning or profiling for unsupported nodes, CPU fallback and transfers. Compare outputs for each supported shape and measure latency only after identifying the executing device. A session successfully opening is insufficient to establish accelerator execution.</p><h3>Inspect CPU provider outputs</h3><p>Actual serialized ONNX graph executed on CPUExecutionProvider. At pixel 129 the intermediate center is 1 and score is 0.125. On the five-pixel input, reference quantization changes one decision.</p><h3>Repeat the experiment</h3><p>Compare both exported outputs. Add a wrong scale before preprocessing to identify the first mismatch.</p><p><a href=\"native/testing-closure/README.md\">Open host commands and evidence</a></p><h3>Predict before running</h3><p>Pixel 140 gives score 1.5. Predict its restored value at scale 0.5. Then compare pixel 129 at threshold 0.1.</p><details><summary>Worked answer</summary><p>Pixel 140 maps to code 3 and reconstructs exactly. Pixel 129 maps to code 0, so its positive reference decision becomes negative.</p></details>",
    "prerequisites": [
      "vfy-drive-splits"
    ],
    "cards": [
      [
        "Which layer should you inspect first?",
        "The earliest boundary that changes between reference and candidate, including preprocessing before the graph."
      ],
      [
        "Pixel 140 gives score 1.5. Predict its restored value at scale 0.5. Then compare pixel 129 at threshold 0.1.",
        "Pixel 140 maps to code 3 and reconstructs exactly. Pixel 129 maps to code 0, so its positive reference decision becomes negative."
      ],
      [
        "CPU provider output matches. Which claim follows?",
        "Provider identity and tested shapes bound the evidence."
      ]
    ],
    "quiz": {
      "q": "CPU provider output matches. Which claim follows?",
      "options": [
        "No unsupported nodes on all boards",
        "Numerical parity for the tested CPU cases",
        "Physical accelerator parity"
      ],
      "answer": 1,
      "why": "Provider identity and tested shapes bound the evidence."
    },
    "sources": [
      [
        "ONNX Runtime providers",
        "https://onnxruntime.ai/docs/execution-providers/"
      ],
      [
        "Quantization guide",
        "https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html"
      ]
    ],
    "scenarios": [
      {
        "id": "vfy-backend-parity-trace",
        "title": "Reason through the supplied example",
        "file": "vfy_backend_parity.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    const double scale=.5,threshold=.1;int flips=0;\n    for(double pixel:{120.,127.,128.,129.,140.}){\n        double center=pixel-128, ref=center/8;\n        // Round to nearest, ties to even for these inputs under the default rounding mode.\n        int code=std::clamp(static_cast<int>(std::nearbyint(ref/scale)),-128,127);\n        double restored=scale*code; bool changed=(ref>=threshold)!=(restored>=threshold);\n        flips+=changed;\n        std::cout<<\"pixel \"<<pixel<<\" center \"<<center<<\" ref \"<<ref<<\" restored \"<<restored<<\" flip \"<<changed<<\"\\n\";\n    }\n    std::cout<<\"changed decisions=\"<<flips<<\"\\n\";\n}\n",
        "standard": "c++17",
        "output": "pixel 120 center -8 ref -1 restored -1 flip 0\npixel 127 center -1 ref -0.125 restored 0 flip 0\npixel 128 center 0 ref 0 restored 0 flip 0\npixel 129 center 1 ref 0.125 restored 0 flip 1\npixel 140 center 12 ref 1.5 restored 1.5 flip 0\nchanged decisions=1\n",
        "note": "Explained trace for the original source. Run edited code for new observations.",
        "steps": [
          {
            "label": "Question",
            "detail": "Pixel 140 gives score 1.5. Predict its restored value at scale 0.5. Then compare pixel 129 at threshold 0.1."
          },
          {
            "label": "Prediction",
            "detail": "Pixel 140 maps to code 3 and reconstructs exactly. Pixel 129 maps to code 0, so its positive reference decision becomes negative."
          },
          {
            "label": "Host observation",
            "detail": "Actual serialized ONNX graph executed on CPUExecutionProvider. At pixel 129 the intermediate center is 1 and score is 0.125. On the five-pixel input, reference quantization changes one decision."
          }
        ],
        "frames": [
          {
            "expression": "Question",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Pixel 140 gives score 1.5. Predict its restored value at scale 0.5. Then compare pixel 129 at threshold 0.1."
              }
            ]
          },
          {
            "expression": "Prediction",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Pixel 140 maps to code 3 and reconstructs exactly. Pixel 129 maps to code 0, so its positive reference decision becomes negative."
              }
            ]
          },
          {
            "expression": "Host observation",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Actual serialized ONNX graph executed on CPUExecutionProvider. At pixel 129 the intermediate center is 1 and score is 0.125. On the five-pixel input, reference quantization changes one decision."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-gpu-oracles",
    "number": "12",
    "topic": "VFY-12",
    "subject": "testing",
    "path": 5,
    "title": "Check the tail of a GPU dispatch",
    "subtitle": "Index guards, visibility, layout and image oracles",
    "tag": "Testing · Practical validation",
    "time": "25 min",
    "keywords": "VFY-12 Check the tail of a GPU dispatch Index guards, visibility, layout and image oracles",
    "file": "vfy_gpu_oracles.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    const int n=17,width=8;std::vector<unsigned> buf(n+1,0xfeedu);\n    for(int i=0;i<n;++i)buf[i]=i;\n    int groups=(n+width-1)/width, skipped=0;\n    for(int pass=0;pass<2;++pass)\n        for(int i=0;i<groups*width;++i)if(i<n)buf[i]=2*buf[i]+1;else ++skipped;\n    bool oracle=true;for(int i=0;i<n;++i)oracle=oracle&&(buf[i]==static_cast<unsigned>(4*i+3));\n    std::cout<<\"groups=\"<<groups<<\" skipped over two passes=\"<<skipped<<\"\\nlast=\"<<buf[n-1]<<\" guard intact=\"<<(buf[n]==0xfeedu)<<\" oracle=\"<<oracle<<\"\\n\";\n}\n",
    "quick": "<h3>One-minute recall</h3><p>Choose dimensions just below, at and just above a workgroup boundary. Compare to an independent CPU reference, protect padding, then ask the API what diagnostics it saw.</p>",
    "understand": "<h3>Count workers and samples separately</h3><p>Seventeen samples with eight lanes per group need three groups: 24 invocations, seven outside the logical range. Actual host graphics dispatches include 1, 8, 9 and 17 elements. A sentinel after the logical end detects some accidental writes; it does not detect every out-of-range read. Make the output distinguish indices so writing element zero repeatedly cannot appear correct.</p><h3>Visibility is about the next consumer</h3><p>Two passes each apply x ← 2x+1. The expected result is 4x+3. In OpenGL the first write must become visible to the next shader storage read; the next write must become visible to host buffer readback. The example issues the corresponding memory barriers. A workgroup barrier alone cannot synchronize all workgroups. Cross-queue resource ownership and Vulkan image layouts are different contracts. Do not remove a required barrier and expect deterministic failure on every driver.</p><h3>Image comparisons need a layout</h3><p>A three-pixel RGB8 row has nine visible bytes. With four-byte pack alignment its next row starts at byte twelve. Compare the visible pixels using the reported layout; padding need not have a specified value. For floating outputs choose dtype-aware tolerances; for exact integer transforms compare exactly. Make corner colors distinct to expose swaps and flips.</p><h3>Tools and limits</h3><p>Use Vulkan validation layers for API and synchronization checks supported by the selected configuration; use Compute Sanitizer on an actual CUDA workload for the relevant memory/race checks. Host CPU race detectors do not see device kernels. Keep resources alive until GPU use ends; an API handle going out of C++ scope is not a completion signal. The host companion records its EGL renderer, checks output and queries GL errors; it cannot certify physical GPU scheduling.</p>",
    "deep": "<h3>Count workers and samples separately</h3><p>Seventeen samples with eight lanes per group need three groups: 24 invocations, seven outside the logical range. Actual host graphics dispatches include 1, 8, 9 and 17 elements. A sentinel after the logical end detects some accidental writes; it does not detect every out-of-range read. Make the output distinguish indices so writing element zero repeatedly cannot appear correct.</p><h3>Visibility is about the next consumer</h3><p>Two passes each apply x ← 2x+1. The expected result is 4x+3. In OpenGL the first write must become visible to the next shader storage read; the next write must become visible to host buffer readback. The example issues the corresponding memory barriers. A workgroup barrier alone cannot synchronize all workgroups. Cross-queue resource ownership and Vulkan image layouts are different contracts. Do not remove a required barrier and expect deterministic failure on every driver.</p><h3>Image comparisons need a layout</h3><p>A three-pixel RGB8 row has nine visible bytes. With four-byte pack alignment its next row starts at byte twelve. Compare the visible pixels using the reported layout; padding need not have a specified value. For floating outputs choose dtype-aware tolerances; for exact integer transforms compare exactly. Make corner colors distinct to expose swaps and flips.</p><h3>Tools and limits</h3><p>Use Vulkan validation layers for API and synchronization checks supported by the selected configuration; use Compute Sanitizer on an actual CUDA workload for the relevant memory/race checks. Host CPU race detectors do not see device kernels. Keep resources alive until GPU use ends; an API handle going out of C++ scope is not a completion signal. The host companion records its EGL renderer, checks output and queries GL errors; it cannot certify physical GPU scheduling.</p><h3>Inspect renderer and tail</h3><p>Observed renderer: llvmpipe (LLVM 19.1.7, 256 bits). Real two-pass shader results match the CPU oracle for lengths 1, 8, 9 and 17; the guard remains intact. Padded readback from a two-row RGB texture matches the visible pixels.</p><h3>Repeat the experiment</h3><p>Repeat the same sizes with another supported driver. Keep its tool diagnostics separate from numerical results.</p><p><a href=\"native/testing-closure/README.md\">Open host commands and evidence</a></p><h3>Predict before running</h3><p>For 17 elements, change ceil division to floor. Which output index stays unchanged? Would the sentinel necessarily fail?</p><details><summary>Worked answer</summary><p>Only two groups launch, so index 16 stays at 16 instead of 67. The guard remains intact: a sentinel catches overwrites, while the value oracle catches missing work.</p></details>",
    "prerequisites": [
      "vfy-backend-parity"
    ],
    "cards": [
      [
        "Why check both the guard and values?",
        "A wrong result can stay entirely within bounds, and a correct result can coexist with a damaged neighbor."
      ],
      [
        "For 17 elements, change ceil division to floor. Which output index stays unchanged? Would the sentinel necessarily fail?",
        "Only two groups launch, so index 16 stays at 16 instead of 67. The guard remains intact: a sentinel catches overwrites, while the value oracle catches missing work."
      ],
      [
        "A clean API error queue proves which fact?",
        "The output oracle and synchronization analysis remain necessary."
      ]
    ],
    "quiz": {
      "q": "A clean API error queue proves which fact?",
      "options": [
        "Every pixel matches the reference",
        "All GPU races are absent",
        "No queued API error was observed at that query"
      ],
      "answer": 2,
      "why": "The output oracle and synchronization analysis remain necessary."
    },
    "sources": [
      [
        "OpenGL memory barrier",
        "https://registry.khronos.org/OpenGL-Refpages/gl4/html/glMemoryBarrier.xhtml"
      ],
      [
        "NVIDIA Compute Sanitizer",
        "https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html"
      ]
    ],
    "scenarios": [
      {
        "id": "vfy-gpu-oracles-trace",
        "title": "Reason through the supplied example",
        "file": "vfy_gpu_oracles.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    const int n=17,width=8;std::vector<unsigned> buf(n+1,0xfeedu);\n    for(int i=0;i<n;++i)buf[i]=i;\n    int groups=(n+width-1)/width, skipped=0;\n    for(int pass=0;pass<2;++pass)\n        for(int i=0;i<groups*width;++i)if(i<n)buf[i]=2*buf[i]+1;else ++skipped;\n    bool oracle=true;for(int i=0;i<n;++i)oracle=oracle&&(buf[i]==static_cast<unsigned>(4*i+3));\n    std::cout<<\"groups=\"<<groups<<\" skipped over two passes=\"<<skipped<<\"\\nlast=\"<<buf[n-1]<<\" guard intact=\"<<(buf[n]==0xfeedu)<<\" oracle=\"<<oracle<<\"\\n\";\n}\n",
        "standard": "c++17",
        "output": "groups=3 skipped over two passes=14\nlast=67 guard intact=1 oracle=1\n",
        "note": "Explained trace for the original source. Run edited code for new observations.",
        "steps": [
          {
            "label": "Question",
            "detail": "For 17 elements, change ceil division to floor. Which output index stays unchanged? Would the sentinel necessarily fail?"
          },
          {
            "label": "Prediction",
            "detail": "Only two groups launch, so index 16 stays at 16 instead of 67. The guard remains intact: a sentinel catches overwrites, while the value oracle catches missing work."
          },
          {
            "label": "Host observation",
            "detail": "Observed renderer: llvmpipe (LLVM 19.1.7, 256 bits). Real two-pass shader results match the CPU oracle for lengths 1, 8, 9 and 17; the guard remains intact. Padded readback from a two-row RGB texture matches the visible pixels."
          }
        ],
        "frames": [
          {
            "expression": "Question",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "For 17 elements, change ceil division to floor. Which output index stays unchanged? Would the sentinel necessarily fail?"
              }
            ]
          },
          {
            "expression": "Prediction",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Only two groups launch, so index 16 stays at 16 instead of 67. The guard remains intact: a sentinel catches overwrites, while the value oracle catches missing work."
              }
            ]
          },
          {
            "expression": "Host observation",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Observed renderer: llvmpipe (LLVM 19.1.7, 256 bits). Real two-pass shader results match the CPU oracle for lengths 1, 8, 9 and 17; the guard remains intact. Padded readback from a two-row RGB texture matches the visible pixels."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-camera-recovery",
    "number": "13",
    "topic": "VFY-13",
    "subject": "testing",
    "path": 5,
    "title": "Follow one damaged frame through recovery",
    "subtitle": "Sequence, clock, planes, black frames and EOS",
    "tag": "Testing · Practical validation",
    "time": "25 min",
    "keywords": "VFY-13 Follow one damaged frame through recovery Sequence, clock, planes, black frames and EOS",
    "file": "vfy_camera_recovery.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    // Recorded metadata and payloads are independent. Four bytes/row; only three are pixels.\n    const int seq[]{0,1,3,4},ms[]{0,33,25,132};\n    std::vector<std::vector<int>> frames{{9,9,9,250,9,9,9,250},{0,0,0,250,0,0,0,250},{9,9,9},{9,9,9,250,9,9,9,250}};\n    for(std::size_t i=0;i<frames.size();++i){\n        auto& f=frames[i];std::cout<<\"seq \"<<seq[i]<<\":\";\n        if(i && seq[i]!=seq[i-1]+1)std::cout<<\" gap\";\n        if(i && ms[i]<ms[i-1])std::cout<<\" time-regression\";\n        if(f.size()!=8){std::cout<<\" short-plane\\n\";continue;}\n        int sum=0;for(int y=0;y<2;++y)for(int x=0;x<3;++x)sum+=f[4*y+x];\n        std::cout<<(sum?\" visible\":\" black\")<<\"\\n\";\n    }\n}\n",
    "quick": "<h3>One-minute recall</h3><p>A missing frame, a valid black frame and a truncated buffer need different observations. Verify the next good frame and shutdown as carefully as the first error.</p>",
    "understand": "<h3>Four independent signals</h3><p>Keep stream epoch and sequence number, timestamp and clock domain, negotiated pixel layout, and buffer length. A gap can indicate a drop upstream or an intentional consumer policy. A timestamp regression can indicate clock reset or a bad synchronization assumption. Reset sequence comparisons at a documented reconnect boundary. Keep per-camera counters so a healthy camera cannot mask a stalled neighbor.</p><h3>A padding byte can look like light</h3><p>For width 3, height 2 and stride 4, the six active GRAY8 pixels can all be zero even when padding bytes equal 250. Inspect active pixels only after checking plane bounds. A physically meaningful dark threshold depends on range, format and noise; zero is just a synthetic fixture. For NV12 check luma/chroma offsets and plane heights separately; swapped U/V or mismatched limited/full range can pass byte-size checks but change color.</p><h3>Replay the fault</h3><p>The companion pushes actual buffers through GStreamer appsrc/appsink. Its labeled sidecar sequence is 0,1,3,4 and timestamps are 0,33,25,132 ms. Record 3 reveals a missing sequence, time reversal and a short plane. Reject before pixel access, then accept record 4. The timestamp defect is injected in replay metadata; no sensor clock was measured. End the stream, drain EOS, tear down, and construct a fresh pipeline for the next epoch.</p><h3>Move the test onto cameras</h3><p>For a physical run capture sequence, timestamp provenance, negotiated format, bytes-used and ownership at each boundary. Verify stale data never crosses a new epoch. For multi-camera input inject a gap into one stream and check group skew and freshness separately. Never interpret successful pipeline restart on the host as evidence that a deserializer relocked or a DMA fence completed on a board.</p>",
    "deep": "<h3>Four independent signals</h3><p>Keep stream epoch and sequence number, timestamp and clock domain, negotiated pixel layout, and buffer length. A gap can indicate a drop upstream or an intentional consumer policy. A timestamp regression can indicate clock reset or a bad synchronization assumption. Reset sequence comparisons at a documented reconnect boundary. Keep per-camera counters so a healthy camera cannot mask a stalled neighbor.</p><h3>A padding byte can look like light</h3><p>For width 3, height 2 and stride 4, the six active GRAY8 pixels can all be zero even when padding bytes equal 250. Inspect active pixels only after checking plane bounds. A physically meaningful dark threshold depends on range, format and noise; zero is just a synthetic fixture. For NV12 check luma/chroma offsets and plane heights separately; swapped U/V or mismatched limited/full range can pass byte-size checks but change color.</p><h3>Replay the fault</h3><p>The companion pushes actual buffers through GStreamer appsrc/appsink. Its labeled sidecar sequence is 0,1,3,4 and timestamps are 0,33,25,132 ms. Record 3 reveals a missing sequence, time reversal and a short plane. Reject before pixel access, then accept record 4. The timestamp defect is injected in replay metadata; no sensor clock was measured. End the stream, drain EOS, tear down, and construct a fresh pipeline for the next epoch.</p><h3>Move the test onto cameras</h3><p>For a physical run capture sequence, timestamp provenance, negotiated format, bytes-used and ownership at each boundary. Verify stale data never crosses a new epoch. For multi-camera input inject a gap into one stream and check group skew and freshness separately. Never interpret successful pipeline restart on the host as evidence that a deserializer relocked or a DMA fence completed on a board.</p><h3>Inspect the replay trace</h3><p>Two actual GStreamer pipeline lifecycles: black pixels despite nonzero padding; gap, sidecar time reversal and a short payload; next good frame; EOS. Both epochs pass.</p><h3>Repeat the experiment</h3><p>Push a fixture, pull its actual bytes with a deadline, compare, then assert EOS and restart. Compare sensor timing only on a separately instrumented camera.</p><p><a href=\"native/testing-closure/README.md\">Open host commands and evidence</a></p><h3>Predict before running</h3><p>If the sequence gap is repaired but the third buffer still contains three bytes, can a 3×2 GRAY8 reader process it?</p><details><summary>Worked answer</summary><p>No. Fixing sequence metadata cannot produce the missing second row. Check size before indexing, reject that frame, then verify the next valid frame independently.</p></details>",
    "prerequisites": [
      "vfy-gpu-oracles"
    ],
    "cards": [
      [
        "Does a black image mean disconnect?",
        "No. It may be a valid dark exposure. Check transport state, sequence advance, timestamps and scene evidence."
      ],
      [
        "If the sequence gap is repaired but the third buffer still contains three bytes, can a 3×2 GRAY8 reader process it?",
        "No. Fixing sequence metadata cannot produce the missing second row. Check size before indexing, reject that frame, then verify the next valid frame independently."
      ],
      [
        "What is the strongest recovery check here?",
        "The useful observation is correct behavior after the fault."
      ]
    ],
    "quiz": {
      "q": "What is the strongest recovery check here?",
      "options": [
        "A known next valid frame followed by EOS and clean restart",
        "A single error log",
        "A black frame alone"
      ],
      "answer": 0,
      "why": "The useful observation is correct behavior after the fault."
    },
    "sources": [
      [
        "GStreamer appsrc",
        "https://gstreamer.freedesktop.org/documentation/app/appsrc.html"
      ],
      [
        "V4L2 buffer fields",
        "https://docs.kernel.org/userspace-api/media/v4l/buffer.html"
      ]
    ],
    "scenarios": [
      {
        "id": "vfy-camera-recovery-trace",
        "title": "Reason through the supplied example",
        "file": "vfy_camera_recovery.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    // Recorded metadata and payloads are independent. Four bytes/row; only three are pixels.\n    const int seq[]{0,1,3,4},ms[]{0,33,25,132};\n    std::vector<std::vector<int>> frames{{9,9,9,250,9,9,9,250},{0,0,0,250,0,0,0,250},{9,9,9},{9,9,9,250,9,9,9,250}};\n    for(std::size_t i=0;i<frames.size();++i){\n        auto& f=frames[i];std::cout<<\"seq \"<<seq[i]<<\":\";\n        if(i && seq[i]!=seq[i-1]+1)std::cout<<\" gap\";\n        if(i && ms[i]<ms[i-1])std::cout<<\" time-regression\";\n        if(f.size()!=8){std::cout<<\" short-plane\\n\";continue;}\n        int sum=0;for(int y=0;y<2;++y)for(int x=0;x<3;++x)sum+=f[4*y+x];\n        std::cout<<(sum?\" visible\":\" black\")<<\"\\n\";\n    }\n}\n",
        "standard": "c++17",
        "output": "seq 0: visible\nseq 1: black\nseq 3: gap time-regression short-plane\nseq 4: visible\n",
        "note": "Explained trace for the original source. Run edited code for new observations.",
        "steps": [
          {
            "label": "Question",
            "detail": "If the sequence gap is repaired but the third buffer still contains three bytes, can a 3×2 GRAY8 reader process it?"
          },
          {
            "label": "Prediction",
            "detail": "No. Fixing sequence metadata cannot produce the missing second row. Check size before indexing, reject that frame, then verify the next valid frame independently."
          },
          {
            "label": "Host observation",
            "detail": "Two actual GStreamer pipeline lifecycles: black pixels despite nonzero padding; gap, sidecar time reversal and a short payload; next good frame; EOS. Both epochs pass."
          }
        ],
        "frames": [
          {
            "expression": "Question",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "If the sequence gap is repaired but the third buffer still contains three bytes, can a 3×2 GRAY8 reader process it?"
              }
            ]
          },
          {
            "expression": "Prediction",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "No. Fixing sequence metadata cannot produce the missing second row. Check size before indexing, reject that frame, then verify the next valid frame independently."
              }
            ]
          },
          {
            "expression": "Host observation",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Two actual GStreamer pipeline lifecycles: black pixels despite nonzero padding; gap, sidecar time reversal and a short payload; next good frame; EOS. Both epochs pass."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-frame-age",
    "number": "14",
    "topic": "VFY-14",
    "subject": "testing",
    "path": 5,
    "title": "Measure the age of the result",
    "subtitle": "Throughput, tails, jitter and clock boundaries",
    "tag": "Testing · Practical validation",
    "time": "25 min",
    "keywords": "VFY-14 Measure the age of the result Throughput, tails, jitter and clock boundaries",
    "file": "vfy_frame_age.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    // Same-clock capture and delivery times in ms. Steady output spacing hides increasing age.\n    std::vector<int> ages; const int capture[]{0,33,66,99,132},delivery[]{30,65,100,135,170};\n    for(int i=0;i<5;++i)ages.push_back(delivery[i]-capture[i]);\n    std::sort(ages.begin(),ages.end());\n    for(double p:{.5,.95,.99}){\n        auto rank=static_cast<std::size_t>(std::ceil(p*ages.size()));\n        std::cout<<\"p\"<<static_cast<int>(p*100)<<\" age=\"<<ages.at(rank-1)<<\" ms\\n\";\n    }\n    std::cout<<std::fixed<<std::setprecision(2)<<\"output FPS=\"<<4000./(delivery[4]-delivery[0])<<\"\\n\";\n}\n",
    "quick": "<h3>One-minute recall</h3><p>A conveyor can deliver regularly while every parcel is late. Measure throughput and end-to-end frame age separately, using timestamps with the same origin.</p>",
    "understand": "<h3>Define the interval first</h3><p>Name the start: exposure, driver dequeue, preprocess start or kernel launch? Name the end: device completion, host callback, UI present or emitted alert? Wall time around an asynchronous launch often measures submission only. Use device events for a defined kernel interval, and a monotonic host clock for end-to-end host observations. Cross-clock subtraction needs a calibration and error bound.</p><h3>A five-frame counterexample</h3><p>Capture times 0,33,66,99,132 ms and delivery times 30,65,100,135,170 ms yield ages 30,32,34,36,38 ms. Four inter-delivery intervals across 140 ms give 28.57 FPS. Stable 35 ms spacing hides rising age. A 30 FPS target gives about 33.3 ms between frames; it is not automatically the alert deadline. Overlap, queueing and source synchronization matter.</p><h3>Keep a distribution</h3><p>Sort samples; nearest-rank p95 is sample ceil(0.95n), indexed from one. With just five samples p95 and p99 both equal the maximum, so tail precision is poor. Also report jitter using an explicit definition, sample count, warm-up, dropped frames and workload. Dropping slow frames can improve measured latency while worsening completeness.</p><h3>Practical measurement</h3><p>The host companion discards 50 warm-up samples, then records 500 wall-clock samples for a 64 KiB copy into reused storage. Inspect raw values and p50/p95/p99. This is a warm host memory experiment, not a GPU copy benchmark. For physical optimization capture CPU/GPU utilization, queue depth, allocations, copies, power mode, clock state and thermal state under matched loads; synchronize device events only where the interval needs it.</p>",
    "deep": "<h3>Define the interval first</h3><p>Name the start: exposure, driver dequeue, preprocess start or kernel launch? Name the end: device completion, host callback, UI present or emitted alert? Wall time around an asynchronous launch often measures submission only. Use device events for a defined kernel interval, and a monotonic host clock for end-to-end host observations. Cross-clock subtraction needs a calibration and error bound.</p><h3>A five-frame counterexample</h3><p>Capture times 0,33,66,99,132 ms and delivery times 30,65,100,135,170 ms yield ages 30,32,34,36,38 ms. Four inter-delivery intervals across 140 ms give 28.57 FPS. Stable 35 ms spacing hides rising age. A 30 FPS target gives about 33.3 ms between frames; it is not automatically the alert deadline. Overlap, queueing and source synchronization matter.</p><h3>Keep a distribution</h3><p>Sort samples; nearest-rank p95 is sample ceil(0.95n), indexed from one. With just five samples p95 and p99 both equal the maximum, so tail precision is poor. Also report jitter using an explicit definition, sample count, warm-up, dropped frames and workload. Dropping slow frames can improve measured latency while worsening completeness.</p><h3>Practical measurement</h3><p>The host companion discards 50 warm-up samples, then records 500 wall-clock samples for a 64 KiB copy into reused storage. Inspect raw values and p50/p95/p99. This is a warm host memory experiment, not a GPU copy benchmark. For physical optimization capture CPU/GPU utilization, queue depth, allocations, copies, power mode, clock state and thermal state under matched loads; synchronize device events only where the interval needs it.</p><h3>Inspect the host distribution</h3><p>For the recorded 64 KiB warm CPU copy, p50/p95/p99 = 1272, 1312, 1322 ns. These numbers belong to the recorded machine and workload.</p><h3>Repeat the experiment</h3><p>Recompute ranks from the retained 500 samples. Change workload or buffer reuse and label that as a different experiment.</p><p><a href=\"native/testing-closure/README.md\">Open host commands and evidence</a></p><h3>Predict before running</h3><p>If you add 100 ms to every delivery timestamp, what happens to throughput and age percentiles?</p><details><summary>Worked answer</summary><p>Inter-delivery spacing stays constant, so output FPS is unchanged. Every age percentile rises by 100 ms. This is why a throughput-only acceptance test misses stale alerts.</p></details>",
    "prerequisites": [
      "vfy-camera-recovery"
    ],
    "cards": [
      [
        "Can 30 FPS satisfy a 100 ms age requirement?",
        "Possibly. It establishes rate only; measure age under the declared queue and workload conditions."
      ],
      [
        "If you add 100 ms to every delivery timestamp, what happens to throughput and age percentiles?",
        "Inter-delivery spacing stays constant, so output FPS is unchanged. Every age percentile rises by 100 ms. This is why a throughput-only acceptance test misses stale alerts."
      ],
      [
        "Which timestamps determine frame age?",
        "Sequence correlation and a common clock are prerequisites."
      ]
    ],
    "quiz": {
      "q": "Which timestamps determine frame age?",
      "options": [
        "Kernel-launch start and return",
        "Capture and delivery for the same frame on a common timeline",
        "Two adjacent delivery timestamps"
      ],
      "answer": 1,
      "why": "Sequence correlation and a common clock are prerequisites."
    },
    "sources": [
      [
        "Python performance counter",
        "https://docs.python.org/3/library/time.html#time.perf_counter_ns"
      ],
      [
        "CUDA event timing",
        "https://docs.nvidia.com/cuda/cuda-runtime-api/group__CUDART__EVENT.html"
      ]
    ],
    "scenarios": [
      {
        "id": "vfy-frame-age-trace",
        "title": "Reason through the supplied example",
        "file": "vfy_frame_age.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    // Same-clock capture and delivery times in ms. Steady output spacing hides increasing age.\n    std::vector<int> ages; const int capture[]{0,33,66,99,132},delivery[]{30,65,100,135,170};\n    for(int i=0;i<5;++i)ages.push_back(delivery[i]-capture[i]);\n    std::sort(ages.begin(),ages.end());\n    for(double p:{.5,.95,.99}){\n        auto rank=static_cast<std::size_t>(std::ceil(p*ages.size()));\n        std::cout<<\"p\"<<static_cast<int>(p*100)<<\" age=\"<<ages.at(rank-1)<<\" ms\\n\";\n    }\n    std::cout<<std::fixed<<std::setprecision(2)<<\"output FPS=\"<<4000./(delivery[4]-delivery[0])<<\"\\n\";\n}\n",
        "standard": "c++17",
        "output": "p50 age=34 ms\np95 age=38 ms\np99 age=38 ms\noutput FPS=28.57\n",
        "note": "Explained trace for the original source. Run edited code for new observations.",
        "steps": [
          {
            "label": "Question",
            "detail": "If you add 100 ms to every delivery timestamp, what happens to throughput and age percentiles?"
          },
          {
            "label": "Prediction",
            "detail": "Inter-delivery spacing stays constant, so output FPS is unchanged. Every age percentile rises by 100 ms. This is why a throughput-only acceptance test misses stale alerts."
          },
          {
            "label": "Host observation",
            "detail": "For the recorded 64 KiB warm CPU copy, p50/p95/p99 = 1272, 1312, 1322 ns. These numbers belong to the recorded machine and workload."
          }
        ],
        "frames": [
          {
            "expression": "Question",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "If you add 100 ms to every delivery timestamp, what happens to throughput and age percentiles?"
              }
            ]
          },
          {
            "expression": "Prediction",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Inter-delivery spacing stays constant, so output FPS is unchanged. Every age percentile rises by 100 ms. This is why a throughput-only acceptance test misses stale alerts."
              }
            ]
          },
          {
            "expression": "Host observation",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "For the recorded 64 KiB warm CPU copy, p50/p95/p99 = 1272, 1312, 1322 ns. These numbers belong to the recorded machine and workload."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-bounded-stress",
    "number": "15",
    "topic": "VFY-15",
    "subject": "testing",
    "path": 5,
    "title": "Stress a stream without losing the accounting",
    "subtitle": "Load, queue policy, restart and soak limits",
    "tag": "Testing · Practical validation",
    "time": "25 min",
    "keywords": "VFY-15 Stress a stream without losing the accounting Load, queue policy, restart and soak limits",
    "file": "vfy_bounded_stress.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    constexpr int capacity=4;std::deque<int> q;int produced=0,served=0,dropped=0,peak=0;\n    for(int t=0;t<150;++t){++produced;\n        if(static_cast<int>(q.size())==capacity){q.pop_front();++dropped;}\n        q.push_back(t);peak=std::max(peak,static_cast<int>(q.size()));\n        if(t%2==0 && !(t>=40 && t<60)){q.pop_front();++served;}\n    }\n    int drained=static_cast<int>(q.size());q.clear();\n    std::cout<<\"produced \"<<produced<<\" served \"<<served<<\" dropped \"<<dropped<<\" drained \"<<drained<<\"\\npeak \"<<peak<<\" conserved \"<<(produced==served+dropped+drained)<<\" empty \"<<q.empty()<<\"\\n\";\n}\n",
    "quick": "<h3>One-minute recall</h3><p>Under a slow consumer, decide explicitly whether to block, drop or degrade. Count every input across service, intentional drops and final drain. A bounded queue alone does not prove bounded process memory.</p>",
    "understand": "<h3>Choose a bottleneck and a budget</h3><p>One producer enqueues each tick, one consumer normally serves every second tick. A capacity of four means excess work must go somewhere. Drop-oldest prioritizes freshness, drop-newest preserves already queued work, and blocking pushes back upstream. Blocking may move the backlog into a driver that can no longer return capture buffers. Decide based on the requirement.</p><h3>Inject a service interruption</h3><p>Pause service for ticks 40 through 59; resume, then drain at stop. The ledger is arrivals = served + dropped + drained + outstanding after stop. Reset ownership and epoch counters between starts. The companion repeats 16 deterministic cycles; a repeatable nonzero outstanding count would be a lifecycle defect. A reference counted frame retained downstream can still grow memory outside the queue.</p><h3>Stress, load and soak differ</h3><p>A load test measures a realistic service rate, stress crosses an operating bound, and soak holds a representative configuration for a declared duration. Sample RSS, allocation counts, file descriptors, buffer-pool occupancy, frame age, throttling and power. Warm caches or allocator high-water marks may explain an early rise; correlate repeated cycles with owned resources instead of labeling every RSS increase a leak.</p><h3>Make recovery observable</h3><p>Delay storage/network writes and verify source capture has a defined response. Test clock drift and repeated start/stop. On a bench use approved thermal/power instrumentation and record board, enclosure, power mode and ambient conditions. Stop at agreed thresholds; record whether performance recovers after load subsides. Logical ticks in this lab exercise an overload policy, not real thermal behavior or a long-duration endurance claim.</p>",
    "deep": "<h3>Choose a bottleneck and a budget</h3><p>One producer enqueues each tick, one consumer normally serves every second tick. A capacity of four means excess work must go somewhere. Drop-oldest prioritizes freshness, drop-newest preserves already queued work, and blocking pushes back upstream. Blocking may move the backlog into a driver that can no longer return capture buffers. Decide based on the requirement.</p><h3>Inject a service interruption</h3><p>Pause service for ticks 40 through 59; resume, then drain at stop. The ledger is arrivals = served + dropped + drained + outstanding after stop. Reset ownership and epoch counters between starts. The companion repeats 16 deterministic cycles; a repeatable nonzero outstanding count would be a lifecycle defect. A reference counted frame retained downstream can still grow memory outside the queue.</p><h3>Stress, load and soak differ</h3><p>A load test measures a realistic service rate, stress crosses an operating bound, and soak holds a representative configuration for a declared duration. Sample RSS, allocation counts, file descriptors, buffer-pool occupancy, frame age, throttling and power. Warm caches or allocator high-water marks may explain an early rise; correlate repeated cycles with owned resources instead of labeling every RSS increase a leak.</p><h3>Make recovery observable</h3><p>Delay storage/network writes and verify source capture has a defined response. Test clock drift and repeated start/stop. On a bench use approved thermal/power instrumentation and record board, enclosure, power mode and ambient conditions. Stop at agreed thresholds; record whether performance recovers after load subsides. Logical ticks in this lab exercise an overload policy, not real thermal behavior or a long-duration endurance claim.</p><h3>Balance the queue ledger</h3><p>Recorded [epoch, peak, drops, served, drained] on the first cycle: [0, 4, 81, 65, 4]. All sixteen simulated cycles agree.</p><h3>Repeat the experiment</h3><p>Change the stall interval or service period. Check conservation and terminal occupancy even if the number of drops changes.</p><p><a href=\"native/testing-closure/README.md\">Open host commands and evidence</a></p><h3>Predict before running</h3><p>Double queue capacity while keeping production faster than service. Does it fix the sustained deficit?</p><details><summary>Worked answer</summary><p>It delays the first drop and may increase frame age. It does not change the long-run service rate. Increase service capacity or explicitly choose what work the system may discard.</p></details>",
    "prerequisites": [
      "vfy-frame-age"
    ],
    "cards": [
      [
        "Why count drained separately?",
        "Orderly shutdown may release queued work without delivering it. Calling it processed would overstate useful throughput."
      ],
      [
        "Double queue capacity while keeping production faster than service. Does it fix the sustained deficit?",
        "It delays the first drop and may increase frame age. It does not change the long-run service rate. Increase service capacity or explicitly choose what work the system may discard."
      ],
      [
        "What does sixteen simulated restart cycles establish?",
        "Physical and OS resource observations require a different run."
      ]
    ],
    "quiz": {
      "q": "What does sixteen simulated restart cycles establish?",
      "options": [
        "The board stays cool for hours",
        "Every external resource is released",
        "The specified queue accounting repeats for that scenario"
      ],
      "answer": 2,
      "why": "Physical and OS resource observations require a different run."
    },
    "sources": [
      [
        "GStreamer queue limits",
        "https://gstreamer.freedesktop.org/documentation/coreelements/queue.html"
      ],
      [
        "Linux thermal framework",
        "https://docs.kernel.org/driver-api/thermal/sysfs-api.html"
      ]
    ],
    "scenarios": [
      {
        "id": "vfy-bounded-stress-trace",
        "title": "Reason through the supplied example",
        "file": "vfy_bounded_stress.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    constexpr int capacity=4;std::deque<int> q;int produced=0,served=0,dropped=0,peak=0;\n    for(int t=0;t<150;++t){++produced;\n        if(static_cast<int>(q.size())==capacity){q.pop_front();++dropped;}\n        q.push_back(t);peak=std::max(peak,static_cast<int>(q.size()));\n        if(t%2==0 && !(t>=40 && t<60)){q.pop_front();++served;}\n    }\n    int drained=static_cast<int>(q.size());q.clear();\n    std::cout<<\"produced \"<<produced<<\" served \"<<served<<\" dropped \"<<dropped<<\" drained \"<<drained<<\"\\npeak \"<<peak<<\" conserved \"<<(produced==served+dropped+drained)<<\" empty \"<<q.empty()<<\"\\n\";\n}\n",
        "standard": "c++17",
        "output": "produced 150 served 65 dropped 81 drained 4\npeak 4 conserved 1 empty 1\n",
        "note": "Explained trace for the original source. Run edited code for new observations.",
        "steps": [
          {
            "label": "Question",
            "detail": "Double queue capacity while keeping production faster than service. Does it fix the sustained deficit?"
          },
          {
            "label": "Prediction",
            "detail": "It delays the first drop and may increase frame age. It does not change the long-run service rate. Increase service capacity or explicitly choose what work the system may discard."
          },
          {
            "label": "Host observation",
            "detail": "Recorded [epoch, peak, drops, served, drained] on the first cycle: [0, 4, 81, 65, 4]. All sixteen simulated cycles agree."
          }
        ],
        "frames": [
          {
            "expression": "Question",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Double queue capacity while keeping production faster than service. Does it fix the sustained deficit?"
              }
            ]
          },
          {
            "expression": "Prediction",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "It delays the first drop and may increase frame age. It does not change the long-run service rate. Increase service capacity or explicitly choose what work the system may discard."
              }
            ]
          },
          {
            "expression": "Host observation",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Recorded [epoch, peak, drops, served, drained] on the first cycle: [0, 4, 81, 65, 4]. All sixteen simulated cycles agree."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-replay-boundaries",
    "number": "16",
    "topic": "VFY-16",
    "subject": "testing",
    "path": 5,
    "title": "Draw the boundary around the simulator",
    "subtitle": "MIL, SIL, PIL, HIL, VIL and scenario replay",
    "tag": "Testing · Practical validation",
    "time": "25 min",
    "keywords": "VFY-16 Draw the boundary around the simulator MIL, SIL, PIL, HIL, VIL and scenario replay",
    "file": "vfy_replay_boundaries.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    int last=-1,deadline=2;bool previous=false;\n    for(int tick=0;tick<8;++tick){\n        bool arrival=tick<=1 || tick>=5;if(arrival)last=tick;\n        bool healthy=last>=0 && tick-last<=deadline;\n        std::cout<<\"tick \"<<tick<<\" arrival \"<<arrival<<\" healthy \"<<healthy;\n        if(healthy!=previous){std::cout<<\" transition\";} previous=healthy;\n        std::cout<<\"\\n\";\n    }\n}\n",
    "quick": "<h3>One-minute recall</h3><p>Describe what is real, what supplies the inputs, who advances time and what you measure. The acronym alone cannot establish the fidelity of an experiment.</p>",
    "understand": "<h3>Five ways to run the same requirement</h3><p>MIL: run a model of the algorithm against a plant or sensor model. SIL: run the implemented software on a host against modeled inputs. PIL: execute the target code on the target processor with a defined stimulus/measurement setup. HIL: real controller hardware exchanges timed signals with a bench or real-time simulator. VIL: a vehicle participates with an explicitly described virtual environment. Teams use varying boundaries; draw yours before comparing evidence.</p><h3>A precise fault script</h3><p>A monitor receives arrivals on ticks 0 and 1, then 5,6,7. It is healthy while last-frame age ≤2 ticks. At tick 3 the age is exactly 2; at tick 4 it becomes stale; at tick 5 it recovers. Record commanded fault time and observed state separately. Replaying only visually plausible footage misses negative paths; include missing data, time jumps and invalid calibration revisions.</p><h3>Time is an input</h3><p>Stored sequences replayed as fast as possible verify logic but cannot establish real deadlines. Simulated time can pause or jump; real drivers may still use a monotonic wall clock. Give the monitor an explicit clock dependency and specify event ordering when arrival and timeout share a tick. The host companion injects arrivals first. Reversing that order can create a one-tick false alarm.</p><h3>Extend the setup deliberately</h3><p>For a ROS bag inspect topics, time source, QoS and missing messages. For CARLA or Isaac record simulator version, sensor configuration, scenario seed and ground-truth semantics. On HIL record actual bus latency, signal conditioning, ECU build and bench deadlines. The same software specification can travel between these levels; camera optics, scheduling and physical actuator response require evidence at the appropriate boundary.</p>",
    "deep": "<h3>Five ways to run the same requirement</h3><p>MIL: run a model of the algorithm against a plant or sensor model. SIL: run the implemented software on a host against modeled inputs. PIL: execute the target code on the target processor with a defined stimulus/measurement setup. HIL: real controller hardware exchanges timed signals with a bench or real-time simulator. VIL: a vehicle participates with an explicitly described virtual environment. Teams use varying boundaries; draw yours before comparing evidence.</p><h3>A precise fault script</h3><p>A monitor receives arrivals on ticks 0 and 1, then 5,6,7. It is healthy while last-frame age ≤2 ticks. At tick 3 the age is exactly 2; at tick 4 it becomes stale; at tick 5 it recovers. Record commanded fault time and observed state separately. Replaying only visually plausible footage misses negative paths; include missing data, time jumps and invalid calibration revisions.</p><h3>Time is an input</h3><p>Stored sequences replayed as fast as possible verify logic but cannot establish real deadlines. Simulated time can pause or jump; real drivers may still use a monotonic wall clock. Give the monitor an explicit clock dependency and specify event ordering when arrival and timeout share a tick. The host companion injects arrivals first. Reversing that order can create a one-tick false alarm.</p><h3>Extend the setup deliberately</h3><p>For a ROS bag inspect topics, time source, QoS and missing messages. For CARLA or Isaac record simulator version, sensor configuration, scenario seed and ground-truth semantics. On HIL record actual bus latency, signal conditioning, ECU build and bench deadlines. The same software specification can travel between these levels; camera optics, scheduling and physical actuator response require evidence at the appropriate boundary.</p><h3>Inspect recovery tick</h3><p>A host monitor processes the scheduled fault trace. Only tick 4 is stale; tick 5 recovers. Replaying the same ordered events returns the same states.</p><h3>Repeat the experiment</h3><p>Move one arrival by a tick and compare transitions with the hand-derived deadline; record clock and tie-breaking rules.</p><p><a href=\"native/testing-closure/README.md\">Open host commands and evidence</a></p><h3>Predict before running</h3><p>Delay the tick-5 arrival until tick 6 with deadline 2. On which ticks should the monitor be stale?</p><details><summary>Worked answer</summary><p>Ticks 4 and 5. Tick 3 is still valid because equality is accepted. Arrival at tick 6 is processed before the timeout decision and restores health.</p></details>",
    "prerequisites": [
      "vfy-bounded-stress"
    ],
    "cards": [
      [
        "Can SIL prove target deadlines?",
        "No. It can verify timing logic against an injected clock; target execution and real I/O latency need their own setup."
      ],
      [
        "Delay the tick-5 arrival until tick 6 with deadline 2. On which ticks should the monitor be stale?",
        "Ticks 4 and 5. Tick 3 is still valid because equality is accepted. Arrival at tick 6 is processed before the timeout decision and restores health."
      ],
      [
        "Which item makes this failure replayable?",
        "The trace and event semantics define the experiment."
      ]
    ],
    "quiz": {
      "q": "Which item makes this failure replayable?",
      "options": [
        "Timestamped events, clock policy and expected state transitions",
        "Only a screenshot of the driver display",
        "Only the name HIL"
      ],
      "answer": 0,
      "why": "The trace and event semantics define the experiment."
    },
    "sources": [
      [
        "ROS 2 recording and playback",
        "https://docs.ros.org/en/rolling/Tutorials/Beginner-CLI-Tools/Recording-And-Playing-Back-Data/Recording-And-Playing-Back-Data.html"
      ],
      [
        "CARLA synchronous mode",
        "https://carla.readthedocs.io/en/latest/adv_synchrony_timestep/"
      ]
    ],
    "scenarios": [
      {
        "id": "vfy-replay-boundaries-trace",
        "title": "Reason through the supplied example",
        "file": "vfy_replay_boundaries.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    int last=-1,deadline=2;bool previous=false;\n    for(int tick=0;tick<8;++tick){\n        bool arrival=tick<=1 || tick>=5;if(arrival)last=tick;\n        bool healthy=last>=0 && tick-last<=deadline;\n        std::cout<<\"tick \"<<tick<<\" arrival \"<<arrival<<\" healthy \"<<healthy;\n        if(healthy!=previous){std::cout<<\" transition\";} previous=healthy;\n        std::cout<<\"\\n\";\n    }\n}\n",
        "standard": "c++17",
        "output": "tick 0 arrival 1 healthy 1 transition\ntick 1 arrival 1 healthy 1\ntick 2 arrival 0 healthy 1\ntick 3 arrival 0 healthy 1\ntick 4 arrival 0 healthy 0 transition\ntick 5 arrival 1 healthy 1 transition\ntick 6 arrival 1 healthy 1\ntick 7 arrival 1 healthy 1\n",
        "note": "Explained trace for the original source. Run edited code for new observations.",
        "steps": [
          {
            "label": "Question",
            "detail": "Delay the tick-5 arrival until tick 6 with deadline 2. On which ticks should the monitor be stale?"
          },
          {
            "label": "Prediction",
            "detail": "Ticks 4 and 5. Tick 3 is still valid because equality is accepted. Arrival at tick 6 is processed before the timeout decision and restores health."
          },
          {
            "label": "Host observation",
            "detail": "A host monitor processes the scheduled fault trace. Only tick 4 is stale; tick 5 recovers. Replaying the same ordered events returns the same states."
          }
        ],
        "frames": [
          {
            "expression": "Question",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Delay the tick-5 arrival until tick 6 with deadline 2. On which ticks should the monitor be stale?"
              }
            ]
          },
          {
            "expression": "Prediction",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Ticks 4 and 5. Tick 3 is still valid because equality is accepted. Arrival at tick 6 is processed before the timeout decision and restores health."
              }
            ]
          },
          {
            "expression": "Host observation",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "A host monitor processes the scheduled fault trace. Only tick 4 is stale; tick 5 recovers. Replaying the same ordered events returns the same states."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-safety-evidence",
    "number": "17",
    "topic": "VFY-17",
    "subject": "testing",
    "path": 5,
    "title": "Separate a fault from a performance limit",
    "subtitle": "FMEA, fault trees, diagnostic coverage and independent review",
    "tag": "Testing · Practical validation",
    "time": "25 min",
    "keywords": "VFY-17 Separate a fault from a performance limit FMEA, fault trees, diagnostic coverage and independent review",
    "file": "vfy_safety_evidence.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    for(bool stale:{false,true})for(bool monitor_available:{false,true}){\n        bool stale_used=stale && !monitor_available;\n        std::cout<<\"stale \"<<stale<<\" monitor \"<<monitor_available<<\" stale used \"<<stale_used<<\"\\n\";\n    }\n    // Illustrative failure-mode exposures with equal weight only. Units are counts.\n    int injected=20,detected=18;std::cout<<\"observed detection fraction \"<<detected<<\"/\"<<injected<<\"\\n\";\n    std::cout<<\"A fresh frame can still be obscured by glare.\\n\";\n}\n",
    "quick": "<h3>One-minute recall</h3><p>A fresh frame can still be uninformative. Trace malfunctions and limitations of intended functionality separately, and state exactly what each test supports.</p>",
    "understand": "<h3>Two routes to a missed detection</h3><p>A capture driver can repeat an old frame after a fault. A healthy camera can also produce a fresh, correctly encoded frame in which glare obscures a pedestrian. The first suggests malfunction analysis. The second illustrates a performance insufficiency in an intended operating condition, relevant to SOTIF. These are different causal explanations for a similar symptom. Do not assign product safety classifications from this example.</p><h3>Work from cause, then from consequence</h3><p>A small FMEA row: failure mode = stale buffer reused; local effect = repeated scene; system effect = obsolete perception input; detection = age and sequence monitor; residual issue = timestamps restamped on dequeue. A fault tree works backward: in our simplified branch, stale output reaches the consumer if stale input exists AND the monitor fails to reject it. The tree omits common causes and many other branches. AND gates are logic, not an assumption of statistical independence.</p><h3>What a detection fraction means</h3><p>If 18 of 20 injected cases trigger the monitor, say exactly that. Equal-weight synthetic injections are not a field failure distribution. Safety analyses can require failure-rate weighting, defined fault classes, detection latency, fault reaction time and evidence about untested modes. A stuck image with advancing sequence and timestamps is a useful counterexample to an overbroad monitor claim.</p><h3>Process and tool confidence</h3><p>Trace a safety claim to requirement, design, method, configuration and result, then ask a sufficiently independent reviewer to challenge assumptions and coverage. Tool qualification depends on intended use, potential tool errors, their detection, applicable process and evidence; purchasing a tool or enabling a MISRA checker does not qualify a project. The exercise truth table is educational. It supplies no certification, independent assessment, diagnostic coverage figure for a product or release authorization.</p>",
    "deep": "<h3>Two routes to a missed detection</h3><p>A capture driver can repeat an old frame after a fault. A healthy camera can also produce a fresh, correctly encoded frame in which glare obscures a pedestrian. The first suggests malfunction analysis. The second illustrates a performance insufficiency in an intended operating condition, relevant to SOTIF. These are different causal explanations for a similar symptom. Do not assign product safety classifications from this example.</p><h3>Work from cause, then from consequence</h3><p>A small FMEA row: failure mode = stale buffer reused; local effect = repeated scene; system effect = obsolete perception input; detection = age and sequence monitor; residual issue = timestamps restamped on dequeue. A fault tree works backward: in our simplified branch, stale output reaches the consumer if stale input exists AND the monitor fails to reject it. The tree omits common causes and many other branches. AND gates are logic, not an assumption of statistical independence.</p><h3>What a detection fraction means</h3><p>If 18 of 20 injected cases trigger the monitor, say exactly that. Equal-weight synthetic injections are not a field failure distribution. Safety analyses can require failure-rate weighting, defined fault classes, detection latency, fault reaction time and evidence about untested modes. A stuck image with advancing sequence and timestamps is a useful counterexample to an overbroad monitor claim.</p><h3>Process and tool confidence</h3><p>Trace a safety claim to requirement, design, method, configuration and result, then ask a sufficiently independent reviewer to challenge assumptions and coverage. Tool qualification depends on intended use, potential tool errors, their detection, applicable process and evidence; purchasing a tool or enabling a MISRA checker does not qualify a project. The exercise truth table is educational. It supplies no certification, independent assessment, diagnostic coverage figure for a product or release authorization.</p><h3>Review a bounded safety argument</h3><p>The enumerated stale-use branch is true only for stale input with an unavailable monitor. The glare counterexample lies outside the freshness branch. Independent review and certification have not been performed.</p><h3>Repeat the experiment</h3><p>Introduce a fresh timestamp on repeated image content. Add the missing causal path and name what evidence another reviewer should challenge.</p><p><a href=\"native/testing-closure/README.md\">Open host commands and evidence</a></p><h3>Predict before running</h3><p>Both a timestamp monitor and synchronizer trust the same faulty clock. Can you multiply their individual miss probabilities to estimate system risk?</p><details><summary>Worked answer</summary><p>Not without a justified independence model. A common clock fault may defeat both. Record the shared dependency and propose independent evidence or another detector that sees the failure.</p></details>",
    "prerequisites": [
      "vfy-replay-boundaries"
    ],
    "cards": [
      [
        "What is the residual risk in a freshness-only check?",
        "A wrong or repeated image can carry a fresh timestamp; adequate perception can also fail under glare with no hardware fault."
      ],
      [
        "Both a timestamp monitor and synchronizer trust the same faulty clock. Can you multiply their individual miss probabilities to estimate system risk?",
        "Not without a justified independence model. A common clock fault may defeat both. Record the shared dependency and propose independent evidence or another detector that sees the failure."
      ],
      [
        "What does 18/20 prove here?",
        "The denominator and fault distribution bound the claim."
      ]
    ],
    "quiz": {
      "q": "What does 18/20 prove here?",
      "options": [
        "An ASIL classification",
        "The observed fraction for the declared injected cases",
        "A certified 90% diagnostic coverage value"
      ],
      "answer": 1,
      "why": "The denominator and fault distribution bound the claim."
    },
    "sources": [
      [
        "ISO 21448 overview",
        "https://www.iso.org/standard/77490.html"
      ],
      [
        "NASA IV&V",
        "https://www.nasa.gov/ivv/"
      ]
    ],
    "scenarios": [
      {
        "id": "vfy-safety-evidence-trace",
        "title": "Reason through the supplied example",
        "file": "vfy_safety_evidence.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    for(bool stale:{false,true})for(bool monitor_available:{false,true}){\n        bool stale_used=stale && !monitor_available;\n        std::cout<<\"stale \"<<stale<<\" monitor \"<<monitor_available<<\" stale used \"<<stale_used<<\"\\n\";\n    }\n    // Illustrative failure-mode exposures with equal weight only. Units are counts.\n    int injected=20,detected=18;std::cout<<\"observed detection fraction \"<<detected<<\"/\"<<injected<<\"\\n\";\n    std::cout<<\"A fresh frame can still be obscured by glare.\\n\";\n}\n",
        "standard": "c++17",
        "output": "stale 0 monitor 0 stale used 0\nstale 0 monitor 1 stale used 0\nstale 1 monitor 0 stale used 1\nstale 1 monitor 1 stale used 0\nobserved detection fraction 18/20\nA fresh frame can still be obscured by glare.\n",
        "note": "Explained trace for the original source. Run edited code for new observations.",
        "steps": [
          {
            "label": "Question",
            "detail": "Both a timestamp monitor and synchronizer trust the same faulty clock. Can you multiply their individual miss probabilities to estimate system risk?"
          },
          {
            "label": "Prediction",
            "detail": "Not without a justified independence model. A common clock fault may defeat both. Record the shared dependency and propose independent evidence or another detector that sees the failure."
          },
          {
            "label": "Host observation",
            "detail": "The enumerated stale-use branch is true only for stale input with an unavailable monitor. The glare counterexample lies outside the freshness branch. Independent review and certification have not been performed."
          }
        ],
        "frames": [
          {
            "expression": "Question",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Both a timestamp monitor and synchronizer trust the same faulty clock. Can you multiply their individual miss probabilities to estimate system risk?"
              }
            ]
          },
          {
            "expression": "Prediction",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Not without a justified independence model. A common clock fault may defeat both. Record the shared dependency and propose independent evidence or another detector that sees the failure."
              }
            ]
          },
          {
            "expression": "Host observation",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "The enumerated stale-use branch is true only for stale input with an unavailable monitor. The glare counterexample lies outside the freshness branch. Independent review and certification have not been performed."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-paired-statistics",
    "number": "18",
    "topic": "VFY-18",
    "subject": "testing",
    "path": 5,
    "title": "Decide whether a speedup survives noise",
    "subtitle": "Paired trials, effect size, bootstrap and multiplicity",
    "tag": "Testing · Practical validation",
    "time": "25 min",
    "keywords": "VFY-18 Decide whether a speedup survives noise Paired trials, effect size, bootstrap and multiplicity",
    "file": "vfy_paired_statistics.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    // One pair per independent drive; positive A-B favors B.\n    std::array<double,6> a{17,24,20,30,18,25},b{16,22,19,28,19,23};std::vector<double>d;\n    for(std::size_t i=0;i<a.size();++i)d.push_back(a[i]-b[i]);\n    double m=std::accumulate(d.begin(),d.end(),0.)/d.size(),ss=0;\n    for(auto x:d)ss+=(x-m)*(x-m);\n    std::cout<<std::fixed<<std::setprecision(3)<<\"mean saving \"<<m<<\" ms\\nsample SD \"<<std::sqrt(ss/(d.size()-1))<<\" ms\\n\";\n    std::cout<<\"drives slower under B=\"<<std::count_if(d.begin(),d.end(),[](double x){return x<0;})<<\"\\n\";\n}\n",
    "quick": "<h3>One-minute recall</h3><p>Measure A and B on comparable independent units. Report the difference in useful units and how uncertain it is. Thousands of frames from one drive do not become thousands of independent drives.</p>",
    "understand": "<h3>Build the pair before doing arithmetic</h3><p>Run both implementations on the same scene load. Record order, power mode, warm-up and workload; randomize or counterbalance order to reduce thermal drift. For each drive define saving = latency A − latency B in ms. A positive value favors B. Do not mix units, differencing conventions, dropped-frame policies or unrelated scenes. A better mean with worse tail latency may still violate the actual requirement.</p><h3>Compute an effect you can inspect</h3><p>The six paired savings are 1,2,1,2,−1,2 ms. Their mean is 7/6 ms, and one drive regresses. A mean alone hides that exception. Inspect the distribution, medians, absolute versus percentage changes and operationally meaningful margins. With six drives, even a narrow interval from many frames could substantially understate between-drive uncertainty.</p><h3>Bootstrap the unit of independence</h3><p>Sample six whole paired drives with replacement, compute a mean saving, repeat, then read the 2.5th and 97.5th percentiles. The host exercise retains the six pairs, 4,000 replicates policy, seed and percentile convention. Do not resample A and B independently or treat adjacent frames as IID. Few groups, nonrepresentative drives and autocorrelation limit inference; bootstrap does not repair confounding or dataset leakage.</p><h3>A small p-value is not an effect size</h3><p>A paired t-test models the differences and requires defensible independence and distributional assumptions for its inference. Confidence intervals are not guarantees for any single future drive. If you try 20 optimizations and report only the best, selection itself inflates apparent gains. Predeclare the important comparisons, account for multiple testing where appropriate, and verify the selected candidate on fresh workloads.</p>",
    "deep": "<h3>Build the pair before doing arithmetic</h3><p>Run both implementations on the same scene load. Record order, power mode, warm-up and workload; randomize or counterbalance order to reduce thermal drift. For each drive define saving = latency A − latency B in ms. A positive value favors B. Do not mix units, differencing conventions, dropped-frame policies or unrelated scenes. A better mean with worse tail latency may still violate the actual requirement.</p><h3>Compute an effect you can inspect</h3><p>The six paired savings are 1,2,1,2,−1,2 ms. Their mean is 7/6 ms, and one drive regresses. A mean alone hides that exception. Inspect the distribution, medians, absolute versus percentage changes and operationally meaningful margins. With six drives, even a narrow interval from many frames could substantially understate between-drive uncertainty.</p><h3>Bootstrap the unit of independence</h3><p>Sample six whole paired drives with replacement, compute a mean saving, repeat, then read the 2.5th and 97.5th percentiles. The host exercise retains the six pairs, 4,000 replicates policy, seed and percentile convention. Do not resample A and B independently or treat adjacent frames as IID. Few groups, nonrepresentative drives and autocorrelation limit inference; bootstrap does not repair confounding or dataset leakage.</p><h3>A small p-value is not an effect size</h3><p>A paired t-test models the differences and requires defensible independence and distributional assumptions for its inference. Confidence intervals are not guarantees for any single future drive. If you try 20 optimizations and report only the best, selection itself inflates apparent gains. Predeclare the important comparisons, account for multiple testing where appropriate, and verify the selected candidate on fresh workloads.</p><h3>Inspect the paired resample</h3><p>Six synthetic drives yield a mean saving of 1.167 ms and a seeded percentile bootstrap interval of [0.16666666666666666, 1.8333333333333333] ms.</p><h3>Repeat the experiment</h3><p>Keep each drive pair intact during resampling. Check whether the interval and a practical improvement margin support the same decision.</p><p><a href=\"native/testing-closure/README.md\">Open host commands and evidence</a></p><h3>Predict before running</h3><p>Suppose one regression of −1 ms becomes −7 ms. Without rerunning, what happens to the average saving?</p><details><summary>Worked answer</summary><p>The sum falls from 7 to 1 ms. Across six drives mean saving falls from 1.167 to 0.167 ms. Compare that with the practical target and between-drive variability before claiming improvement.</p></details>",
    "prerequisites": [
      "vfy-safety-evidence"
    ],
    "cards": [
      [
        "Why preserve pairing in resampling?",
        "Each A/B pair shares a workload. Breaking the pair changes the quantity and the uncertainty model."
      ],
      [
        "Suppose one regression of −1 ms becomes −7 ms. Without rerunning, what happens to the average saving?",
        "The sum falls from 7 to 1 ms. Across six drives mean saving falls from 1.167 to 0.167 ms. Compare that with the practical target and between-drive variability before claiming improvement."
      ],
      [
        "What is the independent resampling unit in this fixture?",
        "The experiment is grouped by drive and compares A and B within each group."
      ]
    ],
    "quiz": {
      "q": "What is the independent resampling unit in this fixture?",
      "options": [
        "Each pixel",
        "Each adjacent frame regardless of drive",
        "A paired drive"
      ],
      "answer": 2,
      "why": "The experiment is grouped by drive and compares A and B within each group."
    },
    "sources": [
      [
        "SciPy bootstrap",
        "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html"
      ],
      [
        "NIST engineering statistics handbook",
        "https://www.itl.nist.gov/div898/handbook/"
      ]
    ],
    "scenarios": [
      {
        "id": "vfy-paired-statistics-trace",
        "title": "Reason through the supplied example",
        "file": "vfy_paired_statistics.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    // One pair per independent drive; positive A-B favors B.\n    std::array<double,6> a{17,24,20,30,18,25},b{16,22,19,28,19,23};std::vector<double>d;\n    for(std::size_t i=0;i<a.size();++i)d.push_back(a[i]-b[i]);\n    double m=std::accumulate(d.begin(),d.end(),0.)/d.size(),ss=0;\n    for(auto x:d)ss+=(x-m)*(x-m);\n    std::cout<<std::fixed<<std::setprecision(3)<<\"mean saving \"<<m<<\" ms\\nsample SD \"<<std::sqrt(ss/(d.size()-1))<<\" ms\\n\";\n    std::cout<<\"drives slower under B=\"<<std::count_if(d.begin(),d.end(),[](double x){return x<0;})<<\"\\n\";\n}\n",
        "standard": "c++17",
        "output": "mean saving 1.167 ms\nsample SD 1.169 ms\ndrives slower under B=1\n",
        "note": "Explained trace for the original source. Run edited code for new observations.",
        "steps": [
          {
            "label": "Question",
            "detail": "Suppose one regression of −1 ms becomes −7 ms. Without rerunning, what happens to the average saving?"
          },
          {
            "label": "Prediction",
            "detail": "The sum falls from 7 to 1 ms. Across six drives mean saving falls from 1.167 to 0.167 ms. Compare that with the practical target and between-drive variability before claiming improvement."
          },
          {
            "label": "Host observation",
            "detail": "Six synthetic drives yield a mean saving of 1.167 ms and a seeded percentile bootstrap interval of [0.16666666666666666, 1.8333333333333333] ms."
          }
        ],
        "frames": [
          {
            "expression": "Question",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Suppose one regression of −1 ms becomes −7 ms. Without rerunning, what happens to the average saving?"
              }
            ]
          },
          {
            "expression": "Prediction",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "The sum falls from 7 to 1 ms. Across six drives mean saving falls from 1.167 to 0.167 ms. Compare that with the practical target and between-drive variability before claiming improvement."
              }
            ]
          },
          {
            "expression": "Host observation",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Six synthetic drives yield a mean saving of 1.167 ms and a seeded percentile bootstrap interval of [0.16666666666666666, 1.8333333333333333] ms."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-workbench-truth",
    "number": "19",
    "topic": "VFY-19",
    "subject": "testing",
    "path": 5,
    "title": "Make a learning lab tell the truth",
    "subtitle": "Source integrity, cancellation, recovery and navigation",
    "tag": "Testing · Practical validation",
    "time": "25 min",
    "keywords": "VFY-19 Make a learning lab tell the truth Source integrity, cancellation, recovery and navigation",
    "file": "vfy_workbench_truth.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    unsigned generation=0;std::string view=\"Not run\";\n    auto start=[&](){view=\"Running\";return ++generation;};\n    auto finish=[&](unsigned ticket,const std::string& output){if(ticket==generation)view=output;};\n    auto old=start();++generation;view=\"Stopped\";auto current=start();\n    finish(old,\"old output\");std::cout<<\"after late A: \"<<view<<\"\\n\";\n    finish(current,\"42\");std::cout<<\"after current B: \"<<view<<\"\\n\";\n    ++generation;view=\"Original source restored\";finish(current,\"obsolete\");\n    std::cout<<\"after reset: \"<<view<<\"\\n\";\n}\n",
    "quick": "<h3>One-minute recall</h3><p>Output belongs to a specific source, input, language standard and run. Stop, Reset, late callbacks and storage failure are correctness cases, just like a wrong numeric result.</p>",
    "understand": "<h3>The ticket on the print job</h3><p>A print queue labels each job. If result A arrives after the user starts B, the UI must not place A under B. Give each run a generation number. Stop, Reset or navigation invalidates the current generation; a late callback must compare its token before updating the screen. Termination controls resource use, while the token guards UI ownership even if a callback is already queued.</p><h3>Check behavior, not button presence</h3><p>Edit source to print a distinctive value and compile. Stop an in-flight run; the controls should return to an idle state and obsolete output should not overwrite the stopped view. Reset should restore the exact lesson source and clear its previous result. Compare the downloadable example to the editor default and explained scenario. A fixed visual trace is a study aid, not evidence that arbitrary edits were executed.</p><h3>Study without a working storage backend</h3><p>Reject writes deliberately in a throwaway browser context. After editing, the current session should remain usable, display a persistence warning and offer export. Reopen with working storage to distinguish temporary from persisted state. Never clear a learner’s real notes to test this. A successful save on one browser does not establish cross-device synchronization.</p><h3>What to check on the interface</h3><p>Walk subject → topic → lesson with keyboard, check visible focus, names, theme changes and bounded text at increased zoom. For offline asset integrity inventory relative script, worker/compiler and media paths; check source hashes and design a cold-cache test separately. A locally served page in Chromium is not direct-file or offline evidence. The focused browser exercise uses a temporary profile and loopback HTTP; a full release, accessibility or cross-device audit remains separate.</p>",
    "deep": "<h3>The ticket on the print job</h3><p>A print queue labels each job. If result A arrives after the user starts B, the UI must not place A under B. Give each run a generation number. Stop, Reset or navigation invalidates the current generation; a late callback must compare its token before updating the screen. Termination controls resource use, while the token guards UI ownership even if a callback is already queued.</p><h3>Check behavior, not button presence</h3><p>Edit source to print a distinctive value and compile. Stop an in-flight run; the controls should return to an idle state and obsolete output should not overwrite the stopped view. Reset should restore the exact lesson source and clear its previous result. Compare the downloadable example to the editor default and explained scenario. A fixed visual trace is a study aid, not evidence that arbitrary edits were executed.</p><h3>Study without a working storage backend</h3><p>Reject writes deliberately in a throwaway browser context. After editing, the current session should remain usable, display a persistence warning and offer export. Reopen with working storage to distinguish temporary from persisted state. Never clear a learner’s real notes to test this. A successful save on one browser does not establish cross-device synchronization.</p><h3>What to check on the interface</h3><p>Walk subject → topic → lesson with keyboard, check visible focus, names, theme changes and bounded text at increased zoom. For offline asset integrity inventory relative script, worker/compiler and media paths; check source hashes and design a cold-cache test separately. A locally served page in Chromium is not direct-file or offline evidence. The focused browser exercise uses a temporary profile and loopback HTTP; a full release, accessibility or cross-device audit remains separate.</p><h3>Try Stop, Reset and an unavailable store</h3><p>Use a disposable browser context for storage failures and a real compiler run with a distinctive changed output. The companion includes a focused browser exercise and records the checks that actually passed.</p><h3>Repeat the experiment</h3><p>Compare exact editor source after Reset; test a late run token separately from real worker termination. Broad offline and release validation remain separate.</p><p><a href=\"native/testing-closure/README.md\">Open host commands and evidence</a></p><h3>Predict before running</h3><p>Run A, stop, start B, then deliver A’s callback last. Which output should appear while B is running and after B finishes?</p><details><summary>Worked answer</summary><p>While B runs the status stays attached to B. Only B’s result may replace it. After Reset no previous output can reappear, even if a delayed callback arrives.</p></details>",
    "prerequisites": [
      "vfy-paired-statistics"
    ],
    "cards": [
      [
        "Why does a VM route check not replace a browser check?",
        "It can verify template wiring but cannot observe actual focus, rendering, browser storage or real worker behavior."
      ],
      [
        "Run A, stop, start B, then deliver A’s callback last. Which output should appear while B is running and after B finishes?",
        "While B runs the status stays attached to B. Only B’s result may replace it. After Reset no previous output can reappear, even if a delayed callback arrives."
      ],
      [
        "Which result may replace the active workbench output?",
        "Run identity, not callback arrival order, determines ownership."
      ]
    ],
    "quiz": {
      "q": "Which result may replace the active workbench output?",
      "options": [
        "A result carrying the current run generation",
        "The last callback by arrival time",
        "The last precomputed example trace"
      ],
      "answer": 0,
      "why": "Run identity, not callback arrival order, determines ownership."
    },
    "sources": [
      [
        "MDN Worker termination",
        "https://developer.mozilla.org/en-US/docs/Web/API/Worker/terminate"
      ],
      [
        "W3C WCAG 2.2",
        "https://www.w3.org/TR/WCAG22/"
      ]
    ],
    "scenarios": [
      {
        "id": "vfy-workbench-truth-trace",
        "title": "Reason through the supplied example",
        "file": "vfy_workbench_truth.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    unsigned generation=0;std::string view=\"Not run\";\n    auto start=[&](){view=\"Running\";return ++generation;};\n    auto finish=[&](unsigned ticket,const std::string& output){if(ticket==generation)view=output;};\n    auto old=start();++generation;view=\"Stopped\";auto current=start();\n    finish(old,\"old output\");std::cout<<\"after late A: \"<<view<<\"\\n\";\n    finish(current,\"42\");std::cout<<\"after current B: \"<<view<<\"\\n\";\n    ++generation;view=\"Original source restored\";finish(current,\"obsolete\");\n    std::cout<<\"after reset: \"<<view<<\"\\n\";\n}\n",
        "standard": "c++17",
        "output": "after late A: Running\nafter current B: 42\nafter reset: Original source restored\n",
        "note": "Explained trace for the original source. Run edited code for new observations.",
        "steps": [
          {
            "label": "Question",
            "detail": "Run A, stop, start B, then deliver A’s callback last. Which output should appear while B is running and after B finishes?"
          },
          {
            "label": "Prediction",
            "detail": "While B runs the status stays attached to B. Only B’s result may replace it. After Reset no previous output can reappear, even if a delayed callback arrives."
          },
          {
            "label": "Host observation",
            "detail": "Use a disposable browser context for storage failures and a real compiler run with a distinctive changed output. The companion includes a focused browser exercise and records the checks that actually passed."
          }
        ],
        "frames": [
          {
            "expression": "Question",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Run A, stop, start B, then deliver A’s callback last. Which output should appear while B is running and after B finishes?"
              }
            ]
          },
          {
            "expression": "Prediction",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "While B runs the status stays attached to B. Only B’s result may replace it. After Reset no previous output can reappear, even if a delayed callback arrives."
              }
            ]
          },
          {
            "expression": "Host observation",
            "objects": [
              {
                "name": "Reasoning",
                "detail": "Use a disposable browser context for storage failures and a real compiler run with a distinctive changed output. The companion includes a focused browser exercise and records the checks that actually passed."
              }
            ]
          }
        ]
      }
    ]
  }
]);
