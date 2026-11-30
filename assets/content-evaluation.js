window.STUDIO_DATA.lessons.push(...[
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
    "understand": "<h3>The Letterbox forward pass</h3><p>1. Compute scale factor <code>s = min(W_dst / W_src, H_dst / H_src)</code>.<br>2. Compute scaled dimensions: <code>new_w = round(W_src * s)</code>, <code>new_h = round(H_src * s)</code>.<br>3. Compute symmetric padding: <code>pad_x = (W_dst - new_w) / 2</code>, <code>pad_y = (H_dst - new_h) / 2</code>.<br>4. Resize source image and insert into padded canvas (often filled with neutral gray 114).</p><h3>The Inverse transformation on bounding boxes</h3><p>Detectors predict boxes [x1, y1, x2, y2] relative to the padded canvas. If an application directly renders these onto the raw camera stream, boxes will be severely misaligned. Subtracting the padding offsets and dividing by scale restores perfect physical alignment.</p><h3>Geometric augmentation consistency</h3><p>When applying random affine transformations during training (random scaling, rotation, horizontal flipping), bounding box coordinates, segmentation masks, and keypoints must undergo the identical geometric transformation matrix.</p>",
    "deep": "<h3>Mosaic and MixUp augmentations</h3><p>YOLO uses Mosaic augmentation to stitch 4 training images with random crops into one composite canvas. This forces the model to learn small objects in varied spatial locations, improving scale robustness.</p><h3>Color jitter and photometric transforms</h3><p>Photometric augmentations (brightness, contrast, saturation, hue) adjust pixel values without modifying ground truth bounding box geometries, improving robustness against varying outdoor daylight conditions.</p>",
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
      ["Why use letterboxing instead of direct stretching?", "Direct stretching distorts object aspect ratios; letterboxing preserves true physical proportions."],
      ["What is the inverse coordinate transform formula?", "x_orig = (x_model - pad_x) / scale, y_orig = (y_model - pad_y) / scale."],
      ["Why is padding typically filled with gray (114)?", "114 approximates the mean ImageNet pixel value, minimizing edge gradient shock."],
      ["What is Mosaic augmentation?", "Stitches 4 randomly cropped images together, training the model to detect objects across varying scales and contexts."],
      ["Which augmentations do NOT require modifying box coordinates?", "Photometric augmentations (brightness, contrast, noise, color jitter)."]
    ],
    "prerequisites": ["anchor-decode", "resampling"],
    "sources": [
      ["Ultralytics YOLO Data Augmentation and Preprocessing Pipeline", "https://docs.ultralytics.com/"],
      ["Bochkovskiy et al. (2020) YOLOv4: Optimal Speed and Accuracy of Object Detection", "https://arxiv.org/abs/2004.10934"]
    ],
    "code": "#include <algorithm>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Letterbox Transformation & Inverse Coordinate Mapping\n// Scales an arbitrary source image (W_src, H_src) to target network input (W_dst, H_dst)\n// while preserving aspect ratio, adding symmetric/asymmetric padding.\n\nstruct LetterboxParams {\n    double scale;\n    double pad_x;\n    double pad_y;\n};\n\nstruct Box {\n    double x1, y1, x2, y2;\n};\n\nLetterboxParams compute_letterbox(double w_src, double h_src, double w_dst, double h_dst) {\n    double scale = std::min(w_dst / w_src, h_dst / h_src);\n    double new_w = std::round(w_src * scale);\n    double new_h = std::round(h_src * scale);\n    double pad_x = (w_dst - new_w) * 0.5;\n    double pad_y = (h_dst - new_h) * 0.5;\n    return {scale, pad_x, pad_y};\n}\n\n// Forward: map original box to letterbox image coordinates\nBox forward_box(const Box& b, const LetterboxParams& p) {\n    return {\n        b.x1 * p.scale + p.pad_x,\n        b.y1 * p.scale + p.pad_y,\n        b.x2 * p.scale + p.pad_x,\n        b.y2 * p.scale + p.pad_y\n    };\n}\n\n// Inverse: map network output box back to original camera resolution\nBox inverse_box(const Box& b, const LetterboxParams& p) {\n    return {\n        (b.x1 - p.pad_x) / p.scale,\n        (b.y1 - p.pad_y) / p.scale,\n        (b.x2 - p.pad_x) / p.scale,\n        (b.y2 - p.pad_y) / p.scale\n    };\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(4);\n\n    // Automotive 1080p camera frame -> standard 640x640 detector input\n    const double w_src = 1920.0, h_src = 1080.0;\n    const double w_dst = 640.0,  h_dst = 640.0;\n\n    LetterboxParams p = compute_letterbox(w_src, h_src, w_dst, h_dst);\n    std::cout << \"Original: \" << w_src << \"x\" << h_src << \" -> Model input: \" << w_dst << \"x\" << h_dst << '\\n';\n    std::cout << \"Scale: \" << p.scale << \", Padding: (x=\" << p.pad_x << \", y=\" << p.pad_y << \")\\n\";\n\n    // Ground truth vehicle box on original 1080p frame: [800, 400, 1120, 680]\n    Box orig_box = {800.0, 400.0, 1120.0, 680.0};\n    Box letterbox_box = forward_box(orig_box, p);\n\n    std::cout << \"Original camera box: [\"\n              << orig_box.x1 << \", \" << orig_box.y1 << \", \"\n              << orig_box.x2 << \", \" << orig_box.y2 << \"]\\n\";\n    std::cout << \"Letterbox input box: [\"\n              << letterbox_box.x1 << \", \" << letterbox_box.y1 << \", \"\n              << letterbox_box.x2 << \", \" << letterbox_box.y2 << \"]\\n\";\n\n    // Simulated detector prediction in model space\n    Box restored_box = inverse_box(letterbox_box, p);\n    std::cout << \"Inverted camera box: [\"\n              << restored_box.x1 << \", \" << restored_box.y1 << \", \"\n              << restored_box.x2 << \", \" << restored_box.y2 << \"]\\n\";\n\n    double err = std::abs(restored_box.x1 - orig_box.x1) +\n                 std::abs(restored_box.y1 - orig_box.y1) +\n                 std::abs(restored_box.x2 - orig_box.x2) +\n                 std::abs(restored_box.y2 - orig_box.y2);\n\n    std::cout << \"Round-trip discrepancy: \" << err << '\\n';\n    return (err < 1e-4) ? 0 : 1;\n}\n"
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
    "understand": "<h3>Matching detections to ground truth</h3><p>For each predicted box sorted by descending confidence:<br>1. Within the same image and class, find the highest-IoU eligible unmatched ground-truth box under the declared evaluator rules.<br>2. If an eligible match exists with IoU >= threshold (e.g. 0.5): count as <strong>True Positive (TP)</strong>.<br>3. If no eligible unmatched target meets the threshold: count as <strong>False Positive (FP)</strong>.<br>4. Unmatched ground truths count as <strong>False Negatives (FN)</strong>.</p><h3>The Monotonic Precision Envelope</h3><p>Raw precision fluctuates as confidence drops. To calculate AP, the curve is smoothed using a monotonic envelope: precision at recall r is replaced with the maximum precision observed at any recall r' >= r.</p><h3>COCO mAP@[.5:.95]</h3><p>A single IoU 0.50 threshold is forgiving of sloppy box boundaries. Averaging across IoU thresholds 0.50, 0.55, ..., 0.95 rewards detectors that achieve tighter image-space localization; IoU has no physical millimeter unit.</p>",
    "deep": "<h3>Class Imbalance in evaluation</h3><p>In safety-critical automotive systems (e.g. vulnerable road user detection), False Negatives (missed pedestrians) carry catastrophic risk, requiring operating points optimized for high Recall even if Precision drops slightly.</p><h3>F1-Score and Optimal Threshold</h3><p>The harmonic mean <code>F1 = 2 * (P * R) / (P + R)</code> balances precision and recall to select a single fixed deployment confidence threshold for production runtime.</p>",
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
      ["What is Precision?", "TP / (TP + FP): fraction of declared detections that are genuine objects."],
      ["What is Recall?", "TP / (TP + FN): fraction of all existing ground truth objects that were successfully detected."],
      ["How is Average Precision (AP) computed?", "Area under the monotonic precision-recall envelope curve."],
      ["What is mAP?", "Mean Average Precision: the arithmetic mean of AP scores across all object classes."],
      ["What does a False Positive mean in autonomous emergency braking?", "A phantom detection (false alarm), potentially triggering unnecessary braking."]
    ],
    "prerequisites": ["nms-suppression"],
    "sources": [
      ["Everingham et al. (2010) The Pascal Visual Object Classes (VOC) Challenge", "https://www.robots.ox.ac.uk/~vgg/projects/pascal/VOC/pubs/everingham10.html"],
      ["Lin et al. (2014) Microsoft COCO: Common Objects in Context", "https://arxiv.org/abs/1405.0312"]
    ],
    "code": "#include <algorithm>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Average Precision (AP50) calculation\nstruct DetResult {\n    double score;\n    bool is_tp; // True Positive (IoU >= 0.5 with ground truth)\n};\n\nint main() {\n    std::cout << std::fixed << std::setprecision(4);\n\n    const int total_ground_truths = 4;\n\n    // Detection proposals sorted by descending confidence score\n    std::vector<DetResult> detections = {\n        {0.95, true},   // Detection 1: TP\n        {0.88, true},   // Detection 2: TP\n        {0.72, false},  // Detection 3: FP (background / misclassification)\n        {0.65, true},   // Detection 4: TP\n        {0.40, false}   // Detection 5: FP\n    };\n\n    // Calculate cumulative TP, FP, Precision, Recall\n    std::vector<double> precisions(detections.size());\n    std::vector<double> recalls(detections.size());\n\n    int tp_accum = 0;\n    int fp_accum = 0;\n\n    std::cout << \"Rank | Score  | Result | Precision | Recall\\n\";\n    std::cout << \"-----|--------|--------|-----------|-------\\n\";\n\n    for (size_t i = 0; i < detections.size(); ++i) {\n        if (detections[i].is_tp) tp_accum++;\n        else fp_accum++;\n\n        double p = static_cast<double>(tp_accum) / static_cast<double>(tp_accum + fp_accum);\n        double r = static_cast<double>(tp_accum) / static_cast<double>(total_ground_truths);\n        precisions[i] = p;\n        recalls[i] = r;\n\n        std::cout << std::setw(4) << (i + 1) << \" | \"\n                  << detections[i].score << \" | \"\n                  << (detections[i].is_tp ? \"  TP  \" : \"  FP  \") << \" | \"\n                  << std::setw(9) << p << \" | \"\n                  << std::setw(6) << r << '\\n';\n    }\n\n    // Monotonic Precision envelope (Precision at recall r is max precision for any r' >= r)\n    for (int i = static_cast<int>(precisions.size()) - 2; i >= 0; --i) {\n        precisions[i] = std::max(precisions[i], precisions[i + 1]);\n    }\n\n    // Approximate Area Under Curve (Trapezoidal / step integration)\n    double ap = 0.0;\n    double prev_r = 0.0;\n    for (size_t i = 0; i < detections.size(); ++i) {\n        double delta_r = recalls[i] - prev_r;\n        ap += delta_r * precisions[i];\n        prev_r = recalls[i];\n    }\n\n    std::cout << \"Monotonic envelope AP: \" << ap << \" (Max possible recall achieved: \" << recalls.back() << \")\\n\";\n\n    return (ap > 0.60 && recalls.back() == 0.75) ? 0 : 1;\n}\n"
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
    "understand": "<h3>Why framewise thresholds chatter</h3><p>If an alarm triggers strictly when score > 0.50, an eye-closure score oscillating between 0.49 and 0.51 will switch the safety alarm on and off every frame (30 times a second), causing unbearable alarm chatter and driver annoyance.</p><h3>Dual-threshold Hysteresis</h3><p>A hysteresis state machine requires the smoothed signal to cross an upper threshold (e.g. 0.70) to activate the alert, and requires it to fall below a lower threshold (e.g. 0.35) to deactivate it. This establishes a deadband that absorbs boundary fluctuations.</p><h3>Temporal tracking in DMS</h3><p>A normal human blink lasts 100-300 ms (3-9 frames at 30 FPS). True microsleep drowsiness persists for >1.5 seconds (45+ frames). Temporal integration filters out blinks naturally while rapidly escalating persistent closures.</p>",
    "deep": "<h3>Stateful RNNs vs Temporal postprocessing</h3><p>Recurrent networks (LSTM, GRU) learn temporal dynamics inside weights but require maintaining continuous hidden states and complicate real-time frame dropping. Temporal postprocessing on per-frame CNN outputs provides transparent, debuggable safety guarantees with zero inference overhead.</p><h3>Temporal leakage in dataset splitting</h3><p>When training video models, never split consecutive frames into train and validation sets. Frame t and frame t+1 share virtually identical backgrounds and lighting, causing extreme data leakage. Always split by recording session or subject ID.</p>",
    "quiz": {
      "q": "How does a dual-threshold hysteresis filter prevent alarm chatter in video driver monitoring?",
      "options": [
        "By establishing an active deadband between high entry and low exit thresholds, requiring sustained state changes to switch states",
        "By doubling the camera frame rate to 120 FPS",
        "By replacing neural networks with lookup tables"
      ],
      "answer": 0,
      "why": "Hysteresis prevents flickering by requiring a high threshold to enter alarm and a distinct lower threshold to exit, absorbing oscillations around the decision point."
    },
    "cards": [
      ["What is the EMA formula?", "s_t = alpha * x_t + (1 - alpha) * s_{t-1}, where alpha in (0, 1) balances responsiveness vs smoothing."],
      ["What is hysteresis in a detector pipeline?", "Using separate thresholds to enter and exit an alert state to avoid boundary chatter."],
      ["How to distinguish a normal blink from microsleep?", "Duration: blinks last 100-300 ms (3-9 frames); microsleep exceeds 1.5 seconds (>45 frames)."],
      ["What is temporal data leakage?", "Placing adjacent frames of the same video into train and test sets, artificially inflating validation accuracy."],
      ["Why use EMA over a simple moving average window?", "EMA requires O(1) memory and computation, needing only the single prior smoothed scalar rather than a historical buffer."]
    ],
    "prerequisites": ["classification-loss"],
    "sources": [
      ["ISO 21815 Road vehicles -- Driver Monitoring Systems", "https://www.iso.org/"],
      ["Smith et al. (2018) Real-Time Driver Drowsiness Detection Using Eye State Tracking", "https://ieeexplore.ieee.org/"]
    ],
    "code": "#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Driver Monitoring System (DMS) Temporal State Filter\n// Combines Exponential Moving Average (EMA) and a Dual-Threshold Hysteresis State Machine\n\nstruct DmsFilter {\n    double alpha;        // EMA smoothing factor: s_t = alpha * x_t + (1 - alpha) * s_{t-1}\n    double smoothed;\n    double high_thresh;  // Enter drowsy alarm state\n    double low_thresh;   // Exit drowsy alarm state\n    bool in_alarm;\n\n    DmsFilter(double a, double high_t, double low_t)\n        : alpha(a), smoothed(0.0), high_thresh(high_t), low_thresh(low_t), in_alarm(false) {}\n\n    bool update(double raw_closure_score) {\n        // 1. Exponential Moving Average\n        smoothed = alpha * raw_closure_score + (1.0 - alpha) * smoothed;\n\n        // 2. Hysteresis State Machine\n        if (!in_alarm && smoothed >= high_thresh) {\n            in_alarm = true; // Trigger alarm\n        } else if (in_alarm && smoothed <= low_thresh) {\n            in_alarm = false; // Clear alarm\n        }\n        return in_alarm;\n    }\n};\n\nint main() {\n    std::cout << std::fixed << std::setprecision(4);\n\n    // Filter settings: EMA alpha = 0.35, enter alarm at 0.70, exit alarm at 0.35\n    DmsFilter dms(0.35, 0.70, 0.35);\n\n    // Frame sequence:\n    // Frame 0-2: Normal driving (score ~0.10)\n    // Frame 3: Single-frame blink noise spike (score 0.95) -> should NOT trigger alarm!\n    // Frame 4-5: Back to open eyes (score 0.10)\n    // Frame 6-10: Persistent microsleep eye closure (score 0.90+) -> SHOULD trigger alarm!\n    std::vector<double> frames = {\n        0.10, 0.12, 0.08,\n        0.95, // quick blink\n        0.15, 0.10,\n        0.88, 0.92, 0.95, 0.93, 0.90, // prolonged drowsiness\n        0.30, 0.20 // recovery\n    };\n\n    std::cout << \"Frame | Raw Score | Smoothed EMA | Alarm Active?\\n\";\n    std::cout << \"------|-----------|--------------|--------------\\n\";\n\n    int alarm_count = 0;\n    bool blink_alarmed = false;\n\n    for (size_t i = 0; i < frames.size(); ++i) {\n        bool alarm = dms.update(frames[i]);\n        if (alarm) alarm_count++;\n        if (i == 3 && alarm) blink_alarmed = true;\n\n        std::cout << std::setw(5) << i << \" | \"\n                  << std::setw(9) << frames[i] << \" | \"\n                  << std::setw(12) << dms.smoothed << \" | \"\n                  << (alarm ? \"  ALARM!  \" : \"  Normal  \") << '\\n';\n    }\n\n    // Expectations:\n    // Single blink at Frame 3 does NOT alarm (smoothed reaches ~0.35 < 0.70)\n    // Prolonged closure triggers alarm; total alarms >= 3\n    bool ok = (!blink_alarmed && alarm_count >= 3);\n    std::cout << \"Test passed (Blink rejected, sustained drowsiness detected): \" << (ok ? \"YES\" : \"NO\") << '\\n';\n\n    return ok ? 0 : 1;\n}\n"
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
    "understand": "<h3>The Distillation Objective</h3><p>The student loss combines two terms:<br>1. <strong>Student Task Loss:</strong> Standard Cross-Entropy between student predictions (T=1) and hard ground-truth labels.<br>2. <strong>Distillation Loss:</strong> Kullback-Leibler (KL) divergence between teacher soft probabilities and student soft probabilities (both evaluated at temperature T > 1), scaled by <code>T^2</code>.<br><code>Loss = (1 - alpha) * CE + alpha * T^2 * KL</code>.</p><h3>Why scale by T^2?</h3><p>As temperature T increases, the magnitudes of the gradients produced by the soft labels scale as <code>1 / T^2</code>. Multiplying the KL divergence term by <code>T^2</code> ensures that the relative weight between hard and soft targets remains invariant to the temperature parameter.</p><h3>Deployment impact</h3><p>A distilled MobileNet or micro-backbone often achieves 2-5% higher accuracy than the same model trained from scratch on raw labels alone, closing the gap with heavy models while preserving edge real-time throughput.</p>",
    "deep": "<h3>Feature-based distillation</h3><p>Beyond output logits, modern methods (FitNets, ReviewKD) distill intermediate feature representations, training student convolutional feature maps to align with projected teacher feature maps.</p><h3>Relation to Quantization and Pruning</h3><p>Distillation is synergistic with compression: fine-tuning an INT8 quantized or 50% pruned student network using a full-precision teacher recovers nearly all lost accuracy.</p>",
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
      ["What is 'dark knowledge' in knowledge distillation?", "The rich relative probability distribution over non-target classes learned by a teacher model."],
      ["What is the role of temperature T in distillation?", "Softens output probabilities to reveal similarities between competing classes."],
      ["Why multiply the soft loss by T^2?", "Because temperature scaling diminishes gradient magnitudes by 1/T^2; multiplying by T^2 balances gradient scale."],
      ["What are the two components of the student loss?", "Hard-label cross-entropy with ground truth + soft-label KL divergence with teacher predictions."],
      ["How does distillation benefit edge deployment?", "Allows tiny models to match the accuracy of heavy ensembles while running within edge latency and power budgets."]
    ],
    "prerequisites": ["classification-loss", "quantization-int8"],
    "sources": [
      ["Hinton, Vinyals, Dean (2015) Distilling the Knowledge in a Neural Network", "https://arxiv.org/abs/1503.02531"],
      ["Gou et al. (2021) Knowledge Distillation: A Survey", "https://link.springer.com/article/10.1007/s11263-021-01453-z"]
    ],
    "code": "#include <algorithm>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <vector>\n\n// Knowledge Distillation (Hinton et al.)\n// Soft probability with temperature T: p_i = exp(z_i / T) / sum(exp(z_j / T))\n// Loss = alpha * T^2 * KL_divergence(p_teacher, p_student) + (1 - alpha) * CrossEntropy(target, p_student)\n\nstd::vector<double> softmax_temp(const std::vector<double>& logits, double T) {\n    double max_l = -1e9;\n    for (double z : logits) if (z > max_l) max_l = z;\n\n    double sum = 0.0;\n    std::vector<double> probs(logits.size());\n    for (size_t i = 0; i < logits.size(); ++i) {\n        probs[i] = std::exp((logits[i] - max_l) / T);\n        sum += probs[i];\n    }\n    for (size_t i = 0; i < probs.size(); ++i) {\n        probs[i] /= sum;\n    }\n    return probs;\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    // 3 classes: [Pedestrian, Cyclist, Background]\n    // Ground truth is class 0 (Pedestrian)\n    const int target_class = 0;\n\n    // Heavy Teacher model logits (e.g. ResNet-101)\n    // Teacher knows Pedestrian (5.0) has subtle similarity to Cyclist (2.5), unlike Background (-2.0)\n    std::vector<double> teacher_logits = {5.0, 2.5, -2.0};\n\n    // Compact Student model raw logits (e.g. MobileNet / edge micro-backbone)\n    std::vector<double> student_logits = {2.1, 0.8, -0.5};\n\n    const double T = 3.0; // Distillation temperature\n    const double alpha = 0.7;\n\n    // 1. Soft probabilities with temperature T\n    std::vector<double> p_teacher = softmax_temp(teacher_logits, T);\n    std::vector<double> p_student_soft = softmax_temp(student_logits, T);\n\n    // 2. Standard hard student prediction (T = 1.0)\n    std::vector<double> p_student_hard = softmax_temp(student_logits, 1.0);\n\n    // Hard Cross-Entropy Loss\n    double ce_loss = -std::log(std::max(1e-9, p_student_hard[target_class]));\n\n    // Soft Distillation KL Divergence: sum(p_teacher * log(p_teacher / p_student_soft))\n    double kl_div = 0.0;\n    for (size_t i = 0; i < p_teacher.size(); ++i) {\n        if (p_teacher[i] > 1e-9) {\n            kl_div += p_teacher[i] * std::log(p_teacher[i] / std::max(1e-9, p_student_soft[i]));\n        }\n    }\n    double kd_loss = (T * T) * kl_div;\n\n    // Combined Loss\n    double total_loss = alpha * kd_loss + (1.0 - alpha) * ce_loss;\n\n    std::cout << \"Teacher soft probabilities (T=3.0):\\n\";\n    for (size_t i = 0; i < p_teacher.size(); ++i) {\n        std::cout << \"  Class \" << i << \": \" << p_teacher[i] << '\\n';\n    }\n\n    std::cout << \"Student soft probabilities (T=3.0):\\n\";\n    for (size_t i = 0; i < p_student_soft.size(); ++i) {\n        std::cout << \"  Class \" << i << \": \" << p_student_soft[i] << '\\n';\n    }\n\n    std::cout << \"Hard CE loss (T=1.0): \" << ce_loss << '\\n';\n    std::cout << \"Distillation loss (T^2 * KL): \" << kd_loss << '\\n';\n    std::cout << \"Total blended loss: \" << total_loss << '\\n';\n\n    return (total_loss > 0.0 && kd_loss > 0.0) ? 0 : 1;\n}\n"
  }
]);