// Derived only after native checks; see project/review/ai-native-results.json.
(function(){const rows=[
  {
    "id": "backprop",
    "scenarios": [
      {
        "id": "backprop-trace",
        "title": "Trace the supplied calculation",
        "file": "backprop.cpp",
        "code": "#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n\n// Reverse-mode autodiff for a tiny two-layer network.\n// Forward: z1 = w1*x + b1 (affine), a1 = relu(z1) (activation)\n//          z2 = w2*a1 + b2 (affine), L = 0.5*(z2 - target)^2 (loss)\n// Backward: chain rule accumulates gradients from L back to w1, b1.\n// Edit x, target, w1, b1, w2, b2 to explore gradient flow.\n\ndouble relu(double x) { return x > 0 ? x : 0.0; }\ndouble relu_grad(double x) { return x > 0 ? 1.0 : 0.0; }\n\nint main() {\n    // Inputs and parameters – edit these\n    const double x      = 2.0;\n    const double target = 1.0;\n    const double w1 = 0.5,  b1 = -0.3;\n    const double w2 = 0.8,  b2 =  0.1;\n    const double clip  = 1.0;   // gradient clip threshold (global parameter L2 norm)\n\n    std::cout << std::fixed << std::setprecision(6);\n\n    // ---- Forward pass ----\n    const double z1 = w1 * x + b1;\n    const double a1 = relu(z1);\n    const double z2 = w2 * a1 + b2;\n    const double loss = 0.5 * (z2 - target) * (z2 - target);\n\n    std::cout << \"forward z1 \" << z1 << \"\\n\";\n    std::cout << \"forward a1 (relu) \" << a1 << \"\\n\";\n    std::cout << \"forward z2 \" << z2 << \"\\n\";\n    std::cout << \"loss \" << loss << \"\\n\";\n\n    // ---- Backward pass (reverse mode) ----\n    // dL/dz2 = z2 - target\n    const double dL_dz2 = z2 - target;\n    // dL/dw2 = dL/dz2 * a1\n    const double dL_dw2 = dL_dz2 * a1;\n    // dL/db2 = dL/dz2\n    const double dL_db2 = dL_dz2;\n    // dL/da1 = dL/dz2 * w2\n    const double dL_da1 = dL_dz2 * w2;\n    // dL/dz1 = dL/da1 * relu'(z1)   <- chain rule through activation\n    const double dL_dz1 = dL_da1 * relu_grad(z1);\n    // dL/dw1 = dL/dz1 * x\n    const double dL_dw1 = dL_dz1 * x;\n    // dL/db1 = dL/dz1\n    const double dL_db1 = dL_dz1;\n    // dL/dx  = dL/dz1 * w1  (leaf, not updated but useful to inspect)\n    const double dL_dx  = dL_dz1 * w1;\n\n    std::cout << \"grad dL/dz2 \" << dL_dz2 << \"\\n\";\n    std::cout << \"grad dL/dw2 \" << dL_dw2 << \"\\n\";\n    std::cout << \"grad dL/db2 \" << dL_db2 << \"\\n\";\n    std::cout << \"grad dL/da1 \" << dL_da1 << \"\\n\";\n    std::cout << \"grad dL/dz1 (thru relu) \" << dL_dz1 << \"\\n\";\n    std::cout << \"grad dL/dw1 \" << dL_dw1 << \"\\n\";\n    std::cout << \"grad dL/db1 \" << dL_db1 << \"\\n\";\n    std::cout << \"grad dL/dx  \" << dL_dx  << \"\\n\";\n\n    // ---- Finite-difference check for dL/dw1 ----\n    const double h = 1e-5;\n    const auto fwd = [&](double w1_p) {\n        const double z1p = w1_p * x + b1;\n        const double a1p = relu(z1p);\n        const double z2p = w2 * a1p + b2;\n        return 0.5 * (z2p - target) * (z2p - target);\n    };\n    const double fd_dw1 = (fwd(w1 + h) - fwd(w1 - h)) / (2.0 * h);\n    std::cout << \"finite-diff dL/dw1 \" << fd_dw1 << \"\\n\";\n    std::cout << \"analytic vs finite-diff error \" << std::abs(dL_dw1 - fd_dw1) << \"\\n\";\n\n    // ---- Gradient clipping demo ----\n    // Clip by global L2 norm across all parameters\n    const double gnorm = std::sqrt(dL_dw1*dL_dw1 + dL_db1*dL_db1 +\n                                   dL_dw2*dL_dw2 + dL_db2*dL_db2);\n    const double scale = (gnorm > clip) ? clip / gnorm : 1.0;\n    std::cout << \"gradient L2 norm \" << gnorm << \"\\n\";\n    std::cout << \"clip scale \" << scale << \"\\n\";\n    std::cout << \"dL/dw1 after clip \" << dL_dw1 * scale << \"\\n\";\n\n    // ---- Vanishing gradient demo: 10-layer chain ----\n    // Each layer multiplies gradient by a small slope (e.g. sigmoid-like 0.25)\n    double g = 1.0;\n    const double slope = 0.25; // maximum sigmoid derivative at zero; saturation has a smaller derivative\n    for (int i = 0; i < 10; ++i) g *= slope;\n    std::cout << \"gradient after 10 sigmoid-slope multiplications \" << g << \"\\n\";\n\n    // Validation: finite-difference error should be small\n    return std::abs(dL_dw1 - fd_dw1) < 1e-6 ? 0 : 1;\n}\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Forward",
            "detail": "z1=0.7 → ReLU 0.7 → z2=0.66; target=1; loss=0.0578."
          },
          {
            "label": "Backward",
            "detail": "Output error -0.34; dw2=-0.238; dz1=-0.272."
          },
          {
            "label": "Accumulate",
            "detail": "dw1=-0.544; db1=-0.272. Finite difference agrees for this smooth input."
          },
          {
            "label": "Clip",
            "detail": "Global parameter norm 0.736318 is below threshold 1, so scale remains 1."
          }
        ],
        "frames": [
          {
            "expression": "Forward",
            "objects": [
              {
                "name": "State",
                "detail": "z1=0.7 → ReLU 0.7 → z2=0.66; target=1; loss=0.0578."
              }
            ]
          },
          {
            "expression": "Backward",
            "objects": [
              {
                "name": "State",
                "detail": "Output error -0.34; dw2=-0.238; dz1=-0.272."
              }
            ]
          },
          {
            "expression": "Accumulate",
            "objects": [
              {
                "name": "State",
                "detail": "dw1=-0.544; db1=-0.272. Finite difference agrees for this smooth input."
              }
            ]
          },
          {
            "expression": "Clip",
            "objects": [
              {
                "name": "State",
                "detail": "Global parameter norm 0.736318 is below threshold 1, so scale remains 1."
              }
            ]
          }
        ],
        "output": "forward z1 0.700000\nforward a1 (relu) 0.700000\nforward z2 0.660000\nloss 0.057800\ngrad dL/dz2 -0.340000\ngrad dL/dw2 -0.238000\ngrad dL/db2 -0.340000\ngrad dL/da1 -0.272000\ngrad dL/dz1 (thru relu) -0.272000\ngrad dL/dw1 -0.544000\ngrad dL/db1 -0.272000\ngrad dL/dx  -0.136000\nfinite-diff dL/dw1 -0.544000\nanalytic vs finite-diff error 0.000000\ngradient L2 norm 0.736318\nclip scale 1.000000\ndL/dw1 after clip -0.544000\ngradient after 10 sigmoid-slope multiplications 0.000001\n"
      }
    ]
  },
  {
    "id": "normalization",
    "scenarios": [
      {
        "id": "normalization-trace",
        "title": "Trace the supplied calculation",
        "file": "normalization.cpp",
        "code": "#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n\n// Normalization variants on a small 1-D tensor of 4 elements.\n// Demonstrates BatchNorm (statistics over batch), LayerNorm (over features),\n// GroupNorm (over subsets of features) and RMSNorm.\n// InstanceNorm requires a spatial axis and is explained in the lesson, not executed here.\n// Edit the input values, gamma and beta to explore affine rescaling.\n\nint main() {\n    // A batch of 2 samples each with 4 features (B=2, C=4)\n    // Stored row-major: row 0 = sample 0, row 1 = sample 1\n    const std::array<double, 8> data = {1.0, 2.0, 3.0, 4.0,   // sample 0\n                                         5.0, 6.0, 7.0, 8.0};  // sample 1\n    const int B = 2, C = 4;\n    const double eps = 1e-5;\n    // Affine parameters (one per channel for BatchNorm/GroupNorm)\n    const std::array<double, 4> gamma = {1.0, 1.0, 1.0, 1.0};\n    const std::array<double, 4> beta  = {0.0, 0.0, 0.0, 0.0};\n\n    std::cout << std::fixed << std::setprecision(6);\n\n    // ---- BatchNorm: normalize each feature (column) over the batch ----\n    std::cout << \"=== BatchNorm ===\\n\";\n    for (int c = 0; c < C; ++c) {\n        double mean = 0.0;\n        for (int b = 0; b < B; ++b) mean += data[b * C + c];\n        mean /= B;\n        double var = 0.0;\n        for (int b = 0; b < B; ++b) {\n            const double d = data[b * C + c] - mean;\n            var += d * d;\n        }\n        var /= B;\n        std::cout << \"channel \" << c << \" mean \" << mean << \" var \" << var << \"\\n\";\n        for (int b = 0; b < B; ++b) {\n            const double norm = (data[b * C + c] - mean) / std::sqrt(var + eps);\n            std::cout << \"  sample \" << b << \" normed \" << norm\n                      << \" out \" << gamma[c] * norm + beta[c] << \"\\n\";\n        }\n    }\n\n    // ---- LayerNorm: normalize each sample over all its features ----\n    std::cout << \"=== LayerNorm ===\\n\";\n    for (int b = 0; b < B; ++b) {\n        double mean = 0.0;\n        for (int c = 0; c < C; ++c) mean += data[b * C + c];\n        mean /= C;\n        double var = 0.0;\n        for (int c = 0; c < C; ++c) {\n            const double d = data[b * C + c] - mean;\n            var += d * d;\n        }\n        var /= C;\n        std::cout << \"sample \" << b << \" mean \" << mean << \" var \" << var << \"\\n\";\n        for (int c = 0; c < C; ++c) {\n            const double norm = (data[b * C + c] - mean) / std::sqrt(var + eps);\n            std::cout << \"  channel \" << c << \" normed \" << norm\n                      << \" out \" << gamma[c] * norm + beta[c] << \"\\n\";\n        }\n    }\n\n    // ---- GroupNorm: 2 groups of 2 channels each; normalize per sample per group ----\n    std::cout << \"=== GroupNorm (G=2) ===\\n\";\n    const int G = 2, group_size = C / G;\n    for (int b = 0; b < B; ++b) {\n        for (int g = 0; g < G; ++g) {\n            double mean = 0.0;\n            for (int i = 0; i < group_size; ++i) mean += data[b * C + g * group_size + i];\n            mean /= group_size;\n            double var = 0.0;\n            for (int i = 0; i < group_size; ++i) {\n                const double d = data[b * C + g * group_size + i] - mean;\n                var += d * d;\n            }\n            var /= group_size;\n            std::cout << \"sample \" << b << \" group \" << g\n                      << \" mean \" << mean << \" var \" << var << \"\\n\";\n            for (int i = 0; i < group_size; ++i) {\n                const int c = g * group_size + i;\n                const double norm = (data[b * C + c] - mean) / std::sqrt(var + eps);\n                std::cout << \"  channel \" << c << \" normed \" << norm\n                          << \" out \" << gamma[c] * norm + beta[c] << \"\\n\";\n            }\n        }\n    }\n\n    // ---- RMSNorm: normalize by RMS of features, no mean subtraction ----\n    std::cout << \"=== RMSNorm ===\\n\";\n    for (int b = 0; b < B; ++b) {\n        double rms2 = 0.0;\n        for (int c = 0; c < C; ++c) rms2 += data[b * C + c] * data[b * C + c];\n        rms2 /= C;\n        const double rms = std::sqrt(rms2 + eps);\n        std::cout << \"sample \" << b << \" rms \" << rms << \"\\n\";\n        for (int c = 0; c < C; ++c) {\n            const double norm = data[b * C + c] / rms;\n            std::cout << \"  channel \" << c << \" normed \" << norm\n                      << \" out \" << gamma[c] * norm + beta[c] << \"\\n\";\n        }\n    }\n\n    // Verify: LayerNorm output for sample 0, channel 0 should be negative\n    // (value 1 is below the mean of 2.5 for sample 0)\n    const double mean0 = (1.0 + 2.0 + 3.0 + 4.0) / 4.0;\n    // actual: ((-1.5)^2 + (-0.5)^2 + 0.5^2 + 1.5^2)/4 = (2.25+0.25+0.25+2.25)/4 = 1.25\n    const double var0c = ((1-mean0)*(1-mean0)+(2-mean0)*(2-mean0)+(3-mean0)*(3-mean0)+(4-mean0)*(4-mean0))/4.0;\n    const double expected = (1.0 - mean0) / std::sqrt(var0c + eps);\n    return expected < 0.0 ? 0 : 1;\n}\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Axes",
            "detail": "Input rows [1,2,3,4] and [5,6,7,8]."
          },
          {
            "label": "Batch",
            "detail": "Channel 0 values [1,5]: mean 3, population variance 4."
          },
          {
            "label": "Layer",
            "detail": "Sample 0 values [1,2,3,4]: mean 2.5, variance 1.25."
          },
          {
            "label": "Group",
            "detail": "With G=2, first group [1,2]: mean 1.5, variance 0.25. RMSNorm instead scales without centering."
          }
        ],
        "frames": [
          {
            "expression": "Axes",
            "objects": [
              {
                "name": "State",
                "detail": "Input rows [1,2,3,4] and [5,6,7,8]."
              }
            ]
          },
          {
            "expression": "Batch",
            "objects": [
              {
                "name": "State",
                "detail": "Channel 0 values [1,5]: mean 3, population variance 4."
              }
            ]
          },
          {
            "expression": "Layer",
            "objects": [
              {
                "name": "State",
                "detail": "Sample 0 values [1,2,3,4]: mean 2.5, variance 1.25."
              }
            ]
          },
          {
            "expression": "Group",
            "objects": [
              {
                "name": "State",
                "detail": "With G=2, first group [1,2]: mean 1.5, variance 0.25. RMSNorm instead scales without centering."
              }
            ]
          }
        ],
        "output": "=== BatchNorm ===\nchannel 0 mean 3.000000 var 4.000000\n  sample 0 normed -0.999999 out -0.999999\n  sample 1 normed 0.999999 out 0.999999\nchannel 1 mean 4.000000 var 4.000000\n  sample 0 normed -0.999999 out -0.999999\n  sample 1 normed 0.999999 out 0.999999\nchannel 2 mean 5.000000 var 4.000000\n  sample 0 normed -0.999999 out -0.999999\n  sample 1 normed 0.999999 out 0.999999\nchannel 3 mean 6.000000 var 4.000000\n  sample 0 normed -0.999999 out -0.999999\n  sample 1 normed 0.999999 out 0.999999\n=== LayerNorm ===\nsample 0 mean 2.500000 var 1.250000\n  channel 0 normed -1.341635 out -1.341635\n  channel 1 normed -0.447212 out -0.447212\n  channel 2 normed 0.447212 out 0.447212\n  channel 3 normed 1.341635 out 1.341635\nsample 1 mean 6.500000 var 1.250000\n  channel 0 normed -1.341635 out -1.341635\n  channel 1 normed -0.447212 out -0.447212\n  channel 2 normed 0.447212 out 0.447212\n  channel 3 normed 1.341635 out 1.341635\n=== GroupNorm (G=2) ===\nsample 0 group 0 mean 1.500000 var 0.250000\n  channel 0 normed -0.999980 out -0.999980\n  channel 1 normed 0.999980 out 0.999980\nsample 0 group 1 mean 3.500000 var 0.250000\n  channel 2 normed -0.999980 out -0.999980\n  channel 3 normed 0.999980 out 0.999980\nsample 1 group 0 mean 5.500000 var 0.250000\n  channel 0 normed -0.999980 out -0.999980\n  channel 1 normed 0.999980 out 0.999980\nsample 1 group 1 mean 7.500000 var 0.250000\n  channel 2 normed -0.999980 out -0.999980\n  channel 3 normed 0.999980 out 0.999980\n=== RMSNorm ===\nsample 0 rms 2.738615\n  channel 0 normed 0.365148 out 0.365148\n  channel 1 normed 0.730296 out 0.730296\n  channel 2 normed 1.095444 out 1.095444\n  channel 3 normed 1.460593 out 1.460593\nsample 1 rms 6.595454\n  channel 0 normed 0.758098 out 0.758098\n  channel 1 normed 0.909718 out 0.909718\n  channel 2 normed 1.061337 out 1.061337\n  channel 3 normed 1.212957 out 1.212957\n"
      }
    ]
  },
  {
    "id": "regularization",
    "scenarios": [
      {
        "id": "regularization-trace",
        "title": "Trace the supplied calculation",
        "file": "regularization.cpp",
        "code": "#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n\n// Regularization: L2 weight decay, L1 penalty and dropout mask.\n// Shows how each mechanism modifies the effective gradient or the network activations.\n// Edit lambda_l2, lambda_l1, drop_prob and seed to explore effects.\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // ---- Weight parameters and their data gradients ----\n    const std::array<double, 4> weights = {0.5, -1.2, 0.0, 2.3};\n    const std::array<double, 4> data_grads = {0.3, -0.1, 0.4, -0.8};\n    const double lambda_l2 = 0.01;  // L2 penalty coefficient\n    const double lambda_l1 = 0.005; // L1 penalty coefficient\n    const double lr        = 0.01;  // learning rate\n\n    std::cout << \"=== L2 weight decay (adds lambda*w to gradient) ===\\n\";\n    for (int i = 0; i < 4; ++i) {\n        const double reg_grad = data_grads[i] + lambda_l2 * weights[i];\n        const double updated  = weights[i] - lr * reg_grad;\n        std::cout << \"w[\" << i << \"] \" << weights[i]\n                  << \" data_grad \" << data_grads[i]\n                  << \" reg_grad \" << reg_grad\n                  << \" updated \" << updated << \"\\n\";\n    }\n\n    std::cout << \"=== L1 penalty (adds lambda*sign(w) to gradient) ===\\n\";\n    for (int i = 0; i < 4; ++i) {\n        double sign_w = 0.0;\n        if (weights[i] > 0) sign_w = 1.0;\n        else if (weights[i] < 0) sign_w = -1.0;\n        const double reg_grad = data_grads[i] + lambda_l1 * sign_w;\n        std::cout << \"w[\" << i << \"] \" << weights[i]\n                  << \" l1_grad \" << reg_grad << \"\\n\";\n    }\n\n    // ---- Dropout: Bernoulli mask at training time, scale at test time ----\n    std::cout << \"=== Dropout (p_drop=0.5, inverted scaling) ===\\n\";\n    // Simple LCG PRNG for determinism (no <random> dependency)\n    const std::array<double, 6> acts = {1.0, -0.5, 2.3, 0.0, -1.1, 0.8};\n    const double drop_prob = 0.5;\n    const double keep_prob = 1.0 - drop_prob;\n    // Fixed pseudo-random sequence (precomputed LCG with seed=42 and m=2^31-1)\n    const std::array<int, 6> rands = {7, 1, 5, 2, 8, 3}; // 0-9\n    std::cout << \"training (mask and scale by 1/keep):\\n\";\n    for (int i = 0; i < 6; ++i) {\n        const bool keep  = (rands[i] % 10) >= static_cast<int>(drop_prob * 10);\n        const double out = keep ? acts[i] / keep_prob : 0.0;\n        std::cout << \"  act[\" << i << \"] \" << acts[i]\n                  << \" keep \" << (keep ? 1 : 0)\n                  << \" out \" << out << \"\\n\";\n    }\n    std::cout << \"inference (no dropout, identity):\\n\";\n    for (int i = 0; i < 6; ++i)\n        std::cout << \"  act[\" << i << \"] \" << acts[i] << \"\\n\";\n\n    // ---- Overfitting demo: train loss vs validation loss diverge ----\n    // Simulate a simple overfit scenario with a quadratic model\n    std::cout << \"=== Overfitting indicator ===\\n\";\n    // train_loss decreasing, val_loss increasing after epoch 3\n    const std::array<double, 6> train_loss = {0.9, 0.6, 0.4, 0.25, 0.15, 0.08};\n    const std::array<double, 6> val_loss   = {0.95, 0.65, 0.5, 0.52, 0.58, 0.67};\n    int best_epoch = 0;\n    double best_val = val_loss[0];\n    for (int e = 0; e < 6; ++e) {\n        const bool overfit = val_loss[e] > best_val + 0.01;\n        std::cout << \"epoch \" << e\n                  << \" train \" << train_loss[e]\n                  << \" val \" << val_loss[e]\n                  << (overfit ? \" [overfit!]\" : \"\") << \"\\n\";\n        if (val_loss[e] < best_val) { best_val = val_loss[e]; best_epoch = e; }\n    }\n    std::cout << \"best epoch \" << best_epoch << \" val_loss \" << best_val << \"\\n\";\n\n    // Validation: best epoch should not be the last one\n    return best_epoch < 5 ? 0 : 1;\n}\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Penalty",
            "detail": "Weight 0.5, data gradient 0.3 and lambda 0.01 give L2-adjusted gradient 0.305."
          },
          {
            "label": "Update",
            "detail": "SGD learning rate 0.01 updates the weight to 0.49695."
          },
          {
            "label": "Dropout",
            "detail": "The fixed illustrative mask retains activation 1 and scales it to 2 at p=0.5."
          },
          {
            "label": "Validation",
            "detail": "In this supplied loss trace the best validation epoch is 2, with loss 0.5. Diagnose the cause before calling every gap overfitting."
          }
        ],
        "frames": [
          {
            "expression": "Penalty",
            "objects": [
              {
                "name": "State",
                "detail": "Weight 0.5, data gradient 0.3 and lambda 0.01 give L2-adjusted gradient 0.305."
              }
            ]
          },
          {
            "expression": "Update",
            "objects": [
              {
                "name": "State",
                "detail": "SGD learning rate 0.01 updates the weight to 0.49695."
              }
            ]
          },
          {
            "expression": "Dropout",
            "objects": [
              {
                "name": "State",
                "detail": "The fixed illustrative mask retains activation 1 and scales it to 2 at p=0.5."
              }
            ]
          },
          {
            "expression": "Validation",
            "objects": [
              {
                "name": "State",
                "detail": "In this supplied loss trace the best validation epoch is 2, with loss 0.5. Diagnose the cause before calling every gap overfitting."
              }
            ]
          }
        ],
        "output": "=== L2 weight decay (adds lambda*w to gradient) ===\nw[0] 0.500000 data_grad 0.300000 reg_grad 0.305000 updated 0.496950\nw[1] -1.200000 data_grad -0.100000 reg_grad -0.112000 updated -1.198880\nw[2] 0.000000 data_grad 0.400000 reg_grad 0.400000 updated -0.004000\nw[3] 2.300000 data_grad -0.800000 reg_grad -0.777000 updated 2.307770\n=== L1 penalty (adds lambda*sign(w) to gradient) ===\nw[0] 0.500000 l1_grad 0.305000\nw[1] -1.200000 l1_grad -0.105000\nw[2] 0.000000 l1_grad 0.400000\nw[3] 2.300000 l1_grad -0.795000\n=== Dropout (p_drop=0.5, inverted scaling) ===\ntraining (mask and scale by 1/keep):\n  act[0] 1.000000 keep 1 out 2.000000\n  act[1] -0.500000 keep 0 out 0.000000\n  act[2] 2.300000 keep 1 out 4.600000\n  act[3] 0.000000 keep 0 out 0.000000\n  act[4] -1.100000 keep 1 out -2.200000\n  act[5] 0.800000 keep 0 out 0.000000\ninference (no dropout, identity):\n  act[0] 1.000000\n  act[1] -0.500000\n  act[2] 2.300000\n  act[3] 0.000000\n  act[4] -1.100000\n  act[5] 0.800000\n=== Overfitting indicator ===\nepoch 0 train 0.900000 val 0.950000\nepoch 1 train 0.600000 val 0.650000\nepoch 2 train 0.400000 val 0.500000\nepoch 3 train 0.250000 val 0.520000 [overfit!]\nepoch 4 train 0.150000 val 0.580000 [overfit!]\nepoch 5 train 0.080000 val 0.670000 [overfit!]\nbest epoch 2 val_loss 0.500000\n"
      }
    ]
  },
  {
    "id": "ml-learning-setup",
    "scenarios": [
      {
        "id": "ml-learning-setup-trace",
        "title": "Trace the supplied calculation",
        "file": "ml_workflow.cpp",
        "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Miniature workflow: feature scaling, forward pass, batch MSE loss, one parameter update\nstruct Sample {\n    double feature;\n    double label;\n};\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // Train set of 4 samples (linear relation: y = 2 * x + 1 + small noise)\n    std::vector<Sample> train_set = {\n        {1.0, 3.1},\n        {2.0, 4.9},\n        {3.0, 7.2},\n        {4.0, 8.8}\n    };\n\n    // Validation sample\n    Sample val_sample{2.5, 6.0};\n\n    // Model parameters: y_hat = w * x + b\n    double w = 0.5; // initial guess\n    double b = 0.0;\n    const double lr = 0.05;\n\n    std::cout << \"Initial model: w = \" << w << \", b = \" << b << '\\n';\n\n    // One Epoch over the batch of size 4\n    double batch_loss = 0.0;\n    double grad_w = 0.0;\n    double grad_b = 0.0;\n    size_t batch_size = train_set.size();\n\n    for (const auto& s : train_set) {\n        double pred = w * s.feature + b;\n        double error = pred - s.label;\n        batch_loss += error * error;\n        // d(error^2)/dw = 2 * error * x\n        grad_w += (2.0 * error * s.feature) / static_cast<double>(batch_size);\n        grad_b += (2.0 * error) / static_cast<double>(batch_size);\n    }\n    batch_loss /= static_cast<double>(batch_size);\n\n    std::cout << \"Epoch 0 Batch MSE loss: \" << batch_loss << '\\n';\n    std::cout << \"Gradients: dL/dw = \" << grad_w << \", dL/db = \" << grad_b << '\\n';\n\n    // SGD update\n    w -= lr * grad_w;\n    b -= lr * grad_b;\n    std::cout << \"After update: w = \" << w << \", b = \" << b << '\\n';\n\n    // Validation evaluation\n    double val_pred = w * val_sample.feature + b;\n    double val_err = val_pred - val_sample.label;\n    double val_loss = val_err * val_err;\n    std::cout << \"Val sample (x=2.5, y=6.0) pred: \" << val_pred << \", loss: \" << val_loss << '\\n';\n\n    return (batch_loss > 0.0 && w > 0.5) ? 0 : 1;\n}\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Forward",
            "detail": "Initial w=0.5, b=0; batch MSE=25.175."
          },
          {
            "label": "Backward",
            "detail": "dw=-27.35, db=-9.5."
          },
          {
            "label": "Update",
            "detail": "Learning rate 0.05 produces w=1.8675, b=0.475."
          },
          {
            "label": "Validate",
            "detail": "Held-out x=2.5 predicts 5.14375; squared error against 6 is 0.733164."
          }
        ],
        "frames": [
          {
            "expression": "Forward",
            "objects": [
              {
                "name": "State",
                "detail": "Initial w=0.5, b=0; batch MSE=25.175."
              }
            ]
          },
          {
            "expression": "Backward",
            "objects": [
              {
                "name": "State",
                "detail": "dw=-27.35, db=-9.5."
              }
            ]
          },
          {
            "expression": "Update",
            "objects": [
              {
                "name": "State",
                "detail": "Learning rate 0.05 produces w=1.8675, b=0.475."
              }
            ]
          },
          {
            "expression": "Validate",
            "objects": [
              {
                "name": "State",
                "detail": "Held-out x=2.5 predicts 5.14375; squared error against 6 is 0.733164."
              }
            ]
          }
        ],
        "output": "Initial model: w = 0.500000, b = 0.000000\nEpoch 0 Batch MSE loss: 25.175000\nGradients: dL/dw = -27.350000, dL/db = -9.500000\nAfter update: w = 1.867500, b = 0.475000\nVal sample (x=2.5, y=6.0) pred: 5.143750, loss: 0.733164\n"
      }
    ]
  },
  {
    "id": "weight-init",
    "scenarios": [
      {
        "id": "weight-init-trace",
        "title": "Trace the supplied calculation",
        "file": "weight_init.cpp",
        "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n\n// Calculate standard deviations and uniform bounds for Xavier (Glorot) vs He (Kaiming)\nstruct InitBounds {\n    double std_normal;\n    double limit_uniform;\n};\n\nInitBounds xavier_init(int fan_in, int fan_out) {\n    // Xavier: Var = 2 / (fan_in + fan_out)\n    double var = 2.0 / static_cast<double>(fan_in + fan_out);\n    double std_dev = std::sqrt(var);\n    double limit = std::sqrt(3.0) * std_dev; // Uniform [-limit, limit] has variance = limit^2 / 3\n    return {std_dev, limit};\n}\n\nInitBounds he_init(int fan_in) {\n    // He / Kaiming (for ReLU): Var = 2 / fan_in\n    double var = 2.0 / static_cast<double>(fan_in);\n    double std_dev = std::sqrt(var);\n    double limit = std::sqrt(3.0) * std_dev;\n    return {std_dev, limit};\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    const int fan_in = 512;\n    const int fan_out = 256;\n\n    InitBounds xavier = xavier_init(fan_in, fan_out);\n    InitBounds he = he_init(fan_in);\n\n    std::cout << \"Layer dimensions: fan_in = \" << fan_in << \", fan_out = \" << fan_out << '\\n';\n    std::cout << \"Xavier / Glorot (tanh / sigmoid):\\n\";\n    std::cout << \"  Normal std: \" << xavier.std_normal << '\\n';\n    std::cout << \"  Uniform limit: +/- \" << xavier.limit_uniform << '\\n';\n\n    std::cout << \"He / Kaiming (ReLU):\\n\";\n    std::cout << \"  Normal std: \" << he.std_normal << '\\n';\n    std::cout << \"  Uniform limit: +/- \" << he.limit_uniform << '\\n';\n\n    // Verify expected relationship: He variance is larger by factor (fan_in+fan_out)/fan_in for same fan_in\n    double expected_he_std = std::sqrt(2.0 / 512.0);\n    std::cout << \"Verification He std: \" << expected_he_std << '\\n';\n\n    return (std::abs(he.std_normal - expected_he_std) < 1e-6) ? 0 : 1;\n}\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Fans",
            "detail": "fan_in=512 and fan_out=256."
          },
          {
            "label": "Xavier",
            "detail": "Variance 2/(512+256); standard deviation 0.051031."
          },
          {
            "label": "He",
            "detail": "Variance 2/512; standard deviation 0.0625."
          },
          {
            "label": "Uniform",
            "detail": "He bound sqrt(3×2/512)=0.108253. These are distribution parameters, not sampled-network performance."
          }
        ],
        "frames": [
          {
            "expression": "Fans",
            "objects": [
              {
                "name": "State",
                "detail": "fan_in=512 and fan_out=256."
              }
            ]
          },
          {
            "expression": "Xavier",
            "objects": [
              {
                "name": "State",
                "detail": "Variance 2/(512+256); standard deviation 0.051031."
              }
            ]
          },
          {
            "expression": "He",
            "objects": [
              {
                "name": "State",
                "detail": "Variance 2/512; standard deviation 0.0625."
              }
            ]
          },
          {
            "expression": "Uniform",
            "objects": [
              {
                "name": "State",
                "detail": "He bound sqrt(3×2/512)=0.108253. These are distribution parameters, not sampled-network performance."
              }
            ]
          }
        ],
        "output": "Layer dimensions: fan_in = 512, fan_out = 256\nXavier / Glorot (tanh / sigmoid):\n  Normal std: 0.051031\n  Uniform limit: +/- 0.088388\nHe / Kaiming (ReLU):\n  Normal std: 0.062500\n  Uniform limit: +/- 0.108253\nVerification He std: 0.062500\n"
      }
    ]
  },
  {
    "id": "residual-blocks",
    "scenarios": [
      {
        "id": "residual-blocks-trace",
        "title": "Trace the supplied calculation",
        "file": "residual_blocks.cpp",
        "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Simulate a Bottleneck Residual Block with skip connection\n// y = relu(F(x) + x) where F(x) = W2 * relu(W1 * x)\n// Gradient: dL/dx = dL/dy * (1 + dF/dx) -- identity ensures gradient signal never collapses to zero\n\ndouble relu(double v) {\n    return v > 0.0 ? v : 0.0;\n}\n\ndouble relu_grad(double v) {\n    return v > 0.0 ? 1.0 : 0.0;\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // Scalar illustration of bottleneck residual unit\n    double x = 1.2;\n    double w1 = 0.5; // 1x1 reduce\n    double w2 = 1.4; // 3x3 + 1x1 expand\n\n    // Forward through residual branch F(x)\n    double z1 = w1 * x;\n    double a1 = relu(z1);\n    double fx = w2 * a1;\n\n    // Additive skip connection\n    double sum = fx + x;\n    double y = relu(sum);\n\n    std::cout << \"Input x: \" << x << '\\n';\n    std::cout << \"Branch F(x): \" << fx << '\\n';\n    std::cout << \"Sum (F(x) + x): \" << sum << '\\n';\n    std::cout << \"Output y: \" << y << '\\n';\n\n    // Upstream gradient from subsequent layers\n    double dL_dy = 1.0;\n    double dL_dsum = dL_dy * relu_grad(sum);\n\n    // Gradient through residual branch\n    double dL_dfx = dL_dsum;\n    double dL_da1 = dL_dfx * w2;\n    double dL_dz1 = dL_da1 * relu_grad(z1);\n    double dL_dx_branch = dL_dz1 * w1;\n\n    // Gradient through identity shortcut\n    double dL_dx_skip = dL_dsum * 1.0;\n\n    // Total gradient back to input x\n    double dL_dx_total = dL_dx_branch + dL_dx_skip;\n\n    std::cout << \"Gradient via branch: \" << dL_dx_branch << '\\n';\n    std::cout << \"Gradient via identity skip: \" << dL_dx_skip << '\\n';\n    std::cout << \"Total dL/dx: \" << dL_dx_total << '\\n';\n\n    // Even if branch weights were zero (untrained block), identity passes 1.0 gradient!\n    double zero_w_branch_grad = 0.0;\n    double zero_w_total_grad = zero_w_branch_grad + dL_dx_skip;\n    std::cout << \"Zero-branch total grad highway: \" << zero_w_total_grad << '\\n';\n\n    return (dL_dx_total == dL_dx_branch + dL_dx_skip && dL_dx_skip == 1.0) ? 0 : 1;\n}\n\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Branch",
            "detail": "Input 1.2 and branch multiplier 0.7 produce 0.84."
          },
          {
            "label": "Merge",
            "detail": "Identity 1.2 + branch 0.84 = 2.04; final ReLU is active."
          },
          {
            "label": "Backward",
            "detail": "With upstream 1, branch contributes 0.7 and identity contributes 1."
          },
          {
            "label": "Total",
            "detail": "dx=1.7 in this example. Setting a smooth residual derivative to -1 could cancel the identity contribution."
          }
        ],
        "frames": [
          {
            "expression": "Branch",
            "objects": [
              {
                "name": "State",
                "detail": "Input 1.2 and branch multiplier 0.7 produce 0.84."
              }
            ]
          },
          {
            "expression": "Merge",
            "objects": [
              {
                "name": "State",
                "detail": "Identity 1.2 + branch 0.84 = 2.04; final ReLU is active."
              }
            ]
          },
          {
            "expression": "Backward",
            "objects": [
              {
                "name": "State",
                "detail": "With upstream 1, branch contributes 0.7 and identity contributes 1."
              }
            ]
          },
          {
            "expression": "Total",
            "objects": [
              {
                "name": "State",
                "detail": "dx=1.7 in this example. Setting a smooth residual derivative to -1 could cancel the identity contribution."
              }
            ]
          }
        ],
        "output": "Input x: 1.200000\nBranch F(x): 0.840000\nSum (F(x) + x): 2.040000\nOutput y: 2.040000\nGradient via branch: 0.700000\nGradient via identity skip: 1.000000\nTotal dL/dx: 1.700000\nZero-branch total grad highway: 1.000000\n"
      }
    ]
  },
  {
    "id": "feature-pyramids",
    "scenarios": [
      {
        "id": "feature-pyramids-trace",
        "title": "Trace the supplied calculation",
        "file": "feature_pyramids.cpp",
        "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Feature Pyramid Network (FPN) top-down lateral pathway simulation\n// Backbone feature maps:\n// C3: 8x8 spatial, stride 8\n// C4: 4x4 spatial, stride 16\n// C5: 2x2 spatial, stride 32\n//\n// FPN construction:\n// P5 = Conv1x1(C5)\n// P4 = Conv1x1(C4) + Upsample2x(P5)\n// P3 = Conv1x1(C3) + Upsample2x(P4)\n\n// 2x Nearest-neighbor upsampling for a 1D row (illustrative spatial grid)\nstd::vector<double> upsample_2x(const std::vector<double>& in) {\n    std::vector<double> out(in.size() * 2);\n    for (size_t i = 0; i < in.size(); ++i) {\n        out[2 * i] = in[i];\n        out[2 * i + 1] = in[i];\n    }\n    return out;\n}\n\n// 1x1 conv simulation (scalar scale factor)\nstd::vector<double> conv_1x1(const std::vector<double>& in, double weight) {\n    std::vector<double> out(in.size());\n    for (size_t i = 0; i < in.size(); ++i) {\n        out[i] = in[i] * weight;\n    }\n    return out;\n}\n\nstd::vector<double> add_tensors(const std::vector<double>& a, const std::vector<double>& b) {\n    std::vector<double> out(a.size());\n    for (size_t i = 0; i < a.size(); ++i) {\n        out[i] = a[i] + b[i];\n    }\n    return out;\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // C5: coarse resolution (2 elements), high semantic level\n    std::vector<double> C5 = {10.0, 20.0};\n    // C4: medium resolution (4 elements)\n    std::vector<double> C4 = {1.0, 2.0, 3.0, 4.0};\n    // C3: fine resolution (8 elements), low semantic level\n    std::vector<double> C3 = {0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8};\n\n    const double lateral_weight = 0.5;\n\n    // Top-down path\n    // 1. P5 is projection of C5\n    std::vector<double> P5 = conv_1x1(C5, lateral_weight);\n\n    // 2. P4 = lateral(C4) + upsample(P5)\n    std::vector<double> P5_up = upsample_2x(P5);\n    std::vector<double> C4_lat = conv_1x1(C4, lateral_weight);\n    std::vector<double> P4 = add_tensors(C4_lat, P5_up);\n\n    // 3. P3 = lateral(C3) + upsample(P4)\n    std::vector<double> P4_up = upsample_2x(P4);\n    std::vector<double> C3_lat = conv_1x1(C3, lateral_weight);\n    std::vector<double> P3 = add_tensors(C3_lat, P4_up);\n\n    std::cout << \"P5 (size \" << P5.size() << \", stride 32):\\n\";\n    for (double v : P5) std::cout << \"  \" << v;\n    std::cout << '\\n';\n\n    std::cout << \"P4 (size \" << P4.size() << \", stride 16):\\n\";\n    for (double v : P4) std::cout << \"  \" << v;\n    std::cout << '\\n';\n\n    std::cout << \"P3 (size \" << P3.size() << \", stride 8):\\n\";\n    for (double v : P3) std::cout << \"  \" << v;\n    std::cout << '\\n';\n\n    return (P5.size() == 2 && P4.size() == 4 && P3.size() == 8) ? 0 : 1;\n}\n\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Coarse",
            "detail": "P5 has two values [5,10] in this 1D illustration."
          },
          {
            "label": "Upsample",
            "detail": "Repeat nearest values to align with a four-value lateral map."
          },
          {
            "label": "Lateral add",
            "detail": "P4 becomes [5.5,6,11.5,12]."
          },
          {
            "label": "Finer merge",
            "detail": "P3 has eight values, starting 5.55,5.6. A full 2D FPN also needs projections, smoothing and coordinate contracts."
          }
        ],
        "frames": [
          {
            "expression": "Coarse",
            "objects": [
              {
                "name": "State",
                "detail": "P5 has two values [5,10] in this 1D illustration."
              }
            ]
          },
          {
            "expression": "Upsample",
            "objects": [
              {
                "name": "State",
                "detail": "Repeat nearest values to align with a four-value lateral map."
              }
            ]
          },
          {
            "expression": "Lateral add",
            "objects": [
              {
                "name": "State",
                "detail": "P4 becomes [5.5,6,11.5,12]."
              }
            ]
          },
          {
            "expression": "Finer merge",
            "objects": [
              {
                "name": "State",
                "detail": "P3 has eight values, starting 5.55,5.6. A full 2D FPN also needs projections, smoothing and coordinate contracts."
              }
            ]
          }
        ],
        "output": "P5 (size 2, stride 32):\n  5.000000  10.000000\nP4 (size 4, stride 16):\n  5.500000  6.000000  11.500000  12.000000\nP3 (size 8, stride 8):\n  5.550000  5.600000  6.150000  6.200000  11.750000  11.800000  12.350000  12.400000\n"
      }
    ]
  },
  {
    "id": "anchor-decode",
    "scenarios": [
      {
        "id": "anchor-decode-trace",
        "title": "Trace the supplied calculation",
        "file": "anchor_decode.cpp",
        "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n\n// Decode detector head predictions to absolute image bounding box coordinates\n// YOLO-style anchor decoding:\n// bx = (2 * sigma(tx) - 0.5 + cx) * stride\n// by = (2 * sigma(ty) - 0.5 + cy) * stride\n// bw = anchor_w * (2 * sigma(tw))^2\n// bh = anchor_h * (2 * sigma(th))^2\n\ndouble sigmoid(double x) {\n    if (x >= 0.0) return 1.0 / (1.0 + std::exp(-x));\n    double e = std::exp(x);\n    return e / (1.0 + e);\n}\n\nstruct BoxXYXY {\n    double x1, y1, x2, y2;\n};\n\nBoxXYXY decode_box(double tx, double ty, double tw, double th,\n                   int cx, int cy, double stride,\n                   double anchor_w, double anchor_h) {\n    // Center coordinates\n    double bx = (2.0 * sigmoid(tx) - 0.5 + static_cast<double>(cx)) * stride;\n    double by = (2.0 * sigmoid(ty) - 0.5 + static_cast<double>(cy)) * stride;\n\n    // Dimensions\n    double sw = 2.0 * sigmoid(tw);\n    double sh = 2.0 * sigmoid(th);\n    double bw = anchor_w * (sw * sw);\n    double bh = anchor_h * (sh * sh);\n\n    // Convert center-size (cx, cy, w, h) to corner (x1, y1, x2, y2)\n    return {\n        bx - bw * 0.5,\n        by - bh * 0.5,\n        bx + bw * 0.5,\n        by + bh * 0.5\n    };\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // Feature map cell (cx=4, cy=3) at stride 16 (input image coordinates: 64x48)\n    const int cx = 4;\n    const int cy = 3;\n    const double stride = 16.0;\n\n    // Prior anchor box dimensions (e.g. car anchor: 64x32)\n    const double anchor_w = 64.0;\n    const double anchor_h = 32.0;\n\n    // Raw logits from detector head:\n    // tx = 0.0 -> sigma(tx)=0.5 -> offset = 0.5 -> center exactly on cell center\n    // tw = 0.0 -> sigma(tw)=0.5 -> sw = 1.0 -> bw = anchor_w * 1.0\n    double tx = 0.0, ty = 0.0, tw = 0.0, th = 0.0;\n\n    BoxXYXY box = decode_box(tx, ty, tw, th, cx, cy, stride, anchor_w, anchor_h);\n\n    std::cout << \"Grid cell: (\" << cx << \", \" << cy << \"), Stride: \" << stride << '\\n';\n    std::cout << \"Decoded corner coordinates (x1, y1, x2, y2):\\n\";\n    std::cout << \"  x1: \" << box.x1 << \", y1: \" << box.y1 << '\\n';\n    std::cout << \"  x2: \" << box.x2 << \", y2: \" << box.y2 << '\\n';\n\n    double center_x = (box.x1 + box.x2) * 0.5;\n    double center_y = (box.y1 + box.y2) * 0.5;\n    double width = box.x2 - box.x1;\n    double height = box.y2 - box.y1;\n\n    std::cout << \"Decoded center: (\" << center_x << \", \" << center_y << \")\\n\";\n    std::cout << \"Decoded size: (\" << width << \", \" << height << \")\\n\";\n\n    // Expected center: (4 + 0.5) * 16 = 72, (3 + 0.5) * 16 = 56\n    bool ok = (std::abs(center_x - 72.0) < 1e-5 &&\n               std::abs(center_y - 56.0) < 1e-5 &&\n               std::abs(width - anchor_w) < 1e-5 &&\n               std::abs(height - anchor_h) < 1e-5);\n\n    return ok ? 0 : 1;\n}\n\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Prior",
            "detail": "Cell (4,3), stride 16, anchor size (64,32), zero logits."
          },
          {
            "label": "Center",
            "detail": "Sigmoid(0)=0.5, so center=(72,56)."
          },
          {
            "label": "Extent",
            "detail": "Zero size logits leave anchor size unchanged: (64,32)."
          },
          {
            "label": "Corners",
            "detail": "(40,40) to (104,72). This is the declared anchor-based decoder only."
          }
        ],
        "frames": [
          {
            "expression": "Prior",
            "objects": [
              {
                "name": "State",
                "detail": "Cell (4,3), stride 16, anchor size (64,32), zero logits."
              }
            ]
          },
          {
            "expression": "Center",
            "objects": [
              {
                "name": "State",
                "detail": "Sigmoid(0)=0.5, so center=(72,56)."
              }
            ]
          },
          {
            "expression": "Extent",
            "objects": [
              {
                "name": "State",
                "detail": "Zero size logits leave anchor size unchanged: (64,32)."
              }
            ]
          },
          {
            "expression": "Corners",
            "objects": [
              {
                "name": "State",
                "detail": "(40,40) to (104,72). This is the declared anchor-based decoder only."
              }
            ]
          }
        ],
        "output": "Grid cell: (4, 3), Stride: 16.000000\nDecoded corner coordinates (x1, y1, x2, y2):\n  x1: 40.000000, y1: 40.000000\n  x2: 104.000000, y2: 72.000000\nDecoded center: (72.000000, 56.000000)\nDecoded size: (64.000000, 32.000000)\n"
      }
    ]
  },
  {
    "id": "nms-suppression",
    "scenarios": [
      {
        "id": "nms-suppression-trace",
        "title": "Trace the supplied calculation",
        "file": "nms_suppression.cpp",
        "code": "#include <algorithm>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Non-Maximum Suppression (NMS) for object detection\nstruct BBox {\n    int id;\n    double score;\n    double x1, y1, x2, y2;\n};\n\n// Calculate Intersection over Union (IoU) of two boxes\ndouble calculate_iou(const BBox& a, const BBox& b) {\n    double inter_x1 = std::max(a.x1, b.x1);\n    double inter_y1 = std::max(a.y1, b.y1);\n    double inter_x2 = std::min(a.x2, b.x2);\n    double inter_y2 = std::min(a.y2, b.y2);\n\n    double inter_w = std::max(0.0, inter_x2 - inter_x1);\n    double inter_h = std::max(0.0, inter_y2 - inter_y1);\n    double inter_area = inter_w * inter_h;\n\n    double area_a = (a.x2 - a.x1) * (a.y2 - a.y1);\n    double area_b = (b.x2 - b.x1) * (b.y2 - b.y1);\n    double union_area = area_a + area_b - inter_area;\n\n    if (union_area <= 0.0) return 0.0;\n    return inter_area / union_area;\n}\n\n// Greedy NMS\nstd::vector<BBox> non_max_suppression(std::vector<BBox> boxes, double iou_threshold) {\n    // 1. Sort boxes by confidence score descending\n    std::sort(boxes.begin(), boxes.end(), [](const BBox& a, const BBox& b) {\n        return a.score > b.score;\n    });\n\n    std::vector<BBox> kept;\n    std::vector<bool> suppressed(boxes.size(), false);\n\n    for (size_t i = 0; i < boxes.size(); ++i) {\n        if (suppressed[i]) continue;\n        kept.push_back(boxes[i]);\n\n        for (size_t j = i + 1; j < boxes.size(); ++j) {\n            if (suppressed[j]) continue;\n            double iou = calculate_iou(boxes[i], boxes[j]);\n            if (iou > iou_threshold) {\n                suppressed[j] = true;\n            }\n        }\n    }\n    return kept;\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(4);\n\n    // Three detection candidates for one vehicle, plus one separate vehicle\n    std::vector<BBox> proposals = {\n        {1, 0.92, 100.0, 100.0, 200.0, 200.0}, // primary detection (100x100)\n        {2, 0.78, 105.0, 102.0, 202.0, 198.0}, // duplicate slightly shifted\n        {3, 0.65,  95.0,  98.0, 195.0, 205.0}, // another duplicate\n        {4, 0.88, 300.0, 300.0, 400.0, 400.0}  // separate object far away\n    };\n\n    double iou_1_2 = calculate_iou(proposals[0], proposals[1]);\n    double iou_1_4 = calculate_iou(proposals[0], proposals[3]);\n\n    std::cout << \"IoU between Box 1 and duplicate Box 2: \" << iou_1_2 << '\\n';\n    std::cout << \"IoU between Box 1 and separate Box 4: \" << iou_1_4 << '\\n';\n\n    const double iou_thresh = 0.5;\n    std::vector<BBox> final_boxes = non_max_suppression(proposals, iou_thresh);\n\n    std::cout << \"Input proposals: \" << proposals.size() << '\\n';\n    std::cout << \"Kept detections after NMS (threshold \" << iou_thresh << \"):\\n\";\n    for (const auto& b : final_boxes) {\n        std::cout << \"  Box \" << b.id << \" (score: \" << b.score << \") [\"\n                  << b.x1 << \", \" << b.y1 << \", \" << b.x2 << \", \" << b.y2 << \"]\\n\";\n    }\n\n    // Expected: Box 1 (0.92) kept, Box 2 and 3 suppressed, Box 4 (0.88) kept\n    bool ok = (final_boxes.size() == 2 &&\n               final_boxes[0].id == 1 &&\n               final_boxes[1].id == 4);\n\n    return ok ? 0 : 1;\n}\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Rank",
            "detail": "Four proposals are sorted by score."
          },
          {
            "label": "Overlap",
            "detail": "Box 1 and duplicate Box 2 have IoU 0.8948."
          },
          {
            "label": "Suppress",
            "detail": "At threshold 0.5, discard qualifying lower-score overlaps."
          },
          {
            "label": "Keep",
            "detail": "Boxes 1 and 4 remain. Overlap alone does not prove two boxes refer to the same real object."
          }
        ],
        "frames": [
          {
            "expression": "Rank",
            "objects": [
              {
                "name": "State",
                "detail": "Four proposals are sorted by score."
              }
            ]
          },
          {
            "expression": "Overlap",
            "objects": [
              {
                "name": "State",
                "detail": "Box 1 and duplicate Box 2 have IoU 0.8948."
              }
            ]
          },
          {
            "expression": "Suppress",
            "objects": [
              {
                "name": "State",
                "detail": "At threshold 0.5, discard qualifying lower-score overlaps."
              }
            ]
          },
          {
            "expression": "Keep",
            "objects": [
              {
                "name": "State",
                "detail": "Boxes 1 and 4 remain. Overlap alone does not prove two boxes refer to the same real object."
              }
            ]
          }
        ],
        "output": "IoU between Box 1 and duplicate Box 2: 0.8948\nIoU between Box 1 and separate Box 4: 0.0000\nInput proposals: 4\nKept detections after NMS (threshold 0.5000):\n  Box 1 (score: 0.9200) [100.0000, 100.0000, 200.0000, 200.0000]\n  Box 4 (score: 0.8800) [300.0000, 300.0000, 400.0000, 400.0000]\n"
      }
    ]
  },
  {
    "id": "segmentation-unet",
    "scenarios": [
      {
        "id": "segmentation-unet-trace",
        "title": "Trace the supplied calculation",
        "file": "segmentation_unet.cpp",
        "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Semantic segmentation mask loss calculation: BCE + Dice Loss\n// Dice coefficient = (2 * |P ∩ G| + eps) / (|P| + |G| + eps)\n// Dice loss = 1 - Dice coefficient\n\ndouble sigmoid(double x) {\n    if (x >= 0.0) return 1.0 / (1.0 + std::exp(-x));\n    double e = std::exp(x);\n    return e / (1.0 + e);\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // Simulated 4-pixel output mask (e.g. lane line segmentation)\n    // Ground truth binary mask: 1 = lane, 0 = road\n    std::vector<double> targets = {1.0, 1.0, 0.0, 0.0};\n\n    // Raw logits from segmentation head\n    std::vector<double> logits = {2.2, 0.8, -1.5, -3.0};\n\n    // Forward probabilities\n    std::vector<double> preds(logits.size());\n    for (size_t i = 0; i < logits.size(); ++i) {\n        preds[i] = sigmoid(logits[i]);\n    }\n\n    std::cout << \"Pixel predictions vs targets:\\n\";\n    for (size_t i = 0; i < preds.size(); ++i) {\n        std::cout << \"  Pixel \" << i << \": pred=\" << preds[i]\n                  << \" (target=\" << targets[i] << \")\\n\";\n    }\n\n    // Binary Cross Entropy (BCE) Loss\n    double bce_loss = 0.0;\n    for (size_t i = 0; i < preds.size(); ++i) {\n        double p = std::max(1e-7, std::min(1.0 - 1e-7, preds[i]));\n        double y = targets[i];\n        bce_loss += -(y * std::log(p) + (1.0 - y) * std::log(1.0 - p));\n    }\n    bce_loss /= static_cast<double>(preds.size());\n\n    // Dice Loss\n    const double eps = 1e-5;\n    double intersection = 0.0;\n    double sum_preds = 0.0;\n    double sum_targets = 0.0;\n\n    for (size_t i = 0; i < preds.size(); ++i) {\n        intersection += preds[i] * targets[i];\n        sum_preds += preds[i];\n        sum_targets += targets[i];\n    }\n\n    double dice_coeff = (2.0 * intersection + eps) / (sum_preds + sum_targets + eps);\n    double dice_loss = 1.0 - dice_coeff;\n\n    // Combined Loss: 0.5 * BCE + 0.5 * Dice\n    double total_loss = 0.5 * bce_loss + 0.5 * dice_loss;\n\n    std::cout << \"BCE loss: \" << bce_loss << '\\n';\n    std::cout << \"Dice coefficient: \" << dice_coeff << \" (Dice loss: \" << dice_loss << \")\\n\";\n    std::cout << \"Combined segmentation loss: \" << total_loss << '\\n';\n\n    return (total_loss > 0.0 && dice_coeff > 0.5) ? 0 : 1;\n}\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Scores",
            "detail": "Four probabilities: 0.900250,0.689974,0.182426,0.047426. Targets: 1,1,0,0."
          },
          {
            "label": "BCE",
            "detail": "Mean binary cross-entropy is 0.181546."
          },
          {
            "label": "Overlap",
            "detail": "Soft Dice is 0.832562 under this declared reduction and epsilon."
          },
          {
            "label": "Combine",
            "detail": "Equal mixing of BCE and Dice loss produces 0.174492. This is loss arithmetic, not a running U-Net."
          }
        ],
        "frames": [
          {
            "expression": "Scores",
            "objects": [
              {
                "name": "State",
                "detail": "Four probabilities: 0.900250,0.689974,0.182426,0.047426. Targets: 1,1,0,0."
              }
            ]
          },
          {
            "expression": "BCE",
            "objects": [
              {
                "name": "State",
                "detail": "Mean binary cross-entropy is 0.181546."
              }
            ]
          },
          {
            "expression": "Overlap",
            "objects": [
              {
                "name": "State",
                "detail": "Soft Dice is 0.832562 under this declared reduction and epsilon."
              }
            ]
          },
          {
            "expression": "Combine",
            "objects": [
              {
                "name": "State",
                "detail": "Equal mixing of BCE and Dice loss produces 0.174492. This is loss arithmetic, not a running U-Net."
              }
            ]
          }
        ],
        "output": "Pixel predictions vs targets:\n  Pixel 0: pred=0.900250 (target=1.000000)\n  Pixel 1: pred=0.689974 (target=1.000000)\n  Pixel 2: pred=0.182426 (target=0.000000)\n  Pixel 3: pred=0.047426 (target=0.000000)\nBCE loss: 0.181546\nDice coefficient: 0.832562 (Dice loss: 0.167438)\nCombined segmentation loss: 0.174492\n"
      }
    ]
  },
  {
    "id": "vision-attention",
    "scenarios": [
      {
        "id": "vision-attention-trace",
        "title": "Trace the supplied calculation",
        "file": "vision_attention.cpp",
        "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Scaled Dot-Product Attention:\n// Attention(Q, K, V) = softmax(Q * K^T / sqrt(d_k)) * V\n// 3 tokens, embedding dimension d_k = 4\n\nstd::vector<double> softmax_row(const std::vector<double>& row) {\n    double max_v = -1e9;\n    for (double v : row) if (v > max_v) max_v = v;\n\n    double sum = 0.0;\n    std::vector<double> exp_row(row.size());\n    for (size_t i = 0; i < row.size(); ++i) {\n        exp_row[i] = std::exp(row[i] - max_v);\n        sum += exp_row[i];\n    }\n    for (size_t i = 0; i < row.size(); ++i) {\n        exp_row[i] /= sum;\n    }\n    return exp_row;\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(4);\n\n    const int N = 3;  // tokens / patch tokens\n    const int D = 4;  // head dimension d_k\n    const double scale = 1.0 / std::sqrt(static_cast<double>(D));\n\n    // Q: [3, 4]\n    std::vector<std::vector<double>> Q = {\n        {1.0, 0.0, 1.0, 0.0},\n        {0.0, 1.0, 0.0, 1.0},\n        {1.0, 1.0, 0.0, 0.0}\n    };\n\n    // K: [3, 4]\n    std::vector<std::vector<double>> K = {\n        {1.0, 0.0, 1.0, 0.0},\n        {0.0, 1.0, 0.0, 1.0},\n        {0.5, 0.5, 0.5, 0.5}\n    };\n\n    // V: [3, 4]\n    std::vector<std::vector<double>> V = {\n        {10.0, 0.0, 0.0, 0.0},\n        {0.0, 20.0, 0.0, 0.0},\n        {0.0, 0.0, 30.0, 0.0}\n    };\n\n    // 1. Compute raw scores: S = Q * K^T * scale [3, 3]\n    std::vector<std::vector<double>> scores(N, std::vector<double>(N, 0.0));\n    for (int i = 0; i < N; ++i) {\n        for (int j = 0; j < N; ++j) {\n            double dot = 0.0;\n            for (int k = 0; k < D; ++k) {\n                dot += Q[i][k] * K[j][k];\n            }\n            scores[i][j] = dot * scale;\n        }\n    }\n\n    // 2. Softmax along last axis (columns) -> Attention Weights A [3, 3]\n    std::vector<std::vector<double>> A(N);\n    for (int i = 0; i < N; ++i) {\n        A[i] = softmax_row(scores[i]);\n    }\n\n    std::cout << \"Attention weights matrix A (rows sum to 1.0):\\n\";\n    for (int i = 0; i < N; ++i) {\n        std::cout << \"  Token \" << i << \": [ \";\n        double row_sum = 0.0;\n        for (int j = 0; j < N; ++j) {\n            std::cout << A[i][j] << ' ';\n            row_sum += A[i][j];\n        }\n        std::cout << \"] (sum: \" << row_sum << \")\\n\";\n    }\n\n    // 3. Output = A * V [3, 4]\n    std::vector<std::vector<double>> Out(N, std::vector<double>(D, 0.0));\n    for (int i = 0; i < N; ++i) {\n        for (int j = 0; j < D; ++j) {\n            for (int k = 0; k < N; ++k) {\n                Out[i][j] += A[i][k] * V[k][j];\n            }\n        }\n    }\n\n    std::cout << \"Contextualized output tokens (A * V):\\n\";\n    for (int i = 0; i < N; ++i) {\n        std::cout << \"  Out \" << i << \": [ \";\n        for (int j = 0; j < D; ++j) {\n            std::cout << Out[i][j] << ' ';\n        }\n        std::cout << \"]\\n\";\n    }\n\n    return (std::abs(A[0][0] - 0.5065) < 0.001) ? 0 : 1;\n}\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Score",
            "detail": "Form QKᵀ/sqrt(d_k) for the three-token example."
          },
          {
            "label": "Normalize",
            "detail": "First attention row is [0.5065,0.1863,0.3072]; rows sum to one."
          },
          {
            "label": "Aggregate",
            "detail": "Multiply each row by V. Output token 0 begins [5.0648,3.7265,9.2159]."
          },
          {
            "label": "Interpret",
            "detail": "Token 2 has a uniform row, yielding [3.3333,6.6667,10,0]. This is one toy head."
          }
        ],
        "frames": [
          {
            "expression": "Score",
            "objects": [
              {
                "name": "State",
                "detail": "Form QKᵀ/sqrt(d_k) for the three-token example."
              }
            ]
          },
          {
            "expression": "Normalize",
            "objects": [
              {
                "name": "State",
                "detail": "First attention row is [0.5065,0.1863,0.3072]; rows sum to one."
              }
            ]
          },
          {
            "expression": "Aggregate",
            "objects": [
              {
                "name": "State",
                "detail": "Multiply each row by V. Output token 0 begins [5.0648,3.7265,9.2159]."
              }
            ]
          },
          {
            "expression": "Interpret",
            "objects": [
              {
                "name": "State",
                "detail": "Token 2 has a uniform row, yielding [3.3333,6.6667,10,0]. This is one toy head."
              }
            ]
          }
        ],
        "output": "Attention weights matrix A (rows sum to 1.0):\n  Token 0: [ 0.5065 0.1863 0.3072 ] (sum: 1.0000)\n  Token 1: [ 0.1863 0.5065 0.3072 ] (sum: 1.0000)\n  Token 2: [ 0.3333 0.3333 0.3333 ] (sum: 1.0000)\nContextualized output tokens (A * V):\n  Out 0: [ 5.0648 3.7265 9.2159 0.0000 ]\n  Out 1: [ 1.8632 10.1296 9.2159 0.0000 ]\n  Out 2: [ 3.3333 6.6667 10.0000 0.0000 ]\n"
      }
    ]
  },
  {
    "id": "quantization-int8",
    "scenarios": [
      {
        "id": "quantization-int8-trace",
        "title": "Trace the supplied calculation",
        "file": "quantization_int8.cpp",
        "code": "#include <algorithm>\n#include <cmath>\n#include <cstdint>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Uniform affine quantization:\n// q = clamp(round(x / scale) + zero_point, q_min, q_max)\n// x_hat = (q - zero_point) * scale\n\nstruct QuantParams {\n    double scale;\n    int32_t zero_point;\n};\n\n// Asymmetric quantization for activations (range [x_min, x_max])\nQuantParams calc_asym_params(double x_min, double x_max, int32_t q_min = -128, int32_t q_max = 127) {\n    x_min = std::min(x_min, 0.0);\n    x_max = std::max(x_max, 0.0);\n    double scale = (x_max - x_min) / static_cast<double>(q_max - q_min);\n    if (scale == 0.0) scale = 1.0;\n    int32_t zp = static_cast<int32_t>(std::round(static_cast<double>(q_min) - x_min / scale));\n    zp = std::max(q_min, std::min(q_max, zp));\n    return {scale, zp};\n}\n\nint8_t quantize(double x, const QuantParams& p) {\n    double val = std::round(x / p.scale) + static_cast<double>(p.zero_point);\n    val = std::max(-128.0, std::min(127.0, val));\n    return static_cast<int8_t>(val);\n}\n\ndouble dequantize(int8_t q, const QuantParams& p) {\n    return (static_cast<double>(q) - static_cast<double>(p.zero_point)) * p.scale;\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // Simulated float activation tensor [4 values]\n    std::vector<double> activations = {-3.5, 0.0, 1.25, 7.8};\n\n    double x_min = *std::min_element(activations.begin(), activations.end());\n    double x_max = *std::max_element(activations.begin(), activations.end());\n\n    QuantParams params = calc_asym_params(x_min, x_max);\n    std::cout << \"Dynamic range: [\" << x_min << \", \" << x_max << \"]\\n\";\n    std::cout << \"Quantization Scale: \" << params.scale << \", Zero-Point: \" << params.zero_point << '\\n';\n\n    double total_sq_err = 0.0;\n    std::cout << \"Quantized values and recovery error:\\n\";\n    for (double x : activations) {\n        int8_t q = quantize(x, params);\n        double x_hat = dequantize(q, params);\n        double err = (x - x_hat) * (x - x_hat);\n        total_sq_err += err;\n        std::cout << \"  Float: \" << std::setw(9) << x\n                  << \" -> INT8: \" << std::setw(4) << static_cast<int>(q)\n                  << \" -> Recovered: \" << std::setw(9) << x_hat\n                  << \" (Err: \" << std::sqrt(err) << \")\\n\";\n    }\n\n    double rmse = std::sqrt(total_sq_err / static_cast<double>(activations.size()));\n    std::cout << \"Root Mean Squared Quantization Error: \" << rmse << '\\n';\n\n    // Verify error is strictly bounded by half-step size scale/2\n    return (rmse < params.scale) ? 0 : 1;\n}\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Range",
            "detail": "Input range is [-3.5,7.8]; signed range has 255 intervals."
          },
          {
            "label": "Parameters",
            "detail": "Scale=11.3/255≈0.044314; zero_point=-49."
          },
          {
            "label": "Round and clip",
            "detail": "1.25 maps to -21; 0 maps exactly to -49."
          },
          {
            "label": "Recover",
            "detail": "1.25 reconstructs as 1.240784; tensor RMSE≈0.004641. Task accuracy remains a separate test."
          }
        ],
        "frames": [
          {
            "expression": "Range",
            "objects": [
              {
                "name": "State",
                "detail": "Input range is [-3.5,7.8]; signed range has 255 intervals."
              }
            ]
          },
          {
            "expression": "Parameters",
            "objects": [
              {
                "name": "State",
                "detail": "Scale=11.3/255≈0.044314; zero_point=-49."
              }
            ]
          },
          {
            "expression": "Round and clip",
            "objects": [
              {
                "name": "State",
                "detail": "1.25 maps to -21; 0 maps exactly to -49."
              }
            ]
          },
          {
            "expression": "Recover",
            "objects": [
              {
                "name": "State",
                "detail": "1.25 reconstructs as 1.240784; tensor RMSE≈0.004641. Task accuracy remains a separate test."
              }
            ]
          }
        ],
        "output": "Dynamic range: [-3.500000, 7.800000]\nQuantization Scale: 0.044314, Zero-Point: -49\nQuantized values and recovery error:\n  Float: -3.500000 -> INT8: -128 -> Recovered: -3.500784 (Err: 0.000784)\n  Float:  0.000000 -> INT8:  -49 -> Recovered:  0.000000 (Err: 0.000000)\n  Float:  1.250000 -> INT8:  -21 -> Recovered:  1.240784 (Err: 0.009216)\n  Float:  7.800000 -> INT8:  127 -> Recovered:  7.799216 (Err: 0.000784)\nRoot Mean Squared Quantization Error: 0.004641\n"
      }
    ]
  },
  {
    "id": "onnx-export-parity",
    "scenarios": [
      {
        "id": "onnx-export-parity-trace",
        "title": "Trace the supplied calculation",
        "file": "onnx_parity.cpp",
        "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Simulate Operator Fusion: Conv1D + BatchNorm + ReLU\n// Unfused:\n//   1. Conv: y = w * x + b\n//   2. BN:   z = (y - mean) / sqrt(var + eps) * gamma + beta\n//   3. ReLU: a = max(0, z)\n// Fused:\n//   w_fused = w * gamma / sqrt(var + eps)\n//   b_fused = (b - mean) * gamma / sqrt(var + eps) + beta\n//   Single step: a = max(0, w_fused * x + b_fused)\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    const double x = 2.4;\n    const double w = 1.5;\n    const double b = -0.5;\n\n    // BatchNorm trained running parameters\n    const double mean = 2.8;\n    const double var = 1.44;\n    const double gamma = 1.2;\n    const double beta = 0.3;\n    const double eps = 1e-5;\n\n    // 1. Algebraic unfused reference (no GPU memory passes measured)\n    double conv_out = w * x + b; // 1.5 * 2.4 - 0.5 = 3.1\n    double inv_std = gamma / std::sqrt(var + eps);\n    double bn_out = (conv_out - mean) * inv_std + beta;\n    double unfused_result = bn_out > 0.0 ? bn_out : 0.0;\n\n    // 2. Algebraically folded reference (no kernel execution measured)\n    double w_fused = w * inv_std;\n    double b_fused = (b - mean) * inv_std + beta;\n    double fused_linear = w_fused * x + b_fused;\n    double fused_result = fused_linear > 0.0 ? fused_linear : 0.0;\n\n    std::cout << \"Unfused pipeline intermediate values:\\n\";\n    std::cout << \"  Conv: \" << conv_out << \" -> BN: \" << bn_out << \" -> ReLU: \" << unfused_result << '\\n';\n\n    std::cout << \"Fused operator weights:\\n\";\n    std::cout << \"  w_fused: \" << w_fused << \", b_fused: \" << b_fused << '\\n';\n    std::cout << \"  Fused result: \" << fused_result << '\\n';\n\n    double diff = std::abs(unfused_result - fused_result);\n    std::cout << \"Discrepancy (Parity check): \" << diff << '\\n';\n\n    return (diff < 1e-6) ? 0 : 1;\n}\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Unfolded",
            "detail": "Affine output 3.1; fixed-statistics BN and ReLU produce 0.599999."
          },
          {
            "label": "Fold weights",
            "detail": "w′≈1.499995 and b′≈-2.999989."
          },
          {
            "label": "Compare",
            "detail": "The folded scalar path also gives 0.599999 within tolerance."
          },
          {
            "label": "Limit",
            "detail": "This checks an algebraic identity; ONNX export, backend partitioning and device kernels have not run."
          }
        ],
        "frames": [
          {
            "expression": "Unfolded",
            "objects": [
              {
                "name": "State",
                "detail": "Affine output 3.1; fixed-statistics BN and ReLU produce 0.599999."
              }
            ]
          },
          {
            "expression": "Fold weights",
            "objects": [
              {
                "name": "State",
                "detail": "w′≈1.499995 and b′≈-2.999989."
              }
            ]
          },
          {
            "expression": "Compare",
            "objects": [
              {
                "name": "State",
                "detail": "The folded scalar path also gives 0.599999 within tolerance."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "This checks an algebraic identity; ONNX export, backend partitioning and device kernels have not run."
              }
            ]
          }
        ],
        "output": "Unfused pipeline intermediate values:\n  Conv: 3.100000 -> BN: 0.599999 -> ReLU: 0.599999\nFused operator weights:\n  w_fused: 1.499995, b_fused: -2.999989\n  Fused result: 0.599999\nDiscrepancy (Parity check): 0.000000\n"
      }
    ]
  },
  {
    "id": "letterbox-alignment",
    "scenarios": [
      {
        "id": "letterbox-alignment-trace",
        "title": "Trace the supplied calculation",
        "file": "letterbox_alignment.cpp",
        "code": "#include <algorithm>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\nstruct Params {double sx,sy;int left,top,right,bottom;};\nstruct Box {double x1,y1,x2,y2;};\nParams letterbox(int w,int h,int dw,int dh){double s=std::min(double(dw)/w,double(dh)/h);int nw=int(std::round(w*s)),nh=int(std::round(h*s));int dx=dw-nw,dy=dh-nh;return {double(nw)/w,double(nh)/h,dx/2,dy/2,dx-dx/2,dy-dy/2};}\nBox forward(Box b,Params p){return {b.x1*p.sx+p.left,b.y1*p.sy+p.top,b.x2*p.sx+p.left,b.y2*p.sy+p.top};}\nBox inverse(Box b,Params p){return {(b.x1-p.left)/p.sx,(b.y1-p.top)/p.sy,(b.x2-p.left)/p.sx,(b.y2-p.top)/p.sy};}\nint main(){\n// Positive dimensions; continuous edge coordinates. This example uses actual rounded raster scales.\nauto p=letterbox(641,479,640,640);Box original{100,50,300,200};auto mapped=forward(original,p),restored=inverse(mapped,p);double error=std::abs(restored.x1-original.x1)+std::abs(restored.y1-original.y1)+std::abs(restored.x2-original.x2)+std::abs(restored.y2-original.y2);\nstd::cout<<std::fixed<<std::setprecision(6)<<\"scales \"<<p.sx<<' '<<p.sy<<\"\\npadding \"<<p.left<<' '<<p.top<<' '<<p.right<<' '<<p.bottom<<\"\\nmapped x1 y1 \"<<mapped.x1<<' '<<mapped.y1<<\"\\nroundtrip error \"<<error<<'\\n';return error<1e-9?0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Resize",
            "detail": "641×479 → rounded 640×478 inside a 640×640 canvas."
          },
          {
            "label": "Padding",
            "detail": "left=right=0; top=bottom=81."
          },
          {
            "label": "Map",
            "detail": "Using actual raster scales, (100,50) maps to (99.843994,130.895616)."
          },
          {
            "label": "Invert",
            "detail": "Subtract the same pads and divide by sx,sy: reference roundtrip error is below tolerance."
          }
        ],
        "frames": [
          {
            "expression": "Resize",
            "objects": [
              {
                "name": "State",
                "detail": "641×479 → rounded 640×478 inside a 640×640 canvas."
              }
            ]
          },
          {
            "expression": "Padding",
            "objects": [
              {
                "name": "State",
                "detail": "left=right=0; top=bottom=81."
              }
            ]
          },
          {
            "expression": "Map",
            "objects": [
              {
                "name": "State",
                "detail": "Using actual raster scales, (100,50) maps to (99.843994,130.895616)."
              }
            ]
          },
          {
            "expression": "Invert",
            "objects": [
              {
                "name": "State",
                "detail": "Subtract the same pads and divide by sx,sy: reference roundtrip error is below tolerance."
              }
            ]
          }
        ],
        "output": "scales 0.998440 0.997912\npadding 0 81 0 81\nmapped x1 y1 99.843994 130.895616\nroundtrip error 0.000000\n"
      }
    ]
  },
  {
    "id": "precision-recall-map",
    "scenarios": [
      {
        "id": "precision-recall-map-trace",
        "title": "Trace the supplied calculation",
        "file": "eval_metrics.cpp",
        "code": "#include <algorithm>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Step-envelope AP with preassigned TP/FP labels; NOT full COCO AP50.\nstruct DetResult {\n    double score;\n    bool is_tp; // True Positive (IoU >= 0.5 with ground truth)\n};\n\nint main() {\n    std::cout << std::fixed << std::setprecision(4);\n\n    const int total_ground_truths = 4;\n\n    // Detection proposals sorted by descending confidence score\n    std::vector<DetResult> detections = {\n        {0.95, true},   // Detection 1: TP\n        {0.88, true},   // Detection 2: TP\n        {0.72, false},  // Detection 3: FP (background / misclassification)\n        {0.65, true},   // Detection 4: TP\n        {0.40, false}   // Detection 5: FP\n    };\n\n    // Calculate cumulative TP, FP, Precision, Recall\n    std::vector<double> precisions(detections.size());\n    std::vector<double> recalls(detections.size());\n\n    int tp_accum = 0;\n    int fp_accum = 0;\n\n    std::cout << \"Rank | Score  | Result | Precision | Recall\\n\";\n    std::cout << \"-----|--------|--------|-----------|-------\\n\";\n\n    for (size_t i = 0; i < detections.size(); ++i) {\n        if (detections[i].is_tp) tp_accum++;\n        else fp_accum++;\n\n        double p = static_cast<double>(tp_accum) / static_cast<double>(tp_accum + fp_accum);\n        double r = static_cast<double>(tp_accum) / static_cast<double>(total_ground_truths);\n        precisions[i] = p;\n        recalls[i] = r;\n\n        std::cout << std::setw(4) << (i + 1) << \" | \"\n                  << detections[i].score << \" | \"\n                  << (detections[i].is_tp ? \"  TP  \" : \"  FP  \") << \" | \"\n                  << std::setw(9) << p << \" | \"\n                  << std::setw(6) << r << '\\n';\n    }\n\n    // Monotonic Precision envelope (Precision at recall r is max precision for any r' >= r)\n    for (int i = static_cast<int>(precisions.size()) - 2; i >= 0; --i) {\n        precisions[i] = std::max(precisions[i], precisions[i + 1]);\n    }\n\n    // Step integration of the precision envelope; not trapezoidal or COCO 101-point.\n    double ap = 0.0;\n    double prev_r = 0.0;\n    for (size_t i = 0; i < detections.size(); ++i) {\n        double delta_r = recalls[i] - prev_r;\n        ap += delta_r * precisions[i];\n        prev_r = recalls[i];\n    }\n\n    std::cout << \"Monotonic envelope AP: \" << ap << \" (Max possible recall achieved: \" << recalls.back() << \")\\n\";\n\n    return (std::abs(ap-0.6875)<1e-12 && recalls.back() == 0.75) ? 0 : 1;\n}\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Rank",
            "detail": "Preset results: TP,TP,FP,TP,FP for four ground-truth objects."
          },
          {
            "label": "Counts",
            "detail": "Final TP=3,FP=2: precision 0.6 and recall 0.75."
          },
          {
            "label": "Envelope",
            "detail": "Apply the precision suffix maximum at each recall point."
          },
          {
            "label": "Integrate",
            "detail": "Step-envelope AP=0.25×1+0.25×1+0.25×0.75=0.6875; not full COCO evaluation."
          }
        ],
        "frames": [
          {
            "expression": "Rank",
            "objects": [
              {
                "name": "State",
                "detail": "Preset results: TP,TP,FP,TP,FP for four ground-truth objects."
              }
            ]
          },
          {
            "expression": "Counts",
            "objects": [
              {
                "name": "State",
                "detail": "Final TP=3,FP=2: precision 0.6 and recall 0.75."
              }
            ]
          },
          {
            "expression": "Envelope",
            "objects": [
              {
                "name": "State",
                "detail": "Apply the precision suffix maximum at each recall point."
              }
            ]
          },
          {
            "expression": "Integrate",
            "objects": [
              {
                "name": "State",
                "detail": "Step-envelope AP=0.25×1+0.25×1+0.25×0.75=0.6875; not full COCO evaluation."
              }
            ]
          }
        ],
        "output": "Rank | Score  | Result | Precision | Recall\n-----|--------|--------|-----------|-------\n   1 | 0.9500 |   TP   |    1.0000 | 0.2500\n   2 | 0.8800 |   TP   |    1.0000 | 0.5000\n   3 | 0.7200 |   FP   |    0.6667 | 0.5000\n   4 | 0.6500 |   TP   |    0.7500 | 0.7500\n   5 | 0.4000 |   FP   |    0.6000 | 0.7500\nMonotonic envelope AP: 0.6875 (Max possible recall achieved: 0.7500)\n"
      }
    ]
  },
  {
    "id": "temporal-smoothing",
    "scenarios": [
      {
        "id": "temporal-smoothing-trace",
        "title": "Trace the supplied calculation",
        "file": "temporal_smoothing.cpp",
        "code": "#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Driver Monitoring System (DMS) Temporal State Filter\n// Combines Exponential Moving Average (EMA) and a Dual-Threshold Hysteresis State Machine\n\nstruct DmsFilter {\n    double alpha;        // EMA smoothing factor: s_t = alpha * x_t + (1 - alpha) * s_{t-1}\n    double smoothed;\n    double high_thresh;  // Enter drowsy alarm state\n    double low_thresh;   // Exit drowsy alarm state\n    bool in_alarm;\n\n    DmsFilter(double a, double high_t, double low_t)\n        : alpha(a), smoothed(0.0), high_thresh(high_t), low_thresh(low_t), in_alarm(false) {}\n\n    bool update(double raw_closure_score) {\n        // 1. Exponential Moving Average\n        smoothed = alpha * raw_closure_score + (1.0 - alpha) * smoothed;\n\n        // 2. Hysteresis State Machine\n        if (!in_alarm && smoothed >= high_thresh) {\n            in_alarm = true; // Trigger alarm\n        } else if (in_alarm && smoothed <= low_thresh) {\n            in_alarm = false; // Clear alarm\n        }\n        return in_alarm;\n    }\n};\n\nint main() {\n    std::cout << std::fixed << std::setprecision(4);\n\n    // Filter settings: EMA alpha = 0.35, enter alarm at 0.70, exit alarm at 0.35\n    DmsFilter dms(0.35, 0.70, 0.35);\n\n    // Frame sequence:\n    // Frame 0-2: Normal driving (score ~0.10)\n    // Frame 3: Single-frame blink noise spike (score 0.95) -> should NOT trigger alarm!\n    // Frame 4-5: Back to open eyes (score 0.10)\n    // Frame 6-10: Persistent microsleep eye closure (score 0.90+) -> SHOULD trigger alarm!\n    std::vector<double> frames = {\n        0.10, 0.12, 0.08,\n        0.95, // quick blink\n        0.15, 0.10,\n        0.88, 0.92, 0.95, 0.93, 0.90, // prolonged drowsiness\n        0.30, 0.20 // recovery\n    };\n\n    std::cout << \"Frame | Raw Score | Smoothed EMA | Alarm Active?\\n\";\n    std::cout << \"------|-----------|--------------|--------------\\n\";\n\n    int alarm_count = 0;\n    bool blink_alarmed = false;\n\n    for (size_t i = 0; i < frames.size(); ++i) {\n        bool alarm = dms.update(frames[i]);\n        if (alarm) alarm_count++;\n        if (i == 3 && alarm) blink_alarmed = true;\n\n        std::cout << std::setw(5) << i << \" | \"\n                  << std::setw(9) << frames[i] << \" | \"\n                  << std::setw(12) << dms.smoothed << \" | \"\n                  << (alarm ? \"  ALARM!  \" : \"  Normal  \") << '\\n';\n    }\n\n    // Expectations:\n    // Single blink at Frame 3 does NOT alarm (smoothed reaches ~0.35 < 0.70)\n    // Prolonged closure triggers alarm; total alarms >= 3\n    bool ok = (!blink_alarmed && alarm_count >= 3);\n    std::cout << \"Synthetic sequence policy check: \" << (ok ? \"YES\" : \"NO\") << '\\n';\n\n    return ok ? 0 : 1;\n}\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Initialize",
            "detail": "EMA state 0; alpha=0.35. The first raw score 0.1 becomes 0.035."
          },
          {
            "label": "Isolated spike",
            "detail": "At frame 3, score 0.95 raises EMA only to 0.3781."
          },
          {
            "label": "Enter",
            "detail": "At frame 8, EMA crosses 0.70 and the synthetic alert becomes active."
          },
          {
            "label": "Hold",
            "detail": "Final EMA 0.4919 exceeds exit threshold 0.35, so the state stays active. No clinical or safety conclusion follows."
          }
        ],
        "frames": [
          {
            "expression": "Initialize",
            "objects": [
              {
                "name": "State",
                "detail": "EMA state 0; alpha=0.35. The first raw score 0.1 becomes 0.035."
              }
            ]
          },
          {
            "expression": "Isolated spike",
            "objects": [
              {
                "name": "State",
                "detail": "At frame 3, score 0.95 raises EMA only to 0.3781."
              }
            ]
          },
          {
            "expression": "Enter",
            "objects": [
              {
                "name": "State",
                "detail": "At frame 8, EMA crosses 0.70 and the synthetic alert becomes active."
              }
            ]
          },
          {
            "expression": "Hold",
            "objects": [
              {
                "name": "State",
                "detail": "Final EMA 0.4919 exceeds exit threshold 0.35, so the state stays active. No clinical or safety conclusion follows."
              }
            ]
          }
        ],
        "output": "Frame | Raw Score | Smoothed EMA | Alarm Active?\n------|-----------|--------------|--------------\n    0 |    0.1000 |       0.0350 |   Normal  \n    1 |    0.1200 |       0.0648 |   Normal  \n    2 |    0.0800 |       0.0701 |   Normal  \n    3 |    0.9500 |       0.3781 |   Normal  \n    4 |    0.1500 |       0.2982 |   Normal  \n    5 |    0.1000 |       0.2289 |   Normal  \n    6 |    0.8800 |       0.4568 |   Normal  \n    7 |    0.9200 |       0.6189 |   Normal  \n    8 |    0.9500 |       0.7348 |   ALARM!  \n    9 |    0.9300 |       0.8031 |   ALARM!  \n   10 |    0.9000 |       0.8370 |   ALARM!  \n   11 |    0.3000 |       0.6491 |   ALARM!  \n   12 |    0.2000 |       0.4919 |   ALARM!  \nSynthetic sequence policy check: YES\n"
      }
    ]
  },
  {
    "id": "knowledge-distillation",
    "scenarios": [
      {
        "id": "knowledge-distillation-trace",
        "title": "Trace the supplied calculation",
        "file": "distillation.cpp",
        "code": "#include <algorithm>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Knowledge Distillation (Hinton et al.)\n// Soft probability with temperature T: p_i = exp(z_i / T) / sum(exp(z_j / T))\n// Loss = alpha * T^2 * KL_divergence(p_teacher, p_student) + (1 - alpha) * CrossEntropy(target, p_student)\n\nstd::vector<double> softmax_temp(const std::vector<double>& logits, double T) {\n    double max_l = -1e9;\n    for (double z : logits) if (z > max_l) max_l = z;\n\n    double sum = 0.0;\n    std::vector<double> probs(logits.size());\n    for (size_t i = 0; i < logits.size(); ++i) {\n        probs[i] = std::exp((logits[i] - max_l) / T);\n        sum += probs[i];\n    }\n    for (size_t i = 0; i < probs.size(); ++i) {\n        probs[i] /= sum;\n    }\n    return probs;\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // 3 classes: [Pedestrian, Cyclist, Background]\n    // Ground truth is class 0 (Pedestrian)\n    const int target_class = 0;\n\n    // Heavy Teacher model logits (e.g. ResNet-101)\n    // Teacher knows Pedestrian (5.0) has subtle similarity to Cyclist (2.5), unlike Background (-2.0)\n    std::vector<double> teacher_logits = {5.0, 2.5, -2.0};\n\n    // Compact Student model raw logits (e.g. MobileNet / edge micro-backbone)\n    std::vector<double> student_logits = {2.1, 0.8, -0.5};\n\n    const double T = 3.0; // Distillation temperature\n    const double alpha = 0.7;\n\n    // 1. Soft probabilities with temperature T\n    std::vector<double> p_teacher = softmax_temp(teacher_logits, T);\n    std::vector<double> p_student_soft = softmax_temp(student_logits, T);\n\n    // 2. Standard hard student prediction (T = 1.0)\n    std::vector<double> p_student_hard = softmax_temp(student_logits, 1.0);\n\n    // Hard Cross-Entropy Loss\n    double ce_loss = -std::log(std::max(1e-9, p_student_hard[target_class]));\n\n    // Soft Distillation KL Divergence: sum(p_teacher * log(p_teacher / p_student_soft))\n    double kl_div = 0.0;\n    for (size_t i = 0; i < p_teacher.size(); ++i) {\n        if (p_teacher[i] > 1e-9) {\n            kl_div += p_teacher[i] * std::log(p_teacher[i] / std::max(1e-9, p_student_soft[i]));\n        }\n    }\n    double kd_loss = (T * T) * kl_div;\n\n    // Combined Loss\n    double total_loss = alpha * kd_loss + (1.0 - alpha) * ce_loss;\n\n    std::cout << \"Teacher soft probabilities (T=3.0):\\n\";\n    for (size_t i = 0; i < p_teacher.size(); ++i) {\n        std::cout << \"  Class \" << i << \": \" << p_teacher[i] << '\\n';\n    }\n\n    std::cout << \"Student soft probabilities (T=3.0):\\n\";\n    for (size_t i = 0; i < p_student_soft.size(); ++i) {\n        std::cout << \"  Class \" << i << \": \" << p_student_soft[i] << '\\n';\n    }\n\n    std::cout << \"Hard CE loss (T=1.0): \" << ce_loss << '\\n';\n    std::cout << \"Distillation loss (T^2 * KL): \" << kd_loss << '\\n';\n    std::cout << \"Total blended loss: \" << total_loss << '\\n';\n\n    return (total_loss > 0.0 && kd_loss > 0.0) ? 0 : 1;\n}\n",
        "standard": "c++17",
        "note": "Explained reference calculation, independent of edited code. Compile your edits below.",
        "steps": [
          {
            "label": "Teacher",
            "detail": "At T=3, teacher distribution ≈[0.652925,0.283760,0.063315]."
          },
          {
            "label": "Student",
            "detail": "Soft student ≈[0.483397,0.313407,0.203196]."
          },
          {
            "label": "Losses",
            "detail": "Hard-label CE=0.297735 and T² KL=0.848321."
          },
          {
            "label": "Blend",
            "detail": "0.3×CE+0.7×T² KL=0.683145. No student training or accuracy improvement is measured."
          }
        ],
        "frames": [
          {
            "expression": "Teacher",
            "objects": [
              {
                "name": "State",
                "detail": "At T=3, teacher distribution ≈[0.652925,0.283760,0.063315]."
              }
            ]
          },
          {
            "expression": "Student",
            "objects": [
              {
                "name": "State",
                "detail": "Soft student ≈[0.483397,0.313407,0.203196]."
              }
            ]
          },
          {
            "expression": "Losses",
            "objects": [
              {
                "name": "State",
                "detail": "Hard-label CE=0.297735 and T² KL=0.848321."
              }
            ]
          },
          {
            "expression": "Blend",
            "objects": [
              {
                "name": "State",
                "detail": "0.3×CE+0.7×T² KL=0.683145. No student training or accuracy improvement is measured."
              }
            ]
          }
        ],
        "output": "Teacher soft probabilities (T=3.0):\n  Class 0: 0.652925\n  Class 1: 0.283760\n  Class 2: 0.063315\nStudent soft probabilities (T=3.0):\n  Class 0: 0.483397\n  Class 1: 0.313407\n  Class 2: 0.203196\nHard CE loss (T=1.0): 0.297735\nDistillation loss (T^2 * KL): 0.848321\nTotal blended loss: 0.683145\n"
      }
    ]
  },
  {
    "id": "probability-learning",
    "scenarios": [
      {
        "id": "probability-learning-trace",
        "title": "Trace the supplied example",
        "file": "probability_learning.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    const double prior=0.01, sensitivity=0.9, fpr=0.1;\n    const double posterior=sensitivity*prior/(sensitivity*prior+fpr*(1-prior));\n    const std::array<double,2> p{0.5,0.5}, q{0.8,0.2};\n    double h=0,ce=0,kl=0;\n    for(int i=0;i<2;++i) {h-=p[i]*std::log(p[i]);ce-=p[i]*std::log(q[i]);kl+=p[i]*std::log(p[i]/q[i]);}\n    std::cout<<std::fixed<<std::setprecision(6);\n    std::cout<<\"posterior \"<<posterior<<\"\\nlikelihood \"<<0.8*0.8*0.2<<\"\\nentropy \"<<h<<\"\\ncross_entropy \"<<ce<<\"\\nKL \"<<kl<<'\\n';\n    return std::abs(ce-h-kl)<1e-12 ? 0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "posterior 0.083333\nlikelihood 0.128000\nentropy 0.693147\ncross_entropy 0.916291\nKL 0.223144\n",
        "steps": [
          {
            "label": "Prior",
            "detail": "10 events per 1,000 frames at 1% prevalence."
          },
          {
            "label": "Flagged",
            "detail": "9 true flags + 99 false flags = 108 flags."
          },
          {
            "label": "Posterior",
            "detail": "9 / 108 = 0.083333."
          },
          {
            "label": "Information",
            "detail": "CE = 0.916291; H = 0.693147; KL = 0.223144 nats."
          }
        ],
        "frames": [
          {
            "expression": "Prior",
            "objects": [
              {
                "name": "State",
                "detail": "10 events per 1,000 frames at 1% prevalence."
              }
            ]
          },
          {
            "expression": "Flagged",
            "objects": [
              {
                "name": "State",
                "detail": "9 true flags + 99 false flags = 108 flags."
              }
            ]
          },
          {
            "expression": "Posterior",
            "objects": [
              {
                "name": "State",
                "detail": "9 / 108 = 0.083333."
              }
            ]
          },
          {
            "expression": "Information",
            "objects": [
              {
                "name": "State",
                "detail": "CE = 0.916291; H = 0.693147; KL = 0.223144 nats."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "dataset-integrity",
    "scenarios": [
      {
        "id": "dataset-integrity-trace",
        "title": "Trace the supplied example",
        "file": "dataset_integrity.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nstruct Row {std::string session; bool train;};\nint overlap(const std::vector<Row>& rows) {\n    std::set<std::string> train,val; int n=0;\n    for(const auto& r:rows) (r.train?train:val).insert(r.session);\n    for(const auto& id:train) n+=static_cast<int>(val.count(id));\n    return n;\n}\nint main() {\n    std::vector<Row> bad{{\"A\",true},{\"A\",false},{\"B\",true},{\"B\",false},{\"C\",false}};\n    auto fixed=bad; for(auto& r:fixed) r.train=(r.session!=\"C\");\n    std::cout<<\"leaked groups before \"<<overlap(bad)<<\"\\nafter \"<<overlap(fixed)<<'\\n';\n    return overlap(bad)==2 && overlap(fixed)==0 ? 0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "leaked groups before 2\nafter 0\n",
        "steps": [
          {
            "label": "Manifest",
            "detail": "A/train, A/validation, B/train, B/validation, C/validation."
          },
          {
            "label": "Intersect",
            "detail": "Train groups {A,B}; validation groups {A,B,C}; overlap {A,B}."
          },
          {
            "label": "Repair",
            "detail": "Assign complete A and B sessions to training; C to validation."
          },
          {
            "label": "Limit",
            "detail": "No group overlap remains. One held-out session is still weak coverage."
          }
        ],
        "frames": [
          {
            "expression": "Manifest",
            "objects": [
              {
                "name": "State",
                "detail": "A/train, A/validation, B/train, B/validation, C/validation."
              }
            ]
          },
          {
            "expression": "Intersect",
            "objects": [
              {
                "name": "State",
                "detail": "Train groups {A,B}; validation groups {A,B,C}; overlap {A,B}."
              }
            ]
          },
          {
            "expression": "Repair",
            "objects": [
              {
                "name": "State",
                "detail": "Assign complete A and B sessions to training; C to validation."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "No group overlap remains. One held-out session is still weak coverage."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "sampling-batches",
    "scenarios": [
      {
        "id": "sampling-batches-trace",
        "title": "Trace the supplied example",
        "file": "sampling_batches.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    const double majority=90, minority=10, minority_weight=9;\n    const double prob=minority*minority_weight/(majority+minority*minority_weight);\n    const std::array<int,3> lengths{2,5,3};\n    const int useful=std::accumulate(lengths.begin(),lengths.end(),0);\n    const int slots=*std::max_element(lengths.begin(),lengths.end())*static_cast<int>(lengths.size());\n    std::cout<<std::fixed<<std::setprecision(6)<<\"minority probability \"<<prob<<\"\\nuseful tokens \"<<useful<<\"\\npadded slots \"<<slots<<\"\\nutilization \"<<double(useful)/slots<<'\\n';\n    return prob>=0 && prob<=1 && useful<=slots ? 0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "minority probability 0.500000\nuseful tokens 10\npadded slots 15\nutilization 0.666667\n",
        "steps": [
          {
            "label": "Uniform draw",
            "detail": "90 majority + 10 minority: minority probability 0.10."
          },
          {
            "label": "Weighted draw",
            "detail": "Minority weight 9: class masses 90 and 90; probability 0.50."
          },
          {
            "label": "Collate",
            "detail": "Lengths 2,5,3 occupy 15 padded slots with a length mask."
          },
          {
            "label": "Efficiency",
            "detail": "10 valid tokens / 15 slots = 0.666667. Padding still costs compute."
          }
        ],
        "frames": [
          {
            "expression": "Uniform draw",
            "objects": [
              {
                "name": "State",
                "detail": "90 majority + 10 minority: minority probability 0.10."
              }
            ]
          },
          {
            "expression": "Weighted draw",
            "objects": [
              {
                "name": "State",
                "detail": "Minority weight 9: class masses 90 and 90; probability 0.50."
              }
            ]
          },
          {
            "expression": "Collate",
            "objects": [
              {
                "name": "State",
                "detail": "Lengths 2,5,3 occupy 15 padded slots with a length mask."
              }
            ]
          },
          {
            "expression": "Efficiency",
            "objects": [
              {
                "name": "State",
                "detail": "10 valid tokens / 15 slots = 0.666667. Padding still costs compute."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "classical-baselines",
    "scenarios": [
      {
        "id": "classical-baselines-trace",
        "title": "Trace the supplied example",
        "file": "classical_baselines.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    const std::array<double,3> x{0,1,2},y{0,2,4}; const double query=1.8;\n    double mx=0,my=0; for(int i=0;i<3;++i){mx+=x[i]/3;my+=y[i]/3;}\n    double cov=0,var=0;int nearest=0;\n    for(int i=0;i<3;++i){cov+=(x[i]-mx)*(y[i]-my);var+=(x[i]-mx)*(x[i]-mx);if(std::abs(x[i]-query)<std::abs(x[nearest]-query))nearest=i;}\n    if(var==0) return 2;\n    const double slope=cov/var, intercept=my-slope*mx;\n    std::cout<<std::fixed<<std::setprecision(6)<<\"slope \"<<slope<<\"\\nintercept \"<<intercept<<\"\\nlinear \"<<slope*query+intercept<<\"\\n1NN \"<<y[nearest]<<'\\n';\n    return 0;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "slope 2.000000\nintercept 0.000000\nlinear 3.600000\n1NN 4.000000\n",
        "steps": [
          {
            "label": "Fit",
            "detail": "Mean x=1, mean y=2; centered numerator 4 and denominator 2."
          },
          {
            "label": "Linear model",
            "detail": "Slope 2, intercept 0; query 1.8 predicts 3.6."
          },
          {
            "label": "Neighbor model",
            "detail": "Nearest training x is 2; copy its target 4."
          },
          {
            "label": "Extrapolation",
            "detail": "At x=4: line 8, nearest neighbor 4. Check the process assumptions."
          }
        ],
        "frames": [
          {
            "expression": "Fit",
            "objects": [
              {
                "name": "State",
                "detail": "Mean x=1, mean y=2; centered numerator 4 and denominator 2."
              }
            ]
          },
          {
            "expression": "Linear model",
            "objects": [
              {
                "name": "State",
                "detail": "Slope 2, intercept 0; query 1.8 predicts 3.6."
              }
            ]
          },
          {
            "expression": "Neighbor model",
            "objects": [
              {
                "name": "State",
                "detail": "Nearest training x is 2; copy its target 4."
              }
            ]
          },
          {
            "expression": "Extrapolation",
            "objects": [
              {
                "name": "State",
                "detail": "At x=4: line 8, nearest neighbor 4. Check the process assumptions."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "gradient-debugging",
    "scenarios": [
      {
        "id": "gradient-debugging-trace",
        "title": "Trace the supplied example",
        "file": "gradient_debugging.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\ndouble loss(double x,double w,double target) {double y=std::max(0.0,w*x)+x;return 0.5*(y-target)*(y-target);}\nint main() {\n    const double x=2,w=0.5,target=0,h=1e-5;\n    const double y=std::max(0.0,w*x)+x,g=y-target,gate=w*x>0?1:0;\n    const double dx=g*(gate*w+1),dw=g*gate*x;\n    const double fdx=(loss(x+h,w,target)-loss(x-h,w,target))/(2*h);\n    const double fdw=(loss(x,w+h,target)-loss(x,w-h,target))/(2*h);\n    const double norm=std::sqrt(dx*dx+dw*dw),scale=norm>1?1/norm:1;\n    std::cout<<std::fixed<<std::setprecision(6)<<\"y \"<<y<<\"\\ndx \"<<dx<<\"\\ndw \"<<dw<<\"\\nfinite dx \"<<fdx<<\"\\nfinite dw \"<<fdw<<\"\\nclipped joint norm \"<<norm*scale<<'\\n';\n    return std::abs(dx-fdx)<1e-7 && std::abs(dw-fdw)<1e-7 ? 0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "y 3.000000\ndx 4.500000\ndw 6.000000\nfinite dx 4.500000\nfinite dw 6.000000\nclipped joint norm 1.000000\n",
        "steps": [
          {
            "label": "Forward",
            "detail": "x=2, w=0.5: ReLU(1)+2=3; loss=4.5."
          },
          {
            "label": "Split upstream",
            "detail": "dL/dy=3 enters both routes."
          },
          {
            "label": "Accumulate",
            "detail": "dL/dx=3×0.5+3=4.5; dL/dw=3×2=6."
          },
          {
            "label": "Check",
            "detail": "Central differences give 4.5 and 6. Clipping the joint vector gives norm 1; production clipping usually includes parameter gradients only."
          }
        ],
        "frames": [
          {
            "expression": "Forward",
            "objects": [
              {
                "name": "State",
                "detail": "x=2, w=0.5: ReLU(1)+2=3; loss=4.5."
              }
            ]
          },
          {
            "expression": "Split upstream",
            "objects": [
              {
                "name": "State",
                "detail": "dL/dy=3 enters both routes."
              }
            ]
          },
          {
            "expression": "Accumulate",
            "objects": [
              {
                "name": "State",
                "detail": "dL/dx=3×0.5+3=4.5; dL/dw=3×2=6."
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "Central differences give 4.5 and 6. Clipping the joint vector gives norm 1; production clipping usually includes parameter gradients only."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "network-anatomy",
    "scenarios": [
      {
        "id": "network-anatomy-trace",
        "title": "Trace the supplied example",
        "file": "network_anatomy.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    const int input=256,classes=3; const std::array<int,3> strides{8,16,32},channels{64,128,256};\n    long long total=0,cells=0;\n    for(int i=0;i<3;++i){const int side=(input+strides[i]-1)/strides[i];const long long bytes=1LL*channels[i]*side*side*4;total+=bytes;cells+=1LL*side*side;std::cout<<\"C\"<<i+3<<\" shape 1 \"<<channels[i]<<' '<<side<<' '<<side<<\" bytes \"<<bytes<<'\\n';}\n    std::cout<<\"tap bytes \"<<total<<\"\\nhead values \"<<cells*(classes+4)<<'\\n';\n    return 0;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "C3 shape 1 64 32 32 bytes 262144\nC4 shape 1 128 16 16 bytes 131072\nC5 shape 1 256 8 8 bytes 65536\ntap bytes 458752\nhead values 9408\n",
        "steps": [
          {
            "label": "Backbone",
            "detail": "C3: 64×32×32; C4: 128×16×16; C5: 256×8×8."
          },
          {
            "label": "Neck contract",
            "detail": "Project channels and align grids before adding features."
          },
          {
            "label": "Head contract",
            "detail": "Three class logits + four distances = seven values per cell."
          },
          {
            "label": "Budget",
            "detail": "1,344 total cells; 9,408 head values; tap storage 458,752 bytes."
          }
        ],
        "frames": [
          {
            "expression": "Backbone",
            "objects": [
              {
                "name": "State",
                "detail": "C3: 64×32×32; C4: 128×16×16; C5: 256×8×8."
              }
            ]
          },
          {
            "expression": "Neck contract",
            "objects": [
              {
                "name": "State",
                "detail": "Project channels and align grids before adding features."
              }
            ]
          },
          {
            "expression": "Head contract",
            "objects": [
              {
                "name": "State",
                "detail": "Three class logits + four distances = seven values per cell."
              }
            ]
          },
          {
            "expression": "Budget",
            "objects": [
              {
                "name": "State",
                "detail": "1,344 total cells; 9,408 head values; tap storage 458,752 bytes."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "cnn-families",
    "scenarios": [
      {
        "id": "cnn-families-trace",
        "title": "Trace the supplied example",
        "file": "cnn_families.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    const long long side=32,in=16,out=32,k=3;\n    const auto dense=k*k*in*out, separate=k*k*in+in*out;\n    std::cout<<std::fixed<<std::setprecision(6)<<\"dense parameters \"<<dense<<\"\\nseparable parameters \"<<separate<<\"\\ndense MACs \"<<dense*side*side<<\"\\nseparable MACs \"<<separate*side*side<<\"\\nMAC ratio \"<<double(dense)/separate<<'\\n';\n    return 0;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "dense parameters 4608\nseparable parameters 656\ndense MACs 4718592\nseparable MACs 671744\nMAC ratio 7.024390\n",
        "steps": [
          {
            "label": "Dense",
            "detail": "Each output channel sees every input channel through 3×3 filters: 4,608 parameters."
          },
          {
            "label": "Depthwise",
            "detail": "One 3×3 filter per input channel: 144 parameters."
          },
          {
            "label": "Pointwise",
            "detail": "Mix 16 input channels into 32 output channels: 512 parameters."
          },
          {
            "label": "Compare",
            "detail": "656 total versus 4,608; 7.024390× fewer MACs, not a latency promise."
          }
        ],
        "frames": [
          {
            "expression": "Dense",
            "objects": [
              {
                "name": "State",
                "detail": "Each output channel sees every input channel through 3×3 filters: 4,608 parameters."
              }
            ]
          },
          {
            "expression": "Depthwise",
            "objects": [
              {
                "name": "State",
                "detail": "One 3×3 filter per input channel: 144 parameters."
              }
            ]
          },
          {
            "expression": "Pointwise",
            "objects": [
              {
                "name": "State",
                "detail": "Mix 16 input channels into 32 output channels: 512 parameters."
              }
            ]
          },
          {
            "expression": "Compare",
            "objects": [
              {
                "name": "State",
                "detail": "656 total versus 4,608; 7.024390× fewer MACs, not a latency promise."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "training-resume",
    "scenarios": [
      {
        "id": "training-resume-trace",
        "title": "Trace the supplied example",
        "file": "training_resume.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nstruct State {double w=0,v=0;int step=0;};\nvoid update(State& s){s.v=0.9*s.v+(s.w-2);s.w-=0.1*s.v;++s.step;}\nint main(){\n    State full,partial;for(int i=0;i<8;++i)update(full);for(int i=0;i<4;++i)update(partial);\n    State restored=partial,broken=partial;broken.v=0;\n    for(int i=0;i<4;++i){update(restored);update(broken);}\n    const double mean=(1.0+3.0+5.0)/3,wrong=(1.0+(3.0+5.0)/2)/2;\n    std::cout<<std::fixed<<std::setprecision(6)<<\"full \"<<full.w<<\"\\nresumed \"<<restored.w<<\"\\nreset momentum \"<<broken.w<<\"\\nsample mean \"<<mean<<\"\\nmean of batch means \"<<wrong<<'\\n';\n    return std::abs(full.w-restored.w)<1e-12 && std::abs(full.w-broken.w)>1e-3 ? 0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "full 3.106447\nresumed 3.106447\nreset momentum 1.897124\nsample mean 3.000000\nmean of batch means 2.500000\n",
        "steps": [
          {
            "label": "Before pause",
            "detail": "Four momentum updates produce w=1.5462 and v=-5.184."
          },
          {
            "label": "Save state",
            "detail": "Store w, v and step=4. This toy has no RNG, scaler or data iterator."
          },
          {
            "label": "Resume",
            "detail": "Four more updates match the uninterrupted w=3.106447."
          },
          {
            "label": "Counterexample",
            "detail": "Reset momentum and the next trajectory changes. Means [1] and [3,5] need sample weighting."
          }
        ],
        "frames": [
          {
            "expression": "Before pause",
            "objects": [
              {
                "name": "State",
                "detail": "Four momentum updates produce w=1.5462 and v=-5.184."
              }
            ]
          },
          {
            "expression": "Save state",
            "objects": [
              {
                "name": "State",
                "detail": "Store w, v and step=4. This toy has no RNG, scaler or data iterator."
              }
            ]
          },
          {
            "expression": "Resume",
            "objects": [
              {
                "name": "State",
                "detail": "Four more updates match the uninterrupted w=3.106447."
              }
            ]
          },
          {
            "expression": "Counterexample",
            "objects": [
              {
                "name": "State",
                "detail": "Reset momentum and the next trajectory changes. Means [1] and [3,5] need sample weighting."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "learning-without-labels",
    "scenarios": [
      {
        "id": "learning-without-labels-trace",
        "title": "Trace the supplied example",
        "file": "learning_without_labels.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main(){\n    const std::array<double,3> probabilities{0.95,0.55,0.10};const double threshold=0.9;int accepted=0;\n    for(double p:probabilities)if(std::max(p,1-p)+1e-12>=threshold){++accepted;std::cout<<\"pseudo label \"<<(p>=0.5)<<'\\n';}\n    const bool terminal=false;const double q=1,reward=2,gamma=0.9,next=3,alpha=0.1;\n    const double target=reward+(terminal?0:gamma*next),updated=q+alpha*(target-q);\n    std::cout<<std::fixed<<std::setprecision(6)<<\"accepted \"<<accepted<<\"\\nQ target \"<<target<<\"\\nQ updated \"<<updated<<'\\n';\n    return 0;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "pseudo label 1\npseudo label 0\naccepted 2\nQ target 4.700000\nQ updated 1.370000\n",
        "steps": [
          {
            "label": "Weak predictions",
            "detail": "Class-1 probabilities 0.95, 0.55, 0.10."
          },
          {
            "label": "Confidence gate",
            "detail": "Retain confidence ≥0.9: pseudo-labels 1 and 0; discard 0.55."
          },
          {
            "label": "Separate RL example",
            "detail": "Target 2 + 0.9×3 = 4.7 for a nonterminal transition."
          },
          {
            "label": "Update",
            "detail": "Q becomes 1 + 0.1×(4.7−1)=1.37. These two examples are different learning setups."
          }
        ],
        "frames": [
          {
            "expression": "Weak predictions",
            "objects": [
              {
                "name": "State",
                "detail": "Class-1 probabilities 0.95, 0.55, 0.10."
              }
            ]
          },
          {
            "expression": "Confidence gate",
            "objects": [
              {
                "name": "State",
                "detail": "Retain confidence ≥0.9: pseudo-labels 1 and 0; discard 0.55."
              }
            ]
          },
          {
            "expression": "Separate RL example",
            "objects": [
              {
                "name": "State",
                "detail": "Target 2 + 0.9×3 = 4.7 for a nonterminal transition."
              }
            ]
          },
          {
            "expression": "Update",
            "objects": [
              {
                "name": "State",
                "detail": "Q becomes 1 + 0.1×(4.7−1)=1.37. These two examples are different learning setups."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "voice-generative",
    "scenarios": [
      {
        "id": "voice-generative-trace",
        "title": "Trace the supplied example",
        "file": "voice_generative.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main(){\n    const std::array<double,3> logits{2,1,0};const double temperature=1,top_p=0.8;\n    if(temperature<=0 || top_p<=0 || top_p>1)return 2;\n    std::vector<double> p;double sum=0;const double maxlog=*std::max_element(logits.begin(),logits.end());\n    for(double z:logits){p.push_back(std::exp((z-maxlog)/temperature));sum+=p.back();}\n    for(double& v:p) { v/=sum; }\n    std::sort(p.begin(),p.end(),std::greater<double>());\n    std::cout<<std::fixed<<std::setprecision(6);for(double v:p)std::cout<<\"probability \"<<v<<'\\n';\n    double mass=0;int keep=0;for(double v:p){mass+=v;++keep;if(mass>=top_p)break;}\n    std::cout<<\"top-p count \"<<keep<<'\\n';for(int i=0;i<keep;++i)std::cout<<\"retained probability \"<<p[i]/mass<<'\\n';\n    const long long layers=2,batch=1,tokens=16,heads=4,dim=8,bytes=2;\n    std::cout<<\"KV bytes \"<<2*layers*batch*tokens*heads*dim*bytes<<'\\n';return 0;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "probability 0.665241\nprobability 0.244728\nprobability 0.090031\ntop-p count 2\nretained probability 0.731059\nretained probability 0.268941\nKV bytes 4096\n",
        "steps": [
          {
            "label": "Softmax",
            "detail": "Logits [2,1,0] at T=1 give probabilities [0.665241,0.244728,0.090031]."
          },
          {
            "label": "Nucleus",
            "detail": "Top-p 0.8 keeps the first two; cumulative mass 0.909969."
          },
          {
            "label": "Renormalize",
            "detail": "Retained probabilities become [0.731059,0.268941]."
          },
          {
            "label": "Cache",
            "detail": "2×2×1×16×4×8×2 = 4,096 bytes in the declared toy cache."
          }
        ],
        "frames": [
          {
            "expression": "Softmax",
            "objects": [
              {
                "name": "State",
                "detail": "Logits [2,1,0] at T=1 give probabilities [0.665241,0.244728,0.090031]."
              }
            ]
          },
          {
            "expression": "Nucleus",
            "objects": [
              {
                "name": "State",
                "detail": "Top-p 0.8 keeps the first two; cumulative mass 0.909969."
              }
            ]
          },
          {
            "expression": "Renormalize",
            "objects": [
              {
                "name": "State",
                "detail": "Retained probabilities become [0.731059,0.268941]."
              }
            ]
          },
          {
            "expression": "Cache",
            "objects": [
              {
                "name": "State",
                "detail": "2×2×1×16×4×8×2 = 4,096 bytes in the declared toy cache."
              }
            ]
          }
        ]
      }
    ]
  }
];for(const row of rows)Object.assign(window.STUDIO_DATA.lessons.find(l=>l.id===row.id),row);})();
