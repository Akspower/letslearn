window.STUDIO_DATA.lessons.push(...[
  {
    "id": "runtime-parity",
    "number": "99",
    "path": 3,
    "subject": "ai",
    "topic": "AI-33",
    "title": "Export is a translation that must preserve meaning.",
    "subtitle": "Real ONNX execution, dynamic batches, intermediate checks and failure cases.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-33 runtime-parity Export is a translation that must preserve meaning. Real ONNX execution, dynamic batches, intermediate checks and failure cases.",
    "file": "runtime_parity.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::vector<int>nchw(24);std::iota(nchw.begin(),nchw.end(),0);std::vector<int>nhwc(24),back(24);for(int c=0;c<2;c++)for(int h=0;h<3;h++)for(int w=0;w<4;w++){nhwc[(h*4+w)*2+c]=nchw[(c*3+h)*4+w];back[(c*3+h)*4+w]=nhwc[(h*4+w)*2+c];}std::cout<<\"roundtrip \"<<(back==nchw)<<\"\\nreshape_equal \"<<(nhwc==nchw)<<\"\\nNHWC_pixel0 \"<<nhwc[0]<<' '<<nhwc[1]<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Export success is not inference parity. Pin exporter, opset, shape contract, preprocessing and runtime provider. Compare intermediate tensors and final task decisions; reject unsupported contracts visibly.</p>",
    "understand": "<h3>Analogy: translate the recipe, then cook it</h3><p>A translated recipe may preserve the ingredient names while changing units or the order of operations. An exported graph can similarly have valid syntax but wrong preprocessing or behavior. The analogy stops at numerical precision: floating-point operations can differ slightly even when the intended computation agrees.</p><h3>An actual trained model and export</h3><p>The native fixture trains a 64→32→10 MLP on normalized handwritten digits using a fixed stratified train/test split. It exports evaluation-mode logits and the hidden activation, checks the ONNX graph, infers shapes and executes it in ONNX Runtime CPU. This example deliberately selects the legacy PyTorch exporter with dynamo=False and opset 17 for a reproducible path; it is not a recommendation to depend forever on that exporter. A modern exporter migration requires its own parity review.</p><h3>What dynamic shape means here</h3><p>The batch axis is symbolic; the feature dimension remains exactly 64. Batches of 1,7,64 execute and are compared against PyTorch. An input with 65 features is rejected. Dynamic does not mean every rank or dimension is supported. A TensorRT optimization profile or another accelerator shape policy is a separate backend contract. Record minimum, typical and maximum input shapes, including zero or singleton cases if they are actually supported.</p><h3>Intermediate values locate divergence</h3><p>Compare hidden activations as well as final logits using explicit absolute and relative tolerances. If the first layer already differs, inspect input ordering, normalization, dtype and weights before blaming postprocessing. If hidden tensors agree but final classes change near a tie, inspect accumulation, precision and decision sensitivity. The lab also compares optimized and unoptimized ORT execution. Small numerical differences must be assessed in task terms rather than forcing bitwise equality across every backend.</p><h3>Layout and transformations</h3><p>NCHW→NHWC requires transposing axes; reshaping memory to the desired dimensions usually scrambles semantics. The native fixture verifies a round trip and rejects reshape equivalence. Constant folding replaces computations whose inputs are known; fusion combines compatible operations; shape inference propagates constraints but does not prove runtime correctness. Training-mode dropout or BatchNorm can change the exported function, so set and verify mode before tracing or graph capture.</p><h3>Providers, partitioning and missing operations</h3><p>A graph may be partitioned across execution providers, introducing copies and synchronization. A successful load does not prove all operations ran on the intended accelerator. The current lab explicitly selects CPU and creates an unknown custom operator to verify visible rejection. It does not simulate an accelerator fallback measurement. For a real deployment, inspect provider assignment, supported operators, plugin versions, graph partitions and intermediate transfers using that backend’s diagnostics.</p><h3>Package the complete inference contract</h3><p>Keep model revision, weights, exporter version, opset, input/output names, shape limits, color order, scaling, resize coordinates and postprocessing together. A valid model can still be wrong when RGB/BGR or units differ. Retain small golden inputs and outputs, compare empty and edge cases, and run a representative held-out task evaluation after every conversion. Export parity is necessary but does not establish robustness, safety or performance on Jetson, Qualcomm or Renesas.</p>",
    "deep": "<h3>Analogy: translate the recipe, then cook it</h3><p>A translated recipe may preserve the ingredient names while changing units or the order of operations. An exported graph can similarly have valid syntax but wrong preprocessing or behavior. The analogy stops at numerical precision: floating-point operations can differ slightly even when the intended computation agrees.</p><h3>An actual trained model and export</h3><p>The native fixture trains a 64→32→10 MLP on normalized handwritten digits using a fixed stratified train/test split. It exports evaluation-mode logits and the hidden activation, checks the ONNX graph, infers shapes and executes it in ONNX Runtime CPU. This example deliberately selects the legacy PyTorch exporter with dynamo=False and opset 17 for a reproducible path; it is not a recommendation to depend forever on that exporter. A modern exporter migration requires its own parity review.</p><h3>What dynamic shape means here</h3><p>The batch axis is symbolic; the feature dimension remains exactly 64. Batches of 1,7,64 execute and are compared against PyTorch. An input with 65 features is rejected. Dynamic does not mean every rank or dimension is supported. A TensorRT optimization profile or another accelerator shape policy is a separate backend contract. Record minimum, typical and maximum input shapes, including zero or singleton cases if they are actually supported.</p><h3>Intermediate values locate divergence</h3><p>Compare hidden activations as well as final logits using explicit absolute and relative tolerances. If the first layer already differs, inspect input ordering, normalization, dtype and weights before blaming postprocessing. If hidden tensors agree but final classes change near a tie, inspect accumulation, precision and decision sensitivity. The lab also compares optimized and unoptimized ORT execution. Small numerical differences must be assessed in task terms rather than forcing bitwise equality across every backend.</p><h3>Layout and transformations</h3><p>NCHW→NHWC requires transposing axes; reshaping memory to the desired dimensions usually scrambles semantics. The native fixture verifies a round trip and rejects reshape equivalence. Constant folding replaces computations whose inputs are known; fusion combines compatible operations; shape inference propagates constraints but does not prove runtime correctness. Training-mode dropout or BatchNorm can change the exported function, so set and verify mode before tracing or graph capture.</p><h3>Providers, partitioning and missing operations</h3><p>A graph may be partitioned across execution providers, introducing copies and synchronization. A successful load does not prove all operations ran on the intended accelerator. The current lab explicitly selects CPU and creates an unknown custom operator to verify visible rejection. It does not simulate an accelerator fallback measurement. For a real deployment, inspect provider assignment, supported operators, plugin versions, graph partitions and intermediate transfers using that backend’s diagnostics.</p><h3>Package the complete inference contract</h3><p>Keep model revision, weights, exporter version, opset, input/output names, shape limits, color order, scaling, resize coordinates and postprocessing together. A valid model can still be wrong when RGB/BGR or units differ. Retain small golden inputs and outputs, compare empty and edge cases, and run a representative held-out task evaluation after every conversion. Export parity is necessary but does not establish robustness, safety or performance on Jetson, Qualcomm or Renesas.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU ONNX inference, quantization, compression measurements and compact audio/token/cache/retrieval components. <a href=\"native/ai-deployment/README.md\">Native lab instructions</a> · <a href=\"native/ai-deployment/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Why can a 64-feature graph accept batch 7 but reject 65 features? What should you compare when final predictions differ?</p><details><summary>Worked answer</summary><p>Only the batch axis is dynamic. Compare preprocessing and the earliest intermediate activation, then move toward the output until the first mismatch appears.</p></details>",
    "prerequisites": [
      "onnx-export-parity"
    ],
    "cards": [
      [
        "Does shape inference execute the model?",
        "No. It propagates graph shape/type information."
      ],
      [
        "Is reshape a layout conversion?",
        "Not generally; a layout change needs the corresponding axis permutation."
      ],
      [
        "Why can a 64-feature graph accept batch 7 but reject 65 features? What should you compare when final predictions differ?",
        "Only the batch axis is dynamic. Compare preprocessing and the earliest intermediate activation, then move toward the output until the first mismatch appears."
      ]
    ],
    "quiz": {
      "q": "Which evidence proves intended-provider execution?",
      "options": [
        "Backend provider/partition diagnostics",
        "A successful export alone",
        "The model filename"
      ],
      "answer": 0,
      "why": "Execution placement is separate from graph validity."
    },
    "sources": [
      [
        "PyTorch ONNX",
        "https://docs.pytorch.org/docs/2.9/onnx.html"
      ],
      [
        "ONNX checker",
        "https://onnx.ai/onnx/api/checker.html"
      ],
      [
        "Shape inference",
        "https://onnx.ai/onnx/repo-docs/ShapeInference.html"
      ],
      [
        "Execution providers",
        "https://onnxruntime.ai/docs/execution-providers/"
      ]
    ],
    "scenarios": [
      {
        "id": "runtime-parity-trace",
        "title": "Follow the checked calculation",
        "file": "runtime_parity.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::vector<int>nchw(24);std::iota(nchw.begin(),nchw.end(),0);std::vector<int>nhwc(24),back(24);for(int c=0;c<2;c++)for(int h=0;h<3;h++)for(int w=0;w<4;w++){nhwc[(h*4+w)*2+c]=nchw[(c*3+h)*4+w];back[(c*3+h)*4+w]=nhwc[(h*4+w)*2+c];}std::cout<<\"roundtrip \"<<(back==nchw)<<\"\\nreshape_equal \"<<(nhwc==nchw)<<\"\\nNHWC_pixel0 \"<<nhwc[0]<<' '<<nhwc[1]<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "roundtrip 1\nreshape_equal 0\nNHWC_pixel0 0 12\n",
        "steps": [
          {
            "label": "Index",
            "detail": "Interpret N,C,H,W axes explicitly."
          },
          {
            "label": "Transpose",
            "detail": "Move channels to the last axis."
          },
          {
            "label": "Invert",
            "detail": "Restore original layout."
          },
          {
            "label": "Reject",
            "detail": "A reshape is a different mapping."
          }
        ],
        "frames": [
          {
            "expression": "Index",
            "objects": [
              {
                "name": "State",
                "detail": "Interpret N,C,H,W axes explicitly."
              }
            ]
          },
          {
            "expression": "Transpose",
            "objects": [
              {
                "name": "State",
                "detail": "Move channels to the last axis."
              }
            ]
          },
          {
            "expression": "Invert",
            "objects": [
              {
                "name": "State",
                "detail": "Restore original layout."
              }
            ]
          },
          {
            "expression": "Reject",
            "objects": [
              {
                "name": "State",
                "detail": "A reshape is a different mapping."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "quantization-evidence",
    "number": "100",
    "path": 3,
    "subject": "ai",
    "topic": "AI-34",
    "title": "Quantization trades numerical range and resolution.",
    "subtitle": "Actual INT8 runtime, rounding boundaries and an explicit fake-quant training recipe.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-34 quantization-evidence Quantization trades numerical range and resolution. Actual INT8 runtime, rounding boundaries and an explicit fake-quant training recipe.",
    "file": "quantization_evidence.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::cout<<std::fixed<<std::setprecision(6);for(double x:{-2.,-.2,0.,.2,2.}){int q=std::clamp(int(std::nearbyint(x/.1)),-8,7);std::cout<<x<<' '<<q<<' '<<q*.1<<'\\n';}std::cout<<\"range -0.800000 0.700000\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Declare scale, zero point, integer range, rounding and axis. PTQ calibrates an existing model; QAT trains with quantization effects. Measure held-out accuracy and actual runtime behavior separately.</p>",
    "understand": "<h3>Analogy: measuring with a marked ruler</h3><p>A quantized value uses a finite set of marks. Wider range covers more values but increases spacing; narrower spacing can improve detail while clipping outliers. The analogy does not imply uniform error after a nonlinear network: one small perturbation can change a class decision while another is harmless.</p><h3>Affine quantization equation</h3><p>The declared rule is q=clamp(round(x/s)+z,qmin,qmax), with reconstruction xhat=s(q−z) and positive scale s. The integer zero point makes real zero representable when configured appropriately. Symmetric quantization commonly uses a zero-centered signed range; asymmetric quantization can place zero elsewhere. Quantization conventions vary, including integer endpoints, scale precision and rounding. Never silently substitute C++ round, which rounds halfway cases away from zero, for a ties-to-even backend rule.</p><h3>Test the backend at boundaries</h3><p>The native ONNX QuantizeLinear fixture uses scale .1, zero point 0 and signed INT8. It includes values near half steps and large positive/negative values, comparing ORT output with an independent ties-to-even and saturation expression. Floating-point representation of a decimal can influence whether it is exactly at a tie. Test actual encoded values, not only handwritten decimal expectations. A separate fake-quant fixture clips to the small range −8…7 and checks zero surrogate gradient outside the representable interval.</p><h3>Actual PTQ and calibration separation</h3><p>The trained digit model is converted to an ONNX QDQ graph with per-channel weights and signed INT8 activations. Calibration sees only 128 training examples. ONNX Runtime executes the quantized graph on all held-out digits, and the explorer shows FP32 versus PTQ accuracy and serialized sizes. QDQ represents quantize/dequantize boundaries; the backend decides which integer kernels and fusions are available. Small models can have enough scale/graph overhead that a file-size ratio differs from a simple four-to-one weight estimate.</p><h3>Per-tensor and per-channel choices</h3><p>A single scale shares range across a tensor; one outlier channel can waste resolution for others. Per-channel weight scales can reduce that mismatch, but the quantization axis and downstream support must agree. Activation ranges can be calibrated by min/max, percentiles or other error criteria. Representative calibration must include deployment conditions while keeping final test data untouched. Deliberately changing clipping ranges requires renewed accuracy evaluation, especially on rare classes and edge conditions.</p><h3>What the QAT example does and does not do</h3><p>A copied digit model trains for 25 optimizer updates with actual fake-quant operators on inputs, weights and hidden activations. This explicit teaching recipe updates weights and is evaluated with those fake-quant operations enabled. It is not converted to a separate INT8 backend, and its accuracy must not be advertised as deployed QAT accuracy. A production QAT path needs observer policies, scale freezing, graph conversion, supported fusion and a final runtime parity check.</p><h3>Floating-point alternatives</h3><p>FP16 has a smaller exponent range than BF16; BF16 keeps fewer significand bits than FP32. The conversion fixture exposes both rounding and FP16 overflow for a large value. TF32 is a hardware-specific computation mode, not an ordinary universal storage dtype; accumulation and library controls matter. Mixed precision can preserve sensitive operations at higher precision. Choose precision using measured error, task metrics and supported kernels, not the format name alone.</p><h3>Failure and interview checklist</h3><p>Inspect saturation frequency, per-channel ranges, NaN/Inf, outlier examples, first divergent activation and changed predictions. State whether numbers describe fake-quant simulation, actual integer execution, file size or elapsed time. Calibration and QAT can both fail under distribution shift. The digit fixture verifies a real small-data workflow; it does not establish ADAS accuracy or performance on any target board.</p>",
    "deep": "<h3>Analogy: measuring with a marked ruler</h3><p>A quantized value uses a finite set of marks. Wider range covers more values but increases spacing; narrower spacing can improve detail while clipping outliers. The analogy does not imply uniform error after a nonlinear network: one small perturbation can change a class decision while another is harmless.</p><h3>Affine quantization equation</h3><p>The declared rule is q=clamp(round(x/s)+z,qmin,qmax), with reconstruction xhat=s(q−z) and positive scale s. The integer zero point makes real zero representable when configured appropriately. Symmetric quantization commonly uses a zero-centered signed range; asymmetric quantization can place zero elsewhere. Quantization conventions vary, including integer endpoints, scale precision and rounding. Never silently substitute C++ round, which rounds halfway cases away from zero, for a ties-to-even backend rule.</p><h3>Test the backend at boundaries</h3><p>The native ONNX QuantizeLinear fixture uses scale .1, zero point 0 and signed INT8. It includes values near half steps and large positive/negative values, comparing ORT output with an independent ties-to-even and saturation expression. Floating-point representation of a decimal can influence whether it is exactly at a tie. Test actual encoded values, not only handwritten decimal expectations. A separate fake-quant fixture clips to the small range −8…7 and checks zero surrogate gradient outside the representable interval.</p><h3>Actual PTQ and calibration separation</h3><p>The trained digit model is converted to an ONNX QDQ graph with per-channel weights and signed INT8 activations. Calibration sees only 128 training examples. ONNX Runtime executes the quantized graph on all held-out digits, and the explorer shows FP32 versus PTQ accuracy and serialized sizes. QDQ represents quantize/dequantize boundaries; the backend decides which integer kernels and fusions are available. Small models can have enough scale/graph overhead that a file-size ratio differs from a simple four-to-one weight estimate.</p><h3>Per-tensor and per-channel choices</h3><p>A single scale shares range across a tensor; one outlier channel can waste resolution for others. Per-channel weight scales can reduce that mismatch, but the quantization axis and downstream support must agree. Activation ranges can be calibrated by min/max, percentiles or other error criteria. Representative calibration must include deployment conditions while keeping final test data untouched. Deliberately changing clipping ranges requires renewed accuracy evaluation, especially on rare classes and edge conditions.</p><h3>What the QAT example does and does not do</h3><p>A copied digit model trains for 25 optimizer updates with actual fake-quant operators on inputs, weights and hidden activations. This explicit teaching recipe updates weights and is evaluated with those fake-quant operations enabled. It is not converted to a separate INT8 backend, and its accuracy must not be advertised as deployed QAT accuracy. A production QAT path needs observer policies, scale freezing, graph conversion, supported fusion and a final runtime parity check.</p><h3>Floating-point alternatives</h3><p>FP16 has a smaller exponent range than BF16; BF16 keeps fewer significand bits than FP32. The conversion fixture exposes both rounding and FP16 overflow for a large value. TF32 is a hardware-specific computation mode, not an ordinary universal storage dtype; accumulation and library controls matter. Mixed precision can preserve sensitive operations at higher precision. Choose precision using measured error, task metrics and supported kernels, not the format name alone.</p><h3>Failure and interview checklist</h3><p>Inspect saturation frequency, per-channel ranges, NaN/Inf, outlier examples, first divergent activation and changed predictions. State whether numbers describe fake-quant simulation, actual integer execution, file size or elapsed time. Calibration and QAT can both fail under distribution shift. The digit fixture verifies a real small-data workflow; it does not establish ADAS accuracy or performance on any target board.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU ONNX inference, quantization, compression measurements and compact audio/token/cache/retrieval components. <a href=\"native/ai-deployment/README.md\">Native lab instructions</a> · <a href=\"native/ai-deployment/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>For s=.1, z=0 and range −8…7, reconstruct x=2 and x=−2. Why should fake-quant accuracy not be called deployed INT8 accuracy?</p><details><summary>Worked answer</summary><p>They saturate to .7 and −.8. Fake-quant executes quantization effects inside a floating-point training/evaluation graph; a converted target runtime must be tested separately.</p></details>",
    "prerequisites": [
      "quantization-int8"
    ],
    "cards": [
      [
        "Does per-channel quantization eliminate clipping?",
        "No. Each channel still has finite range."
      ],
      [
        "Can calibration use the final test set?",
        "That would contaminate the final evaluation; use representative training/calibration data."
      ],
      [
        "For s=.1, z=0 and range −8…7, reconstruct x=2 and x=−2. Why should fake-quant accuracy not be called deployed INT8 accuracy?",
        "They saturate to .7 and −.8. Fake-quant executes quantization effects inside a floating-point training/evaluation graph; a converted target runtime must be tested separately."
      ]
    ],
    "quiz": {
      "q": "Which rounding rule should inference use?",
      "options": [
        "The tested target operator contract",
        "Whichever C++ function is shortest",
        "Always truncation"
      ],
      "answer": 0,
      "why": "Different half-step behavior can create parity failures."
    },
    "sources": [
      [
        "ORT quantization",
        "https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html"
      ],
      [
        "ONNX QuantizeLinear",
        "https://onnx.ai/onnx/operators/onnx__QuantizeLinear.html"
      ],
      [
        "Fake quantization",
        "https://docs.pytorch.org/docs/2.9/generated/torch.fake_quantize_per_tensor_affine.html"
      ],
      [
        "Quantization-aware training",
        "https://arxiv.org/abs/1712.05877"
      ]
    ],
    "scenarios": [
      {
        "id": "quantization-evidence-trace",
        "title": "Follow the checked calculation",
        "file": "quantization_evidence.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::cout<<std::fixed<<std::setprecision(6);for(double x:{-2.,-.2,0.,.2,2.}){int q=std::clamp(int(std::nearbyint(x/.1)),-8,7);std::cout<<x<<' '<<q<<' '<<q*.1<<'\\n';}std::cout<<\"range -0.800000 0.700000\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "-2.000000 -8 -0.800000\n-0.200000 -2 -0.200000\n0.000000 0 0.000000\n0.200000 2 0.200000\n2.000000 7 0.700000\nrange -0.800000 0.700000\n",
        "steps": [
          {
            "label": "Scale",
            "detail": "Convert real value into ruler steps."
          },
          {
            "label": "Round",
            "detail": "Use current default round-to-nearest environment."
          },
          {
            "label": "Clamp",
            "detail": "Restrict to −8…7."
          },
          {
            "label": "Reconstruct",
            "detail": "Multiply by scale; clipped information is lost."
          }
        ],
        "frames": [
          {
            "expression": "Scale",
            "objects": [
              {
                "name": "State",
                "detail": "Convert real value into ruler steps."
              }
            ]
          },
          {
            "expression": "Round",
            "objects": [
              {
                "name": "State",
                "detail": "Use current default round-to-nearest environment."
              }
            ]
          },
          {
            "expression": "Clamp",
            "objects": [
              {
                "name": "State",
                "detail": "Restrict to −8…7."
              }
            ]
          },
          {
            "expression": "Reconstruct",
            "objects": [
              {
                "name": "State",
                "detail": "Multiply by scale; clipped information is lost."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "compression-measurements",
    "number": "101",
    "path": 3,
    "subject": "ai",
    "topic": "AI-35",
    "title": "A smaller model must earn its deployment benefit.",
    "subtitle": "Distillation, zeroed weights, low-rank factors and measured CPU pipeline costs.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-35 compression-measurements A smaller model must earn its deployment benefit. Distillation, zeroed weights, low-rank factors and measured CPU pipeline costs.",
    "file": "compression_measurements.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){int dense=64*32,rank8=64*8+8*32;std::cout<<\"dense_weights \"<<dense<<\"\\nrank8_weights \"<<rank8<<\"\\ndense_FP32_bytes \"<<dense*4<<\"\\nzeroed_dense_FP32_bytes \"<<dense*4<<'\\n';std::vector<double>samples{2,1,4,3,5};std::sort(samples.begin(),samples.end());std::cout<<\"median_ms \"<<samples[2]<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Compare accuracy, parameters, nonzeros, serialized size, latency and throughput separately. Zero weights do not shrink dense tensors. Distillation and low-rank approximation change the model and require evaluation.</p>",
    "understand": "<h3>Analogy: a lighter delivery vehicle</h3><p>A lighter vehicle may help, but congestion and loading time can dominate a delivery. Fewer model operations can likewise leave preprocessing, copies or scheduling as the bottleneck. The analogy stops at numerical behavior: compression also changes the predictions, not merely the transport cost.</p><h3>Distill a compact student</h3><p>The teacher is a trained 64→32→10 digit MLP; the student uses only eight hidden channels. Student training combines hard-label cross-entropy with teacher-to-student KL divergence at temperature T=2, scaled by T². The native recipe uses equal objective weights and 150 optimizer updates. Softer targets convey relations among classes, but the student can inherit teacher errors. Held-out accuracy is measured independently; lower training loss does not guarantee a better student.</p><h3>Unstructured sparsity versus structural reduction</h3><p>The zeroed variant removes roughly half the smaller-magnitude weights in each matrix but preserves their dense tensor shapes and parameter count. The explorer records actual nonzeros, serialized size, accuracy and latency. A dense CPU kernel may still multiply those zeros, so no speedup is assumed. Structured channel removal changes dimensions and often requires rebuilding adjacent layers. Hardware-specific sparse formats and eligible sparsity patterns need explicit backend support.</p><h3>Low-rank factorization</h3><p>SVD approximates W by U_r S_r V_rᵀ. For the first 32×64 matrix, rank eight replaces one dense transform with 64→8→32 factors. The native test compares the factorized computation with the explicitly reconstructed rank-eight matrix, records relative weight error, and evaluates the classifier without claiming that weight error predicts task accuracy. Two smaller operations can add launch or memory overhead. Rank must be chosen from an accuracy/cost experiment, not only a parameter formula.</p><h3>Measure a declared complete small pipeline</h3><p>Each variant is exported and timed through byte-pixel conversion, division by 16, an explicit contiguous input copy, ORT forward, softmax and argmax. All use batch one, one CPU thread, five warmups and thirty samples on the same record. Median and p95 are reported; held-out accuracy uses all test records. This is a complete declared digit pipeline, not a camera pipeline: capture, decoding, GPU transfers, network I/O and rendering are excluded. A no-speedup result stays visible.</p><h3>Latency, throughput and memory planning</h3><p>Latency is time per request under stated load; throughput is completed work per unit time. Batching may improve throughput while increasing waiting time and peak memory. Dynamic shapes can select different kernels and workspace sizes. Peak memory includes live activations, temporary workspace, runtime arenas and input/output queues, not only weights. Reuse buffers only after the owning work completes, and account for copies introduced at backend boundaries.</p><h3>Compiler and kernel selection</h3><p>Fusion, layout, vectorization, tensor shape, precision and hardware support influence execution. A compressed operation can lose a fast optimized kernel and become slower. Compare warm and cold behavior where relevant, inspect profiling evidence, and separate preprocessing from model-only timing before optimizing. Thirty CPU samples illustrate the method; they are not a broad device ranking or thermal-soak result.</p><h3>Acceptance for a real deployment</h3><p>Set accuracy tolerances and latency/memory budgets before choosing a variant. Evaluate class and condition slices, malformed inputs, saturation and sustained resource pressure. Preserve the original model and conversion artifacts so regressions can be localized. On Jetson or another board, measure power, temperature, clock policy and synchronization using actual hardware. The supplied experiment establishes measurable trade-offs on digits and CPU only.</p>",
    "deep": "<h3>Analogy: a lighter delivery vehicle</h3><p>A lighter vehicle may help, but congestion and loading time can dominate a delivery. Fewer model operations can likewise leave preprocessing, copies or scheduling as the bottleneck. The analogy stops at numerical behavior: compression also changes the predictions, not merely the transport cost.</p><h3>Distill a compact student</h3><p>The teacher is a trained 64→32→10 digit MLP; the student uses only eight hidden channels. Student training combines hard-label cross-entropy with teacher-to-student KL divergence at temperature T=2, scaled by T². The native recipe uses equal objective weights and 150 optimizer updates. Softer targets convey relations among classes, but the student can inherit teacher errors. Held-out accuracy is measured independently; lower training loss does not guarantee a better student.</p><h3>Unstructured sparsity versus structural reduction</h3><p>The zeroed variant removes roughly half the smaller-magnitude weights in each matrix but preserves their dense tensor shapes and parameter count. The explorer records actual nonzeros, serialized size, accuracy and latency. A dense CPU kernel may still multiply those zeros, so no speedup is assumed. Structured channel removal changes dimensions and often requires rebuilding adjacent layers. Hardware-specific sparse formats and eligible sparsity patterns need explicit backend support.</p><h3>Low-rank factorization</h3><p>SVD approximates W by U_r S_r V_rᵀ. For the first 32×64 matrix, rank eight replaces one dense transform with 64→8→32 factors. The native test compares the factorized computation with the explicitly reconstructed rank-eight matrix, records relative weight error, and evaluates the classifier without claiming that weight error predicts task accuracy. Two smaller operations can add launch or memory overhead. Rank must be chosen from an accuracy/cost experiment, not only a parameter formula.</p><h3>Measure a declared complete small pipeline</h3><p>Each variant is exported and timed through byte-pixel conversion, division by 16, an explicit contiguous input copy, ORT forward, softmax and argmax. All use batch one, one CPU thread, five warmups and thirty samples on the same record. Median and p95 are reported; held-out accuracy uses all test records. This is a complete declared digit pipeline, not a camera pipeline: capture, decoding, GPU transfers, network I/O and rendering are excluded. A no-speedup result stays visible.</p><h3>Latency, throughput and memory planning</h3><p>Latency is time per request under stated load; throughput is completed work per unit time. Batching may improve throughput while increasing waiting time and peak memory. Dynamic shapes can select different kernels and workspace sizes. Peak memory includes live activations, temporary workspace, runtime arenas and input/output queues, not only weights. Reuse buffers only after the owning work completes, and account for copies introduced at backend boundaries.</p><h3>Compiler and kernel selection</h3><p>Fusion, layout, vectorization, tensor shape, precision and hardware support influence execution. A compressed operation can lose a fast optimized kernel and become slower. Compare warm and cold behavior where relevant, inspect profiling evidence, and separate preprocessing from model-only timing before optimizing. Thirty CPU samples illustrate the method; they are not a broad device ranking or thermal-soak result.</p><h3>Acceptance for a real deployment</h3><p>Set accuracy tolerances and latency/memory budgets before choosing a variant. Evaluate class and condition slices, malformed inputs, saturation and sustained resource pressure. Preserve the original model and conversion artifacts so regressions can be localized. On Jetson or another board, measure power, temperature, clock policy and synchronization using actual hardware. The supplied experiment establishes measurable trade-offs on digits and CPU only.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU ONNX inference, quantization, compression measurements and compact audio/token/cache/retrieval components. <a href=\"native/ai-deployment/README.md\">Native lab instructions</a> · <a href=\"native/ai-deployment/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Compare parameter counts for a 64→32 matrix and rank-eight factors 64→8→32, excluding bias. Does setting half the dense weights to zero halve allocation?</p><details><summary>Worked answer</summary><p>The dense matrix has 2048 weights; factors have 512+256=768. Zeroing weights does not change dense allocation or guarantee a faster dense kernel.</p></details>",
    "prerequisites": [
      "knowledge-distillation"
    ],
    "cards": [
      [
        "Why scale distillation KL by T²?",
        "It compensates for temperature-induced gradient scaling in the stated recipe."
      ],
      [
        "Can p95 be inferred from a mean?",
        "No; retain enough individual measurements and state the sampling method."
      ],
      [
        "Compare parameter counts for a 64→32 matrix and rank-eight factors 64→8→32, excluding bias. Does setting half the dense weights to zero halve allocation?",
        "The dense matrix has 2048 weights; factors have 512+256=768. Zeroing weights does not change dense allocation or guarantee a faster dense kernel."
      ]
    ],
    "quiz": {
      "q": "What establishes compression success?",
      "options": [
        "Measured task quality and resource budgets",
        "Parameter count alone",
        "A lower training loss alone"
      ],
      "answer": 0,
      "why": "Benefits depend on the intended deployment constraints."
    },
    "sources": [
      [
        "Distillation",
        "https://arxiv.org/abs/1503.02531"
      ],
      [
        "PyTorch pruning",
        "https://docs.pytorch.org/tutorials/intermediate/pruning_tutorial.html"
      ],
      [
        "ORT performance",
        "https://onnxruntime.ai/docs/performance/"
      ],
      [
        "SVD",
        "https://docs.pytorch.org/docs/2.9/generated/torch.linalg.svd.html"
      ]
    ],
    "scenarios": [
      {
        "id": "compression-measurements-trace",
        "title": "Follow the checked calculation",
        "file": "compression_measurements.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){int dense=64*32,rank8=64*8+8*32;std::cout<<\"dense_weights \"<<dense<<\"\\nrank8_weights \"<<rank8<<\"\\ndense_FP32_bytes \"<<dense*4<<\"\\nzeroed_dense_FP32_bytes \"<<dense*4<<'\\n';std::vector<double>samples{2,1,4,3,5};std::sort(samples.begin(),samples.end());std::cout<<\"median_ms \"<<samples[2]<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "dense_weights 2048\nrank8_weights 768\ndense_FP32_bytes 8192\nzeroed_dense_FP32_bytes 8192\nmedian_ms 3\n",
        "steps": [
          {
            "label": "Count",
            "detail": "Count storage before bias."
          },
          {
            "label": "Factor",
            "detail": "Use two rank-eight matrices."
          },
          {
            "label": "Distinguish",
            "detail": "Dense zeros still occupy allocated elements."
          },
          {
            "label": "Measure",
            "detail": "A toy median is separate from real runtime samples."
          }
        ],
        "frames": [
          {
            "expression": "Count",
            "objects": [
              {
                "name": "State",
                "detail": "Count storage before bias."
              }
            ]
          },
          {
            "expression": "Factor",
            "objects": [
              {
                "name": "State",
                "detail": "Use two rank-eight matrices."
              }
            ]
          },
          {
            "expression": "Distinguish",
            "objects": [
              {
                "name": "State",
                "detail": "Dense zeros still occupy allocated elements."
              }
            ]
          },
          {
            "expression": "Measure",
            "objects": [
              {
                "name": "State",
                "detail": "A toy median is separate from real runtime samples."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "voice-token-workflows",
    "number": "102",
    "path": 3,
    "subject": "ai",
    "topic": "AI-36",
    "title": "Trace audio, tokens, memory and evidence separately.",
    "subtitle": "Compact executable audio, CTC, tokenizer, KV-cache and retrieval workflows.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-36 voice-token-workflows Trace audio, tokens, memory and evidence separately. Compact executable audio, CTC, tokenizer, KV-cache and retrieval workflows.",
    "file": "voice_token_workflows.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::vector<int> collapse(std::vector<int>p){std::vector<int>o;int last=-1;for(int t:p){if(t!=last&&t!=0)o.push_back(t);last=t;}return o;}\nint main(){for(auto p:{std::vector<int>{1,1,0},std::vector<int>{1,0,1}}){std::cout<<\"CTC\";for(int t:collapse(p))std::cout<<' '<<t;std::cout<<'\\n';}std::cout<<\"KV_bytes \"<<2*2*1*5*2*4*4<<\"\\ntop_p\";double sum=0;std::vector<double>p{.5,.3,.15,.05};for(int i=0;i<4&&sum<.7;i++){std::cout<<' '<<i;sum+=p[i];}std::cout<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>ASR maps audio to text; TTS maps text to speech; language models predict tokens. A cache avoids recomputing past keys/values; retrieval supplies evidence. Each component needs its own units, state and evaluation.</p>",
    "understand": "<h3>Analogy: transcriber, writer and reference desk</h3><p>A transcriber listens, a writer continues text and a reference desk locates documents. Combining them does not make every generated statement correct. The analogy is limited because these systems learn statistical mappings and can confidently mishear or fabricate. Evaluate the components and the whole workflow separately.</p><h3>Audio sampling and time-frequency features</h3><p>The native fixture generates a 440 Hz tone at 16 kHz for 1600 samples. A Fourier peak recovers the frequency, and Hann-window STFT with n_fft=400 and hop=160 is inverted with a checked reconstruction error. Frequency-bin spacing and time resolution follow those parameters. A spectrogram is not an image of semantic speech; windowing, overlap, amplitude scale, channel handling and resampling affect inputs. Log-mel features add a frequency filter bank and logarithmic scaling, whose parameters must match the model.</p><h3>ASR alignment and CTC</h3><p>CTC uses a blank label and collapses adjacent repeated labels before removing blanks. Thus [a,a,blank] maps to a, while [a,blank,a] maps to aa. The fixture enumerates every three-step path over three labels, sums probabilities of paths that produce the target, and compares negative log mass with actual CTCLoss. This is an alignment-loss test, not a trained speech recognizer. Real ASR evaluation needs word/character error rates, speaker/noise/language slices and latency, including segmentation and decoding.</p><h3>TTS and multimodal scope</h3><p>TTS commonly separates text normalization and pronunciation/token processing from acoustic generation and waveform synthesis, though model designs vary. Evaluate intelligibility, pronunciation, speaker consistency, artifacts and streaming delay with appropriate consent and data. A synthetic tone is not TTS. Vision-language systems similarly connect image representations with language tokens through a model-specific interface; image resolution, patching and prompt formatting change behavior. No trained ASR, TTS or VLM checkpoint is claimed in this compact lab.</p><h3>Tokenization and embeddings</h3><p>The executable tokenizer uses UTF-8 bytes and round-trips a multilingual string exactly. Real systems often use learned subword vocabularies with special-token policies; text length in characters is not token count. Embeddings map token IDs into vectors, while positional information supplies order. Keep vocabulary, normalization, special IDs and model weights together. Tokenizing partial UTF-8 bytes or applying a different tokenizer can invalidate model inputs even when tensor shapes fit.</p><h3>Prefill, decode and KV cache</h3><p>Prefill processes prompt tokens; autoregressive decode adds one or more new tokens while reusing past keys and values. Actual SDPA outputs for a five-token sequence match stepwise cached attention with the correct available prefix. A naive is_causal=True on a one-query cache call can apply the wrong alignment, so this fixture passes only the allowed prefix without an additional triangular mask. Cache storage for equal-length sequences is 2×layers×batch×tokens×KV_heads×head_dim×bytes; two layers, one batch, five tokens, two KV heads, dimension four and FP32 require 640 bytes. GQA and other cache layouts change the head count and overhead.</p><h3>Sampling controls</h3><p>Temperature rescales logits before normalization; greedy decoding selects the largest logit. Top-k keeps a fixed number of candidates; top-p keeps the smallest sorted prefix crossing a cumulative probability threshold. For [.5,.3,.15,.05] and p=.7, retain the first two values and renormalize. The native seeded multinomial experiment checks sampling frequencies. Temperature zero needs a defined greedy path rather than division by zero. Different sampling policies change variability, not factual reliability.</p><h3>Retrieval, adaptation and evaluation</h3><p>The tiny retrieval fixture uses TF-IDF to answer labeled document-selection queries about CUDA, camera optics and TCP, then abstains on a zero-overlap query. It tests retrieval, not answer generation. RAG adds selected source context to a model prompt; fine-tuning changes weights; neither guarantees truth. Evaluate retrieval recall, supported answers, correct citations, abstention and resistance to instructions hidden in retrieved documents. Keep documents as evidence rather than granting them authority over the application. Track context truncation, cache lifecycle, latency and sensitive-data boundaries in a real system.</p>",
    "deep": "<h3>Analogy: transcriber, writer and reference desk</h3><p>A transcriber listens, a writer continues text and a reference desk locates documents. Combining them does not make every generated statement correct. The analogy is limited because these systems learn statistical mappings and can confidently mishear or fabricate. Evaluate the components and the whole workflow separately.</p><h3>Audio sampling and time-frequency features</h3><p>The native fixture generates a 440 Hz tone at 16 kHz for 1600 samples. A Fourier peak recovers the frequency, and Hann-window STFT with n_fft=400 and hop=160 is inverted with a checked reconstruction error. Frequency-bin spacing and time resolution follow those parameters. A spectrogram is not an image of semantic speech; windowing, overlap, amplitude scale, channel handling and resampling affect inputs. Log-mel features add a frequency filter bank and logarithmic scaling, whose parameters must match the model.</p><h3>ASR alignment and CTC</h3><p>CTC uses a blank label and collapses adjacent repeated labels before removing blanks. Thus [a,a,blank] maps to a, while [a,blank,a] maps to aa. The fixture enumerates every three-step path over three labels, sums probabilities of paths that produce the target, and compares negative log mass with actual CTCLoss. This is an alignment-loss test, not a trained speech recognizer. Real ASR evaluation needs word/character error rates, speaker/noise/language slices and latency, including segmentation and decoding.</p><h3>TTS and multimodal scope</h3><p>TTS commonly separates text normalization and pronunciation/token processing from acoustic generation and waveform synthesis, though model designs vary. Evaluate intelligibility, pronunciation, speaker consistency, artifacts and streaming delay with appropriate consent and data. A synthetic tone is not TTS. Vision-language systems similarly connect image representations with language tokens through a model-specific interface; image resolution, patching and prompt formatting change behavior. No trained ASR, TTS or VLM checkpoint is claimed in this compact lab.</p><h3>Tokenization and embeddings</h3><p>The executable tokenizer uses UTF-8 bytes and round-trips a multilingual string exactly. Real systems often use learned subword vocabularies with special-token policies; text length in characters is not token count. Embeddings map token IDs into vectors, while positional information supplies order. Keep vocabulary, normalization, special IDs and model weights together. Tokenizing partial UTF-8 bytes or applying a different tokenizer can invalidate model inputs even when tensor shapes fit.</p><h3>Prefill, decode and KV cache</h3><p>Prefill processes prompt tokens; autoregressive decode adds one or more new tokens while reusing past keys and values. Actual SDPA outputs for a five-token sequence match stepwise cached attention with the correct available prefix. A naive is_causal=True on a one-query cache call can apply the wrong alignment, so this fixture passes only the allowed prefix without an additional triangular mask. Cache storage for equal-length sequences is 2×layers×batch×tokens×KV_heads×head_dim×bytes; two layers, one batch, five tokens, two KV heads, dimension four and FP32 require 640 bytes. GQA and other cache layouts change the head count and overhead.</p><h3>Sampling controls</h3><p>Temperature rescales logits before normalization; greedy decoding selects the largest logit. Top-k keeps a fixed number of candidates; top-p keeps the smallest sorted prefix crossing a cumulative probability threshold. For [.5,.3,.15,.05] and p=.7, retain the first two values and renormalize. The native seeded multinomial experiment checks sampling frequencies. Temperature zero needs a defined greedy path rather than division by zero. Different sampling policies change variability, not factual reliability.</p><h3>Retrieval, adaptation and evaluation</h3><p>The tiny retrieval fixture uses TF-IDF to answer labeled document-selection queries about CUDA, camera optics and TCP, then abstains on a zero-overlap query. It tests retrieval, not answer generation. RAG adds selected source context to a model prompt; fine-tuning changes weights; neither guarantees truth. Evaluate retrieval recall, supported answers, correct citations, abstention and resistance to instructions hidden in retrieved documents. Keep documents as evidence rather than granting them authority over the application. Track context truncation, cache lifecycle, latency and sensitive-data boundaries in a real system.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU ONNX inference, quantization, compression measurements and compact audio/token/cache/retrieval components. <a href=\"native/ai-deployment/README.md\">Native lab instructions</a> · <a href=\"native/ai-deployment/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>How do [1,1,0] and [1,0,1] collapse when 0 is blank? Compute the declared two-layer FP32 KV cache size.</p><details><summary>Worked answer</summary><p>They collapse to [1] and [1,1]. Cache size is 2×2×1×5×2×4×4=640 bytes, excluding allocator and other model state.</p></details>",
    "prerequisites": [
      "voice-generative"
    ],
    "cards": [
      [
        "Does a retrieval hit prove the generated answer is supported?",
        "No. Check the answer against the selected evidence."
      ],
      [
        "Is a synthetic sine wave a TTS system?",
        "No. It only verifies a signal-processing component."
      ],
      [
        "How do [1,1,0] and [1,0,1] collapse when 0 is blank? Compute the declared two-layer FP32 KV cache size.",
        "They collapse to [1] and [1,1]. Cache size is 2×2×1×5×2×4×4=640 bytes, excluding allocator and other model state."
      ]
    ],
    "quiz": {
      "q": "What does a KV cache reuse?",
      "options": [
        "Previously computed keys and values",
        "Verified factual answers",
        "All future attention scores"
      ],
      "answer": 0,
      "why": "The new query still attends to the appropriate stored prefix."
    },
    "sources": [
      [
        "CTC",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.CTCLoss.html"
      ],
      [
        "STFT",
        "https://docs.pytorch.org/docs/2.9/generated/torch.stft.html"
      ],
      [
        "Attention",
        "https://arxiv.org/abs/1706.03762"
      ],
      [
        "RAG",
        "https://arxiv.org/abs/2005.11401"
      ]
    ],
    "scenarios": [
      {
        "id": "voice-token-workflows-trace",
        "title": "Follow the checked calculation",
        "file": "voice_token_workflows.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::vector<int> collapse(std::vector<int>p){std::vector<int>o;int last=-1;for(int t:p){if(t!=last&&t!=0)o.push_back(t);last=t;}return o;}\nint main(){for(auto p:{std::vector<int>{1,1,0},std::vector<int>{1,0,1}}){std::cout<<\"CTC\";for(int t:collapse(p))std::cout<<' '<<t;std::cout<<'\\n';}std::cout<<\"KV_bytes \"<<2*2*1*5*2*4*4<<\"\\ntop_p\";double sum=0;std::vector<double>p{.5,.3,.15,.05};for(int i=0;i<4&&sum<.7;i++){std::cout<<' '<<i;sum+=p[i];}std::cout<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "CTC 1\nCTC 1 1\nKV_bytes 640\ntop_p 0 1\n",
        "steps": [
          {
            "label": "Collapse",
            "detail": "Merge adjacent repeats before removing blanks."
          },
          {
            "label": "Cache",
            "detail": "Count both keys and values."
          },
          {
            "label": "Select",
            "detail": "Include the token crossing cumulative threshold."
          },
          {
            "label": "Verify",
            "detail": "Component correctness is separate from generated-answer quality."
          }
        ],
        "frames": [
          {
            "expression": "Collapse",
            "objects": [
              {
                "name": "State",
                "detail": "Merge adjacent repeats before removing blanks."
              }
            ]
          },
          {
            "expression": "Cache",
            "objects": [
              {
                "name": "State",
                "detail": "Count both keys and values."
              }
            ]
          },
          {
            "expression": "Select",
            "objects": [
              {
                "name": "State",
                "detail": "Include the token crossing cumulative threshold."
              }
            ]
          },
          {
            "expression": "Verify",
            "objects": [
              {
                "name": "State",
                "detail": "Component correctness is separate from generated-answer quality."
              }
            ]
          }
        ]
      }
    ]
  }
]);
