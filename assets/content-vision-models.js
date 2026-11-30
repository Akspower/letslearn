window.STUDIO_DATA.lessons.push(...[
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
    "understand": "<h3>The Encoder-Decoder symmetric U</h3><p>The encoder path repeatedly applies convolutions and pooling to increase receptive field and semantic abstraction while reducing spatial resolution. The decoder path upsamples (via transposed convolution or bilinear interpolation) and concatenates matching encoder feature maps to recover sharp object boundaries.</p><h3>Why cross-entropy alone struggles</h3><p>In autonomous driving (e.g. lane line or pedestrian segmentation), foreground object pixels often account for less than 1% of the image. Standard Binary Cross Entropy (BCE) can achieve 99% accuracy simply by predicting all zeros. Dice loss and Focal loss balance this by penalizing overlap deficits directly.</p><h3>Instance vs Panoptic segmentation</h3><p><strong>Semantic:</strong> classifies pixels without distinguishing individual objects (e.g. all cars share one label). <strong>Instance:</strong> detects and segments each distinct object instance separately (car #1 vs car #2). <strong>Panoptic:</strong> unifies both, segmenting countable 'things' (pedestrians, vehicles) and continuous 'stuff' (sky, road).</p>",
    "deep": "<h3>DeepLab and Atrous / Dilated Convolutions</h3><p>DeepLab avoids aggressive downsampling by using dilated (atrous) convolutions with rate r > 1, expanding the filter receptive field without losing spatial grid resolution or increasing parameter counts.</p><h3>Boundary refinement and postprocessing</h3><p>Raw segmentation logits can suffer from fuzzy or noisy edges. Conditional Random Fields (CRF) or lightweight edge-refinement heads sharpen boundaries against color transitions in the original camera frame.</p>",
    "quiz": {
      "q": "Why does Dice loss handle extreme class imbalance (such as thin lane lines) better than standard Binary Cross Entropy?",
      "options": [
        "Dice loss optimizes the intersection-over-union directly, ignoring the overwhelming true-negative background pixel count",
        "Dice loss does not require calculating any gradients",
        "Dice loss converts all floating-point numbers to 8-bit integers"
      ],
      "answer": 0,
      "why": "Standard BCE evaluates loss over every background pixel, allowing the majority class to dominate. Dice loss evaluates the overlap ratio of predictions and targets, making it invariant to background scale."
    },
    "cards": [
      ["What is the role of skip connections in U-Net?", "They pass fine-grained spatial boundary details directly from encoder stages to the decoder stages."],
      ["Semantic vs Instance vs Panoptic segmentation?", "Semantic labels pixel classes; Instance separates object individuals; Panoptic combines both."],
      ["What is Dice loss formula?", "Dice Loss = 1 - (2 * |P ∩ G| + eps) / (|P| + |G| + eps)."],
      ["What is an atrous / dilated convolution?", "A convolution with spaced filter weights that expands receptive field without spatial downsampling or parameter growth."],
      ["Why does transposed convolution cause checkerboard artifacts?", "Uneven overlap when stride does not evenly divide kernel size; bilinear upsampling followed by standard conv prevents this."]
    ],
    "prerequisites": ["residual-blocks", "feature-pyramids"],
    "sources": [
      ["Ronneberger et al. (2015) U-Net: Convolutional Networks for Biomedical Image Segmentation", "https://arxiv.org/abs/1505.04597"],
      ["Chen et al. (2017) DeepLab: Semantic Image Segmentation with Deep Convolutional Nets", "https://arxiv.org/abs/1606.00915"]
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
    "understand": "<h3>The Q, K, V mechanism</h3><p>Think of a database lookup: <strong>Query (Q)</strong> represents what a token is looking for; <strong>Key (K)</strong> represents what each candidate token offers; the dot product <code>Q * K^T</code> measures alignment score; <strong>Value (V)</strong> holds the actual information content retrieved.</p><h3>Why scale by sqrt(d_k)?</h3><p>For large embedding dimensions d_k, the variance of the dot product grows as d_k. Unscaled values push the softmax function into regions with near-zero gradients (saturation). Dividing by <code>sqrt(d_k)</code> maintains unit variance and stable gradient backpropagation.</p><h3>Vision Transformer (ViT) patch embedding</h3><p>Images (H x W x C) are sliced into a grid of non-overlapping patches (e.g. 16x16 pixels). Each flattened patch is linearly projected into a D-dimensional embedding vector, forming a 1D sequence of visual tokens prepend with learnable positional encodings.</p>",
    "deep": "<h3>Quadratic complexity O(N^2)</h3><p>Computing attention between N tokens requires calculating an N x N similarity matrix. For high-resolution images, N is large, making full self-attention computationally prohibitive. Hierarchical Swin Transformers solve this using shifted local windows. For fixed window area, total query-key pair work scales linearly with token count.</p><h3>Multi-Head Attention (MHA)</h3><p>Instead of a single attention function, MHA linearly projects Q, K, V into h different representation subspaces, allowing the model to jointly attend to information from different representation aspects at different positions.</p>",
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
      ["What is the Scaled Dot-Product Attention formula?", "Attention(Q, K, V) = softmax(Q * K^T / sqrt(d_k)) * V."],
      ["Why scale by sqrt(d_k)?", "To prevent large dot products from pushing the softmax into vanishing gradient saturation."],
      ["How does ViT convert an image into tokens?", "Divides the image into fixed-size patches (e.g. 16x16), flattens each, and applies a linear projection."],
      ["Why are positional encodings required in ViT?", "Self-attention is permutation-invariant; without positional encodings, the network cannot distinguish patch order."],
      ["What is the computational complexity of self-attention?", "O(N^2 * D) where N is sequence length (number of patches) and D is embedding dimension."]
    ],
    "prerequisites": ["residual-blocks", "normalization"],
    "sources": [
      ["Vaswani et al. (2017) Attention Is All You Need", "https://arxiv.org/abs/1706.03762"],
      ["Dosovitskiy et al. (2020) An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale", "https://arxiv.org/abs/2010.11929"]
    ],
    "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Scaled Dot-Product Attention:\n// Attention(Q, K, V) = softmax(Q * K^T / sqrt(d_k)) * V\n// 3 tokens, embedding dimension d_k = 4\n\nstd::vector<double> softmax_row(const std::vector<double>& row) {\n    double max_v = -1e9;\n    for (double v : row) if (v > max_v) max_v = v;\n\n    double sum = 0.0;\n    std::vector<double> exp_row(row.size());\n    for (size_t i = 0; i < row.size(); ++i) {\n        exp_row[i] = std::exp(row[i] - max_v);\n        sum += exp_row[i];\n    }\n    for (size_t i = 0; i < row.size(); ++i) {\n        exp_row[i] /= sum;\n    }\n    return exp_row;\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(4);\n\n    const int N = 3;  // tokens / patch tokens\n    const int D = 4;  // head dimension d_k\n    const double scale = 1.0 / std::sqrt(static_cast<double>(D));\n\n    // Q: [3, 4]\n    std::vector<std::vector<double>> Q = {\n        {1.0, 0.0, 1.0, 0.0},\n        {0.0, 1.0, 0.0, 1.0},\n        {1.0, 1.0, 0.0, 0.0}\n    };\n\n    // K: [3, 4]\n    std::vector<std::vector<double>> K = {\n        {1.0, 0.0, 1.0, 0.0},\n        {0.0, 1.0, 0.0, 1.0},\n        {0.5, 0.5, 0.5, 0.5}\n    };\n\n    // V: [3, 4]\n    std::vector<std::vector<double>> V = {\n        {10.0, 0.0, 0.0, 0.0},\n        {0.0, 20.0, 0.0, 0.0},\n        {0.0, 0.0, 30.0, 0.0}\n    };\n\n    // 1. Compute raw scores: S = Q * K^T * scale [3, 3]\n    std::vector<std::vector<double>> scores(N, std::vector<double>(N, 0.0));\n    for (int i = 0; i < N; ++i) {\n        for (int j = 0; j < N; ++j) {\n            double dot = 0.0;\n            for (int k = 0; k < D; ++k) {\n                dot += Q[i][k] * K[j][k];\n            }\n            scores[i][j] = dot * scale;\n        }\n    }\n\n    // 2. Softmax along last axis (columns) -> Attention Weights A [3, 3]\n    std::vector<std::vector<double>> A(N);\n    for (int i = 0; i < N; ++i) {\n        A[i] = softmax_row(scores[i]);\n    }\n\n    std::cout << \"Attention weights matrix A (rows sum to 1.0):\\n\";\n    for (int i = 0; i < N; ++i) {\n        std::cout << \"  Token \" << i << \": [ \";\n        double row_sum = 0.0;\n        for (int j = 0; j < N; ++j) {\n            std::cout << A[i][j] << ' ';\n            row_sum += A[i][j];\n        }\n        std::cout << \"] (sum: \" << row_sum << \")\\n\";\n    }\n\n    // 3. Output = A * V [3, 4]\n    std::vector<std::vector<double>> Out(N, std::vector<double>(D, 0.0));\n    for (int i = 0; i < N; ++i) {\n        for (int j = 0; j < D; ++j) {\n            for (int k = 0; k < N; ++k) {\n                Out[i][j] += A[i][k] * V[k][j];\n            }\n        }\n    }\n\n    std::cout << \"Contextualized output tokens (A * V):\\n\";\n    for (int i = 0; i < N; ++i) {\n        std::cout << \"  Out \" << i << \": [ \";\n        for (int j = 0; j < D; ++j) {\n            std::cout << Out[i][j] << ' ';\n        }\n        std::cout << \"]\\n\";\n    }\n\n    return (std::abs(A[0][0] - 0.5065) < 0.001) ? 0 : 1;\n}\n"
  }
]);