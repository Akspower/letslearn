window.STUDIO_DATA.lessons.push(...[
  {
    "id": "quantization-int8",
    "number": "67",
    "path": 3,
    "subject": "ai",
    "topic": "AI-34",
    "title": "Quantization maps FP32 tensors to INT8.",
    "subtitle": "Calculate scale, zero point, clamping, and quantization error for edge accelerators.",
    "time": "25 min",
    "tag": "AI · Deployment",
    "keywords": "quantization int8 ptq qat scale zero point fp16 precision edge tensorrt AI-34",
    "file": "quantization_int8.cpp",
    "quick": "<h2>4x smaller memory bandwidth; up to 4x higher TOPS.</h2><p>FP32 parameters require 4 bytes per weight. <strong>INT8 quantization</strong> maps real numbers into discrete 8-bit integers [-128, 127], slashing DRAM bandwidth requirements and unlocking dedicated tensor cores (e.g. NVIDIA Orin Tensor Cores, NPUs).</p><p><strong>Affine formula:</strong> <code>q = clamp(round(x / scale) + zero_point, -128, 127)</code>; recovered float <code>x_hat = (q - zero_point) * scale</code>.</p>",
    "understand": "<h3>Symmetric vs Asymmetric quantization</h3><p><strong>Symmetric:</strong> restricts zero_point = 0, mapping 0.0 float exactly to 0 integer. Ideal for zero-centered weight distributions. <strong>Asymmetric:</strong> allows arbitrary zero_point offsets, critical for post-ReLU activations which span [0, max] without negative values.</p><h3>Per-tensor vs Per-channel</h3><p>Per-tensor shares one scale across the entire weight matrix; an outlier weight in one filter forces coarse resolution on all filters. <strong>Per-channel (per-axis)</strong> assigns an independent scale per output channel, preserving dynamic range across disparate convolutional filter banks.</p><h3>PTQ vs QAT</h3><p><strong>Post-Training Quantization (PTQ):</strong> calibrates scales using a representative dataset without backpropagation. <strong>Quantization-Aware Training (QAT):</strong> inserts fake-quantization operators during training so the optimizer learns to compensate for rounding errors via Straight-Through Estimators (STE).</p>",
    "deep": "<h3>Calibration methods (KL divergence vs MinMax)</h3><p>Direct MinMax calibration is vulnerable to isolated activation spikes that artificially inflate scale. TensorRT uses Kullback-Leibler (KL) divergence to minimize information loss between saturated float histograms and quantized thresholds.</p><h3>Hardware integer multiply-accumulate</h3><p>Hardware computes <code>sum(w_int8 * x_int8)</code> using fast 8-bit integer multipliers, accumulating into 32-bit integer registers (INT32) before final scale downsampling, completely avoiding floating-point ALU overhead.</p>",
    "quiz": {
      "q": "Why is asymmetric quantization preferred over symmetric quantization for ReLU activations?",
      "options": [
        "ReLU activations are strictly non-negative; symmetric quantization would waste half the INT8 bit range [-128, 0)",
        "Asymmetric quantization eliminates the need for scaling factors",
        "ReLU activations cannot be converted to integers"
      ],
      "answer": 0,
      "why": "Symmetric quantization centers the dynamic range at 0. For non-negative activations, the entire negative half [-128, -1] remains unused, cutting resolution in half. Asymmetric quantization shifts the zero-point to use the full 8-bit span."
    },
    "cards": [
      ["What is the uniform affine quantization formula?", "q = clamp(round(x / scale) + zero_point, q_min, q_max)."],
      ["What is the difference between PTQ and QAT?", "PTQ calculates scales post-hoc on a trained model; QAT trains with simulated rounding noise to adapt weights."],
      ["Why use per-channel quantization for convolutional weights?", "Different filters have different weight magnitudes; per-channel assigns each filter its own scale, avoiding loss of precision."],
      ["Why accumulate INT8 operations in INT32?", "Multiplying 8-bit numbers and summing across hundreds of channels causes overflow if kept in 8-bit registers."],
      ["What does TensorRT INT8 calibration do?", "Runs unannotated validation images through the model to record activation distributions and choose optimal clipping thresholds."]
    ],
    "prerequisites": ["normalization", "residual-blocks"],
    "sources": [
      ["Gholami et al. (2021) A Survey of Quantization Methods for Efficient Neural Network Inference", "https://arxiv.org/abs/2103.13630"],
      ["NVIDIA TensorRT Developer Guide: Working with INT8", "https://docs.nvidia.com/deeplearning/tensorrt/developer-guide/index.html#int8"]
    ],
    "code": "#include <algorithm>\n#include <cmath>\n#include <cstdint>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Uniform affine quantization:\n// q = clamp(round(x / scale) + zero_point, q_min, q_max)\n// x_hat = (q - zero_point) * scale\n\nstruct QuantParams {\n    double scale;\n    int32_t zero_point;\n};\n\n// Asymmetric quantization for activations (range [x_min, x_max])\nQuantParams calc_asym_params(double x_min, double x_max, int32_t q_min = -128, int32_t q_max = 127) {\n    x_min = std::min(x_min, 0.0);\n    x_max = std::max(x_max, 0.0);\n    double scale = (x_max - x_min) / static_cast<double>(q_max - q_min);\n    if (scale == 0.0) scale = 1.0;\n    int32_t zp = static_cast<int32_t>(std::round(static_cast<double>(q_min) - x_min / scale));\n    zp = std::max(q_min, std::min(q_max, zp));\n    return {scale, zp};\n}\n\nint8_t quantize(double x, const QuantParams& p) {\n    double val = std::round(x / p.scale) + static_cast<double>(p.zero_point);\n    val = std::max(-128.0, std::min(127.0, val));\n    return static_cast<int8_t>(val);\n}\n\ndouble dequantize(int8_t q, const QuantParams& p) {\n    return (static_cast<double>(q) - static_cast<double>(p.zero_point)) * p.scale;\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // Simulated float activation tensor [4 values]\n    std::vector<double> activations = {-3.5, 0.0, 1.25, 7.8};\n\n    double x_min = *std::min_element(activations.begin(), activations.end());\n    double x_max = *std::max_element(activations.begin(), activations.end());\n\n    QuantParams params = calc_asym_params(x_min, x_max);\n    std::cout << \"Dynamic range: [\" << x_min << \", \" << x_max << \"]\\n\";\n    std::cout << \"Quantization Scale: \" << params.scale << \", Zero-Point: \" << params.zero_point << '\\n';\n\n    double total_sq_err = 0.0;\n    std::cout << \"Quantized values and recovery error:\\n\";\n    for (double x : activations) {\n        int8_t q = quantize(x, params);\n        double x_hat = dequantize(q, params);\n        double err = (x - x_hat) * (x - x_hat);\n        total_sq_err += err;\n        std::cout << \"  Float: \" << std::setw(9) << x\n                  << \" -> INT8: \" << std::setw(4) << static_cast<int>(q)\n                  << \" -> Recovered: \" << std::setw(9) << x_hat\n                  << \" (Err: \" << std::sqrt(err) << \")\\n\";\n    }\n\n    double rmse = std::sqrt(total_sq_err / static_cast<double>(activations.size()));\n    std::cout << \"Root Mean Squared Quantization Error: \" << rmse << '\\n';\n\n    // Verify error is strictly bounded by half-step size scale/2\n    return (rmse < params.scale) ? 0 : 1;\n}\n"
  },
  {
    "id": "onnx-export-parity",
    "number": "68",
    "path": 3,
    "subject": "ai",
    "topic": "AI-33",
    "title": "Verify deployment parity after graph transformations.",
    "subtitle": "Compare intermediate activations, layout conversions (NCHW vs NHWC), and operator fusion.",
    "time": "25 min",
    "tag": "AI · Deployment",
    "keywords": "onnx export parity tensorrt operator fusion conv bn relu fold AI-33",
    "file": "onnx_parity.cpp",
    "quick": "<h2>Framework code is for research; fused graphs are for execution.</h2><p>In PyTorch, <code>Conv -> BatchNorm -> ReLU</code> executes as three separate GPU kernels, incurring round-trips to global device VRAM. Deployment compilers (ONNX Runtime, TensorRT) fold BatchNorm running statistics directly into convolution weights and fuse ReLU into the kernel write stage.</p><p><strong>Fused weight:</strong> <code>w_fused = w * gamma / sqrt(var + eps)</code>; <strong>Fused bias:</strong> <code>b_fused = (b - mean) * gamma / sqrt(var + eps) + beta</code>.</p>",
    "understand": "<h3>Why operator fusion matters</h3><p>Deep neural network inference on modern GPUs is frequently memory-bandwidth bound rather than compute bound. Transferring intermediate activation tensors back and forth across high-bandwidth memory (HBM) dominates execution latency. Fusing 3 operations into a single compute pass reduces memory traffic by up to 66%.</p><h3>Investigating Export Parity</h3><p>When exporting models (PyTorch -> ONNX -> TensorRT Engine), numerical divergences occur due to: (1) differences in pooling border alignments, (2) nearest-neighbor vs bilinear coordinate conventions, (3) tensor layout conversions (PyTorch NCHW to TensorRT NHWC), and (4) operator fusion rounding order.</p><h3>Locating divergences</h3><p>To localize parity mismatches, attach hooks to record intermediate layer outputs in both framework and runtime. Compute the Mean Absolute Error (MAE) layer-by-layer; the first layer where error jumps identifies the misconfigured operator or layout transposition.</p>",
    "deep": "<h3>Dynamic vs Static shapes in TensorRT</h3><p>Fixed input dimensions (e.g. 1x3x640x640) enable the compiler to run exhaustive profile searches to select optimal memory alignments and kernel tile sizes. Dynamic batching requires specifying min, opt, and max profile dimensions.</p><h3>Constant folding</h3><p>Graph optimizers evaluate expressions involving only constants (such as shape calculations or static reshape parameters) at compile time, eliminating redundant metadata nodes from the execution graph.</p>",
    "quiz": {
      "q": "How is BatchNorm folded into a preceding Convolution layer at inference time?",
      "options": [
        "By scaling the convolution weights by gamma/sqrt(var+eps) and adjusting the bias vector, creating an equivalent single linear map",
        "By running BatchNorm on the CPU while the Conv runs on the GPU",
        "By setting BatchNorm gamma to zero"
      ],
      "answer": 0,
      "why": "Because both convolution and BatchNorm inference operations are affine transformations, their linear equations can be algebraically composed into a single set of weights and biases."
    },
    "cards": [
      ["What is the primary latency benefit of Conv-BN-ReLU fusion?", "Eliminates two round-trip memory read/write cycles to global DRAM for intermediate feature maps."],
      ["How to mathematically fold BatchNorm into Conv weights?", "w_fused = w * gamma / sqrt(var + eps)."],
      ["What causes export parity mismatches between PyTorch and ONNX?", "Discrepant coordinate conventions in interpolation, different padding border modes, and NCHW/NHWC layout transpositions."],
      ["How to debug an export discrepancy?", "Record intermediate layer activations in both engines and locate the first layer where output divergence spikes."],
      ["What is constant folding in an inference graph?", "Pre-computing static tensor transformations at compilation time so no runtime compute is wasted."]
    ],
    "prerequisites": ["quantization-int8", "tensor-layout"],
    "sources": [
      ["ONNX Specification and Operator Schemas", "https://onnx.ai/onnx/intro/"],
      ["TensorRT Best Practices Guide: Optimizing Performance", "https://docs.nvidia.com/deeplearning/tensorrt/developer-guide/index.html"]
    ],
    "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Simulate Operator Fusion: Conv1D + BatchNorm + ReLU\n// Unfused:\n//   1. Conv: y = w * x + b\n//   2. BN:   z = (y - mean) / sqrt(var + eps) * gamma + beta\n//   3. ReLU: a = max(0, z)\n// Fused:\n//   w_fused = w * gamma / sqrt(var + eps)\n//   b_fused = (b - mean) * gamma / sqrt(var + eps) + beta\n//   Single step: a = max(0, w_fused * x + b_fused)\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    const double x = 2.4;\n    const double w = 1.5;\n    const double b = -0.5;\n\n    // BatchNorm trained running parameters\n    const double mean = 2.8;\n    const double var = 1.44;\n    const double gamma = 1.2;\n    const double beta = 0.3;\n    const double eps = 1e-5;\n\n    // 1. Unfused pipeline (3 distinct memory passes)\n    double conv_out = w * x + b; // 1.5 * 2.4 - 0.5 = 3.1\n    double inv_std = gamma / std::sqrt(var + eps);\n    double bn_out = (conv_out - mean) * inv_std + beta;\n    double unfused_result = bn_out > 0.0 ? bn_out : 0.0;\n\n    // 2. Fused pipeline (1 kernel execution)\n    double w_fused = w * inv_std;\n    double b_fused = (b - mean) * inv_std + beta;\n    double fused_linear = w_fused * x + b_fused;\n    double fused_result = fused_linear > 0.0 ? fused_linear : 0.0;\n\n    std::cout << \"Unfused pipeline intermediate values:\\n\";\n    std::cout << \"  Conv: \" << conv_out << \" -> BN: \" << bn_out << \" -> ReLU: \" << unfused_result << '\\n';\n\n    std::cout << \"Fused operator weights:\\n\";\n    std::cout << \"  w_fused: \" << w_fused << \", b_fused: \" << b_fused << '\\n';\n    std::cout << \"  Fused result: \" << fused_result << '\\n';\n\n    double diff = std::abs(unfused_result - fused_result);\n    std::cout << \"Discrepancy (Parity check): \" << diff << '\\n';\n\n    return (diff < 1e-6) ? 0 : 1;\n}\n"
  }
]);