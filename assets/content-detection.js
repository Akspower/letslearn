window.STUDIO_DATA.lessons.push(...[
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
    "quick": "<h2>Identity skips prevent vanishing gradients.</h2><p>In a standard feedforward layer stack, gradients degrade as products of layer Jacobians. In a residual unit <code>y = F(x) + x</code>, the gradient with respect to x is <code>dL/dx = dL/dy * (1 + dF/dx)</code>. Even if the learned branch F(x) saturates or has small weights, the identity term guarantees an unbroken gradient path directly back to earlier layers.</p><p><strong>Bottleneck design:</strong> 1x1 conv reduces channel dimensions, 3x3 conv operates in lower dimension, and 1x1 conv restores full channel width before addition.</p>",
    "understand": "<h3>Additive vs Concatenative skips</h3><p>ResNet uses elementwise addition (<code>F(x) + x</code>), requiring identical spatial shapes and channel counts. DenseNet uses concatenation (<code>[F(x), x]</code>), preserving explicit feature reuse at the expense of expanding memory bandwidth and tensor allocation. Modern backbones often favor Cross Stage Partial (CSP) splits that bisect channels to balance gradient isolation with computational efficiency.</p><h3>The Bottleneck principle</h3><p>Instead of stacking two heavy 3x3 convolutions with C channels (2 * 9 * C^2 parameters), a bottleneck uses a 1x1 projection to C/4 channels, a single 3x3 convolution on C/4 channels, and a 1x1 expansion back to C channels. This reduces FLOPs and parameter count by over 60% while maintaining representative capacity.</p><h3>Spatial downsampling</h3><p>When a stage reduces spatial dimensions (stride 2), the identity shortcut cannot directly add to the output. A 1x1 convolution with stride 2 matches spatial dimensions and channel depth on the shortcut path.</p>",
    "deep": "<h3>Gradient highways and degradation</h3><p>He et al. showed that deeper un-skipped networks suffer from optimization degradation: deeper networks had higher training error than shallow ones, not because of overfitting, but because vanishing gradients prevented convergence. Residual learning re-parameterizes the problem so that fitting an identity map (F(x) = 0) is trivial.</p><h3>SPPF (Spatial Pyramid Pooling Fast)</h3><p>SPPF pools features at multiple receptive field sizes (e.g. 5x5 max pooling cascaded sequentially) to capture context across various scales without changing output spatial resolution.</p>",
    "quiz": {
      "q": "Why does the identity skip connection in y = F(x) + x protect deep networks from vanishing gradients?",
      "options": [
        "Because dL/dx = dL/dy * (1 + dF/dx), so the gradient always has an identity term of 1 regardless of F(x)",
        "Because it doubles the number of learnable parameters in the convolution",
        "Because it eliminates the need for activation functions"
      ],
      "answer": 0,
      "why": "The derivative of the identity shortcut x is 1. When expanding by the chain rule, this 1 acts as an additive gradient highway directly to earlier layers."
    },
    "cards": [
      ["What is the mathematical form of a residual block?", "y = F(x) + x, where F(x) is the residual mapping to be learned."],
      ["Why use 1x1 convolutions in a bottleneck?", "To compress channel dimensions before expensive 3x3 spatial convolutions, then restore them afterward."],
      ["Difference between ResNet and DenseNet skips?", "ResNet adds features elementwise; DenseNet concatenates channels, increasing memory bandwidth."],
      ["How is downsampling handled on a residual shortcut?", "A 1x1 convolution with stride 2 matches spatial dimensions and channel counts."],
      ["What is CSP (Cross Stage Partial) architecture?", "Splits base feature channels into two halves: one processed by residual stages, the other concatenated directly to the end."]
    ],
    "prerequisites": ["convolution", "backprop"],
    "sources": [
      ["He et al. (2015) Deep Residual Learning for Image Recognition", "https://arxiv.org/abs/1512.03385"],
      ["Wang et al. (2020) CSPNet: A New Backbone that can Enhance Learning Capability", "https://arxiv.org/abs/1911.11929"]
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
    "deep": "<h3>Aliasing and smoothing convolutions</h3><p>After elementwise addition of upsampled and lateral features, FPN applies a 3x3 convolution on each merged P-level to reduce the aliasing effect caused by 2x nearest-neighbor upsampling.</p><h3>BiFPN and weighted fusion</h3><p>BiFPN (EfficientDet) replaces simple addition with learnable normalized weights (w1*P_in + w2*Upsample)/(w1 + w2 + eps), allowing the network to prioritize levels with more informative features.</p>",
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
      ["What is the primary problem FPN solves?", "Detecting objects across widely varying scales without re-running the network at multiple input image sizes."],
      ["How are feature maps merged in standard FPN?", "Upsample coarse deep features 2x and add elementwise to 1x1 projected lateral backbone features."],
      ["Why apply a 3x3 conv after lateral addition?", "To reduce spatial aliasing artifacts introduced by nearest-neighbor upsampling."],
      ["What does PANet add to FPN?", "A complementary bottom-up path that propagates precise low-level localization cues back up the pyramid."],
      ["Which pyramid level detects small objects?", "P3 (stride 8), because it retains the highest spatial resolution."]
    ],
    "prerequisites": ["residual-blocks", "resampling"],
    "sources": [
      ["Lin et al. (2017) Feature Pyramid Networks for Object Detection", "https://arxiv.org/abs/1612.03144"],
      ["Liu et al. (2018) Path Aggregation Network for Instance Segmentation", "https://arxiv.org/abs/1803.01534"]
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
    "quick": "<h2>Networks predict offsets from grid priors, not raw pixel pixels.</h2><p>Predicting raw unconstrained coordinates [x, y, w, h] across an image produces unstable gradients. Instead, modern detectors predict relative offsets from grid cell centers (cx, cy) and anchor priors (pw, ph).</p><p><strong>YOLO formulation:</strong> Center coordinates are constrained to the local cell via sigmoid: <code>bx = (2*sigma(tx) - 0.5 + cx) * stride</code>. Dimensions scale exponentially or quadratically: <code>bw = pw * (2*sigma(tw))^2</code>.</p>",
    "understand": "<h3>Anchor-based vs Anchor-free</h3><p><strong>Anchor-based</strong> detectors pre-define aspect ratio and scale templates (e.g. [1:1, 1:2, 2:1]) per grid cell and predict offsets relative to them. <strong>Anchor-free</strong> detectors (e.g. FCOS, CenterNet) predict distances directly from the feature point to the 4 object boundaries (left, top, right, bottom).</p><h3>Decoupled vs Coupled Heads</h3><p>Early detectors shared final conv layers for classification and bounding box regression. Modern heads decouple into separate branches: classification features require translation invariance, whereas regression features require sensitivity to spatial shifts and edges.</p><h3>Coordinate conversion</h3><p>Models output center-size coordinates [cx, cy, w, h] normalized by stride. Converting to absolute corner coordinates [x1, y1, x2, y2] enables IoU evaluation, NMS suppression, and visualization on the original sensor resolution.</p>",
    "deep": "<h3>Grid sensitivity mitigation</h3><p>Standard sigmoid outputs in (0, 1) make reaching exact cell corners (0 or 1) require infinite logits. Scaling by <code>2*sigma(t) - 0.5</code> extends the accessible range to (-0.5, 1.5), allowing comfortable coverage of neighboring cell boundaries without gradient saturation.</p><h3>Distributional focal regression</h3><p>Modern detectors (e.g. YOLOv8, GFL) model bounding box coordinates as probability distributions over a discrete set of bins rather than a single deterministic scalar, capturing boundary ambiguity under occlusion or blur.</p>",
    "quiz": {
      "q": "Why do modern detector heads decouple classification and box regression branches?",
      "options": [
        "Because classification requires spatial translation invariance, whereas box regression requires translation equivariance",
        "To reduce the total number of convolutions to zero",
        "Because classification only runs on the CPU"
      ],
      "answer": 0,
      "why": "Classification needs to identify the object regardless of where it sits (invariance), while bounding box regression must accurately track its exact spatial boundaries (equivariance)."
    },
    "cards": [
      ["Why predict offsets rather than raw pixel coordinates?", "Offsets from grid priors bound parameter ranges, preventing runaway gradients and accelerating training convergence."],
      ["What is the difference between anchor-based and anchor-free?", "Anchor-based predicts offsets relative to pre-set box shapes; anchor-free predicts boundary distances directly from points."],
      ["How to convert center-size (cx,cy,w,h) to corners (x1,y1,x2,y2)?", "x1 = cx - w/2, y1 = cy - h/2, x2 = cx + w/2, y2 = cy + h/2."],
      ["What role does stride play in box decoding?", "Multiplies feature grid coordinates to project them back to input image pixel space."],
      ["Why decouple detection heads?", "Separates conflicting objectives: translation invariance for class labels vs translation equivariance for box coordinates."]
    ],
    "prerequisites": ["feature-pyramids"],
    "sources": [
      ["Redmon & Farhadi (2018) YOLOv3: An Incremental Improvement", "https://arxiv.org/abs/1804.02767"],
      ["Tian et al. (2019) FCOS: Fully Convolutional One-Stage Object Detection", "https://arxiv.org/abs/1904.01355"]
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
    "understand": "<h3>The Greedy NMS algorithm</h3><p>1. Sort all candidates in descending order of classification score.<br>2. Pick the top candidate M and append to final detections.<br>3. Calculate IoU between M and all lower-scoring candidates.<br>4. Remove all candidates where IoU(M, B) > threshold.<br>5. Repeat until no candidates remain.</p><h3>Edge cases: Occluded adjacent objects</h3><p>When two vehicles or pedestrians overlap significantly in a camera view, standard greedy NMS can erroneously eliminate the true second object because its IoU with the first exceeds the suppression threshold.</p><h3>Soft-NMS</h3><p>Rather than hard-deleting overlapping proposals, <strong>Soft-NMS</strong> decays their confidence scores as a continuous function of IoU: <code>score = score * (1 - IoU)</code> (linear) or <code>score * exp(-IoU^2 / sigma)</code> (Gaussian). Lowered scores drop below detection threshold only if unsupported by other evidence.</p>",
    "deep": "<h3>Class-aware vs Class-agnostic NMS</h3><p>In class-aware NMS, boxes of different categories (e.g. a person riding a bicycle) do not suppress each other. In class-agnostic NMS, any overlapping box is suppressed regardless of category, useful when class confusion is high.</p><h3>End-to-end set prediction</h3><p>The intended set-prediction inference paths of DETR and RT-DETR omit conventional NMS by formulating object detection as a direct set prediction problem solved via bipartite Hungarian matching loss during training.</p>",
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
      ["What is the definition of IoU?", "Area of overlap divided by area of union: Area(A ∩ B) / (Area(A) + Area(B) - Area(A ∩ B))."],
      ["How does greedy NMS operate?", "Sorts boxes by score, keeps the highest, and deletes all candidates overlapping it by more than the IoU threshold."],
      ["What problem does Soft-NMS address?", "Prevents hard elimination of true nearby objects by decaying their confidence scores instead of instant deletion."],
      ["Class-aware vs Class-agnostic NMS?", "Class-aware runs NMS independently per object category; class-agnostic suppresses across all classes."],
      ["How do modern DETR models avoid NMS?", "They use transformer decoders and bipartite matching loss to output unique object queries directly."]
    ],
    "prerequisites": ["anchor-decode"],
    "sources": [
      ["Neubeck & Van Gool (2006) Efficient Non-Maximum Suppression", "https://ieeexplore.ieee.org/document/4011071"],
      ["Bodla et al. (2017) Soft-NMS -- Improving Object Detection With One Line of Code", "https://arxiv.org/abs/1704.04503"]
    ],
    "code": "#include <algorithm>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Non-Maximum Suppression (NMS) for object detection\nstruct BBox {\n    int id;\n    double score;\n    double x1, y1, x2, y2;\n};\n\n// Calculate Intersection over Union (IoU) of two boxes\ndouble calculate_iou(const BBox& a, const BBox& b) {\n    double inter_x1 = std::max(a.x1, b.x1);\n    double inter_y1 = std::max(a.y1, b.y1);\n    double inter_x2 = std::min(a.x2, b.x2);\n    double inter_y2 = std::min(a.y2, b.y2);\n\n    double inter_w = std::max(0.0, inter_x2 - inter_x1);\n    double inter_h = std::max(0.0, inter_y2 - inter_y1);\n    double inter_area = inter_w * inter_h;\n\n    double area_a = (a.x2 - a.x1) * (a.y2 - a.y1);\n    double area_b = (b.x2 - b.x1) * (b.y2 - b.y1);\n    double union_area = area_a + area_b - inter_area;\n\n    if (union_area <= 0.0) return 0.0;\n    return inter_area / union_area;\n}\n\n// Greedy NMS\nstd::vector<BBox> non_max_suppression(std::vector<BBox> boxes, double iou_threshold) {\n    // 1. Sort boxes by confidence score descending\n    std::sort(boxes.begin(), boxes.end(), [](const BBox& a, const BBox& b) {\n        return a.score > b.score;\n    });\n\n    std::vector<BBox> kept;\n    std::vector<bool> suppressed(boxes.size(), false);\n\n    for (size_t i = 0; i < boxes.size(); ++i) {\n        if (suppressed[i]) continue;\n        kept.push_back(boxes[i]);\n\n        for (size_t j = i + 1; j < boxes.size(); ++j) {\n            if (suppressed[j]) continue;\n            double iou = calculate_iou(boxes[i], boxes[j]);\n            if (iou > iou_threshold) {\n                suppressed[j] = true;\n            }\n        }\n    }\n    return kept;\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(4);\n\n    // Three detection candidates for one vehicle, plus one separate vehicle\n    std::vector<BBox> proposals = {\n        {1, 0.92, 100.0, 100.0, 200.0, 200.0}, // primary detection (100x100)\n        {2, 0.78, 105.0, 102.0, 202.0, 198.0}, // duplicate slightly shifted\n        {3, 0.65,  95.0,  98.0, 195.0, 205.0}, // another duplicate\n        {4, 0.88, 300.0, 300.0, 400.0, 400.0}  // separate object far away\n    };\n\n    double iou_1_2 = calculate_iou(proposals[0], proposals[1]);\n    double iou_1_4 = calculate_iou(proposals[0], proposals[3]);\n\n    std::cout << \"IoU between Box 1 and duplicate Box 2: \" << iou_1_2 << '\\n';\n    std::cout << \"IoU between Box 1 and separate Box 4: \" << iou_1_4 << '\\n';\n\n    const double iou_thresh = 0.5;\n    std::vector<BBox> final_boxes = non_max_suppression(proposals, iou_thresh);\n\n    std::cout << \"Input proposals: \" << proposals.size() << '\\n';\n    std::cout << \"Kept detections after NMS (threshold \" << iou_thresh << \"):\\n\";\n    for (const auto& b : final_boxes) {\n        std::cout << \"  Box \" << b.id << \" (score: \" << b.score << \") [\"\n                  << b.x1 << \", \" << b.y1 << \", \" << b.x2 << \", \" << b.y2 << \"]\\n\";\n    }\n\n    // Expected: Box 1 (0.92) kept, Box 2 and 3 suppressed, Box 4 (0.88) kept\n    bool ok = (final_boxes.size() == 2 &&\n               final_boxes[0].id == 1 &&\n               final_boxes[1].id == 4);\n\n    return ok ? 0 : 1;\n}\n"
  }
]);