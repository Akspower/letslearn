// Reviewed corrections to imported lessons; see project/review/AUDIT.md.
(function(){const patches=[
  {
    "id": "backprop",
    "number": "56",
    "path": 3,
    "subject": "ai",
    "topic": "AI-09",
    "title": "Gradients flow backward through a computational graph.",
    "subtitle": "Trace the chain rule from loss to each weight; understand autodiff, vanishing gradients and clipping.",
    "time": "30 min",
    "tag": "AI · Optimization",
    "keywords": "backprop AI-09 AI-10 autodiff gradient chain rule Jacobian reverse mode vanishing exploding clipping leaf detach no-grad",
    "file": "backprop.cpp",
    "quick": "<h2>Chain rule applied in reverse order.</h2><p>A <em>derivative</em> df/dx measures how f changes for a tiny change in x. A <em>partial derivative</em> ∂L/∂w isolates one parameter. The <em>gradient</em> stacks all partial derivatives into a vector. Reverse-mode autodiff computes every parameter gradient in one backward pass by traversing the computational graph from outputs to inputs and multiplying local Jacobians.</p><p><strong>Trap:</strong> a large forward activation does not imply a large gradient. A dead ReLU outputs zero <em>and</em> passes zero gradient; both effects must be checked.</p>",
    "understand": "<h3>Computational graph</h3><p>Think of the network as a directed acyclic graph where each node computes one operation (multiply, add, relu, etc.) and stores the local derivative needed for the backward pass. The forward pass computes values; the backward pass accumulates gradient products from the loss node back to the leaf (parameter) nodes. The analogy of a factory assembly line stops here: in a real graph, branches can share nodes and gradients accumulate from multiple paths.</p><h3>Chain rule step by step</h3><p>For a two-layer network: z1 = w1·x + b1, a1 = relu(z1), z2 = w2·a1 + b2, L = 0.5(z2 - t)². Working backward: dL/dz2 = z2 - t; dL/dw2 = dL/dz2 · a1; dL/da1 = dL/dz2 · w2; dL/dz1 = dL/da1 · relu'(z1); dL/dw1 = dL/dz1 · x. Each step multiplies the incoming gradient by the local derivative. If relu'(z1) = 0, the entire gradient upstream of z1 is killed.</p><h3>Leaf tensors and no-grad</h3><p>A leaf has no recorded creator operation. Trainable parameters are typically leaves; leaf tensors requiring gradients accumulate .grad after backward by default. A leaf need not require gradients, and its buffer may initially be absent. Non-leaf gradients can be retained explicitly. <em>detach()</em> creates a tensor that breaks the graph at that point: gradients do not flow through it. A <em>no-grad context</em> disables recording new ops entirely, reducing memory during inference.</p><h3>Gradient accumulation</h3><p>Frameworks accumulate gradients rather than overwriting them so that multiple losses or multiple micro-batches can contribute. Clear gradients at the start of the intended accumulation window, before its backward passes. Clear them before every microbatch only if accumulation is not intended; clearing them between backward and optimizer.step would erase the update.</p><h3>Predict, edit, run</h3><p>The C++ program computes a two-layer forward and backward pass and prints each intermediate gradient. Change x to -3 or set w1 to a negative value: watch how gradient signs change. Set z1 to a negative value (e.g. x=0, b1=-1) and observe that dL/dz1 drops to zero because relu kills the gradient. Then enable gradient clipping: set clip to 0.3 and see the scale applied.</p>",
    "deep": "<h3>Reverse vs forward mode</h3><p>Forward-mode autodiff propagates one input's directional derivative through the graph in one pass; it is efficient when there are few inputs and many outputs. Reverse mode (used in neural networks) propagates one output's gradient backward in one pass; it is efficient when there are many parameters and one scalar loss. Both apply local derivative rules without finite-difference perturbations, but floating-point rounding and nonsmooth-operation conventions still apply. They differ in directional propagation, computation and memory use.</p><h3>Jacobian and vector-Jacobian products</h3><p>When a layer maps R^n to R^m its local derivative is an m×n Jacobian. Reverse mode computes a <em>vector-Jacobian product</em> (VJP): given the upstream row vector u of size m, compute u·J without materializing J. This avoids storing a full Jacobian; cost depends on the operation. A dense m×n linear map still needs O(mn) work for its VJP.</p><h3>Vanishing and exploding gradients</h3><p>In a 10-layer network where each activation derivative is 0.25 (the maximum sigmoid derivative, at zero), the gradient reaching the first layer is 0.25^10 ≈ 10^-6. Conversely, if each weight has magnitude 2 and each layer multiplies by that magnitude, the gradient explodes exponentially. Symptoms: loss stops decreasing (vanishing) or becomes NaN/Inf (exploding). Diagnosis: print per-layer gradient L2 norms. Repairs: ReLU activations, residual connections, careful initialization, gradient clipping.</p><h3>Global gradient clipping</h3><p>Clip-by-global-norm scales all gradients by min(1, clip_threshold/||g||_2). This preserves gradient direction while bounding magnitude. Clip-by-value clips each gradient element independently and can distort direction. Use clip-by-norm for recurrent networks and transformers; verify clip threshold by monitoring the fraction of steps where clipping fires.</p><h3>Nonfinite values</h3><p>A single NaN in one parameter propagates through subsequent forward and backward passes, corrupting the entire model. Check gradients for Inf/NaN after each step during development. Common sources: log(0) from a zero probability, division by a near-zero norm, or FP16 overflow during mixed-precision training. The fix is upstream, not in the gradient check itself.</p><h3>Failure diagnosis</h3><p><strong>Symptom:</strong> loss does not decrease. <strong>Check:</strong> print per-layer gradient norms. If any is zero or near-zero, a dead ReLU or disconnected graph may be the cause. <strong>Repair:</strong> check that the loss is computed from the final output, not from a detached tensor; use LeakyReLU or He initialization; verify no gradient-free context is active. <strong>Regression test:</strong> test whether a tiny controlled dataset can be overfit, with a declared optimizer, capacity and stopping criterion; there is no universal 100-step guarantee.</p><h3>Predict → modify → verify</h3><p>Set x=0 and b1=-1. Which parameter gradients are zero?</p><details><summary>Worked answer</summary><p>The ReLU branch is inactive: dw1=db1=dw2=0; db2=z2-target can still be nonzero. Check the displayed derivatives.</p></details>",
    "quiz": {
      "q": "A ReLU unit receives a pre-activation value of -1.5 during the forward pass. What gradient passes through it during backprop?",
      "options": [
        "Zero, because relu'(-1.5) = 0",
        "The upstream gradient unchanged",
        "-1.5 times the upstream gradient"
      ],
      "answer": 0,
      "why": "ReLU's derivative is zero for negative inputs; the chain rule multiplies the upstream gradient by zero, killing the signal for that path."
    },
    "cards": [
      [
        "What is a VJP?",
        "Vector-Jacobian product: the upstream gradient row vector multiplied by the local Jacobian, computed without materializing the full matrix."
      ],
      [
        "When must you call zero_grad?",
        "Before the backward passes of the intended accumulation window, not between backward and the optimizer step."
      ],
      [
        "Difference: detach vs no-grad?",
        "detach cuts the graph for a specific tensor; no-grad disables recording for all ops in the context, saving memory during inference."
      ],
      [
        "Symptom of vanishing gradient?",
        "Per-layer gradient norms shrink exponentially toward the input; loss plateaus early in training."
      ],
      [
        "Why does gradient clipping preserve direction?",
        "Clip-by-global-norm scales all gradients by the same factor (min(1, threshold/norm)), keeping their relative proportions."
      ],
      [
        "What is a leaf tensor?",
        "A tensor with no recorded creator op; trainable leaves normally accumulate .grad during backward, but leaves need not require gradients."
      ],
      [
        "Set x=0 and b1=-1. Which parameter gradients are zero?",
        "The ReLU branch is inactive: dw1=db1=dw2=0; db2=z2-target can still be nonzero. Check the displayed derivatives."
      ]
    ],
    "prerequisites": [
      "activations",
      "classification-loss"
    ],
    "sources": [
      [
        "PyTorch autograd mechanics",
        "https://docs.pytorch.org/docs/stable/notes/autograd.html"
      ],
      [
        "PyTorch gradient clipping",
        "https://docs.pytorch.org/docs/stable/generated/torch.nn.utils.clip_grad_norm_.html"
      ]
    ],
    "code": "#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n\n// Reverse-mode autodiff for a tiny two-layer network.\n// Forward: z1 = w1*x + b1 (affine), a1 = relu(z1) (activation)\n//          z2 = w2*a1 + b2 (affine), L = 0.5*(z2 - target)^2 (loss)\n// Backward: chain rule accumulates gradients from L back to w1, b1.\n// Edit x, target, w1, b1, w2, b2 to explore gradient flow.\n\ndouble relu(double x) { return x > 0 ? x : 0.0; }\ndouble relu_grad(double x) { return x > 0 ? 1.0 : 0.0; }\n\nint main() {\n    // Inputs and parameters – edit these\n    const double x      = 2.0;\n    const double target = 1.0;\n    const double w1 = 0.5,  b1 = -0.3;\n    const double w2 = 0.8,  b2 =  0.1;\n    const double clip  = 1.0;   // gradient clip threshold (global parameter L2 norm)\n\n    std::cout << std::fixed << std::setprecision(6);\n\n    // ---- Forward pass ----\n    const double z1 = w1 * x + b1;\n    const double a1 = relu(z1);\n    const double z2 = w2 * a1 + b2;\n    const double loss = 0.5 * (z2 - target) * (z2 - target);\n\n    std::cout << \"forward z1 \" << z1 << \"\\n\";\n    std::cout << \"forward a1 (relu) \" << a1 << \"\\n\";\n    std::cout << \"forward z2 \" << z2 << \"\\n\";\n    std::cout << \"loss \" << loss << \"\\n\";\n\n    // ---- Backward pass (reverse mode) ----\n    // dL/dz2 = z2 - target\n    const double dL_dz2 = z2 - target;\n    // dL/dw2 = dL/dz2 * a1\n    const double dL_dw2 = dL_dz2 * a1;\n    // dL/db2 = dL/dz2\n    const double dL_db2 = dL_dz2;\n    // dL/da1 = dL/dz2 * w2\n    const double dL_da1 = dL_dz2 * w2;\n    // dL/dz1 = dL/da1 * relu'(z1)   <- chain rule through activation\n    const double dL_dz1 = dL_da1 * relu_grad(z1);\n    // dL/dw1 = dL/dz1 * x\n    const double dL_dw1 = dL_dz1 * x;\n    // dL/db1 = dL/dz1\n    const double dL_db1 = dL_dz1;\n    // dL/dx  = dL/dz1 * w1  (leaf, not updated but useful to inspect)\n    const double dL_dx  = dL_dz1 * w1;\n\n    std::cout << \"grad dL/dz2 \" << dL_dz2 << \"\\n\";\n    std::cout << \"grad dL/dw2 \" << dL_dw2 << \"\\n\";\n    std::cout << \"grad dL/db2 \" << dL_db2 << \"\\n\";\n    std::cout << \"grad dL/da1 \" << dL_da1 << \"\\n\";\n    std::cout << \"grad dL/dz1 (thru relu) \" << dL_dz1 << \"\\n\";\n    std::cout << \"grad dL/dw1 \" << dL_dw1 << \"\\n\";\n    std::cout << \"grad dL/db1 \" << dL_db1 << \"\\n\";\n    std::cout << \"grad dL/dx  \" << dL_dx  << \"\\n\";\n\n    // ---- Finite-difference check for dL/dw1 ----\n    const double h = 1e-5;\n    const auto fwd = [&](double w1_p) {\n        const double z1p = w1_p * x + b1;\n        const double a1p = relu(z1p);\n        const double z2p = w2 * a1p + b2;\n        return 0.5 * (z2p - target) * (z2p - target);\n    };\n    const double fd_dw1 = (fwd(w1 + h) - fwd(w1 - h)) / (2.0 * h);\n    std::cout << \"finite-diff dL/dw1 \" << fd_dw1 << \"\\n\";\n    std::cout << \"analytic vs finite-diff error \" << std::abs(dL_dw1 - fd_dw1) << \"\\n\";\n\n    // ---- Gradient clipping demo ----\n    // Clip by global L2 norm across all parameters\n    const double gnorm = std::sqrt(dL_dw1*dL_dw1 + dL_db1*dL_db1 +\n                                   dL_dw2*dL_dw2 + dL_db2*dL_db2);\n    const double scale = (gnorm > clip) ? clip / gnorm : 1.0;\n    std::cout << \"gradient L2 norm \" << gnorm << \"\\n\";\n    std::cout << \"clip scale \" << scale << \"\\n\";\n    std::cout << \"dL/dw1 after clip \" << dL_dw1 * scale << \"\\n\";\n\n    // ---- Vanishing gradient demo: 10-layer chain ----\n    // Each layer multiplies gradient by a small slope (e.g. sigmoid-like 0.25)\n    double g = 1.0;\n    const double slope = 0.25; // maximum sigmoid derivative at zero; saturation has a smaller derivative\n    for (int i = 0; i < 10; ++i) g *= slope;\n    std::cout << \"gradient after 10 sigmoid-slope multiplications \" << g << \"\\n\";\n\n    // Validation: finite-difference error should be small\n    return std::abs(dL_dw1 - fd_dw1) < 1e-6 ? 0 : 1;\n}\n"
  },
  {
    "id": "normalization",
    "number": "57",
    "path": 3,
    "subject": "ai",
    "topic": "AI-16",
    "title": "Normalization stabilizes activations across the network.",
    "subtitle": "Choose the right normalization axis for your batch size, task and architecture.",
    "time": "25 min",
    "tag": "AI · Architecture",
    "keywords": "normalization AI-16 BatchNorm LayerNorm GroupNorm InstanceNorm RMSNorm running mean variance affine gamma beta train eval fold",
    "file": "normalization.cpp",
    "quick": "<h3>Choose axes before choosing a name</h3><p>Most normalization layers center and scale a chosen axis set; RMSNorm scales by RMS without subtracting the mean. For NCHW BatchNorm uses N,H,W per channel; InstanceNorm uses H,W per sample/channel; GroupNorm uses channels in each group plus H,W; LayerNorm uses the explicitly configured trailing dimensions. Epsilon is inside the square root in these examples.</p>",
    "understand": "<h3>BatchNorm: normalize over the batch axis</h3><p>For the non-spatial B×C example, BatchNorm reduces over B per channel. For NCHW images it reduces over N,H,W. Batch size one is not by itself zero variance if spatial samples remain; a single value per normalization channel is the degenerate case. At training time it uses the per-batch statistics. At eval time it uses an exponential moving average (EMA) of those statistics, computed during training. This means BatchNorm behavior differs between train and eval mode: a model left in train mode at inference may produce different outputs depending on batch content. Think of centering and changing units independently on each channel. This is not full whitening: cross-channel correlations generally remain.</p><h3>LayerNorm: normalize over features</h3><p>LayerNorm normalizes over all features of a single sample, treating the feature axis (or axes) as the normalization dimension. Because statistics are computed from the sample itself, behavior does not depend on batch size or other samples. This makes it suitable for variable-length sequences in transformers. The learned γ and β have one value per normalized dimension.</p><h3>GroupNorm: partition channels into groups</h3><p>GroupNorm divides the C channels into G groups and normalizes within each group for each sample independently. With G=1, its statistics match normalization over C,H,W per sample; with G=C, its statistics match InstanceNorm over H,W per channel. Affine parameter shapes and running-statistic options can still differ from LayerNorm or InstanceNorm modules. It was designed for small-batch vision tasks where BatchNorm statistics are noisy.</p><h3>RMSNorm: skip the mean subtraction</h3><p>RMSNorm normalizes by the root mean square of the activations without subtracting the mean first. It is used in some large language models (LLaMA) as a cheaper alternative to LayerNorm. Its learned parameter is a scale γ without a shift β by default.</p><h3>Predict, edit, run</h3><p>The C++ program normalizes a 2×4 matrix using BatchNorm, LayerNorm, GroupNorm and RMSNorm. Change the data values so all entries in one column are identical: watch the BatchNorm variance drop to zero. Change gamma for one channel: observe only that channel's output scaled. Set eps to 0: predict what happens when variance is exactly zero.</p>",
    "deep": "<h3>Normalization axes summary</h3><p>For NCHW: BatchNorm reduces N,H,W; GroupNorm reduces C/G,H,W within a sample/group; InstanceNorm reduces H,W; LayerNorm reduces its configured trailing axes; RMSNorm uses its configured axes without centering. When in doubt, check what axis the framework uses by passing a known input and reading the output statistics.</p><h3>Running statistics and momentum</h3><p>BatchNorm’s running mean and variance are updated as: running = (1-m)·running + m·batch_stat. PyTorch training normalization uses biased batch variance while its running-variance update uses an unbiased estimate; reproduce the selected framework convention. The momentum parameter m (often 0.1 in PyTorch) controls how fast the running statistics track the training distribution. After training, the running statistics are frozen and used at eval. If the model is trained on a different distribution than deployed data, the mismatch degrades performance.</p><h3>Folding BatchNorm into convolution</h3><p>A Conv→BatchNorm sequence with fixed inference statistics can be folded: a=gamma/sqrt(var+eps), W′=aW, b′=a(b-mean)+beta per output channel. Preserve other consumers of the original convolution output when the graph branches. BN→Conv is not generally interchangeable with this formula, especially at padded boundaries. Kernel fusion is a separate backend decision. Verify the folded model outputs match the unfolded model on test inputs.</p><h3>Failure diagnosis</h3><p><strong>Symptom:</strong> model performs well in training metrics but poorly at deployment. <strong>Check:</strong> verify model is in eval mode; compare running stats computed during training with the deployment data distribution. <strong>Repair:</strong> recalibrate running statistics on a representative batch from the deployment distribution, or switch to LayerNorm/GroupNorm. <strong>Regression test:</strong> compare against the intended eval-mode reference and validate the deployment slices. Train/eval outputs need not match exactly; do not mutate held-out statistics while evaluating.</p><h3>Predict → modify → verify</h3><p>For an N=1,C=4,H=2,W=2 tensor, how many values enter one BatchNorm channel statistic, one G=2 group statistic, and one InstanceNorm statistic?</p><details><summary>Worked answer</summary><p>BatchNorm: 4; GroupNorm: 2×2×2=8; InstanceNorm: 4. N=1 does not imply one statistical value for an image.</p></details>",
    "quiz": {
      "q": "For NCHW input with N=1,H=2,W=2, how many values contribute to each BatchNorm channel statistic?",
      "options": [
        "Four spatial values",
        "Only one because batch size is one",
        "Every channel is mixed into one statistic"
      ],
      "answer": 0,
      "why": "BatchNorm2d reduces over N,H,W independently per channel; N=1 alone does not imply zero variance."
    },
    "cards": [
      [
        "What axis does BatchNorm normalize over?",
        "For NCHW, across N,H,W for each channel; the non-spatial B×C demo reduces B."
      ],
      [
        "Train vs eval difference in BatchNorm?",
        "Training uses per-batch statistics; eval uses running statistics accumulated during training via EMA."
      ],
      [
        "Why is LayerNorm preferred in transformers?",
        "Transformer LayerNorm usually normalizes each token over its feature dimensions; sequence padding still needs attention/loss masks."
      ],
      [
        "What is folding BatchNorm?",
        "Fold fixed-statistics Conv→BatchNorm into adjusted conv weights/biases while preserving other graph consumers."
      ],
      [
        "RMSNorm vs LayerNorm?",
        "RMSNorm skips mean subtraction; it only divides by RMS and applies a learned scale, reducing compute slightly."
      ],
      [
        "GroupNorm limiting cases?",
        "G=1 uses C,H,W statistics per sample; G=C uses spatial statistics per channel like InstanceNorm. Affine options may differ."
      ],
      [
        "For an N=1,C=4,H=2,W=2 tensor, how many values enter one BatchNorm channel statistic, one G=2 group statistic, and one InstanceNorm statistic?",
        "BatchNorm: 4; GroupNorm: 2×2×2=8; InstanceNorm: 4. N=1 does not imply one statistical value for an image."
      ]
    ],
    "prerequisites": [
      "activations",
      "convolution"
    ],
    "sources": [
      [
        "PyTorch BatchNorm2d",
        "https://docs.pytorch.org/docs/stable/generated/torch.nn.BatchNorm2d.html"
      ],
      [
        "PyTorch LayerNorm",
        "https://docs.pytorch.org/docs/stable/generated/torch.nn.LayerNorm.html"
      ],
      [
        "Group Normalization (Wu and He, 2018)",
        "https://arxiv.org/abs/1803.08494"
      ],
      [
        "PyTorch GroupNorm axes and endpoints",
        "https://docs.pytorch.org/docs/stable/generated/torch.nn.GroupNorm.html"
      ],
      [
        "PyTorch BatchNorm2d statistical conventions",
        "https://docs.pytorch.org/docs/stable/generated/torch.nn.BatchNorm2d.html"
      ]
    ],
    "code": "#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n\n// Normalization variants on a small 1-D tensor of 4 elements.\n// Demonstrates BatchNorm (statistics over batch), LayerNorm (over features),\n// GroupNorm (over subsets of features) and RMSNorm.\n// InstanceNorm requires a spatial axis and is explained in the lesson, not executed here.\n// Edit the input values, gamma and beta to explore affine rescaling.\n\nint main() {\n    // A batch of 2 samples each with 4 features (B=2, C=4)\n    // Stored row-major: row 0 = sample 0, row 1 = sample 1\n    const std::array<double, 8> data = {1.0, 2.0, 3.0, 4.0,   // sample 0\n                                         5.0, 6.0, 7.0, 8.0};  // sample 1\n    const int B = 2, C = 4;\n    const double eps = 1e-5;\n    // Affine parameters (one per channel for BatchNorm/GroupNorm)\n    const std::array<double, 4> gamma = {1.0, 1.0, 1.0, 1.0};\n    const std::array<double, 4> beta  = {0.0, 0.0, 0.0, 0.0};\n\n    std::cout << std::fixed << std::setprecision(6);\n\n    // ---- BatchNorm: normalize each feature (column) over the batch ----\n    std::cout << \"=== BatchNorm ===\\n\";\n    for (int c = 0; c < C; ++c) {\n        double mean = 0.0;\n        for (int b = 0; b < B; ++b) mean += data[b * C + c];\n        mean /= B;\n        double var = 0.0;\n        for (int b = 0; b < B; ++b) {\n            const double d = data[b * C + c] - mean;\n            var += d * d;\n        }\n        var /= B;\n        std::cout << \"channel \" << c << \" mean \" << mean << \" var \" << var << \"\\n\";\n        for (int b = 0; b < B; ++b) {\n            const double norm = (data[b * C + c] - mean) / std::sqrt(var + eps);\n            std::cout << \"  sample \" << b << \" normed \" << norm\n                      << \" out \" << gamma[c] * norm + beta[c] << \"\\n\";\n        }\n    }\n\n    // ---- LayerNorm: normalize each sample over all its features ----\n    std::cout << \"=== LayerNorm ===\\n\";\n    for (int b = 0; b < B; ++b) {\n        double mean = 0.0;\n        for (int c = 0; c < C; ++c) mean += data[b * C + c];\n        mean /= C;\n        double var = 0.0;\n        for (int c = 0; c < C; ++c) {\n            const double d = data[b * C + c] - mean;\n            var += d * d;\n        }\n        var /= C;\n        std::cout << \"sample \" << b << \" mean \" << mean << \" var \" << var << \"\\n\";\n        for (int c = 0; c < C; ++c) {\n            const double norm = (data[b * C + c] - mean) / std::sqrt(var + eps);\n            std::cout << \"  channel \" << c << \" normed \" << norm\n                      << \" out \" << gamma[c] * norm + beta[c] << \"\\n\";\n        }\n    }\n\n    // ---- GroupNorm: 2 groups of 2 channels each; normalize per sample per group ----\n    std::cout << \"=== GroupNorm (G=2) ===\\n\";\n    const int G = 2, group_size = C / G;\n    for (int b = 0; b < B; ++b) {\n        for (int g = 0; g < G; ++g) {\n            double mean = 0.0;\n            for (int i = 0; i < group_size; ++i) mean += data[b * C + g * group_size + i];\n            mean /= group_size;\n            double var = 0.0;\n            for (int i = 0; i < group_size; ++i) {\n                const double d = data[b * C + g * group_size + i] - mean;\n                var += d * d;\n            }\n            var /= group_size;\n            std::cout << \"sample \" << b << \" group \" << g\n                      << \" mean \" << mean << \" var \" << var << \"\\n\";\n            for (int i = 0; i < group_size; ++i) {\n                const int c = g * group_size + i;\n                const double norm = (data[b * C + c] - mean) / std::sqrt(var + eps);\n                std::cout << \"  channel \" << c << \" normed \" << norm\n                          << \" out \" << gamma[c] * norm + beta[c] << \"\\n\";\n            }\n        }\n    }\n\n    // ---- RMSNorm: normalize by RMS of features, no mean subtraction ----\n    std::cout << \"=== RMSNorm ===\\n\";\n    for (int b = 0; b < B; ++b) {\n        double rms2 = 0.0;\n        for (int c = 0; c < C; ++c) rms2 += data[b * C + c] * data[b * C + c];\n        rms2 /= C;\n        const double rms = std::sqrt(rms2 + eps);\n        std::cout << \"sample \" << b << \" rms \" << rms << \"\\n\";\n        for (int c = 0; c < C; ++c) {\n            const double norm = data[b * C + c] / rms;\n            std::cout << \"  channel \" << c << \" normed \" << norm\n                      << \" out \" << gamma[c] * norm + beta[c] << \"\\n\";\n        }\n    }\n\n    // Verify: LayerNorm output for sample 0, channel 0 should be negative\n    // (value 1 is below the mean of 2.5 for sample 0)\n    const double mean0 = (1.0 + 2.0 + 3.0 + 4.0) / 4.0;\n    // actual: ((-1.5)^2 + (-0.5)^2 + 0.5^2 + 1.5^2)/4 = (2.25+0.25+0.25+2.25)/4 = 1.25\n    const double var0c = ((1-mean0)*(1-mean0)+(2-mean0)*(2-mean0)+(3-mean0)*(3-mean0)+(4-mean0)*(4-mean0))/4.0;\n    const double expected = (1.0 - mean0) / std::sqrt(var0c + eps);\n    return expected < 0.0 ? 0 : 1;\n}\n"
  },
  {
    "id": "regularization",
    "number": "58",
    "path": 3,
    "subject": "ai",
    "topic": "AI-17",
    "title": "Regularization prevents the model from memorizing training data.",
    "subtitle": "Distinguish underfitting from overfitting; apply weight decay, dropout and early stopping.",
    "time": "25 min",
    "tag": "AI · Generalization",
    "keywords": "regularization AI-17 overfitting underfitting dropout weight decay L1 L2 capacity early stopping augmentation transfer learning frozen",
    "file": "regularization.cpp",
    "quick": "<h2>High training accuracy with poor validation accuracy means overfit.</h2><p>A model <em>overfits</em> when it memorizes training examples instead of learning generalizable patterns; it underfits when it lacks the capacity or training time to fit even the training set. <strong>Capacity</strong> is the set of functions a model can represent: more parameters generally means more capacity.</p><p><strong>L2 loss regularization</strong> adds λ·w to each parameter gradient, penalizing large weights. <strong>Dropout</strong> randomly zeroes activations at a rate p during training and scales the remaining by 1/(1-p) to preserve expected value; at inference it is a no-op. Neither eliminates the need for sufficient training data.</p>",
    "understand": "<h3>Overfit vs underfit diagnosis</h3><p>Plot training loss and validation loss over epochs. If both are high: underfit (need more capacity or training). If training loss is low and validation loss is high or diverging: overfit. A healthy model shows both decreasing and converging to a small gap. The analogy of memorizing answers vs understanding a topic captures the intuition but stops at the fact that some memorization (of frequent patterns) can be beneficial.</p><h3>L2 weight decay</h3><p>Adding λ/2 · ||w||² to the loss is equivalent to adding λ·w to the gradient. This shrinks weights toward zero every step. Large weights represent strong feature-specific responses; penalizing them encourages distributed, smaller responses. L2 decay does not force weights to exactly zero. It is equivalent to a Gaussian prior on weights. In AdamW the weight decay is applied directly to the weight (not through the gradient), decoupling it from the adaptive learning rate.</p><h3>L1 penalty</h3><p>L1 adds λ·|w| to the loss, contributing λ·sign(w) to the gradient. L1 encourages sparsity (some weights exactly zero) because its gradient is constant in magnitude regardless of weight size. In practice, true sparsity from L1 during SGD is rare; structured pruning is a separate technique.</p><h3>Dropout</h3><p>At training time, each activation is independently zeroed with probability p and scaled by 1/(1-p) (inverted dropout). This forces the network to learn redundant representations because it cannot rely on any single unit. At inference, dropout is disabled. Drop-path (used in vision transformers) drops entire residual branches instead of individual activations.</p><h3>Early stopping and augmentation</h3><p>Monitor validation loss and stop training when it stops improving for a set number of epochs (patience). Save the checkpoint with the lowest validation loss. Data augmentation increases effective dataset size by applying label-preserving transforms; augmentation must not change the label (e.g., do not flip a digit ‘6’ if it would look like ‘9’). Transfer learning uses a pre-trained backbone; frozen parameters are excluded from gradient updates; BatchNorm running statistics may still change in train mode, so control module mode separately.</p><h3>Predict, edit, run</h3><p>The C++ program shows L2 and L1 gradient modification, inverted dropout, and an overfit indicator. Change lambda_l2 to 0.1: watch how much the effective gradient changes for large weights vs small weights. Change drop_prob to 0.8: observe how many activations survive. Change the val_loss array to always decrease: verify the best epoch becomes the last.</p>",
    "deep": "<h3>Regularization and the bias-variance tradeoff</h3><p>Regularization reduces variance (sensitivity to training set) at the cost of bias (systematic error). Too much regularization underfits; too little overfits. The optimal strength is a hyperparameter found on the validation set, not the test set. Reporting test-set performance after tuning regularization on it is data leakage.</p><h3>Dropout as model averaging</h3><p>Each training step uses a different subnetwork (the non-dropped units). Inference uses the full network with no mask, approximating an ensemble average over all 2^n possible subnetworks. This is why the inverted scaling during training keeps expected values consistent at inference without additional scaling.</p><h3>Weight decay vs L2 regularization</h3><p>With vanilla SGD, adding λ/2 · ||w||² to the loss is exactly equivalent to weight decay (subtracting λ·w·lr from the weight each step). With Adam, they are not equivalent: Adam’s adaptive second-moment scaling changes the effective shrinkage per parameter, so L2-via-gradient is not the same as direct weight decay. AdamW decouples them correctly.</p><h3>Failure diagnosis</h3><p><strong>Symptom:</strong> validation loss diverges from training loss after epoch k. <strong>Check:</strong> plot per-epoch train and val losses; confirm best checkpoint is saved. <strong>Repair:</strong> increase weight decay, add dropout, reduce model capacity, or add augmentation. <strong>Regression:</strong> after repair, confirm training loss still converges and the train/val gap decreases.</p><h3>Limits of diagnosis</h3><p>A train/validation gap can also result from domain shift, label quality or different evaluation transforms. Inverted dropout preserves the expectation of each masked activation, not exact equality of an entire nonlinear network to an ensemble average. Use a controlled ablation before assigning a cause.</p><h3>Predict → modify → verify</h3><p>For activation 2 and dropout probability 0.5, what are the possible training outputs and their expectation?</p><details><summary>Worked answer</summary><p>The output is 0 or 4, each with probability 0.5; the expectation is 2. At evaluation inverted dropout returns 2.</p></details>",
    "quiz": {
      "q": "Dropout is applied with p=0.5. At inference, how is the output scaled?",
      "options": [
        "No scaling at inference; inverted dropout scales during training by 1/(1-p)",
        "Every activation is multiplied by 0.5 at inference",
        "Every activation is multiplied by 2 at inference"
      ],
      "answer": 0,
      "why": "Inverted dropout scales during training so that the expected activation value is correct. At inference, dropout is simply disabled with no additional scaling."
    },
    "cards": [
      [
        "Overfit vs underfit?",
        "Overfit: low train loss, high val loss. Underfit: high loss on both. The gap between train and val indicates overfit severity."
      ],
      [
        "L2 vs L1 effect on weights?",
        "L2 shrinks all weights proportionally (prefers small distributed weights). L1 adds constant pressure toward zero (encourages sparsity)."
      ],
      [
        "Why inverted dropout?",
        "Scaling activations by 1/(1-p) during training keeps expected values correct so inference requires no scaling change."
      ],
      [
        "What are frozen layers?",
        "Layers whose gradients are not computed and whose weights are not updated, e.g. a pre-trained backbone used for feature extraction."
      ],
      [
        "AdamW vs Adam with L2?",
        "AdamW applies weight decay directly to weights, decoupled from the adaptive gradient scaling. Adam with L2 mixes the decay into the gradient, changing its effective magnitude per parameter."
      ],
      [
        "What is early stopping?",
        "Halting training when validation loss stops improving for a set number of epochs (patience) and restoring the best checkpoint."
      ],
      [
        "For activation 2 and dropout probability 0.5, what are the possible training outputs and their expectation?",
        "The output is 0 or 4, each with probability 0.5; the expectation is 2. At evaluation inverted dropout returns 2."
      ]
    ],
    "prerequisites": [
      "classification-loss",
      "optimizers"
    ],
    "sources": [
      [
        "PyTorch Dropout",
        "https://docs.pytorch.org/docs/stable/generated/torch.nn.Dropout.html"
      ],
      [
        "Dropout: A Simple Way to Prevent Neural Networks from Overfitting (Srivastava et al., 2014)",
        "https://jmlr.org/papers/v15/srivastava14a.html"
      ],
      [
        "Decoupled Weight Decay Regularization (Loshchilov and Hutter, 2017)",
        "https://arxiv.org/abs/1711.05101"
      ]
    ],
    "code": "#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n\n// Regularization: L2 weight decay, L1 penalty and dropout mask.\n// Shows how each mechanism modifies the effective gradient or the network activations.\n// Edit lambda_l2, lambda_l1, drop_prob and seed to explore effects.\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // ---- Weight parameters and their data gradients ----\n    const std::array<double, 4> weights = {0.5, -1.2, 0.0, 2.3};\n    const std::array<double, 4> data_grads = {0.3, -0.1, 0.4, -0.8};\n    const double lambda_l2 = 0.01;  // L2 penalty coefficient\n    const double lambda_l1 = 0.005; // L1 penalty coefficient\n    const double lr        = 0.01;  // learning rate\n\n    std::cout << \"=== L2 weight decay (adds lambda*w to gradient) ===\\n\";\n    for (int i = 0; i < 4; ++i) {\n        const double reg_grad = data_grads[i] + lambda_l2 * weights[i];\n        const double updated  = weights[i] - lr * reg_grad;\n        std::cout << \"w[\" << i << \"] \" << weights[i]\n                  << \" data_grad \" << data_grads[i]\n                  << \" reg_grad \" << reg_grad\n                  << \" updated \" << updated << \"\\n\";\n    }\n\n    std::cout << \"=== L1 penalty (adds lambda*sign(w) to gradient) ===\\n\";\n    for (int i = 0; i < 4; ++i) {\n        double sign_w = 0.0;\n        if (weights[i] > 0) sign_w = 1.0;\n        else if (weights[i] < 0) sign_w = -1.0;\n        const double reg_grad = data_grads[i] + lambda_l1 * sign_w;\n        std::cout << \"w[\" << i << \"] \" << weights[i]\n                  << \" l1_grad \" << reg_grad << \"\\n\";\n    }\n\n    // ---- Dropout: Bernoulli mask at training time, scale at test time ----\n    std::cout << \"=== Dropout (p_drop=0.5, inverted scaling) ===\\n\";\n    // Simple LCG PRNG for determinism (no <random> dependency)\n    const std::array<double, 6> acts = {1.0, -0.5, 2.3, 0.0, -1.1, 0.8};\n    const double drop_prob = 0.5;\n    const double keep_prob = 1.0 - drop_prob;\n    // Fixed pseudo-random sequence (precomputed LCG with seed=42 and m=2^31-1)\n    const std::array<int, 6> rands = {7, 1, 5, 2, 8, 3}; // 0-9\n    std::cout << \"training (mask and scale by 1/keep):\\n\";\n    for (int i = 0; i < 6; ++i) {\n        const bool keep  = (rands[i] % 10) >= static_cast<int>(drop_prob * 10);\n        const double out = keep ? acts[i] / keep_prob : 0.0;\n        std::cout << \"  act[\" << i << \"] \" << acts[i]\n                  << \" keep \" << (keep ? 1 : 0)\n                  << \" out \" << out << \"\\n\";\n    }\n    std::cout << \"inference (no dropout, identity):\\n\";\n    for (int i = 0; i < 6; ++i)\n        std::cout << \"  act[\" << i << \"] \" << acts[i] << \"\\n\";\n\n    // ---- Overfitting demo: train loss vs validation loss diverge ----\n    // Simulate a simple overfit scenario with a quadratic model\n    std::cout << \"=== Overfitting indicator ===\\n\";\n    // train_loss decreasing, val_loss increasing after epoch 3\n    const std::array<double, 6> train_loss = {0.9, 0.6, 0.4, 0.25, 0.15, 0.08};\n    const std::array<double, 6> val_loss   = {0.95, 0.65, 0.5, 0.52, 0.58, 0.67};\n    int best_epoch = 0;\n    double best_val = val_loss[0];\n    for (int e = 0; e < 6; ++e) {\n        const bool overfit = val_loss[e] > best_val + 0.01;\n        std::cout << \"epoch \" << e\n                  << \" train \" << train_loss[e]\n                  << \" val \" << val_loss[e]\n                  << (overfit ? \" [overfit!]\" : \"\") << \"\\n\";\n        if (val_loss[e] < best_val) { best_val = val_loss[e]; best_epoch = e; }\n    }\n    std::cout << \"best epoch \" << best_epoch << \" val_loss \" << best_val << \"\\n\";\n\n    // Validation: best epoch should not be the last one\n    return best_epoch < 5 ? 0 : 1;\n}\n"
  },
  {
    "id": "ml-learning-setup",
    "number": "59",
    "path": 3,
    "subject": "ai",
    "topic": "AI-02",
    "title": "Data, parameters and loss in one loop.",
    "subtitle": "Distinguish features, parameters and hyperparameters across train, validation and test splits.",
    "time": "25 min",
    "tag": "AI · Foundations",
    "keywords": "ml learning workflow features labels parameters hyperparameters train val test epoch batch iteration AI-02",
    "file": "ml_workflow.cpp",
    "quick": "<h2>Parameters learn. Hyperparameters guide.</h2><p><strong>Parameters</strong> (weights, biases) are adjusted automatically by optimization. <strong>Hyperparameters</strong> (learning rate, batch size, weight decay) are chosen before training and tuned using a held-out validation set. The test set evaluates the final policy exactly once.</p><p><strong>Rule of thumb:</strong> An epoch is one complete traversal of training data; an iteration often means one minibatch pass; an optimizer update may combine several such passes. Declare your convention when using accumulation. Minibatches amortize vector operations while providing stochastic gradient regularization.</p>",
    "understand": "<h3>The three splits</h3><p>Never tune hyperparameters on test data. Data leakage occurs when statistics, transformations or normalization parameters computed across the entire dataset bleed into the evaluation sets. Always fit scalers exclusively on the training partition.</p><h3>The forward-loss-update loop</h3><p>Every supervised learner performs four phases per iteration: (1) forward pass computing predictions from features and current weights, (2) objective loss evaluation comparing predictions against ground-truth labels, (3) backward pass accumulating parameter gradients, and (4) optimizer step shifting parameters down the loss landscape.</p><h3>Epoch vs Iteration</h3><p>With N training samples and batch size B, one pass without replacement requires ceil(N / B) batches when the final partial batch is kept; replacement samplers and dropped tails change this convention. When N is not divisible by B, decide whether to drop the remainder or compute a smaller final batch with correctly scaled reduction.</p>",
    "deep": "<h3>Overfitting to the validation split</h3><p>Repeated validation sweeps during architecture search turn the validation set into training signal through human decision loops. A true test split remains untouched until final verification.</p><h3>Stratification and temporal splits</h3><p>For time-series or multi-camera automotive datasets, random uniform splits leak correlated frames across train and validation. Use sequence-level, scene-level or temporal boundaries instead of per-frame shuffling.</p><h3>Task, architecture and training method</h3><p>Classification predicts a category, regression a number, segmentation per-pixel labels and detection localized objects. A CNN or transformer is an architecture; supervised, self-supervised and reinforcement learning describe how feedback is constructed. Features are model inputs; labels are targets; parameters are learned values; hyperparameters configure the procedure. An epoch counts a declared data traversal, a batch groups samples, and an update changes parameters.</p><h3>Predict → modify → verify</h3><p>With 10 examples, batch size 4 and accumulation over two batches, how many forward passes and updates occur when you flush the final partial window?</p><details><summary>Worked answer</summary><p>Three forward passes and two optimizer updates. The last update must use the declared normalization for its two samples; a blanket divide-by-two for every window can underweight it.</p></details>",
    "quiz": {
      "q": "When should the test set be evaluated during model development?",
      "options": [
        "Only once at final verification, after all hyperparameters and architecture decisions are frozen",
        "At the end of every training epoch to steer learning rate decay",
        "Whenever validation loss plateaus to confirm early stopping"
      ],
      "answer": 0,
      "why": "Using the test set to make decisions leaks evaluation signal and destroys independent generalization measurement."
    },
    "cards": [
      [
        "Parameter vs Hyperparameter?",
        "Parameters are learned by optimization (weights, biases); hyperparameters are set externally (learning rate, batch size)."
      ],
      [
        "Why separate validation from test?",
        "Validation guides choices; a held-out test estimates performance on its sampled population, not every unseen distribution."
      ],
      [
        "What constitutes an iteration?",
        "Declare the convention: one batch pass can differ from one optimizer update when gradients accumulate."
      ],
      [
        "How to split time-series or camera streams?",
        "Group by scene or sequence; random frame shuffling causes massive temporal leakage."
      ],
      [
        "Where must feature scalers be fit?",
        "Exclusively on training data, then applied symmetrically to validation and test samples."
      ],
      [
        "With 10 examples, batch size 4 and accumulation over two batches, how many forward passes and updates occur when you flush the final partial window?",
        "Three forward passes and two optimizer updates. The last update must use the declared normalization for its two samples; a blanket divide-by-two for every window can underweight it."
      ]
    ],
    "prerequisites": [],
    "sources": [
      [
        "Deep Learning (Goodfellow et al.) Chapter 5",
        "https://www.deeplearningbook.org/"
      ],
      [
        "Scikit-learn Cross-Validation Guidelines",
        "https://scikit-learn.org/stable/modules/cross_validation.html"
      ]
    ],
    "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Miniature workflow: feature scaling, forward pass, batch MSE loss, one parameter update\nstruct Sample {\n    double feature;\n    double label;\n};\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // Train set of 4 samples (linear relation: y = 2 * x + 1 + small noise)\n    std::vector<Sample> train_set = {\n        {1.0, 3.1},\n        {2.0, 4.9},\n        {3.0, 7.2},\n        {4.0, 8.8}\n    };\n\n    // Validation sample\n    Sample val_sample{2.5, 6.0};\n\n    // Model parameters: y_hat = w * x + b\n    double w = 0.5; // initial guess\n    double b = 0.0;\n    const double lr = 0.05;\n\n    std::cout << \"Initial model: w = \" << w << \", b = \" << b << '\\n';\n\n    // One Epoch over the batch of size 4\n    double batch_loss = 0.0;\n    double grad_w = 0.0;\n    double grad_b = 0.0;\n    size_t batch_size = train_set.size();\n\n    for (const auto& s : train_set) {\n        double pred = w * s.feature + b;\n        double error = pred - s.label;\n        batch_loss += error * error;\n        // d(error^2)/dw = 2 * error * x\n        grad_w += (2.0 * error * s.feature) / static_cast<double>(batch_size);\n        grad_b += (2.0 * error) / static_cast<double>(batch_size);\n    }\n    batch_loss /= static_cast<double>(batch_size);\n\n    std::cout << \"Epoch 0 Batch MSE loss: \" << batch_loss << '\\n';\n    std::cout << \"Gradients: dL/dw = \" << grad_w << \", dL/db = \" << grad_b << '\\n';\n\n    // SGD update\n    w -= lr * grad_w;\n    b -= lr * grad_b;\n    std::cout << \"After update: w = \" << w << \", b = \" << b << '\\n';\n\n    // Validation evaluation\n    double val_pred = w * val_sample.feature + b;\n    double val_err = val_pred - val_sample.label;\n    double val_loss = val_err * val_err;\n    std::cout << \"Val sample (x=2.5, y=6.0) pred: \" << val_pred << \", loss: \" << val_loss << '\\n';\n\n    return (batch_loss > 0.0 && w > 0.5) ? 0 : 1;\n}\n"
  },
  {
    "id": "weight-init",
    "number": "60",
    "path": 3,
    "subject": "ai",
    "topic": "AI-15",
    "title": "Variance must survive depth.",
    "subtitle": "Break symmetry and scale weights with Xavier/Glorot and He/Kaiming bounds.",
    "time": "25 min",
    "tag": "AI · Training signals",
    "keywords": "weight initialization symmetry breaking xavier glorot he kaiming variance fan-in fan-out AI-15",
    "file": "weight_init.cpp",
    "quick": "<h2>Zero weights learn identical features.</h2><p>Initializing all weights to a constant produces identical gradients across neurons; symmetry is never broken. Random values must be scaled so activation variance neither collapses to zero (vanishing forward signals) nor explodes with depth.</p><p><strong>Formulas:</strong> Xavier/Glorot scales variance to 2/(fan_in + fan_out) for symmetric activations (tanh). He/Kaiming doubles variance to 2/fan_in to account for ReLU discarding half the negative domain.</p>",
    "understand": "<h3>Why constant initialization fails</h3><p>When all weights in a layer share value c, every neuron computes the exact same linear combination. In backpropagation, each weight receives the identical gradient signal, locking all units into redundant duplicates. Random sampling breaks this symmetry.</p><h3>The variance preservation principle</h3><p>Consider y = sum(w_i * x_i). Assuming independent zero-mean weights and inputs, Var(y) = fan_in * Var(w) * Var(x). To preserve variance through depth (Var(y) = Var(x)), we require Var(w) = 1 / fan_in. Incorporating backward gradient flow balances this to 2 / (fan_in + fan_out).</p><h3>ReLU halves active units</h3><p>Because ReLU zeros negative inputs; under a symmetric zero-mean preactivation model it halves the second moment, not generally the centered variance. He/Kaiming initialization compensates by setting Var(w) = 2 / fan_in, maintaining steady activation scale through deep stacks.</p>",
    "deep": "<h3>Uniform vs Normal bounds</h3><p>A uniform distribution over [-L, L] has variance L^2 / 3. To match target variance V, set L = sqrt(3 * V). A normal distribution simply samples from N(0, V). Truncated normals sample conditionally inside a specified interval (often by resampling); clamping creates masses at the endpoints and is a different distribution.</p><h3>Biases initialization</h3><p>Biases are typically initialized to zero. For layers preceding ReLU, small positive values (e.g. 0.01) were historically tested to avoid immediate dead units, but standard modern practice pairs zero-bias with He normal weights.</p><h3>Reproducibility contract</h3><p>Record seed, generator, dtype, initialization convention, parameter shapes and software/device settings. The same seed does not promise identical random sequences across standard libraries or devices. Symmetry failure concerns equivalent hidden units; zero biases and some special zero-initialized branches can be intentional.</p><h3>Predict → modify → verify</h3><p>For fan_in=128, compute He-normal standard deviation and the matching uniform bound.</p><details><summary>Worked answer</summary><p>Variance is 2/128=0.015625, standard deviation 0.125, uniform bound sqrt(3×0.015625)≈0.216506. Compare empirical second moments over many draws, not an exact tiny sample.</p></details>",
    "quiz": {
      "q": "Why does He/Kaiming initialization use twice the variance of standard linear initialization?",
      "options": [
        "For symmetric preactivations ReLU halves the second moment, motivating a compensating weight variance",
        "It makes twice as many weights parallel",
        "Every linear gradient doubles"
      ],
      "answer": 0,
      "why": "The heuristic tracks the second moment under symmetry/independence assumptions, not exactly the centered variance after ReLU."
    },
    "cards": [
      [
        "Why is zero weight initialization fatal for hidden layers?",
        "Equivalent hidden units can remain symmetric when initialized identically; zero biases and special zero-initialized residual branches can still be valid."
      ],
      [
        "What is fan_in and fan_out?",
        "fan_in is the number of input connections; fan_out is the number of output connections for a layer."
      ],
      [
        "When to choose Xavier vs He initialization?",
        "Xavier for symmetric activations like tanh or sigmoid; He for rectified activations like ReLU or LeakyReLU."
      ],
      [
        "How is uniform initialization limit related to variance?",
        "For uniform [-L, L], Var = L^2 / 3, so L = sqrt(3 * Var)."
      ],
      [
        "Why truncate normal initialization?",
        "Truncation samples within a specified interval; it is not clamping out-of-range draws."
      ],
      [
        "For fan_in=128, compute He-normal standard deviation and the matching uniform bound.",
        "Variance is 2/128=0.015625, standard deviation 0.125, uniform bound sqrt(3×0.015625)≈0.216506. Compare empirical second moments over many draws, not an exact tiny sample."
      ]
    ],
    "prerequisites": [
      "activations",
      "backprop"
    ],
    "sources": [
      [
        "Glorot & Bengio (2010) Understanding the difficulty of training deep feedforward neural networks",
        "http://proceedings.mlr.press/v9/glorot10a.html"
      ],
      [
        "He et al. (2015) Delving Deep into Rectifiers",
        "https://arxiv.org/abs/1502.01852"
      ]
    ],
    "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n\n// Calculate standard deviations and uniform bounds for Xavier (Glorot) vs He (Kaiming)\nstruct InitBounds {\n    double std_normal;\n    double limit_uniform;\n};\n\nInitBounds xavier_init(int fan_in, int fan_out) {\n    // Xavier: Var = 2 / (fan_in + fan_out)\n    double var = 2.0 / static_cast<double>(fan_in + fan_out);\n    double std_dev = std::sqrt(var);\n    double limit = std::sqrt(3.0) * std_dev; // Uniform [-limit, limit] has variance = limit^2 / 3\n    return {std_dev, limit};\n}\n\nInitBounds he_init(int fan_in) {\n    // He / Kaiming (for ReLU): Var = 2 / fan_in\n    double var = 2.0 / static_cast<double>(fan_in);\n    double std_dev = std::sqrt(var);\n    double limit = std::sqrt(3.0) * std_dev;\n    return {std_dev, limit};\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    const int fan_in = 512;\n    const int fan_out = 256;\n\n    InitBounds xavier = xavier_init(fan_in, fan_out);\n    InitBounds he = he_init(fan_in);\n\n    std::cout << \"Layer dimensions: fan_in = \" << fan_in << \", fan_out = \" << fan_out << '\\n';\n    std::cout << \"Xavier / Glorot (tanh / sigmoid):\\n\";\n    std::cout << \"  Normal std: \" << xavier.std_normal << '\\n';\n    std::cout << \"  Uniform limit: +/- \" << xavier.limit_uniform << '\\n';\n\n    std::cout << \"He / Kaiming (ReLU):\\n\";\n    std::cout << \"  Normal std: \" << he.std_normal << '\\n';\n    std::cout << \"  Uniform limit: +/- \" << he.limit_uniform << '\\n';\n\n    // Verify expected relationship: He variance is larger by factor (fan_in+fan_out)/fan_in for same fan_in\n    double expected_he_std = std::sqrt(2.0 / 512.0);\n    std::cout << \"Verification He std: \" << expected_he_std << '\\n';\n\n    return (std::abs(he.std_normal - expected_he_std) < 1e-6) ? 0 : 1;\n}\n"
  },
  {
    "id": "residual-blocks",
    "number": "61",
    "path": 3,
    "subject": "ai",
    "topic": "AI-21",
    "title": "Skip connections create a gradient highway.",
    "subtitle": "Trace additive vs concatenative residual paths, bottlenecks, and CSP/SPPF blocks.",
    "time": "25 min",
    "tag": "AI · Architecture",
    "keywords": "residual blocks resnet skip connection highway bottleneck csp sppf AI-21",
    "file": "residual_blocks.cpp",
    "quick": "<h2>Identity skips provide a direct gradient contribution.</h2><p>In a standard feedforward layer stack, gradients degrade as products of layer Jacobians. In a residual unit <code>y = F(x) + x</code>, the gradient with respect to x is <code>dL/dx = dL/dy * (1 + dF/dx)</code>. Even if the learned branch F(x) saturates or has small weights, the identity term supplies a direct contribution, but the residual derivative can cancel it; activation placement and projection shortcuts also matter.</p><p><strong>Bottleneck design:</strong> 1x1 conv reduces channel dimensions, 3x3 conv operates in lower dimension, and 1x1 conv restores full channel width before addition.</p>",
    "understand": "<h3>Additive vs Concatenative skips</h3><p>ResNet uses elementwise addition (<code>F(x) + x</code>), requiring identical spatial shapes and channel counts. DenseNet uses concatenation (<code>[F(x), x]</code>), preserving explicit feature reuse at the expense of expanding memory bandwidth and tensor allocation. Modern backbones often favor Cross Stage Partial (CSP) splits that bisect channels to balance gradient isolation with computational efficiency.</p><h3>The Bottleneck principle</h3><p>Instead of stacking two heavy 3x3 convolutions with C channels (2 * 9 * C^2 parameters), a bottleneck uses a 1x1 projection to C/4 channels, a single 3x3 convolution on C/4 channels, and a 1x1 expansion back to C channels. This reduces FLOPs and parameter count by over 60% under these declared channel assumptions; representational capacity and task accuracy need an ablation.</p><h3>Spatial downsampling</h3><p>When a stage reduces spatial dimensions (stride 2), the identity shortcut cannot directly add to the output. A 1x1 convolution with stride 2 matches spatial dimensions and channel depth on the shortcut path.</p>",
    "deep": "<h3>Gradient highways and degradation</h3><p>He et al. showed that deeper un-skipped networks suffer from optimization degradation: deeper networks had higher training error than shallow ones, not because of overfitting, but as an optimization degradation problem; vanishing gradients alone are not a complete explanation of every case. Residual learning re-parameterizes the problem so that fitting an identity map (F(x) = 0) is trivial.</p><h3>SPPF (Spatial Pyramid Pooling Fast)</h3><p>SPPF pools features at multiple receptive field sizes (e.g. 5x5 max pooling cascaded sequentially) to capture context across various scales without changing output spatial resolution.</p><h3>Branches, channel attention and fusion</h3><p>Inception concatenates parallel branches with different transformations. Squeeze-excitation pools spatial features into a channel descriptor and gates channels; spatial attention gates locations. CSP-style designs split and later merge paths; exact variants differ. Add requires aligned shapes; concat preserves separate channels. SPP pools over multiple spatial extents, while SPPF reuses sequential pooling for related effective windows. Count memory traffic as well as MACs.</p><h3>Predict → modify → verify</h3><p>For scalar F(x)=-x, what is d(F(x)+x)/dx?</p><details><summary>Worked answer</summary><p>Zero: -1+1=0. This counterexample disproves a universal nonzero-gradient guarantee for identity skips.</p></details>",
    "quiz": {
      "q": "What direct derivative contribution does an identity shortcut add?",
      "options": [
        "Because dL/dx = dL/dy * (1 + dF/dx), so the gradient always has an identity term of 1 regardless of F(x)",
        "Because it doubles the number of learnable parameters in the convolution",
        "Because it eliminates the need for activation functions"
      ],
      "answer": 0,
      "why": "It adds an identity contribution, but the residual path can cancel it; this is not a guarantee against all vanishing gradients."
    },
    "cards": [
      [
        "What is the mathematical form of a residual block?",
        "y = F(x) + x, where F(x) is the residual mapping to be learned."
      ],
      [
        "Why use 1x1 convolutions in a bottleneck?",
        "To compress channel dimensions before expensive 3x3 spatial convolutions, then restore them afterward."
      ],
      [
        "Difference between ResNet and DenseNet skips?",
        "ResNet adds features elementwise; DenseNet concatenates channels, increasing memory bandwidth."
      ],
      [
        "How is downsampling handled on a residual shortcut?",
        "A 1x1 convolution with stride 2 matches spatial dimensions and channel counts."
      ],
      [
        "What is CSP (Cross Stage Partial) architecture?",
        "Splits base feature channels into two halves: one processed by residual stages, the other concatenated directly to the end."
      ],
      [
        "For scalar F(x)=-x, what is d(F(x)+x)/dx?",
        "Zero: -1+1=0. This counterexample disproves a universal nonzero-gradient guarantee for identity skips."
      ]
    ],
    "prerequisites": [
      "convolution",
      "backprop"
    ],
    "sources": [
      [
        "He et al. (2015) Deep Residual Learning for Image Recognition",
        "https://arxiv.org/abs/1512.03385"
      ],
      [
        "Wang et al. (2020) CSPNet: A New Backbone that can Enhance Learning Capability",
        "https://arxiv.org/abs/1911.11929"
      ]
    ],
    "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Simulate a Bottleneck Residual Block with skip connection\n// y = relu(F(x) + x) where F(x) = W2 * relu(W1 * x)\n// Gradient: dL/dx = dL/dy * (1 + dF/dx) -- identity ensures gradient signal never collapses to zero\n\ndouble relu(double v) {\n    return v > 0.0 ? v : 0.0;\n}\n\ndouble relu_grad(double v) {\n    return v > 0.0 ? 1.0 : 0.0;\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // Scalar illustration of bottleneck residual unit\n    double x = 1.2;\n    double w1 = 0.5; // 1x1 reduce\n    double w2 = 1.4; // 3x3 + 1x1 expand\n\n    // Forward through residual branch F(x)\n    double z1 = w1 * x;\n    double a1 = relu(z1);\n    double fx = w2 * a1;\n\n    // Additive skip connection\n    double sum = fx + x;\n    double y = relu(sum);\n\n    std::cout << \"Input x: \" << x << '\\n';\n    std::cout << \"Branch F(x): \" << fx << '\\n';\n    std::cout << \"Sum (F(x) + x): \" << sum << '\\n';\n    std::cout << \"Output y: \" << y << '\\n';\n\n    // Upstream gradient from subsequent layers\n    double dL_dy = 1.0;\n    double dL_dsum = dL_dy * relu_grad(sum);\n\n    // Gradient through residual branch\n    double dL_dfx = dL_dsum;\n    double dL_da1 = dL_dfx * w2;\n    double dL_dz1 = dL_da1 * relu_grad(z1);\n    double dL_dx_branch = dL_dz1 * w1;\n\n    // Gradient through identity shortcut\n    double dL_dx_skip = dL_dsum * 1.0;\n\n    // Total gradient back to input x\n    double dL_dx_total = dL_dx_branch + dL_dx_skip;\n\n    std::cout << \"Gradient via branch: \" << dL_dx_branch << '\\n';\n    std::cout << \"Gradient via identity skip: \" << dL_dx_skip << '\\n';\n    std::cout << \"Total dL/dx: \" << dL_dx_total << '\\n';\n\n    // Even if branch weights were zero (untrained block), identity passes 1.0 gradient!\n    double zero_w_branch_grad = 0.0;\n    double zero_w_total_grad = zero_w_branch_grad + dL_dx_skip;\n    std::cout << \"Zero-branch total grad highway: \" << zero_w_total_grad << '\\n';\n\n    return (dL_dx_total == dL_dx_branch + dL_dx_skip && dL_dx_skip == 1.0) ? 0 : 1;\n}\n\n"
  },
  {
    "id": "feature-pyramids",
    "number": "62",
    "path": 3,
    "subject": "ai",
    "topic": "AI-23",
    "title": "Multi-scale features fuse detail with semantics.",
    "subtitle": "Construct FPN top-down lateral connections and PANet bottom-up paths.",
    "time": "25 min",
    "tag": "AI · Architecture",
    "keywords": "feature pyramid network fpn panet lateral connection upsample multi-scale AI-23",
    "file": "feature_pyramids.cpp",
    "quick": "<h2>Small objects need fine resolution; large objects need context.</h2><p>Deep CNN features naturally form a pyramid: shallow layers have high spatial resolution but low semantics; deep layers have rich semantics but coarse spatial resolution. A <strong>Feature Pyramid Network (FPN)</strong> fuses deep semantic features into shallow high-resolution maps via top-down pathways and lateral 1x1 convolutions.</p><p><strong>Flow:</strong> P5 = Conv1x1(C5); P4 = Conv1x1(C4) + Upsample2x(P5); P3 = Conv1x1(C3) + Upsample2x(P4).</p>",
    "understand": "<h3>Top-down lateral pathway</h3><p>At each stage, deep coarse features are upsampled 2x (via nearest neighbor or bilinear interpolation). Meanwhile, backbone features at that resolution pass through a 1x1 convolution to match channel depth. The two maps are added elementwise, creating a feature map rich in both spatial localization and semantic classification.</p><h3>PANet (Path Augmentation Network)</h3><p>FPN moves semantics down to fine scales. PANet adds a second bottom-up path augmentation that propagates accurate low-level edge and localization responses back up to coarse feature maps with strided convolutions.</p><h3>Scale selection in detectors</h3><p>Detectors assign object targets to pyramid levels based on bounding box size: small objects (e.g. distant pedestrians) are detected on P3 (stride 8); medium objects on P4 (stride 16); large objects (e.g. nearby trucks) on P5 (stride 32).</p>",
    "deep": "<h3>Aliasing and smoothing convolutions</h3><p>After elementwise addition of upsampled and lateral features, FPN applies a 3x3 convolution on each merged P-level to reduce the aliasing effect caused by 2x nearest-neighbor upsampling.</p><h3>BiFPN and weighted fusion</h3><p>BiFPN (EfficientDet) replaces simple addition with learnable normalized weights (w1*P_in + w2*Upsample)/(w1 + w2 + eps), allowing the network to prioritize levels with more informative features.</p><h3>Alignment and assignment</h3><p>An image pyramid resizes the input and runs processing at multiple scales; a feature pyramid reuses internal representations. FPN sends coarse semantics top-down through lateral projections. PAN adds bottom-up aggregation; BiFPN variants use normalized nonnegative fusion weights. The code is a shape/operation illustration, not an implementation of every named detector. Upsample explicitly to the lateral tensor size for odd dimensions; matching H,W alone does not establish coordinate alignment. Level assignment is architecture-specific and may be learned; stride-8/16/32 small/medium/large is an intuition, not a universal rule.</p><h3>Predict → modify → verify</h3><p>If a coarse map has width 21 and its lateral partner width 41, why can an unconditional ×2 upsample fail?</p><details><summary>Worked answer</summary><p>It yields 42 instead of 41. Resize to the declared target shape and test coordinate conventions with a ramp/checkerboard. Addition also requires equal channel counts.</p></details>",
    "quiz": {
      "q": "Why are 1x1 lateral convolutions required in an FPN before adding backbone and upsampled features?",
      "options": [
        "To project differing backbone channel counts to a uniform pyramid channel dimension (e.g. 256)",
        "To perform spatial downsampling on the feature grid",
        "To remove color channels from the input image"
      ],
      "answer": 0,
      "why": "Different backbone stages have different channel depths (e.g. C3=512, C4=1024, C5=2048); 1x1 lateral convolutions project all levels to a consistent channel size before elementwise addition."
    },
    "cards": [
      [
        "What is the primary problem FPN solves?",
        "Detecting objects across widely varying scales without re-running the network at multiple input image sizes."
      ],
      [
        "How are feature maps merged in standard FPN?",
        "Upsample coarse deep features 2x and add elementwise to 1x1 projected lateral backbone features."
      ],
      [
        "Why apply a 3x3 conv after lateral addition?",
        "To reduce spatial aliasing artifacts introduced by nearest-neighbor upsampling."
      ],
      [
        "What does PANet add to FPN?",
        "A complementary bottom-up path that propagates precise low-level localization cues back up the pyramid."
      ],
      [
        "Which pyramid level detects small objects?",
        "A finer pyramid level can help small objects; actual target assignment and pyramid strides are architecture-specific."
      ],
      [
        "If a coarse map has width 21 and its lateral partner width 41, why can an unconditional ×2 upsample fail?",
        "It yields 42 instead of 41. Resize to the declared target shape and test coordinate conventions with a ramp/checkerboard. Addition also requires equal channel counts."
      ]
    ],
    "prerequisites": [
      "network-anatomy",
      "residual-blocks",
      "resampling"
    ],
    "sources": [
      [
        "Lin et al. (2017) Feature Pyramid Networks for Object Detection",
        "https://arxiv.org/abs/1612.03144"
      ],
      [
        "Liu et al. (2018) Path Aggregation Network for Instance Segmentation",
        "https://arxiv.org/abs/1803.01534"
      ]
    ],
    "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Feature Pyramid Network (FPN) top-down lateral pathway simulation\n// Backbone feature maps:\n// C3: 8x8 spatial, stride 8\n// C4: 4x4 spatial, stride 16\n// C5: 2x2 spatial, stride 32\n//\n// FPN construction:\n// P5 = Conv1x1(C5)\n// P4 = Conv1x1(C4) + Upsample2x(P5)\n// P3 = Conv1x1(C3) + Upsample2x(P4)\n\n// 2x Nearest-neighbor upsampling for a 1D row (illustrative spatial grid)\nstd::vector<double> upsample_2x(const std::vector<double>& in) {\n    std::vector<double> out(in.size() * 2);\n    for (size_t i = 0; i < in.size(); ++i) {\n        out[2 * i] = in[i];\n        out[2 * i + 1] = in[i];\n    }\n    return out;\n}\n\n// 1x1 conv simulation (scalar scale factor)\nstd::vector<double> conv_1x1(const std::vector<double>& in, double weight) {\n    std::vector<double> out(in.size());\n    for (size_t i = 0; i < in.size(); ++i) {\n        out[i] = in[i] * weight;\n    }\n    return out;\n}\n\nstd::vector<double> add_tensors(const std::vector<double>& a, const std::vector<double>& b) {\n    std::vector<double> out(a.size());\n    for (size_t i = 0; i < a.size(); ++i) {\n        out[i] = a[i] + b[i];\n    }\n    return out;\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // C5: coarse resolution (2 elements), high semantic level\n    std::vector<double> C5 = {10.0, 20.0};\n    // C4: medium resolution (4 elements)\n    std::vector<double> C4 = {1.0, 2.0, 3.0, 4.0};\n    // C3: fine resolution (8 elements), low semantic level\n    std::vector<double> C3 = {0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8};\n\n    const double lateral_weight = 0.5;\n\n    // Top-down path\n    // 1. P5 is projection of C5\n    std::vector<double> P5 = conv_1x1(C5, lateral_weight);\n\n    // 2. P4 = lateral(C4) + upsample(P5)\n    std::vector<double> P5_up = upsample_2x(P5);\n    std::vector<double> C4_lat = conv_1x1(C4, lateral_weight);\n    std::vector<double> P4 = add_tensors(C4_lat, P5_up);\n\n    // 3. P3 = lateral(C3) + upsample(P4)\n    std::vector<double> P4_up = upsample_2x(P4);\n    std::vector<double> C3_lat = conv_1x1(C3, lateral_weight);\n    std::vector<double> P3 = add_tensors(C3_lat, P4_up);\n\n    std::cout << \"P5 (size \" << P5.size() << \", stride 32):\\n\";\n    for (double v : P5) std::cout << \"  \" << v;\n    std::cout << '\\n';\n\n    std::cout << \"P4 (size \" << P4.size() << \", stride 16):\\n\";\n    for (double v : P4) std::cout << \"  \" << v;\n    std::cout << '\\n';\n\n    std::cout << \"P3 (size \" << P3.size() << \", stride 8):\\n\";\n    for (double v : P3) std::cout << \"  \" << v;\n    std::cout << '\\n';\n\n    return (P5.size() == 2 && P4.size() == 4 && P3.size() == 8) ? 0 : 1;\n}\n\n"
  },
  {
    "id": "anchor-decode",
    "number": "63",
    "path": 3,
    "subject": "ai",
    "topic": "AI-24",
    "title": "Detector heads predict bounding box offsets.",
    "subtitle": "Decode anchor-based and anchor-free box parameterizations back to image coordinates.",
    "time": "25 min",
    "tag": "AI · Detection",
    "keywords": "anchor decode box bounding offsets coordinates iou yolo detector AI-24",
    "file": "anchor_decode.cpp",
    "quick": "<h3>This example is one declared decoder</h3><p>The C++ example uses a YOLOv5-style anchor decoder: bx=(2 sigmoid(tx)-0.5+cx)×stride and bw=pw×(2 sigmoid(tw))². It is not the decoder for every YOLO version. Centers can extend into neighboring cells; the anchor width is in the units declared by the implementation.</p>",
    "understand": "<h3>Anchor-based vs Anchor-free</h3><p><strong>Anchor-based</strong> detectors pre-define aspect ratio and scale templates (e.g. [1:1, 1:2, 2:1]) per grid cell and predict offsets relative to them. <strong>Anchor-free</strong> detectors such as FCOS can predict distances from a point to four box boundaries. CenterNet uses a center heatmap with size/offset heads; anchor-free is a family, not one encoding.</p><h3>Decoupled vs Coupled Heads</h3><p>Early detectors shared final conv layers for classification and bounding box regression. Modern heads decouple into separate branches: classification features require translation invariance, whereas regression features require sensitivity to spatial shifts and edges.</p><h3>Coordinate conversion</h3><p>This decoder produces pixel-space center-size coordinates [cx,cy,w,h] after applying stride; other models can output normalized corners or point distances. Converting to absolute corner coordinates [x1, y1, x2, y2] enables IoU evaluation, NMS suppression, and visualization on the original sensor resolution.</p>",
    "deep": "<h3>Grid sensitivity mitigation</h3><p>Standard sigmoid outputs in (0, 1) make reaching exact cell corners (0 or 1) require infinite logits. Scaling by <code>2*sigma(t) - 0.5</code> extends the accessible range to (-0.5, 1.5), allowing comfortable coverage of neighboring cell boundaries without gradient saturation.</p><h3>Distributional focal regression</h3><p>Modern detectors (e.g. YOLOv8, GFL) model bounding box coordinates as probability distributions over a discrete set of bins rather than a single deterministic scalar, capturing boundary ambiguity under occlusion or blur.</p><h3>Assignment and score contracts</h3><p>Training must match targets to predictions: fixed anchor matching, center sampling, dynamic matching or set matching are different policies. A coupled head shares final processing while a decoupled head separates task branches. Some heads predict objectness and class probabilities; others predict class/quality scores without a separate objectness term. Never multiply nonexistent branches. Distributional regression converts predicted bin probabilities to distances (for example by an expectation); the bins are not automatically calibrated uncertainty.</p><h3>Predict → modify → verify</h3><p>With tx=ty=tw=th=0, stride=8, cell=(2,3), anchor=(16,24), decode the box.</p><details><summary>Worked answer</summary><p>Sigmoid(0)=0.5. Center=(20,28), size=(16,24), corners=(12,16,28,40) in the declared pixel coordinates.</p></details>",
    "quiz": {
      "q": "Why can separating class and box branches help a detector?",
      "options": [
        "It allows task-specific feature processing for different objectives",
        "It removes all convolutions",
        "It forces classification onto the CPU"
      ],
      "answer": 0,
      "why": "Tasks can prefer different representations; a decoupled head is a design choice whose benefit must be measured."
    },
    "cards": [
      [
        "Why predict offsets rather than raw pixel coordinates?",
        "A declared relative parameterization supplies an inductive bias; it does not universally bound gradients or guarantee convergence."
      ],
      [
        "What is the difference between anchor-based and anchor-free?",
        "Anchor-based uses preset box shapes; anchor-free variants include point-distance and center/size formulations."
      ],
      [
        "How to convert center-size (cx,cy,w,h) to corners (x1,y1,x2,y2)?",
        "x1 = cx - w/2, y1 = cy - h/2, x2 = cx + w/2, y2 = cy + h/2."
      ],
      [
        "What role does stride play in box decoding?",
        "Multiplies feature grid coordinates to project them back to input image pixel space."
      ],
      [
        "Why decouple detection heads?",
        "Separate branches allow task-specific processing; their benefit requires an ablation."
      ],
      [
        "With tx=ty=tw=th=0, stride=8, cell=(2,3), anchor=(16,24), decode the box.",
        "Sigmoid(0)=0.5. Center=(20,28), size=(16,24), corners=(12,16,28,40) in the declared pixel coordinates."
      ]
    ],
    "prerequisites": [
      "feature-pyramids"
    ],
    "sources": [
      [
        "Redmon & Farhadi (2018) YOLOv3: An Incremental Improvement",
        "https://arxiv.org/abs/1804.02767"
      ],
      [
        "Tian et al. (2019) FCOS: Fully Convolutional One-Stage Object Detection",
        "https://arxiv.org/abs/1904.01355"
      ]
    ],
    "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n\n// Decode detector head predictions to absolute image bounding box coordinates\n// YOLO-style anchor decoding:\n// bx = (2 * sigma(tx) - 0.5 + cx) * stride\n// by = (2 * sigma(ty) - 0.5 + cy) * stride\n// bw = anchor_w * (2 * sigma(tw))^2\n// bh = anchor_h * (2 * sigma(th))^2\n\ndouble sigmoid(double x) {\n    if (x >= 0.0) return 1.0 / (1.0 + std::exp(-x));\n    double e = std::exp(x);\n    return e / (1.0 + e);\n}\n\nstruct BoxXYXY {\n    double x1, y1, x2, y2;\n};\n\nBoxXYXY decode_box(double tx, double ty, double tw, double th,\n                   int cx, int cy, double stride,\n                   double anchor_w, double anchor_h) {\n    // Center coordinates\n    double bx = (2.0 * sigmoid(tx) - 0.5 + static_cast<double>(cx)) * stride;\n    double by = (2.0 * sigmoid(ty) - 0.5 + static_cast<double>(cy)) * stride;\n\n    // Dimensions\n    double sw = 2.0 * sigmoid(tw);\n    double sh = 2.0 * sigmoid(th);\n    double bw = anchor_w * (sw * sw);\n    double bh = anchor_h * (sh * sh);\n\n    // Convert center-size (cx, cy, w, h) to corner (x1, y1, x2, y2)\n    return {\n        bx - bw * 0.5,\n        by - bh * 0.5,\n        bx + bw * 0.5,\n        by + bh * 0.5\n    };\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // Feature map cell (cx=4, cy=3) at stride 16 (input image coordinates: 64x48)\n    const int cx = 4;\n    const int cy = 3;\n    const double stride = 16.0;\n\n    // Prior anchor box dimensions (e.g. car anchor: 64x32)\n    const double anchor_w = 64.0;\n    const double anchor_h = 32.0;\n\n    // Raw logits from detector head:\n    // tx = 0.0 -> sigma(tx)=0.5 -> offset = 0.5 -> center exactly on cell center\n    // tw = 0.0 -> sigma(tw)=0.5 -> sw = 1.0 -> bw = anchor_w * 1.0\n    double tx = 0.0, ty = 0.0, tw = 0.0, th = 0.0;\n\n    BoxXYXY box = decode_box(tx, ty, tw, th, cx, cy, stride, anchor_w, anchor_h);\n\n    std::cout << \"Grid cell: (\" << cx << \", \" << cy << \"), Stride: \" << stride << '\\n';\n    std::cout << \"Decoded corner coordinates (x1, y1, x2, y2):\\n\";\n    std::cout << \"  x1: \" << box.x1 << \", y1: \" << box.y1 << '\\n';\n    std::cout << \"  x2: \" << box.x2 << \", y2: \" << box.y2 << '\\n';\n\n    double center_x = (box.x1 + box.x2) * 0.5;\n    double center_y = (box.y1 + box.y2) * 0.5;\n    double width = box.x2 - box.x1;\n    double height = box.y2 - box.y1;\n\n    std::cout << \"Decoded center: (\" << center_x << \", \" << center_y << \")\\n\";\n    std::cout << \"Decoded size: (\" << width << \", \" << height << \")\\n\";\n\n    // Expected center: (4 + 0.5) * 16 = 72, (3 + 0.5) * 16 = 56\n    bool ok = (std::abs(center_x - 72.0) < 1e-5 &&\n               std::abs(center_y - 56.0) < 1e-5 &&\n               std::abs(width - anchor_w) < 1e-5 &&\n               std::abs(height - anchor_h) < 1e-5);\n\n    return ok ? 0 : 1;\n}\n\n"
  },
  {
    "id": "nms-suppression",
    "number": "64",
    "path": 3,
    "subject": "ai",
    "topic": "AI-25",
    "title": "Non-Maximum Suppression filters duplicate boxes.",
    "subtitle": "Calculate IoU and filter overlapping proposals with greedy and soft NMS.",
    "time": "25 min",
    "tag": "AI · Detection",
    "keywords": "nms non maximum suppression iou bounding box overlap filtering AI-25",
    "file": "nms_suppression.cpp",
    "quick": "<h2>One object deserves exactly one bounding box.</h2><p>Dense detectors predict thousands of overlapping candidate boxes for a single object. <strong>Non-Maximum Suppression (NMS)</strong> iteratively selects the box with highest confidence score, calculates its Intersection over Union (IoU) with all remaining candidates, and deletes any proposal whose overlap exceeds a threshold (typically 0.45 - 0.65).</p><p><strong>IoU formula:</strong> Area(A ∩ B) / Area(A ∪ B) = Intersect / (AreaA + AreaB - Intersect).</p>",
    "understand": "<h3>The Greedy NMS algorithm</h3><p>1. Sort all candidates in descending order of classification score.<br>2. Pick the top candidate M and append to final detections.<br>3. Calculate IoU between M and all lower-scoring candidates.<br>4. Remove all candidates where IoU(M, B) > threshold.<br>5. Repeat until no candidates remain.</p><h3>Edge cases: Occluded adjacent objects</h3><p>When two vehicles or pedestrians overlap significantly in a camera view, standard greedy NMS can erroneously eliminate the true second object because its IoU with the first exceeds the suppression threshold.</p><h3>Soft-NMS</h3><p>Rather than hard-deleting overlapping proposals, <strong>Soft-NMS</strong> decays their confidence scores as a continuous function of IoU: <code>score = score * (1 - IoU)</code> (linear) or <code>score * exp(-IoU^2 / sigma)</code> (Gaussian). Candidates may drop below the score threshold because of this score decay; no independent evidence is consulted by that arithmetic alone.</p>",
    "deep": "<h3>Class-aware vs Class-agnostic NMS</h3><p>In class-aware NMS, boxes of different categories (e.g. a person riding a bicycle) do not suppress each other. In class-agnostic NMS, any overlapping box is suppressed regardless of category, useful when class confusion is high.</p><h3>End-to-end set prediction</h3><p>The intended set-prediction inference paths of DETR and RT-DETR omit conventional NMS by formulating object detection as a direct set prediction problem solved via bipartite Hungarian matching loss during training.</p><h3>Matching, regions and edge cases</h3><p>Two-stage models form proposals and extract region features. RoI pooling quantizes bins; RoIAlign samples at fractional coordinates with interpolation under a declared alignment convention. Top-k reduces candidates, then class-aware or class-agnostic NMS applies its contract. Use deterministic tie-breaking in tests; reject or explicitly normalize inverted boxes; zero-area union needs a defined result. Set predictors use one-to-one matching during training and may avoid NMS at inference; confirm the actual exported pipeline.</p><h3>Predict → modify → verify</h3><p>Two identical boxes have scores 0.9 and 0.8 but different classes. Compare class-aware and class-agnostic NMS at IoU threshold 0.5.</p><details><summary>Worked answer</summary><p>Class-aware keeps both; class-agnostic suppresses the lower-scoring box. Both are correct for different declared contracts.</p></details>",
    "quiz": {
      "q": "What occurs when two distinct people stand close together and greedy NMS uses an overly aggressive (low) IoU threshold?",
      "options": [
        "The lower-scoring person's bounding box is suppressed, causing a false negative detection",
        "The image is rejected as corrupt by the ISP",
        "Both bounding boxes are merged into one giant box"
      ],
      "answer": 0,
      "why": "Greedy NMS eliminates any box with IoU above threshold against a higher-scoring candidate, causing missed detections for genuine overlapping objects."
    },
    "cards": [
      [
        "What is the definition of IoU?",
        "Area of overlap divided by area of union: Area(A ∩ B) / (Area(A) + Area(B) - Area(A ∩ B))."
      ],
      [
        "How does greedy NMS operate?",
        "Sorts boxes by score, keeps the highest, and deletes all candidates overlapping it by more than the IoU threshold."
      ],
      [
        "What problem does Soft-NMS address?",
        "Soft-NMS decays scores instead of immediately deleting boxes; it can still drop true objects below threshold."
      ],
      [
        "Class-aware vs Class-agnostic NMS?",
        "Class-aware runs NMS independently per object category; class-agnostic suppresses across all classes."
      ],
      [
        "How do modern DETR models avoid NMS?",
        "They use transformer decoders and bipartite matching loss to output unique object queries directly."
      ],
      [
        "Two identical boxes have scores 0.9 and 0.8 but different classes. Compare class-aware and class-agnostic NMS at IoU threshold 0.5.",
        "Class-aware keeps both; class-agnostic suppresses the lower-scoring box. Both are correct for different declared contracts."
      ]
    ],
    "prerequisites": [
      "anchor-decode"
    ],
    "sources": [
      [
        "Neubeck & Van Gool (2006) Efficient Non-Maximum Suppression",
        "https://ieeexplore.ieee.org/document/4011071"
      ],
      [
        "Bodla et al. (2017) Soft-NMS -- Improving Object Detection With One Line of Code",
        "https://arxiv.org/abs/1704.04503"
      ]
    ],
    "code": "#include <algorithm>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Non-Maximum Suppression (NMS) for object detection\nstruct BBox {\n    int id;\n    double score;\n    double x1, y1, x2, y2;\n};\n\n// Calculate Intersection over Union (IoU) of two boxes\ndouble calculate_iou(const BBox& a, const BBox& b) {\n    double inter_x1 = std::max(a.x1, b.x1);\n    double inter_y1 = std::max(a.y1, b.y1);\n    double inter_x2 = std::min(a.x2, b.x2);\n    double inter_y2 = std::min(a.y2, b.y2);\n\n    double inter_w = std::max(0.0, inter_x2 - inter_x1);\n    double inter_h = std::max(0.0, inter_y2 - inter_y1);\n    double inter_area = inter_w * inter_h;\n\n    double area_a = (a.x2 - a.x1) * (a.y2 - a.y1);\n    double area_b = (b.x2 - b.x1) * (b.y2 - b.y1);\n    double union_area = area_a + area_b - inter_area;\n\n    if (union_area <= 0.0) return 0.0;\n    return inter_area / union_area;\n}\n\n// Greedy NMS\nstd::vector<BBox> non_max_suppression(std::vector<BBox> boxes, double iou_threshold) {\n    // 1. Sort boxes by confidence score descending\n    std::sort(boxes.begin(), boxes.end(), [](const BBox& a, const BBox& b) {\n        return a.score > b.score;\n    });\n\n    std::vector<BBox> kept;\n    std::vector<bool> suppressed(boxes.size(), false);\n\n    for (size_t i = 0; i < boxes.size(); ++i) {\n        if (suppressed[i]) continue;\n        kept.push_back(boxes[i]);\n\n        for (size_t j = i + 1; j < boxes.size(); ++j) {\n            if (suppressed[j]) continue;\n            double iou = calculate_iou(boxes[i], boxes[j]);\n            if (iou > iou_threshold) {\n                suppressed[j] = true;\n            }\n        }\n    }\n    return kept;\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(4);\n\n    // Three detection candidates for one vehicle, plus one separate vehicle\n    std::vector<BBox> proposals = {\n        {1, 0.92, 100.0, 100.0, 200.0, 200.0}, // primary detection (100x100)\n        {2, 0.78, 105.0, 102.0, 202.0, 198.0}, // duplicate slightly shifted\n        {3, 0.65,  95.0,  98.0, 195.0, 205.0}, // another duplicate\n        {4, 0.88, 300.0, 300.0, 400.0, 400.0}  // separate object far away\n    };\n\n    double iou_1_2 = calculate_iou(proposals[0], proposals[1]);\n    double iou_1_4 = calculate_iou(proposals[0], proposals[3]);\n\n    std::cout << \"IoU between Box 1 and duplicate Box 2: \" << iou_1_2 << '\\n';\n    std::cout << \"IoU between Box 1 and separate Box 4: \" << iou_1_4 << '\\n';\n\n    const double iou_thresh = 0.5;\n    std::vector<BBox> final_boxes = non_max_suppression(proposals, iou_thresh);\n\n    std::cout << \"Input proposals: \" << proposals.size() << '\\n';\n    std::cout << \"Kept detections after NMS (threshold \" << iou_thresh << \"):\\n\";\n    for (const auto& b : final_boxes) {\n        std::cout << \"  Box \" << b.id << \" (score: \" << b.score << \") [\"\n                  << b.x1 << \", \" << b.y1 << \", \" << b.x2 << \", \" << b.y2 << \"]\\n\";\n    }\n\n    // Expected: Box 1 (0.92) kept, Box 2 and 3 suppressed, Box 4 (0.88) kept\n    bool ok = (final_boxes.size() == 2 &&\n               final_boxes[0].id == 1 &&\n               final_boxes[1].id == 4);\n\n    return ok ? 0 : 1;\n}\n"
  },
  {
    "id": "segmentation-unet",
    "number": "65",
    "path": 3,
    "subject": "ai",
    "topic": "AI-26",
    "title": "Pixel masks fuse contracting and expanding paths.",
    "subtitle": "Trace U-Net encoder-decoder skip paths, pixelwise classification, and Dice loss.",
    "time": "25 min",
    "tag": "AI · Segmentation",
    "keywords": "segmentation unet encoder decoder skip dice loss pixelwise mask AI-26",
    "file": "segmentation_unet.cpp",
    "quick": "<h2>Classification identifies 'what'; segmentation localizes 'where'.</h2><p>Semantic segmentation labels every pixel with an object class. Standard CNN downsampling destroys high-frequency spatial boundary information. The <strong>U-Net</strong> architecture solves this with a contracting encoder path to extract semantics and a symmetric expanding decoder path that concatenates high-resolution encoder features via long skip connections.</p><p><strong>Dice loss:</strong> <code>1 - (2 * |P ∩ G| + eps) / (|P| + |G| + eps)</code> directly optimizes area overlap, robust against extreme background vs foreground class imbalance.</p>",
    "understand": "<h3>The Encoder-Decoder symmetric U</h3><p>The encoder path repeatedly applies convolutions and pooling to increase receptive field and semantic abstraction while reducing spatial resolution. The decoder path upsamples (via transposed convolution or bilinear interpolation) and concatenates matching encoder feature maps to recover sharp object boundaries.</p><h3>Why cross-entropy alone struggles</h3><p>In autonomous driving (e.g. lane line or pedestrian segmentation), foreground object pixels often account for less than 1% of the image. A thresholded all-background predictor can achieve 99% pixel accuracy when foreground is 1%. Exact zero foreground probabilities on positive labels have infinite BCE loss; accuracy and training loss are different quantities. Dice addresses overlap, while focal loss reweights examples by prediction difficulty. Neither guarantees robustness to every imbalance or empty-mask convention.</p><h3>Instance vs Panoptic segmentation</h3><p><strong>Semantic:</strong> classifies pixels without distinguishing individual objects (e.g. all cars share one label). <strong>Instance:</strong> detects and segments each distinct object instance separately (car #1 vs car #2). <strong>Panoptic:</strong> unifies both, segmenting countable 'things' (pedestrians, vehicles) and continuous 'stuff' (sky, road).</p>",
    "deep": "<h3>DeepLab and Atrous / Dilated Convolutions</h3><p>DeepLab avoids aggressive downsampling by using dilated (atrous) convolutions with rate r > 1, expanding the filter receptive field without losing spatial grid resolution or increasing parameter counts.</p><h3>Boundary refinement and postprocessing</h3><p>Raw segmentation logits can suffer from fuzzy or noisy edges. Conditional Random Fields (CRF) or lightweight edge-refinement heads sharpen boundaries against color transitions in the original camera frame.</p><h3>Additional head contracts</h3><p>Depth predicts a distance or inverse-depth representation with units and invalid-pixel masks. Pose/keypoint heads need landmark ordering, visibility and heatmap/coordinate conventions. Multi-task weighting trades off objectives; inspect each task independently. Resize discrete labels with nearest-neighbor; interpolating logits before argmax is a different operation. Test odd spatial sizes and empty target masks.</p><h3>Predict → modify → verify</h3><p>Why can bilinear interpolation of integer class IDs create invalid labels?</p><details><summary>Worked answer</summary><p>Interpolation treats IDs as numbers; class 0 next to class 2 can invent class 1. Use nearest labels or interpolate per-class scores before a declared decision step.</p></details>",
    "quiz": {
      "q": "Which quantity does binary Dice directly summarize?",
      "options": [
        "Twice the intersection divided by predicted plus target foreground size",
        "Intersection divided by union, exactly the IoU formula",
        "The total number of background pixels"
      ],
      "answer": 0,
      "why": "Dice and IoU are related but different. Dice is overlap-based; empty-mask and reduction conventions still matter."
    },
    "cards": [
      [
        "What is the role of skip connections in U-Net?",
        "They pass fine-grained spatial boundary details directly from encoder stages to the decoder stages."
      ],
      [
        "Semantic vs Instance vs Panoptic segmentation?",
        "Semantic labels pixel classes; Instance separates object individuals; Panoptic combines both."
      ],
      [
        "What is Dice loss formula?",
        "Dice Loss = 1 - (2 * |P ∩ G| + eps) / (|P| + |G| + eps)."
      ],
      [
        "What is an atrous / dilated convolution?",
        "A convolution with spaced filter weights that expands receptive field without spatial downsampling or parameter growth."
      ],
      [
        "Why does transposed convolution cause checkerboard artifacts?",
        "Uneven overlap is one cause; resize-then-convolve reduces that mechanism but does not guarantee artifact-free predictions."
      ],
      [
        "Why can bilinear interpolation of integer class IDs create invalid labels?",
        "Interpolation treats IDs as numbers; class 0 next to class 2 can invent class 1. Use nearest labels or interpolate per-class scores before a declared decision step."
      ]
    ],
    "prerequisites": [
      "residual-blocks",
      "feature-pyramids"
    ],
    "sources": [
      [
        "Ronneberger et al. (2015) U-Net: Convolutional Networks for Biomedical Image Segmentation",
        "https://arxiv.org/abs/1505.04597"
      ],
      [
        "Chen et al. (2017) DeepLab: Semantic Image Segmentation with Deep Convolutional Nets",
        "https://arxiv.org/abs/1606.00915"
      ]
    ],
    "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Semantic segmentation mask loss calculation: BCE + Dice Loss\n// Dice coefficient = (2 * |P ∩ G| + eps) / (|P| + |G| + eps)\n// Dice loss = 1 - Dice coefficient\n\ndouble sigmoid(double x) {\n    if (x >= 0.0) return 1.0 / (1.0 + std::exp(-x));\n    double e = std::exp(x);\n    return e / (1.0 + e);\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // Simulated 4-pixel output mask (e.g. lane line segmentation)\n    // Ground truth binary mask: 1 = lane, 0 = road\n    std::vector<double> targets = {1.0, 1.0, 0.0, 0.0};\n\n    // Raw logits from segmentation head\n    std::vector<double> logits = {2.2, 0.8, -1.5, -3.0};\n\n    // Forward probabilities\n    std::vector<double> preds(logits.size());\n    for (size_t i = 0; i < logits.size(); ++i) {\n        preds[i] = sigmoid(logits[i]);\n    }\n\n    std::cout << \"Pixel predictions vs targets:\\n\";\n    for (size_t i = 0; i < preds.size(); ++i) {\n        std::cout << \"  Pixel \" << i << \": pred=\" << preds[i]\n                  << \" (target=\" << targets[i] << \")\\n\";\n    }\n\n    // Binary Cross Entropy (BCE) Loss\n    double bce_loss = 0.0;\n    for (size_t i = 0; i < preds.size(); ++i) {\n        double p = std::max(1e-7, std::min(1.0 - 1e-7, preds[i]));\n        double y = targets[i];\n        bce_loss += -(y * std::log(p) + (1.0 - y) * std::log(1.0 - p));\n    }\n    bce_loss /= static_cast<double>(preds.size());\n\n    // Dice Loss\n    const double eps = 1e-5;\n    double intersection = 0.0;\n    double sum_preds = 0.0;\n    double sum_targets = 0.0;\n\n    for (size_t i = 0; i < preds.size(); ++i) {\n        intersection += preds[i] * targets[i];\n        sum_preds += preds[i];\n        sum_targets += targets[i];\n    }\n\n    double dice_coeff = (2.0 * intersection + eps) / (sum_preds + sum_targets + eps);\n    double dice_loss = 1.0 - dice_coeff;\n\n    // Combined Loss: 0.5 * BCE + 0.5 * Dice\n    double total_loss = 0.5 * bce_loss + 0.5 * dice_loss;\n\n    std::cout << \"BCE loss: \" << bce_loss << '\\n';\n    std::cout << \"Dice coefficient: \" << dice_coeff << \" (Dice loss: \" << dice_loss << \")\\n\";\n    std::cout << \"Combined segmentation loss: \" << total_loss << '\\n';\n\n    return (total_loss > 0.0 && dice_coeff > 0.5) ? 0 : 1;\n}\n"
  },
  {
    "id": "vision-attention",
    "number": "66",
    "path": 3,
    "subject": "ai",
    "topic": "AI-28",
    "title": "Self-attention routes global context across tokens.",
    "subtitle": "Calculate Q, K, V projections, scaled dot-product attention, and softmax normalization.",
    "time": "25 min",
    "tag": "AI · Transformers",
    "keywords": "attention transformers vit qkv dot product softmax vision AI-28",
    "file": "vision_attention.cpp",
    "quick": "<h2>Convolutions look locally; attention looks everywhere.</h2><p>Convolutional filters have a fixed local receptive field (e.g. 3x3). <strong>Self-attention</strong> allows every image patch token to interact dynamically with every other patch in a single layer, computing weights based on query-key content similarity.</p><p><strong>Core formula:</strong> <code>Attention(Q, K, V) = softmax(Q * K^T / sqrt(d_k)) * V</code>, where Q (Query), K (Key), and V (Value) are linear projections of input tokens.</p>",
    "understand": "<h3>The Q, K, V mechanism</h3><p>Think of a database lookup: <strong>Query (Q)</strong> represents what a token is looking for; <strong>Key (K)</strong> represents what each candidate token offers; the dot product <code>Q * K^T</code> measures alignment score; <strong>Value (V)</strong> holds the actual information content retrieved.</p><h3>Why scale by sqrt(d_k)?</h3><p>For large embedding dimensions d_k, the variance of the dot product grows as d_k. Unscaled values push the softmax function into regions with near-zero gradients (saturation). Under independent, zero-mean, unit-variance Q/K components, dividing by <code>sqrt(d_k)</code> keeps score variance near one and stable gradient backpropagation.</p><h3>Vision Transformer (ViT) patch embedding</h3><p>Images (H x W x C) are sliced into a grid of non-overlapping patches (e.g. 16x16 pixels). Each flattened patch is linearly projected into a D-dimensional embedding vector, forming a sequence of tokens. A class token may be prepended; positional embeddings are added to token embeddings in the original ViT convention.</p>",
    "deep": "<h3>Quadratic complexity O(N^2)</h3><p>Computing attention between N tokens requires calculating an N x N similarity matrix. For high-resolution images, N is large, making full self-attention computationally prohibitive. Hierarchical Swin Transformers solve this using shifted local windows. For fixed window area, total query-key pair work scales linearly with token count.</p><h3>Multi-Head Attention (MHA)</h3><p>Instead of a single attention function, MHA linearly projects Q, K, V into h different representation subspaces, allowing the model to jointly attend to information from different representation aspects at different positions.</p><h3>Axes, masks and memory</h3><p>For each head Q,K have [N,d_k], V has [N,d_v], and softmax runs over the key axis for each query. Multi-head outputs concatenate before an output projection. Pre-norm and post-norm place normalization differently relative to residual branches. Masked entries must contribute no probability; an all-masked row needs an explicit policy rather than softmax of all negative infinities. With fixed window area, window attention scales linearly with token count; changing window size changes its cost. Exact tiled attention can avoid materializing the full score matrix without changing dense-attention arithmetic.</p><h3>Predict → modify → verify</h3><p>If a 224×224 image uses 16×16 patches and one class token, how many tokens and pairwise scores per head are there?</p><details><summary>Worked answer</summary><p>14×14+1=197 tokens and 197²=38,809 scores. This excludes Q/K/V storage and does not assert the implementation materializes those scores.</p></details>",
    "quiz": {
      "q": "What occurs if dot-product attention is computed without dividing by sqrt(d_k)?",
      "options": [
        "Large dot products push softmax into saturated regions with near-zero gradients, hindering training",
        "The attention matrix becomes non-square and cannot be multiplied by V",
        "The tokens lose their positional encodings"
      ],
      "answer": 0,
      "why": "As dimension d_k increases, dot product magnitudes grow large, causing softmax exponentials to peak and yielding tiny gradients during backpropagation."
    },
    "cards": [
      [
        "What is the Scaled Dot-Product Attention formula?",
        "Attention(Q, K, V) = softmax(Q * K^T / sqrt(d_k)) * V."
      ],
      [
        "Why scale by sqrt(d_k)?",
        "To prevent large dot products from pushing the softmax into vanishing gradient saturation."
      ],
      [
        "How does ViT convert an image into tokens?",
        "Divides the image into fixed-size patches (e.g. 16x16), flattens each, and applies a linear projection."
      ],
      [
        "Why are positional encodings required in ViT?",
        "Without positional information, unmasked self-attention is permutation-equivariant: permuting input tokens permutes output tokens. Image layout needs positional structure."
      ],
      [
        "What is the computational complexity of self-attention?",
        "O(N^2 * D) where N is sequence length (number of patches) and D is embedding dimension."
      ],
      [
        "If a 224×224 image uses 16×16 patches and one class token, how many tokens and pairwise scores per head are there?",
        "14×14+1=197 tokens and 197²=38,809 scores. This excludes Q/K/V storage and does not assert the implementation materializes those scores."
      ]
    ],
    "prerequisites": [
      "residual-blocks",
      "normalization"
    ],
    "sources": [
      [
        "Vaswani et al. (2017) Attention Is All You Need",
        "https://arxiv.org/abs/1706.03762"
      ],
      [
        "Dosovitskiy et al. (2020) An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale",
        "https://arxiv.org/abs/2010.11929"
      ]
    ],
    "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Scaled Dot-Product Attention:\n// Attention(Q, K, V) = softmax(Q * K^T / sqrt(d_k)) * V\n// 3 tokens, embedding dimension d_k = 4\n\nstd::vector<double> softmax_row(const std::vector<double>& row) {\n    double max_v = -1e9;\n    for (double v : row) if (v > max_v) max_v = v;\n\n    double sum = 0.0;\n    std::vector<double> exp_row(row.size());\n    for (size_t i = 0; i < row.size(); ++i) {\n        exp_row[i] = std::exp(row[i] - max_v);\n        sum += exp_row[i];\n    }\n    for (size_t i = 0; i < row.size(); ++i) {\n        exp_row[i] /= sum;\n    }\n    return exp_row;\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(4);\n\n    const int N = 3;  // tokens / patch tokens\n    const int D = 4;  // head dimension d_k\n    const double scale = 1.0 / std::sqrt(static_cast<double>(D));\n\n    // Q: [3, 4]\n    std::vector<std::vector<double>> Q = {\n        {1.0, 0.0, 1.0, 0.0},\n        {0.0, 1.0, 0.0, 1.0},\n        {1.0, 1.0, 0.0, 0.0}\n    };\n\n    // K: [3, 4]\n    std::vector<std::vector<double>> K = {\n        {1.0, 0.0, 1.0, 0.0},\n        {0.0, 1.0, 0.0, 1.0},\n        {0.5, 0.5, 0.5, 0.5}\n    };\n\n    // V: [3, 4]\n    std::vector<std::vector<double>> V = {\n        {10.0, 0.0, 0.0, 0.0},\n        {0.0, 20.0, 0.0, 0.0},\n        {0.0, 0.0, 30.0, 0.0}\n    };\n\n    // 1. Compute raw scores: S = Q * K^T * scale [3, 3]\n    std::vector<std::vector<double>> scores(N, std::vector<double>(N, 0.0));\n    for (int i = 0; i < N; ++i) {\n        for (int j = 0; j < N; ++j) {\n            double dot = 0.0;\n            for (int k = 0; k < D; ++k) {\n                dot += Q[i][k] * K[j][k];\n            }\n            scores[i][j] = dot * scale;\n        }\n    }\n\n    // 2. Softmax along last axis (columns) -> Attention Weights A [3, 3]\n    std::vector<std::vector<double>> A(N);\n    for (int i = 0; i < N; ++i) {\n        A[i] = softmax_row(scores[i]);\n    }\n\n    std::cout << \"Attention weights matrix A (rows sum to 1.0):\\n\";\n    for (int i = 0; i < N; ++i) {\n        std::cout << \"  Token \" << i << \": [ \";\n        double row_sum = 0.0;\n        for (int j = 0; j < N; ++j) {\n            std::cout << A[i][j] << ' ';\n            row_sum += A[i][j];\n        }\n        std::cout << \"] (sum: \" << row_sum << \")\\n\";\n    }\n\n    // 3. Output = A * V [3, 4]\n    std::vector<std::vector<double>> Out(N, std::vector<double>(D, 0.0));\n    for (int i = 0; i < N; ++i) {\n        for (int j = 0; j < D; ++j) {\n            for (int k = 0; k < N; ++k) {\n                Out[i][j] += A[i][k] * V[k][j];\n            }\n        }\n    }\n\n    std::cout << \"Contextualized output tokens (A * V):\\n\";\n    for (int i = 0; i < N; ++i) {\n        std::cout << \"  Out \" << i << \": [ \";\n        for (int j = 0; j < D; ++j) {\n            std::cout << Out[i][j] << ' ';\n        }\n        std::cout << \"]\\n\";\n    }\n\n    return (std::abs(A[0][0] - 0.5065) < 0.001) ? 0 : 1;\n}\n"
  },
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
    "quick": "<h3>Fewer bits change both representation and execution</h3><p>INT8 uses one byte per stored weight versus four for FP32, before scales, zero points and padding. That does not guarantee a 4× end-to-end speedup or bandwidth reduction. This signed affine example uses q=clamp(round(x/scale)+zero_point,-128,127), and x_hat=(q-zero_point)×scale.</p>",
    "understand": "<h3>Symmetric vs Asymmetric quantization</h3><p><strong>Symmetric:</strong> restricts zero_point = 0, mapping 0.0 float exactly to 0 integer. Ideal for zero-centered weight distributions. <strong>Asymmetric:</strong> allows arbitrary zero_point offsets, useful for non-centered ranges such as post-ReLU activations; unsigned or symmetric schemes can also be used when supported.</p><h3>Per-tensor vs Per-channel</h3><p>Per-tensor shares one scale across the entire weight matrix; an outlier weight in one filter forces coarse resolution on all filters. <strong>Per-channel (per-axis)</strong> assigns an independent scale per output channel, preserving dynamic range across disparate convolutional filter banks.</p><h3>PTQ vs QAT</h3><p><strong>Post-Training Quantization (PTQ):</strong> calibrates scales using a representative dataset without backpropagation. <strong>Quantization-Aware Training (QAT):</strong> inserts fake-quantization operators during training so the optimizer learns to compensate for rounding errors via Straight-Through Estimators (STE).</p>",
    "deep": "<h3>Calibration methods (KL divergence vs MinMax)</h3><p>Direct MinMax calibration is vulnerable to isolated activation spikes that artificially inflate scale. Calibration choices include min/max, percentile and histogram-based methods. Supported calibration and explicit quantization workflows depend on backend/version; inspect the selected contract.</p><h3>Hardware integer multiply-accumulate</h3><p>Hardware computes <code>sum(w_int8 * x_int8)</code> using fast 8-bit integer multipliers, accumulating into 32-bit integer registers (INT32) before final scale downsampling, with backend-dependent rescaling, zero-point corrections and possible floating-point operations at boundaries. Check accumulation range and fused operation support.</p><h3>Floating formats and rounding</h3><p>FP16 has 5 exponent bits and 10 stored fraction bits; BF16 has 8 and 7, favoring range over fine relative precision. FP32 has 8 and 23. TF32 is an execution mode on supporting hardware, not a standard 1-byte storage format. Declare rounding tie behavior and saturation; small tensor reconstruction error does not establish detection accuracy. PTQ needs representative calibration; QAT simulates quantization during training and still needs export parity checks.</p><h3>Predict → modify → verify</h3><p>With scale 0.1 and zero_point 0, quantize x=20 into signed INT8 and reconstruct it.</p><details><summary>Worked answer</summary><p>200 saturates to 127; reconstructed value is 12.7 and absolute error 7.3. Saturation is a range problem, not ordinary rounding noise.</p></details>",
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
      [
        "What is the uniform affine quantization formula?",
        "q = clamp(round(x / scale) + zero_point, q_min, q_max)."
      ],
      [
        "What is the difference between PTQ and QAT?",
        "PTQ calculates scales post-hoc on a trained model; QAT trains with simulated rounding noise to adapt weights."
      ],
      [
        "Why use per-channel quantization for convolutional weights?",
        "Different filters have different weight magnitudes; per-channel assigns each filter its own scale, avoiding loss of precision."
      ],
      [
        "Why accumulate INT8 operations in INT32?",
        "Multiplying 8-bit numbers and summing across hundreds of channels causes overflow if kept in 8-bit registers."
      ],
      [
        "What does TensorRT INT8 calibration do?",
        "A selected calibration workflow uses representative calibration data to choose ranges/scales; keep final evaluation data independent and verify backend/version support."
      ],
      [
        "With scale 0.1 and zero_point 0, quantize x=20 into signed INT8 and reconstruct it.",
        "200 saturates to 127; reconstructed value is 12.7 and absolute error 7.3. Saturation is a range problem, not ordinary rounding noise."
      ]
    ],
    "prerequisites": [
      "normalization",
      "residual-blocks"
    ],
    "sources": [
      [
        "Gholami et al. (2021) A Survey of Quantization Methods for Efficient Neural Network Inference",
        "https://arxiv.org/abs/2103.13630"
      ],
      [
        "NVIDIA TensorRT Developer Guide: Working with INT8",
        "https://docs.nvidia.com/deeplearning/tensorrt/developer-guide/index.html#int8"
      ]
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
    "quick": "<h3>Check semantics before measuring speed</h3><p>Conv→BatchNorm with fixed inference statistics can be algebraically folded: W′=W×gamma/sqrt(var+eps), b′=(b-mean)×gamma/sqrt(var+eps)+beta. Whether ReLU is fused into a device kernel depends on the backend. The supplied C++ verifies scalar algebra; it neither exports ONNX nor runs TensorRT.</p>",
    "understand": "<h3>Why operator fusion matters</h3><p>Deep neural network inference on modern GPUs is frequently memory-bandwidth bound rather than compute bound. Transferring intermediate activation tensors back and forth across high-bandwidth memory (HBM) dominates execution latency. Fusion may avoid materializing intermediates, but the reduction depends on tensor sizes, reused inputs and the actual kernel graph. Measure traffic and latency rather than assuming a percentage.</p><h3>Investigating Export Parity</h3><p>When exporting models (PyTorch -> ONNX -> TensorRT Engine), numerical divergences occur due to: (1) differences in pooling border alignments, (2) nearest-neighbor vs bilinear coordinate conventions, (3) tensor layout conversions (for example NCHW/NHWC conversions when actually required by the selected backend), and (4) operator fusion rounding order.</p><h3>Locating divergences</h3><p>To localize parity mismatches, attach hooks to record intermediate layer outputs in both framework and runtime. Compute the Mean Absolute Error (MAE) layer-by-layer; the first layer where error jumps identifies the misconfigured operator or layout transposition.</p>",
    "deep": "<h3>Dynamic vs Static shapes in TensorRT</h3><p>Fixed input dimensions (e.g. 1x3x640x640) enable the compiler to run exhaustive profile searches to select optimal memory alignments and kernel tile sizes. Dynamic batching requires specifying min, opt, and max profile dimensions.</p><h3>Constant folding</h3><p>Graph optimizers evaluate expressions involving only constants (such as shape calculations or static reshape parameters) at compile time, eliminating redundant metadata nodes from the execution graph.</p><h3>Export contract and evidence</h3><p>Record framework/backend versions, opset, input names/dtypes/layouts, dynamic dimensions and preprocessing. Shape inference does not prove operator support; graph partitioning can introduce CPU fallback and expensive copies. Compare intermediates with absolute and relative tolerances, error distribution and task outputs, not MAE alone. Dynamic profiles have min/opt/max shapes on backends that use that model; no universal exhaustive search is implied. Keep actual hardware/runtime parity pending until those artifacts are executed.</p><h3>Predict → modify → verify</h3><p>Can BatchNorm be folded using the current minibatch mean during arbitrary training?</p><details><summary>Worked answer</summary><p>Not into one fixed inference convolution: the batch-dependent statistics change. Use fixed inference statistics and preserve graph consumers.</p></details>",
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
      [
        "What is the primary latency benefit of Conv-BN-ReLU fusion?",
        "May avoid intermediate materialization and launches; actual traffic and latency depend on the backend graph."
      ],
      [
        "How to mathematically fold BatchNorm into Conv weights?",
        "w_fused = w * gamma / sqrt(var + eps)."
      ],
      [
        "What causes export parity mismatches between PyTorch and ONNX?",
        "Discrepant coordinate conventions in interpolation, different padding border modes, and NCHW/NHWC layout transpositions."
      ],
      [
        "How to debug an export discrepancy?",
        "Record intermediate layer activations in both engines and locate the first layer where output divergence spikes."
      ],
      [
        "What is constant folding in an inference graph?",
        "Pre-computing static tensor transformations at compilation time so no runtime compute is wasted."
      ],
      [
        "Can BatchNorm be folded using the current minibatch mean during arbitrary training?",
        "Not into one fixed inference convolution: the batch-dependent statistics change. Use fixed inference statistics and preserve graph consumers."
      ]
    ],
    "prerequisites": [
      "normalization",
      "tensor-layout"
    ],
    "sources": [
      [
        "ONNX Specification and Operator Schemas",
        "https://onnx.ai/onnx/intro/"
      ],
      [
        "TensorRT Best Practices Guide: Optimizing Performance",
        "https://docs.nvidia.com/deeplearning/tensorrt/developer-guide/index.html"
      ]
    ],
    "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Simulate Operator Fusion: Conv1D + BatchNorm + ReLU\n// Unfused:\n//   1. Conv: y = w * x + b\n//   2. BN:   z = (y - mean) / sqrt(var + eps) * gamma + beta\n//   3. ReLU: a = max(0, z)\n// Fused:\n//   w_fused = w * gamma / sqrt(var + eps)\n//   b_fused = (b - mean) * gamma / sqrt(var + eps) + beta\n//   Single step: a = max(0, w_fused * x + b_fused)\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    const double x = 2.4;\n    const double w = 1.5;\n    const double b = -0.5;\n\n    // BatchNorm trained running parameters\n    const double mean = 2.8;\n    const double var = 1.44;\n    const double gamma = 1.2;\n    const double beta = 0.3;\n    const double eps = 1e-5;\n\n    // 1. Algebraic unfused reference (no GPU memory passes measured)\n    double conv_out = w * x + b; // 1.5 * 2.4 - 0.5 = 3.1\n    double inv_std = gamma / std::sqrt(var + eps);\n    double bn_out = (conv_out - mean) * inv_std + beta;\n    double unfused_result = bn_out > 0.0 ? bn_out : 0.0;\n\n    // 2. Algebraically folded reference (no kernel execution measured)\n    double w_fused = w * inv_std;\n    double b_fused = (b - mean) * inv_std + beta;\n    double fused_linear = w_fused * x + b_fused;\n    double fused_result = fused_linear > 0.0 ? fused_linear : 0.0;\n\n    std::cout << \"Unfused pipeline intermediate values:\\n\";\n    std::cout << \"  Conv: \" << conv_out << \" -> BN: \" << bn_out << \" -> ReLU: \" << unfused_result << '\\n';\n\n    std::cout << \"Fused operator weights:\\n\";\n    std::cout << \"  w_fused: \" << w_fused << \", b_fused: \" << b_fused << '\\n';\n    std::cout << \"  Fused result: \" << fused_result << '\\n';\n\n    double diff = std::abs(unfused_result - fused_result);\n    std::cout << \"Discrepancy (Parity check): \" << diff << '\\n';\n\n    return (diff < 1e-6) ? 0 : 1;\n}\n"
  },
  {
    "id": "letterbox-alignment",
    "number": "69",
    "path": 3,
    "subject": "ai",
    "topic": "AI-06",
    "title": "Image and bounding box coordinates transform together.",
    "subtitle": "Implement aspect-ratio preserving letterboxing and invert box coordinates.",
    "time": "25 min",
    "tag": "AI · Data",
    "keywords": "letterbox resize aspect ratio padding inverse coordinate transform bounding box AI-06",
    "file": "letterbox_alignment.cpp",
    "quick": "<h2>Distorted pixels break geometry; letterboxing preserves aspect ratio.</h2><p>Naively stretching a 16:9 camera stream (e.g. 1920x1080) to a square network input (e.g. 640x640) distorts circular objects and skews spatial priors. <strong>Letterboxing</strong> scales the image uniformly by <code>min(w_dst/w_src, h_dst/h_src)</code> and centers it with padding.</p><p><strong>Inverse transform:</strong> Output boxes must subtract padding and divide by scale to return to true camera sensor pixel coordinates: <code>x_orig = (x_model - pad_x) / scale</code>.</p>",
    "understand": "<h3>The Letterbox forward pass</h3><p>1. Compute scale factor <code>s = min(W_dst / W_src, H_dst / H_src)</code>.<br>2. Compute scaled dimensions: <code>new_w = round(W_src * s)</code>, <code>new_h = round(H_src * s)</code>.<br>3. Compute total padding; integer raster placement may be asymmetric: <code>pad_x = (W_dst - new_w) / 2</code>, <code>pad_y = (H_dst - new_h) / 2</code>.<br>4. Resize source image and insert into padded canvas (often filled with neutral gray 114).</p><h3>The Inverse transformation on bounding boxes</h3><p>Detectors predict boxes [x1, y1, x2, y2] relative to the padded canvas. If an application directly renders these onto the raw camera stream, boxes will be severely misaligned. Invert the exact preprocessing coordinate contract. Integer resize rounding, left/top padding and sample-center conventions can create small discrepancies if a different convention is assumed.</p><h3>Geometric augmentation consistency</h3><p>When applying random affine transformations during training (random scaling, rotation, horizontal flipping), bounding box coordinates, segmentation masks, and keypoints must undergo the identical geometric transformation matrix.</p>",
    "deep": "<h3>Mosaic and MixUp augmentations</h3><p>YOLO uses Mosaic augmentation to stitch 4 training images with random crops into one composite canvas. This forces the model to learn small objects in varied spatial locations, improving scale robustness.</p><h3>Color jitter and photometric transforms</h3><p>Photometric augmentations (brightness, contrast, saturation, hue) adjust pixel values without modifying ground truth bounding box geometries, improving robustness against varying outdoor daylight conditions.</p><h3>Raster contract, normalization and augmentation</h3><p>The repaired code defines continuous image-edge coordinates with actual resized-axis scales sx=new_width/old_width and sy=new_height/old_height. It stores integer left/top padding; an odd remainder goes on right/bottom. Some detector pipelines transform labels using the nominal scale instead—match that pipeline, not this example by assumption. Normalize channels with training statistics, correct RGB/BGR order and declared range. MixUp combines samples/targets; CutMix replaces a region and adjusts labels; mosaic assembles crops. Crop/clip boxes, transform keypoints and ignore masks consistently. Gray padding 114 is a pipeline convention, not a universal ImageNet mean.</p><h3>Predict → modify → verify</h3><p>For 641×479 into 640×640, find integer padding and explain why sx and sy differ.</p><details><summary>Worked answer</summary><p>Rounded resize is 640×478. Left/right padding is 0; top/bottom is 81. sx=640/641≈0.998440; sy=478/479≈0.997912. The axis difference comes from rounding. Test 641×480 to expose odd padding.</p></details>",
    "quiz": {
      "q": "What occurs if detector output boxes are rendered onto the camera frame without inverting letterbox padding?",
      "options": [
        "The boxes will be shifted and scaled incorrectly, failing to enclose the physical objects",
        "The GPU driver crashes with a segmentation fault",
        "The camera framerate drops by 50%"
      ],
      "answer": 0,
      "why": "Model output coordinates include the padding offset and scale reduction; without subtracting pad_x/pad_y and dividing by scale, predicted boxes do not align with the original image dimensions."
    },
    "cards": [
      [
        "Why use letterboxing instead of direct stretching?",
        "It approximately preserves aspect ratio; integer resizing can make realized x/y scales slightly different."
      ],
      [
        "What is the inverse coordinate transform formula?",
        "Invert the exact forward contract: here x=(x_model-left)/sx and y=(y_model-top)/sy."
      ],
      [
        "Why is padding typically filled with gray (114)?",
        "It is a convention used by some pipelines; preserve the model preprocessing contract. It is not a universal ImageNet mean."
      ],
      [
        "What is Mosaic augmentation?",
        "Stitches 4 randomly cropped images together, training the model to detect objects across varying scales and contexts."
      ],
      [
        "Which augmentations do NOT require modifying box coordinates?",
        "Photometric augmentations (brightness, contrast, noise, color jitter)."
      ],
      [
        "For 641×479 into 640×640, find integer padding and explain why sx and sy differ.",
        "Rounded resize is 640×478. Left/right padding is 0; top/bottom is 81. sx=640/641≈0.998440; sy=478/479≈0.997912. The axis difference comes from rounding. Test 641×480 to expose odd padding."
      ]
    ],
    "prerequisites": [
      "tensor-layout",
      "dataset-integrity"
    ],
    "sources": [
      [
        "Ultralytics YOLO Data Augmentation and Preprocessing Pipeline",
        "https://docs.ultralytics.com/"
      ],
      [
        "Bochkovskiy et al. (2020) YOLOv4: Optimal Speed and Accuracy of Object Detection",
        "https://arxiv.org/abs/2004.10934"
      ]
    ],
    "code": "#include <algorithm>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\nstruct Params {double sx,sy;int left,top,right,bottom;};\nstruct Box {double x1,y1,x2,y2;};\nParams letterbox(int w,int h,int dw,int dh){double s=std::min(double(dw)/w,double(dh)/h);int nw=int(std::round(w*s)),nh=int(std::round(h*s));int dx=dw-nw,dy=dh-nh;return {double(nw)/w,double(nh)/h,dx/2,dy/2,dx-dx/2,dy-dy/2};}\nBox forward(Box b,Params p){return {b.x1*p.sx+p.left,b.y1*p.sy+p.top,b.x2*p.sx+p.left,b.y2*p.sy+p.top};}\nBox inverse(Box b,Params p){return {(b.x1-p.left)/p.sx,(b.y1-p.top)/p.sy,(b.x2-p.left)/p.sx,(b.y2-p.top)/p.sy};}\nint main(){\n// Positive dimensions; continuous edge coordinates. This example uses actual rounded raster scales.\nauto p=letterbox(641,479,640,640);Box original{100,50,300,200};auto mapped=forward(original,p),restored=inverse(mapped,p);double error=std::abs(restored.x1-original.x1)+std::abs(restored.y1-original.y1)+std::abs(restored.x2-original.x2)+std::abs(restored.y2-original.y2);\nstd::cout<<std::fixed<<std::setprecision(6)<<\"scales \"<<p.sx<<' '<<p.sy<<\"\\npadding \"<<p.left<<' '<<p.top<<' '<<p.right<<' '<<p.bottom<<\"\\nmapped x1 y1 \"<<mapped.x1<<' '<<mapped.y1<<\"\\nroundtrip error \"<<error<<'\\n';return error<1e-9?0:1;\n}\n"
  },
  {
    "id": "precision-recall-map",
    "number": "70",
    "path": 3,
    "subject": "ai",
    "topic": "AI-31",
    "title": "Average Precision integrates the PR curve.",
    "subtitle": "Calculate Precision, Recall, PR curves, and Average Precision (AP50).",
    "time": "25 min",
    "tag": "AI · Evaluation",
    "keywords": "precision recall map ap50 ap75 pr curve metrics confusion evaluation AI-31",
    "file": "eval_metrics.cpp",
    "quick": "<h2>Accuracy is misleading under imbalance; use Precision and Recall.</h2><p><strong>Precision</strong> measures how many predicted positives are correct (TP / (TP + FP)); <strong>Recall</strong> measures how many actual ground truths were found (TP / (TP + FN)). Varying the detection confidence threshold traces the Precision-Recall (PR) curve.</p><p><strong>Average Precision (AP):</strong> The area under the precision-recall envelope. mAP50 evaluates AP with an IoU threshold of 0.50; COCO mAP averages AP across 10 IoU thresholds from 0.50 to 0.95.</p>",
    "understand": "<h3>Matching detections to ground truth</h3><p>For each predicted box sorted by descending confidence:<br>1. Within the same image and class, find the highest-IoU eligible unmatched ground-truth box under the declared evaluator rules.<br>2. If an eligible match exists with IoU >= threshold (e.g. 0.5): count as <strong>True Positive (TP)</strong>.<br>3. If no eligible unmatched target meets the threshold: count as <strong>False Positive (FP)</strong>.<br>4. Unmatched ground truths count as <strong>False Negatives (FN)</strong>.</p><h3>The Monotonic Precision Envelope</h3><p>Raw precision fluctuates as confidence drops. To calculate AP, the curve is smoothed using a monotonic envelope: precision at recall r is replaced with the maximum precision observed at any recall r' >= r.</p><h3>COCO mAP@[.5:.95]</h3><p>A single IoU 0.50 threshold is forgiving of sloppy box boundaries. Averaging across IoU thresholds 0.50, 0.55, ..., 0.95 rewards detectors that achieve tighter image-space overlap; IoU has no physical millimeter unit.</p><h3>Name the evaluator</h3><p>The C++ integrates a stepwise precision envelope with preassigned TP/FP labels, giving AP=0.6875. It does not implement box matching or the full COCO evaluator. COCO samples interpolated precision at 101 recall thresholds and also defines crowd/ignore, area and detection-count rules. Matching must be within the correct image and class, respecting eligibility and the chosen evaluator.</p>",
    "deep": "<h3>Thresholds are a decision policy</h3><p>F1=2PR/(P+R) is one operating-point summary, not a universal production objective. Choose a policy from task costs and validation slices; false positives and false negatives both matter. Freeze the policy before final evaluation.</p><h3>Metrics beyond one AP</h3><p>A confusion matrix counts predicted versus actual classes. ROC plots TPR against FPR; PR focuses on positive predictions and depends on prevalence. For segmentation IoU=TP/(TP+FP+FN) and Dice=2TP/(2TP+FP+FN). Track class/size/weather slices, empty-positive cases and macro versus micro averaging. Tracking adds temporal associations: ID switches and association metrics expose failures that per-frame detection misses.</p><h3>Calibration and uncertainty</h3><p>A reliability diagram compares mean confidence with empirical accuracy in bins; calibrated confidence is not the same as good ranking. Fit calibration using held-out validation data. Confidence intervals require an independence/resampling unit; correlated frames should be grouped by session. Zero denominators and absent classes need an explicit evaluator policy.</p><h3>Predict → modify → verify</h3><p>With TP=3, FP=2 and FN=1, calculate precision, recall, F1, IoU and Dice.</p><details><summary>Worked answer</summary><p>P=0.6, R=0.75, F1=2/3, IoU=0.5 and Dice=2/3. These summarize one threshold; AP combines a ranked sequence under a declared interpolation/matching rule.</p></details>",
    "quiz": {
      "q": "Why does COCO evaluation average AP across IoU thresholds from 0.50 to 0.95 rather than using AP50 alone?",
      "options": [
        "To reward detectors with high spatial localization precision and tight bounding box alignment",
        "To reduce model inference latency",
        "Because AP50 cannot be calculated on GPUs"
      ],
      "answer": 0,
      "why": "AP50 only checks loose 50% overlap. Higher IoU thresholds (such as 0.75 and 0.90) strictly test whether predicted box coordinates tightly match ground truth boundaries."
    },
    "cards": [
      [
        "What is Precision?",
        "TP / (TP + FP): fraction of declared detections that are genuine objects."
      ],
      [
        "What is Recall?",
        "TP / (TP + FN): fraction of all existing ground truth objects that were successfully detected."
      ],
      [
        "How is Average Precision (AP) computed?",
        "The interpolation, recall grid and matching policy are evaluator-specific; this toy integrates a step envelope, not full COCO."
      ],
      [
        "What is mAP?",
        "Mean Average Precision: the arithmetic mean of AP scores across all object classes."
      ],
      [
        "What does a False Positive mean in autonomous emergency braking?",
        "A phantom detection (false alarm), potentially triggering unnecessary braking."
      ],
      [
        "With TP=3, FP=2 and FN=1, calculate precision, recall, F1, IoU and Dice.",
        "P=0.6, R=0.75, F1=2/3, IoU=0.5 and Dice=2/3. These summarize one threshold; AP combines a ranked sequence under a declared interpolation/matching rule."
      ]
    ],
    "prerequisites": [
      "nms-suppression"
    ],
    "sources": [
      [
        "Everingham et al. (2010) The Pascal Visual Object Classes (VOC) Challenge",
        "https://www.robots.ox.ac.uk/~vgg/projects/pascal/VOC/pubs/everingham10.html"
      ],
      [
        "Lin et al. (2014) Microsoft COCO: Common Objects in Context",
        "https://arxiv.org/abs/1405.0312"
      ],
      [
        "COCO evaluator source",
        "https://raw.githubusercontent.com/cocodataset/cocoapi/master/PythonAPI/pycocotools/cocoeval.py"
      ]
    ],
    "code": "#include <algorithm>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Step-envelope AP with preassigned TP/FP labels; NOT full COCO AP50.\nstruct DetResult {\n    double score;\n    bool is_tp; // True Positive (IoU >= 0.5 with ground truth)\n};\n\nint main() {\n    std::cout << std::fixed << std::setprecision(4);\n\n    const int total_ground_truths = 4;\n\n    // Detection proposals sorted by descending confidence score\n    std::vector<DetResult> detections = {\n        {0.95, true},   // Detection 1: TP\n        {0.88, true},   // Detection 2: TP\n        {0.72, false},  // Detection 3: FP (background / misclassification)\n        {0.65, true},   // Detection 4: TP\n        {0.40, false}   // Detection 5: FP\n    };\n\n    // Calculate cumulative TP, FP, Precision, Recall\n    std::vector<double> precisions(detections.size());\n    std::vector<double> recalls(detections.size());\n\n    int tp_accum = 0;\n    int fp_accum = 0;\n\n    std::cout << \"Rank | Score  | Result | Precision | Recall\\n\";\n    std::cout << \"-----|--------|--------|-----------|-------\\n\";\n\n    for (size_t i = 0; i < detections.size(); ++i) {\n        if (detections[i].is_tp) tp_accum++;\n        else fp_accum++;\n\n        double p = static_cast<double>(tp_accum) / static_cast<double>(tp_accum + fp_accum);\n        double r = static_cast<double>(tp_accum) / static_cast<double>(total_ground_truths);\n        precisions[i] = p;\n        recalls[i] = r;\n\n        std::cout << std::setw(4) << (i + 1) << \" | \"\n                  << detections[i].score << \" | \"\n                  << (detections[i].is_tp ? \"  TP  \" : \"  FP  \") << \" | \"\n                  << std::setw(9) << p << \" | \"\n                  << std::setw(6) << r << '\\n';\n    }\n\n    // Monotonic Precision envelope (Precision at recall r is max precision for any r' >= r)\n    for (int i = static_cast<int>(precisions.size()) - 2; i >= 0; --i) {\n        precisions[i] = std::max(precisions[i], precisions[i + 1]);\n    }\n\n    // Step integration of the precision envelope; not trapezoidal or COCO 101-point.\n    double ap = 0.0;\n    double prev_r = 0.0;\n    for (size_t i = 0; i < detections.size(); ++i) {\n        double delta_r = recalls[i] - prev_r;\n        ap += delta_r * precisions[i];\n        prev_r = recalls[i];\n    }\n\n    std::cout << \"Monotonic envelope AP: \" << ap << \" (Max possible recall achieved: \" << recalls.back() << \")\\n\";\n\n    return (std::abs(ap-0.6875)<1e-12 && recalls.back() == 0.75) ? 0 : 1;\n}\n"
  },
  {
    "id": "temporal-smoothing",
    "number": "71",
    "path": 3,
    "subject": "ai",
    "topic": "AI-29",
    "title": "Temporal filters reject single-frame flicker.",
    "subtitle": "Implement exponential moving average smoothing and hysteresis state machines for DMS.",
    "time": "25 min",
    "tag": "AI · Sequences",
    "keywords": "temporal smoothing ema hysteresis dms driver monitoring flicker filter AI-29",
    "file": "temporal_smoothing.cpp",
    "quick": "<h2>Per-frame inference is noisy; temporal state provides stability.</h2><p>In video perception (e.g. Driver Monitoring Systems measuring eye closure or drowsiness), single-frame neural predictions exhibit noise from rapid blinks, head turns, or camera motion blur. <strong>Exponential Moving Average (EMA)</strong> smooths raw scores across time: <code>s_t = alpha * x_t + (1 - alpha) * s_{t-1}</code>.</p><p><strong>Hysteresis:</strong> Uses separate high entry (0.70) and low exit (0.35) thresholds to prevent chattering alarms at decision boundaries.</p>",
    "understand": "<h3>Why framewise thresholds chatter</h3><p>If an alarm triggers strictly when score > 0.50, an eye-closure score oscillating between 0.49 and 0.51 will switch the safety alarm on and off every frame (30 times a second), causing unbearable alarm chatter and driver annoyance.</p><h3>Dual-threshold Hysteresis</h3><p>A hysteresis state machine requires the smoothed signal to cross an upper threshold (e.g. 0.70) to activate the alert, and requires it to fall below a lower threshold (e.g. 0.35) to deactivate it. This establishes a deadband that absorbs boundary fluctuations.</p><h3>Temporal tracking in DMS</h3><p>The scores and thresholds in this example are synthetic. Do not infer a clinical drowsiness threshold or validated alarm policy from them. Measure event duration using timestamps; dropped frames and variable frame rates invalidate a fixed frame-count assumption.</p>",
    "deep": "<h3>Stateful RNNs vs Temporal postprocessing</h3><p>Recurrent networks (LSTM, GRU) learn temporal dynamics inside weights but require maintaining continuous hidden states and complicate real-time frame dropping. Temporal postprocessing on per-frame CNN outputs provides a transparent state update with nonzero computation and added response delay. It does not establish a safety guarantee.</p><h3>Temporal leakage in dataset splitting</h3><p>When training video models, never split consecutive frames into train and validation sets. Frame t and frame t+1 share virtually identical backgrounds and lighting, causing extreme data leakage. Always split by recording session or subject ID.</p><h3>Sequence model choices</h3><p>An RNN updates hidden state with the new input; LSTM adds gated cell state; GRU uses gated hidden-state updates. Temporal convolutions aggregate a finite window and must be causal for online inference. Temporal attention can use longer context with mask/cache costs. Reset state between independent subjects/sessions and define handling of gaps, stale frames and reordered timestamps. For an EMA time constant tau, alpha=1-exp(-dt/tau) makes the smoothing interpretation explicit under variable dt.</p><h3>Predict → modify → verify</h3><p>At alpha=0.5, prior score 0.2 and input score 0.8, compute the EMA. Does this prove an alert is safe?</p><details><summary>Worked answer</summary><p>The score becomes 0.5. Alert state depends on prior state and the declared hysteresis thresholds; this arithmetic supplies no validated safety claim.</p></details>",
    "quiz": {
      "q": "How does a dual-threshold hysteresis filter prevent alarm chatter in video driver monitoring?",
      "options": [
        "Separate entry and exit thresholds prevent toggling inside the deadband",
        "Doubling the camera frame rate",
        "Replacing neural networks with lookup tables"
      ],
      "answer": 0,
      "why": "Hysteresis remembers state between thresholds; it does not itself impose a minimum duration. Add a timestamp-based dwell rule if required."
    },
    "cards": [
      [
        "What is the EMA formula?",
        "s_t = alpha * x_t + (1 - alpha) * s_{t-1}, where alpha in (0, 1) balances responsiveness vs smoothing."
      ],
      [
        "What is hysteresis in a detector pipeline?",
        "Using separate thresholds to enter and exit an alert state to avoid boundary chatter."
      ],
      [
        "How to distinguish a normal blink from microsleep?",
        "This synthetic example cannot diagnose drowsiness. Use a separately validated event definition, timestamps and a relevant evaluation protocol."
      ],
      [
        "What is temporal data leakage?",
        "Placing adjacent frames of the same video into train and test sets, artificially inflating validation accuracy."
      ],
      [
        "Why use EMA over a simple moving average window?",
        "EMA requires O(1) memory and computation, needing only the single prior smoothed scalar rather than a historical buffer."
      ],
      [
        "At alpha=0.5, prior score 0.2 and input score 0.8, compute the EMA. Does this prove an alert is safe?",
        "The score becomes 0.5. Alert state depends on prior state and the declared hysteresis thresholds; this arithmetic supplies no validated safety claim."
      ]
    ],
    "prerequisites": [
      "classification-loss"
    ],
    "sources": [
      [
        "ISO 21815 Road vehicles -- Driver Monitoring Systems",
        "https://www.iso.org/"
      ],
      [
        "Smith et al. (2018) Real-Time Driver Drowsiness Detection Using Eye State Tracking",
        "https://ieeexplore.ieee.org/"
      ]
    ],
    "code": "#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Driver Monitoring System (DMS) Temporal State Filter\n// Combines Exponential Moving Average (EMA) and a Dual-Threshold Hysteresis State Machine\n\nstruct DmsFilter {\n    double alpha;        // EMA smoothing factor: s_t = alpha * x_t + (1 - alpha) * s_{t-1}\n    double smoothed;\n    double high_thresh;  // Enter drowsy alarm state\n    double low_thresh;   // Exit drowsy alarm state\n    bool in_alarm;\n\n    DmsFilter(double a, double high_t, double low_t)\n        : alpha(a), smoothed(0.0), high_thresh(high_t), low_thresh(low_t), in_alarm(false) {}\n\n    bool update(double raw_closure_score) {\n        // 1. Exponential Moving Average\n        smoothed = alpha * raw_closure_score + (1.0 - alpha) * smoothed;\n\n        // 2. Hysteresis State Machine\n        if (!in_alarm && smoothed >= high_thresh) {\n            in_alarm = true; // Trigger alarm\n        } else if (in_alarm && smoothed <= low_thresh) {\n            in_alarm = false; // Clear alarm\n        }\n        return in_alarm;\n    }\n};\n\nint main() {\n    std::cout << std::fixed << std::setprecision(4);\n\n    // Filter settings: EMA alpha = 0.35, enter alarm at 0.70, exit alarm at 0.35\n    DmsFilter dms(0.35, 0.70, 0.35);\n\n    // Frame sequence:\n    // Frame 0-2: Normal driving (score ~0.10)\n    // Frame 3: Single-frame blink noise spike (score 0.95) -> should NOT trigger alarm!\n    // Frame 4-5: Back to open eyes (score 0.10)\n    // Frame 6-10: Persistent microsleep eye closure (score 0.90+) -> SHOULD trigger alarm!\n    std::vector<double> frames = {\n        0.10, 0.12, 0.08,\n        0.95, // quick blink\n        0.15, 0.10,\n        0.88, 0.92, 0.95, 0.93, 0.90, // prolonged drowsiness\n        0.30, 0.20 // recovery\n    };\n\n    std::cout << \"Frame | Raw Score | Smoothed EMA | Alarm Active?\\n\";\n    std::cout << \"------|-----------|--------------|--------------\\n\";\n\n    int alarm_count = 0;\n    bool blink_alarmed = false;\n\n    for (size_t i = 0; i < frames.size(); ++i) {\n        bool alarm = dms.update(frames[i]);\n        if (alarm) alarm_count++;\n        if (i == 3 && alarm) blink_alarmed = true;\n\n        std::cout << std::setw(5) << i << \" | \"\n                  << std::setw(9) << frames[i] << \" | \"\n                  << std::setw(12) << dms.smoothed << \" | \"\n                  << (alarm ? \"  ALARM!  \" : \"  Normal  \") << '\\n';\n    }\n\n    // Expectations:\n    // Single blink at Frame 3 does NOT alarm (smoothed reaches ~0.35 < 0.70)\n    // Prolonged closure triggers alarm; total alarms >= 3\n    bool ok = (!blink_alarmed && alarm_count >= 3);\n    std::cout << \"Synthetic sequence policy check: \" << (ok ? \"YES\" : \"NO\") << '\\n';\n\n    return ok ? 0 : 1;\n}\n"
  },
  {
    "id": "knowledge-distillation",
    "number": "72",
    "path": 3,
    "subject": "ai",
    "topic": "AI-35",
    "title": "Compact students inherit dark knowledge from teachers.",
    "subtitle": "Balance task hard-label loss with temperature-scaled Kullback-Leibler divergence.",
    "time": "25 min",
    "tag": "AI · Deployment",
    "keywords": "knowledge distillation compression teacher student dark knowledge temperature kl divergence AI-35",
    "file": "distillation.cpp",
    "quick": "<h2>Hard labels discard rich inter-class relationships.</h2><p>A ground truth one-hot label [1, 0, 0] treats all wrong classes as equally wrong. A large <strong>Teacher model</strong> reveals that a pedestrian resembles a cyclist much more than a background guardrail [0.70, 0.28, 0.02]. This 'dark knowledge' is transferred to a lightweight <strong>Student model</strong> using softened probability distributions.</p><p><strong>Temperature scaling:</strong> <code>p_i = exp(z_i / T) / sum(exp(z_j / T))</code> with T > 1 smooths probability peaks to expose relative logits.</p>",
    "understand": "<h3>The Distillation Objective</h3><p>The student loss combines two terms:<br>1. <strong>Student Task Loss:</strong> Standard Cross-Entropy between student predictions (T=1) and hard ground-truth labels.<br>2. <strong>Distillation Loss:</strong> Kullback-Leibler (KL) divergence between teacher soft probabilities and student soft probabilities (both evaluated at temperature T > 1), scaled by <code>T^2</code>.<br><code>Loss = (1 - alpha) * CE + alpha * T^2 * KL</code>.</p><h3>Why scale by T^2?</h3><p>As temperature T increases, the magnitudes of the gradients produced by the soft labels scale as <code>1 / T^2</code>. Multiplying the KL divergence term by <code>T^2</code> compensates the leading high-temperature gradient-scale effect; it does not make training or gradient magnitudes exactly invariant for arbitrary logits and temperature.</p><h3>Deployment impact</h3><p>Measure student accuracy against a same-architecture, same-budget baseline. Improvements depend on data, teacher quality and training; there is no universal percentage gain. The teacher is normally absent during student inference.</p>",
    "deep": "<h3>Feature-based distillation</h3><p>Beyond output logits, modern methods (FitNets, ReviewKD) distill intermediate feature representations, training student convolutional feature maps to align with projected teacher feature maps.</p><h3>Relation to Quantization and Pruning</h3><p>Distillation is synergistic with compression: teacher-guided training can help a compressed student, but recovery is not guaranteed. Evaluate task slices after quantization, pruning and export.</p><h3>Other compression paths</h3><p>Unstructured pruning removes weights but may not accelerate dense kernels; structured pruning removes supported channels/blocks and can alter tensor shapes. Low-rank factorization approximates a matrix with smaller factors, trading reconstruction error against work. Distillation transfers behavior rather than changing bit width by itself. Backend kernel selection, memory planning, batch size and dynamic shapes all affect latency/throughput. Include capture/preprocess, transfers, inference and postprocess in an end-to-end benchmark; record warmup and p50/p95.</p><h3>Predict → modify → verify</h3><p>What happens to the distillation loss if teacher and student logits are identical and both use the same temperature?</p><details><summary>Worked answer</summary><p>KL is zero within numerical tolerance. The hard-label CE can remain positive. This is an independent limiting-case test of the objective.</p></details>",
    "quiz": {
      "q": "Why does Knowledge Distillation apply a temperature T > 1 to logits before calculating the divergence loss?",
      "options": [
        "To soften the probability distribution and expose relative probabilities among non-target classes (dark knowledge)",
        "To convert logits into 8-bit integers",
        "To prevent GPU thermal throttling"
      ],
      "answer": 0,
      "why": "Standard softmax at T=1 peaks heavily on the winning class, driving non-target probabilities near zero. Temperature T > 1 softens the distribution, revealing informative inter-class similarities."
    },
    "cards": [
      [
        "What is 'dark knowledge' in knowledge distillation?",
        "The rich relative probability distribution over non-target classes learned by a teacher model."
      ],
      [
        "What is the role of temperature T in distillation?",
        "Softens output probabilities to reveal similarities between competing classes."
      ],
      [
        "Why multiply the soft loss by T^2?",
        "T² compensates a leading high-temperature gradient-scale effect, not an exact invariance for all logits."
      ],
      [
        "What are the two components of the student loss?",
        "Hard-label cross-entropy with ground truth + soft-label KL divergence with teacher predictions."
      ],
      [
        "How does distillation benefit edge deployment?",
        "Teacher-guided training may improve a small student; measure accuracy, latency and power rather than assuming teacher parity."
      ],
      [
        "What happens to the distillation loss if teacher and student logits are identical and both use the same temperature?",
        "KL is zero within numerical tolerance. The hard-label CE can remain positive. This is an independent limiting-case test of the objective."
      ]
    ],
    "prerequisites": [
      "classification-loss",
      "quantization-int8"
    ],
    "sources": [
      [
        "Hinton, Vinyals, Dean (2015) Distilling the Knowledge in a Neural Network",
        "https://arxiv.org/abs/1503.02531"
      ],
      [
        "Gou et al. (2021) Knowledge Distillation: A Survey",
        "https://link.springer.com/article/10.1007/s11263-021-01453-z"
      ]
    ],
    "code": "#include <algorithm>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Knowledge Distillation (Hinton et al.)\n// Soft probability with temperature T: p_i = exp(z_i / T) / sum(exp(z_j / T))\n// Loss = alpha * T^2 * KL_divergence(p_teacher, p_student) + (1 - alpha) * CrossEntropy(target, p_student)\n\nstd::vector<double> softmax_temp(const std::vector<double>& logits, double T) {\n    double max_l = -1e9;\n    for (double z : logits) if (z > max_l) max_l = z;\n\n    double sum = 0.0;\n    std::vector<double> probs(logits.size());\n    for (size_t i = 0; i < logits.size(); ++i) {\n        probs[i] = std::exp((logits[i] - max_l) / T);\n        sum += probs[i];\n    }\n    for (size_t i = 0; i < probs.size(); ++i) {\n        probs[i] /= sum;\n    }\n    return probs;\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // 3 classes: [Pedestrian, Cyclist, Background]\n    // Ground truth is class 0 (Pedestrian)\n    const int target_class = 0;\n\n    // Heavy Teacher model logits (e.g. ResNet-101)\n    // Teacher knows Pedestrian (5.0) has subtle similarity to Cyclist (2.5), unlike Background (-2.0)\n    std::vector<double> teacher_logits = {5.0, 2.5, -2.0};\n\n    // Compact Student model raw logits (e.g. MobileNet / edge micro-backbone)\n    std::vector<double> student_logits = {2.1, 0.8, -0.5};\n\n    const double T = 3.0; // Distillation temperature\n    const double alpha = 0.7;\n\n    // 1. Soft probabilities with temperature T\n    std::vector<double> p_teacher = softmax_temp(teacher_logits, T);\n    std::vector<double> p_student_soft = softmax_temp(student_logits, T);\n\n    // 2. Standard hard student prediction (T = 1.0)\n    std::vector<double> p_student_hard = softmax_temp(student_logits, 1.0);\n\n    // Hard Cross-Entropy Loss\n    double ce_loss = -std::log(std::max(1e-9, p_student_hard[target_class]));\n\n    // Soft Distillation KL Divergence: sum(p_teacher * log(p_teacher / p_student_soft))\n    double kl_div = 0.0;\n    for (size_t i = 0; i < p_teacher.size(); ++i) {\n        if (p_teacher[i] > 1e-9) {\n            kl_div += p_teacher[i] * std::log(p_teacher[i] / std::max(1e-9, p_student_soft[i]));\n        }\n    }\n    double kd_loss = (T * T) * kl_div;\n\n    // Combined Loss\n    double total_loss = alpha * kd_loss + (1.0 - alpha) * ce_loss;\n\n    std::cout << \"Teacher soft probabilities (T=3.0):\\n\";\n    for (size_t i = 0; i < p_teacher.size(); ++i) {\n        std::cout << \"  Class \" << i << \": \" << p_teacher[i] << '\\n';\n    }\n\n    std::cout << \"Student soft probabilities (T=3.0):\\n\";\n    for (size_t i = 0; i < p_student_soft.size(); ++i) {\n        std::cout << \"  Class \" << i << \": \" << p_student_soft[i] << '\\n';\n    }\n\n    std::cout << \"Hard CE loss (T=1.0): \" << ce_loss << '\\n';\n    std::cout << \"Distillation loss (T^2 * KL): \" << kd_loss << '\\n';\n    std::cout << \"Total blended loss: \" << total_loss << '\\n';\n\n    return (total_loss > 0.0 && kd_loss > 0.0) ? 0 : 1;\n}\n"
  }
];for(const patch of patches){const index=window.STUDIO_DATA.lessons.findIndex(l=>l.id===patch.id);if(index<0)throw new Error("Missing reviewed lesson "+patch.id);window.STUDIO_DATA.lessons[index]=patch;}})();
