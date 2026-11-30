window.STUDIO_DATA.lessons.push(...[
  {
    "id": "detection-operators",
    "number": "99",
    "path": 3,
    "subject": "ai",
    "topic": "AI-25",
    "title": "Separate prediction, matching and suppression.",
    "subtitle": "RoIAlign, NMS variants, global matching and version-specific detectors.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-25 detection-operators Separate prediction, matching and suppression. RoIAlign, NMS variants, global matching and version-specific detectors.",
    "file": "detection_operators.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nusing Box=std::array<double,4>;\ndouble iou(Box a,Box b){double x=std::max(0.,std::min(a[2],b[2])-std::max(a[0],b[0])),y=std::max(0.,std::min(a[3],b[3])-std::max(a[1],b[1]));return x*y/((a[2]-a[0])*(a[3]-a[1])+(b[2]-b[0])*(b[3]-b[1])-x*y);}\nint main(){std::vector<Box>b{{0,0,10,10},{1,1,11,11},{0,0,10,10},{20,20,30,30}};std::vector<int>c{0,0,1,0};for(bool aware:{false,true}){std::vector<int>kept;std::cout<<(aware?\"aware\":\"agnostic\");for(int i=0;i<4;i++){bool ok=true;for(int j:kept)if((!aware||c[i]==c[j])&&iou(b[i],b[j])>.5)ok=false;if(ok){kept.push_back(i);std::cout<<' '<<i;}}std::cout<<'\\n';}double costs[3][2]={{1,2},{1.1,100},{3,4}},best=1e9;for(int a=0;a<3;a++)for(int b2=0;b2<3;b2++)if(a!=b2)best=std::min(best,costs[a][0]+costs[b2][1]);std::cout<<std::fixed<<std::setprecision(6)<<\"IoU \"<<iou(b[0],b[1])<<\"\\nmatching \"<<best<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Proposal generation, region extraction, training assignment and inference suppression solve different problems. Pin coordinate conventions, score semantics, thresholds and tie policy. A family name such as YOLO does not define the decoder.</p>",
    "understand": "<h3>Analogy: shortlist, inspect, deduplicate</h3><p>A recruiter shortlists candidates, inspects applications and removes duplicate submissions. These operations have different purposes. The analogy stops at ranking: a detector confidence is not automatically a calibrated probability of correctness, and suppressing a box does not prove the object is absent.</p><h3>One-stage and two-stage pipelines</h3><p>Dense one-stage heads predict classes and boxes at feature locations. Two-stage systems propose regions, extract their features, then classify and refine them. Pre-NMS top-k limits candidates before suppression; post-NMS top-k limits survivors. They need not return the same set. Work backwards from required recall and latency, then verify every filtering boundary. Proposal quality and small-object representation can limit the final detector even when the second stage is accurate.</p><h3>RoI pooling versus alignment</h3><p>Quantized RoI pooling rounds bin boundaries before pooling. RoIAlign samples continuous coordinates by bilinear interpolation and aggregates samples per output bin. The native ramp is f(y,x)=10y+x, with RoI [1,1,3,3], scale 1, output 2×2 and sampling_ratio=1. aligned=True applies a half-pixel shift and produces [[11,12],[21,22]]. aligned=False produces [[16.5,17.5],[26.5,27.5]]. Both options have legitimate conventions; match training and export rather than choosing by the name alone. Empty RoIs preserve a zero leading dimension.</p><h3>Hard NMS with explicit categories</h3><p>Four fixture boxes have scores [.9,.8,.7,.6] and classes [0,0,1,0]. At IoU threshold .5, agnostic NMS keeps indices [0,3]; class-aware NMS keeps [0,2,3]. Identical coordinates with different categories survive the latter. Our independent implementation rejects inverted boxes and breaks equal scores by original index. The torchvision unique-score comparison establishes this fixture; it does not promise identical tied selection on every device. Specify whether equality to the threshold suppresses.</p><h3>Soft-NMS changes the ranking</h3><p>This linear recipe multiplies a candidate score by 1−IoU only when IoU&gt;.5, re-sorts candidates after each update, and stops below score .05. It keeps [0,3,1]. Candidate 1 falls from .8 to .8×(1−81/119)=.255462. Gaussian decay is another recipe. Applying decay without re-ranking is a different algorithm. Score cutoffs, maximum detections and inverse letterboxing remain necessary contracts.</p><h3>Global matching is not greedy NMS</h3><p>Training cost rows [[1,2],[1.1,100],[3,4]] represent predictions and columns represent targets. The optimal injective assignment is target0→prediction1 and target1→prediction0, total 3.1. Choosing the cheapest available pair for target0 first can lose the better combined solution. The tiny fixture enumerates permutations to expose the objective; it is not an efficient Hungarian implementation. DETR-style systems use global matching and unmatched-query supervision; their intended set-prediction inference can omit conventional NMS.</p><h3>Version-specific YOLO contracts</h3><p>Original YOLOv3 uses anchor-based prediction and Darknet-53. Historical YOLOv5 detection uses an anchor-based head; YOLOv5u is a distinct anchor-free variant. Documented YOLOv8 detection uses an anchor-free split head and distributional box regression. Do not reuse objectness multiplication, sigmoid placement or anchor scaling merely because the model is called YOLO. Record the exact repository, architecture, checkpoint, preprocessing and export revision before implementing postprocessing.</p><h3>Failure diagnosis and tests</h3><p>Start with no predictions, a single box, nested boxes, duplicate scores, invalid dimensions and thresholds at exact boundaries. Compare both category policies and verify coordinate conversion before computing overlap. A real evaluation must count matching against ground truth after the complete pipeline; these operator checks establish arithmetic, not ADAS accuracy. For an interview, separate proposal recall, localization quality, score calibration and duplicate handling before suggesting a threshold change.</p>",
    "deep": "<h3>Analogy: shortlist, inspect, deduplicate</h3><p>A recruiter shortlists candidates, inspects applications and removes duplicate submissions. These operations have different purposes. The analogy stops at ranking: a detector confidence is not automatically a calibrated probability of correctness, and suppressing a box does not prove the object is absent.</p><h3>One-stage and two-stage pipelines</h3><p>Dense one-stage heads predict classes and boxes at feature locations. Two-stage systems propose regions, extract their features, then classify and refine them. Pre-NMS top-k limits candidates before suppression; post-NMS top-k limits survivors. They need not return the same set. Work backwards from required recall and latency, then verify every filtering boundary. Proposal quality and small-object representation can limit the final detector even when the second stage is accurate.</p><h3>RoI pooling versus alignment</h3><p>Quantized RoI pooling rounds bin boundaries before pooling. RoIAlign samples continuous coordinates by bilinear interpolation and aggregates samples per output bin. The native ramp is f(y,x)=10y+x, with RoI [1,1,3,3], scale 1, output 2×2 and sampling_ratio=1. aligned=True applies a half-pixel shift and produces [[11,12],[21,22]]. aligned=False produces [[16.5,17.5],[26.5,27.5]]. Both options have legitimate conventions; match training and export rather than choosing by the name alone. Empty RoIs preserve a zero leading dimension.</p><h3>Hard NMS with explicit categories</h3><p>Four fixture boxes have scores [.9,.8,.7,.6] and classes [0,0,1,0]. At IoU threshold .5, agnostic NMS keeps indices [0,3]; class-aware NMS keeps [0,2,3]. Identical coordinates with different categories survive the latter. Our independent implementation rejects inverted boxes and breaks equal scores by original index. The torchvision unique-score comparison establishes this fixture; it does not promise identical tied selection on every device. Specify whether equality to the threshold suppresses.</p><h3>Soft-NMS changes the ranking</h3><p>This linear recipe multiplies a candidate score by 1−IoU only when IoU&gt;.5, re-sorts candidates after each update, and stops below score .05. It keeps [0,3,1]. Candidate 1 falls from .8 to .8×(1−81/119)=.255462. Gaussian decay is another recipe. Applying decay without re-ranking is a different algorithm. Score cutoffs, maximum detections and inverse letterboxing remain necessary contracts.</p><h3>Global matching is not greedy NMS</h3><p>Training cost rows [[1,2],[1.1,100],[3,4]] represent predictions and columns represent targets. The optimal injective assignment is target0→prediction1 and target1→prediction0, total 3.1. Choosing the cheapest available pair for target0 first can lose the better combined solution. The tiny fixture enumerates permutations to expose the objective; it is not an efficient Hungarian implementation. DETR-style systems use global matching and unmatched-query supervision; their intended set-prediction inference can omit conventional NMS.</p><h3>Version-specific YOLO contracts</h3><p>Original YOLOv3 uses anchor-based prediction and Darknet-53. Historical YOLOv5 detection uses an anchor-based head; YOLOv5u is a distinct anchor-free variant. Documented YOLOv8 detection uses an anchor-free split head and distributional box regression. Do not reuse objectness multiplication, sigmoid placement or anchor scaling merely because the model is called YOLO. Record the exact repository, architecture, checkpoint, preprocessing and export revision before implementing postprocessing.</p><h3>Failure diagnosis and tests</h3><p>Start with no predictions, a single box, nested boxes, duplicate scores, invalid dimensions and thresholds at exact boundaries. Compare both category policies and verify coordinate conversion before computing overlap. A real evaluation must count matching against ground truth after the complete pipeline; these operator checks establish arithmetic, not ADAS accuracy. For an interview, separate proposal recall, localization quality, score calibration and duplicate handling before suggesting a threshold change.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch/torchvision CPU region extraction, dense heads, classifiers, attention and recurrent state. <a href=\"native/ai-models/README.md\">Native lab instructions</a> · <a href=\"native/ai-models/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Predict class-aware versus agnostic survivors. Explain why aligned and legacy RoIAlign disagree on a linear ramp.</p><details><summary>Worked answer</summary><p>Agnostic keeps [0,3]; class-aware keeps [0,2,3]. The half-pixel shift changes sampling coordinates, so the ramp values differ even with identical output shapes.</p></details>",
    "prerequisites": [
      "nms-suppression"
    ],
    "cards": [
      [
        "Does omitting NMS create set prediction?",
        "No. Training targets, matching and architecture must support the intended set output."
      ],
      [
        "Does Soft-NMS update weights?",
        "No. It changes inference scores and their ranking."
      ],
      [
        "Predict class-aware versus agnostic survivors. Explain why aligned and legacy RoIAlign disagree on a linear ramp.",
        "Agnostic keeps [0,3]; class-aware keeps [0,2,3]. The half-pixel shift changes sampling coordinates, so the ramp values differ even with identical output shapes."
      ]
    ],
    "quiz": {
      "q": "What changes under linear Soft-NMS?",
      "options": [
        "Scores and candidate ordering",
        "Model weights",
        "Ground-truth categories"
      ],
      "answer": 0,
      "why": "The network output is postprocessed; the network is not retrained."
    },
    "sources": [
      [
        "RoIAlign",
        "https://docs.pytorch.org/vision/0.24/generated/torchvision.ops.roi_align.html"
      ],
      [
        "Soft-NMS",
        "https://arxiv.org/abs/1704.04503"
      ],
      [
        "DETR",
        "https://arxiv.org/abs/2005.12872"
      ],
      [
        "YOLO architecture versions",
        "https://docs.ultralytics.com/models/"
      ]
    ],
    "scenarios": [
      {
        "id": "detection-operators-trace",
        "title": "Follow the checked calculation",
        "file": "detection_operators.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nusing Box=std::array<double,4>;\ndouble iou(Box a,Box b){double x=std::max(0.,std::min(a[2],b[2])-std::max(a[0],b[0])),y=std::max(0.,std::min(a[3],b[3])-std::max(a[1],b[1]));return x*y/((a[2]-a[0])*(a[3]-a[1])+(b[2]-b[0])*(b[3]-b[1])-x*y);}\nint main(){std::vector<Box>b{{0,0,10,10},{1,1,11,11},{0,0,10,10},{20,20,30,30}};std::vector<int>c{0,0,1,0};for(bool aware:{false,true}){std::vector<int>kept;std::cout<<(aware?\"aware\":\"agnostic\");for(int i=0;i<4;i++){bool ok=true;for(int j:kept)if((!aware||c[i]==c[j])&&iou(b[i],b[j])>.5)ok=false;if(ok){kept.push_back(i);std::cout<<' '<<i;}}std::cout<<'\\n';}double costs[3][2]={{1,2},{1.1,100},{3,4}},best=1e9;for(int a=0;a<3;a++)for(int b2=0;b2<3;b2++)if(a!=b2)best=std::min(best,costs[a][0]+costs[b2][1]);std::cout<<std::fixed<<std::setprecision(6)<<\"IoU \"<<iou(b[0],b[1])<<\"\\nmatching \"<<best<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "agnostic 0 3\naware 0 2 3\nIoU 0.680672\nmatching 3.100000\n",
        "steps": [
          {
            "label": "Filter",
            "detail": "Fixture scores are already descending."
          },
          {
            "label": "Compare",
            "detail": "Use IoU only for eligible categories."
          },
          {
            "label": "Keep",
            "detail": "Suppress overlaps above .5."
          },
          {
            "label": "Match",
            "detail": "Minimize a separate global training objective."
          }
        ],
        "frames": [
          {
            "expression": "Filter",
            "objects": [
              {
                "name": "State",
                "detail": "Fixture scores are already descending."
              }
            ]
          },
          {
            "expression": "Compare",
            "objects": [
              {
                "name": "State",
                "detail": "Use IoU only for eligible categories."
              }
            ]
          },
          {
            "expression": "Keep",
            "objects": [
              {
                "name": "State",
                "detail": "Suppress overlaps above .5."
              }
            ]
          },
          {
            "expression": "Match",
            "objects": [
              {
                "name": "State",
                "detail": "Minimize a separate global training objective."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "dense-task-heads",
    "number": "100",
    "path": 3,
    "subject": "ai",
    "topic": "AI-26",
    "title": "A dense output needs a target and a unit.",
    "subtitle": "Odd-size decoder, class masks, depth validity and keypoint coordinates.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-26 dense-task-heads A dense output needs a target and a unit. Odd-size decoder, class masks, depth validity and keypoint coordinates.",
    "file": "dense_task_heads.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::vector<int>a{1,1,0},b{1,0,1};int overlap=0,total=0;for(int i=0;i<3;i++){overlap+=a[i]&&b[i];total+=a[i]+b[i];}double pred[]{2,4,99},truth[]{1,5,0},sum=0;int count=0;for(int i=0;i<3;i++)if(truth[i]>0){sum+=std::abs(pred[i]-truth[i]);count++;}std::cout<<std::fixed<<std::setprecision(6)<<\"Dice \"<<(total?2.*overlap/total:1.)<<\"\\nvalid_MAE \"<<sum/count<<\"\\ndown \"<<(7+1)/2<<' '<<(9+1)/2<<\"\\nresize_target 7 9\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Each output has an axis, unit, supervision and invalid-value contract. Resize features to the skip shape, not by an assumed factor. Class IDs are categorical; depth and heatmaps have different interpolation and loss rules.</p>",
    "understand": "<h3>Analogy: several maps of one street</h3><p>A street map can show road categories, distance and landmark positions. The grids may align while their values mean completely different things. The analogy stops at uncertainty: a neural output is a learned estimate whose errors must be measured, not a direct survey of the world.</p><h3>Encoder and decoder responsibilities</h3><p>The encoder expands context while reducing resolution. A decoder restores task resolution using interpolation, learned upsampling and feature fusion. U-Net-style concatenative skips retain fine features from matching encoder stages; FCN-style heads turn representations into dense class scores. A skip adds memory and computation and can carry nuisance detail. It does not guarantee precise boundaries. Bilinear feature resize is compatible with learned continuous features, but its coordinate convention remains part of the model.</p><h3>Follow the actual tiny graph</h3><p>The lab maps RGB input through 3→4 channels, a stride-two 4→8 layer, resize to the original skip dimensions, concatenate to 12 channels, and decode to four channels. Separate heads produce segmentation logits [N,3,H,W], positive depth [N,1,H,W] and two keypoint heatmaps [N,2,H,W]. Forward and backward execute for 8×10, 7×9 and 1×1. The odd 7×9 case downsamples to 4×5; multiplying by two would produce 8×10 and fail the skip contract.</p><h3>Segmentation targets and empty masks</h3><p>Multiclass segmentation typically predicts per-pixel logits with integer targets and softmax/cross-entropy; multilabel masks instead allow simultaneous classes and may use independent sigmoid outputs. Ignore labels must be excluded consistently from loss and metrics. Resizing a categorical [0,2;2,0] mask by nearest keeps labels 0 and 2. Bilinear invents fractional IDs. Dice is 2|A∩B|/(|A|+|B|); this lab explicitly assigns 1 to both-empty masks and 0 to a false positive against empty truth. Other evaluations may omit empty classes, so record that policy.</p><h3>Context: dilation and DeepLab-style design</h3><p>Dilated filters increase spacing without adding kernel parameters. With suitable padding the lab verifies unchanged spatial dimensions at dilation 1,2,3. ASPP-style parallel rates gather multiple scales; they do not magically fill every receptive-field location. DeepLab families combine context and decoder decisions in version-specific ways. Output stride, interpolation and the training crop determine the practical boundary and small-object behavior. A three-rate shape test is not a reproduction of a full DeepLab system.</p><h3>Instances, panoptic output and depth</h3><p>Semantic masks say which class occupies a pixel; instance masks distinguish separate objects; panoptic output combines instance identities for things with semantic regions for stuff under an overlap policy. Depth requires units and validity. A softplus head enforces positivity but not metric calibration. With prediction [2,4,99] and ground truth [1,5,0], declaring zero invalid leaves MAE=(1+1)/2=1. Including the invalid sample would dominate the result. Monocular relative depth may need a scale-alignment evaluation rather than a metric-distance claim.</p><h3>Pose and keypoint coordinates</h3><p>A keypoint head can predict heatmaps, offsets, direct coordinates or combinations. Argmax returns a discrete cell and loses subpixel detail; soft-argmax depends on the score distribution and temperature. Map heatmap coordinates through output stride, crop, padding and original-image geometry. Declare whether coordinates are (x,y) or (row,column), and handle invisible joints separately. Pose connects multiple landmarks and may add association or skeletal constraints; two heatmaps alone are not a complete pose estimator.</p><h3>Multi-task training and debugging</h3><p>For L=λsLs+λdLd+λkLk, losses with different units and reductions produce different gradient scales. Shared parameters receive their summed gradients, which can conflict. Normalize by valid counts, inspect per-task gradient norms, tune weights on held-out criteria and report each task separately. The displayed random-weight maps establish shape and execution behavior only. They do not demonstrate learned segmentation, depth accuracy or safe perception. Test missing tasks, all-invalid depth, empty masks and odd dimensions before optimization.</p>",
    "deep": "<h3>Analogy: several maps of one street</h3><p>A street map can show road categories, distance and landmark positions. The grids may align while their values mean completely different things. The analogy stops at uncertainty: a neural output is a learned estimate whose errors must be measured, not a direct survey of the world.</p><h3>Encoder and decoder responsibilities</h3><p>The encoder expands context while reducing resolution. A decoder restores task resolution using interpolation, learned upsampling and feature fusion. U-Net-style concatenative skips retain fine features from matching encoder stages; FCN-style heads turn representations into dense class scores. A skip adds memory and computation and can carry nuisance detail. It does not guarantee precise boundaries. Bilinear feature resize is compatible with learned continuous features, but its coordinate convention remains part of the model.</p><h3>Follow the actual tiny graph</h3><p>The lab maps RGB input through 3→4 channels, a stride-two 4→8 layer, resize to the original skip dimensions, concatenate to 12 channels, and decode to four channels. Separate heads produce segmentation logits [N,3,H,W], positive depth [N,1,H,W] and two keypoint heatmaps [N,2,H,W]. Forward and backward execute for 8×10, 7×9 and 1×1. The odd 7×9 case downsamples to 4×5; multiplying by two would produce 8×10 and fail the skip contract.</p><h3>Segmentation targets and empty masks</h3><p>Multiclass segmentation typically predicts per-pixel logits with integer targets and softmax/cross-entropy; multilabel masks instead allow simultaneous classes and may use independent sigmoid outputs. Ignore labels must be excluded consistently from loss and metrics. Resizing a categorical [0,2;2,0] mask by nearest keeps labels 0 and 2. Bilinear invents fractional IDs. Dice is 2|A∩B|/(|A|+|B|); this lab explicitly assigns 1 to both-empty masks and 0 to a false positive against empty truth. Other evaluations may omit empty classes, so record that policy.</p><h3>Context: dilation and DeepLab-style design</h3><p>Dilated filters increase spacing without adding kernel parameters. With suitable padding the lab verifies unchanged spatial dimensions at dilation 1,2,3. ASPP-style parallel rates gather multiple scales; they do not magically fill every receptive-field location. DeepLab families combine context and decoder decisions in version-specific ways. Output stride, interpolation and the training crop determine the practical boundary and small-object behavior. A three-rate shape test is not a reproduction of a full DeepLab system.</p><h3>Instances, panoptic output and depth</h3><p>Semantic masks say which class occupies a pixel; instance masks distinguish separate objects; panoptic output combines instance identities for things with semantic regions for stuff under an overlap policy. Depth requires units and validity. A softplus head enforces positivity but not metric calibration. With prediction [2,4,99] and ground truth [1,5,0], declaring zero invalid leaves MAE=(1+1)/2=1. Including the invalid sample would dominate the result. Monocular relative depth may need a scale-alignment evaluation rather than a metric-distance claim.</p><h3>Pose and keypoint coordinates</h3><p>A keypoint head can predict heatmaps, offsets, direct coordinates or combinations. Argmax returns a discrete cell and loses subpixel detail; soft-argmax depends on the score distribution and temperature. Map heatmap coordinates through output stride, crop, padding and original-image geometry. Declare whether coordinates are (x,y) or (row,column), and handle invisible joints separately. Pose connects multiple landmarks and may add association or skeletal constraints; two heatmaps alone are not a complete pose estimator.</p><h3>Multi-task training and debugging</h3><p>For L=λsLs+λdLd+λkLk, losses with different units and reductions produce different gradient scales. Shared parameters receive their summed gradients, which can conflict. Normalize by valid counts, inspect per-task gradient norms, tune weights on held-out criteria and report each task separately. The displayed random-weight maps establish shape and execution behavior only. They do not demonstrate learned segmentation, depth accuracy or safe perception. Test missing tasks, all-invalid depth, empty masks and odd dimensions before optimization.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch/torchvision CPU region extraction, dense heads, classifiers, attention and recurrent state. <a href=\"native/ai-models/README.md\">Native lab instructions</a> · <a href=\"native/ai-models/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Why is 7×9→4×5→8×10 wrong for a skip? Compute valid depth MAE and overlap Dice for A=[1,1,0], B=[1,0,1].</p><details><summary>Worked answer</summary><p>Resize to the explicit 7×9 skip size. The valid depth MAE is 1; Dice is 2×1/(2+2)=.5. Class IDs must not be averaged like continuous depth.</p></details>",
    "prerequisites": [
      "segmentation-unet"
    ],
    "cards": [
      [
        "Does positive depth prove metric scale?",
        "No. Positivity is only a range constraint."
      ],
      [
        "Semantic versus instance output?",
        "Semantic labels categories; instance output also separates objects of the same category."
      ],
      [
        "Why is 7×9→4×5→8×10 wrong for a skip? Compute valid depth MAE and overlap Dice for A=[1,1,0], B=[1,0,1].",
        "Resize to the explicit 7×9 skip size. The valid depth MAE is 1; Dice is 2×1/(2+2)=.5. Class IDs must not be averaged like continuous depth."
      ]
    ],
    "quiz": {
      "q": "Which resize preserves integer class IDs?",
      "options": [
        "Nearest with a declared coordinate rule",
        "Bilinear averaging of IDs",
        "An arbitrary smoothing filter"
      ],
      "answer": 0,
      "why": "Categories are not numeric distances."
    },
    "sources": [
      [
        "U-Net",
        "https://arxiv.org/abs/1505.04597"
      ],
      [
        "FCN",
        "https://arxiv.org/abs/1411.4038"
      ],
      [
        "DeepLabv3",
        "https://arxiv.org/abs/1706.05587"
      ],
      [
        "Interpolation",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.functional.interpolate.html"
      ]
    ],
    "scenarios": [
      {
        "id": "dense-task-heads-trace",
        "title": "Follow the checked calculation",
        "file": "dense_task_heads.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::vector<int>a{1,1,0},b{1,0,1};int overlap=0,total=0;for(int i=0;i<3;i++){overlap+=a[i]&&b[i];total+=a[i]+b[i];}double pred[]{2,4,99},truth[]{1,5,0},sum=0;int count=0;for(int i=0;i<3;i++)if(truth[i]>0){sum+=std::abs(pred[i]-truth[i]);count++;}std::cout<<std::fixed<<std::setprecision(6)<<\"Dice \"<<(total?2.*overlap/total:1.)<<\"\\nvalid_MAE \"<<sum/count<<\"\\ndown \"<<(7+1)/2<<' '<<(9+1)/2<<\"\\nresize_target 7 9\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "Dice 0.500000\nvalid_MAE 1.000000\ndown 4 5\nresize_target 7 9\n",
        "steps": [
          {
            "label": "Downsample",
            "detail": "Stride-two padded convolution gives 4×5."
          },
          {
            "label": "Align",
            "detail": "Use skip dimensions 7×9."
          },
          {
            "label": "Mask",
            "detail": "Ignore invalid ground-truth depth."
          },
          {
            "label": "Score",
            "detail": "State the empty-mask policy."
          }
        ],
        "frames": [
          {
            "expression": "Downsample",
            "objects": [
              {
                "name": "State",
                "detail": "Stride-two padded convolution gives 4×5."
              }
            ]
          },
          {
            "expression": "Align",
            "objects": [
              {
                "name": "State",
                "detail": "Use skip dimensions 7×9."
              }
            ]
          },
          {
            "expression": "Mask",
            "objects": [
              {
                "name": "State",
                "detail": "Ignore invalid ground-truth depth."
              }
            ]
          },
          {
            "expression": "Score",
            "objects": [
              {
                "name": "State",
                "detail": "State the empty-mask policy."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "cnn-family-contracts",
    "number": "101",
    "path": 3,
    "subject": "ai",
    "topic": "AI-27",
    "title": "Compare architecture mechanisms before model names.",
    "subtitle": "Nine complete CPU classifiers, costs, recipes and fair comparison.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-27 cnn-family-contracts Compare architecture mechanisms before model names. Nine complete CPU classifiers, costs, recipes and fair comparison.",
    "file": "cnn_family_contracts.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){long long h=32,w=32,ci=32,co=64,k=3;auto dense=h*w*ci*co*k*k,sep=h*w*(ci*k*k+ci*co);std::cout<<\"dense_MAC \"<<dense<<\"\\nseparable_MAC \"<<sep<<'\\n'<<std::fixed<<std::setprecision(6)<<\"ratio \"<<double(dense)/sep<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Architecture, weights, training recipe, input size, numerical precision and runtime jointly determine results. Parameter count, MACs, memory traffic, latency and accuracy answer different questions. Measure the intended pipeline on its target.</p>",
    "understand": "<h3>Analogy: engines and road tests</h3><p>Comparing model parameter counts is like comparing engine sizes. It explains one design dimension, not journey time or fuel use under every route. The analogy is limited because software kernels, fusion, layouts and accelerators can change the ranking without changing the mathematical model.</p><h3>From LeNet to VGG</h3><p>LeNet established a small convolution/pooling classifier pattern for compact images. AlexNet scaled convolutional learning with ReLU-based training and a much larger classifier. VGG uses stacks of small 3×3 convolutions: stacked nonlinear transforms grow receptive fields while keeping a regular design, but large fully connected layers can dominate parameters. These historical ideas explain architecture choices; a different input resolution or training recipe changes the comparison.</p><h3>Inception and residual learning</h3><p>Inception mixes parallel transformations with different receptive fields, using projections to control expensive channel dimensions. ResNet uses additive shortcuts; projections handle changing channel or spatial dimensions. The identity path changes optimization but can still be canceled by the learned branch. A block count is not directly comparable across families. GoogLeNet auxiliary heads affect training and parameter count; the measured fixture explicitly disables auxiliary logits and uses evaluation mode.</p><h3>Dense reuse and mobile blocks</h3><p>DenseNet concatenates earlier features so later layers can reuse them; growth rate controls new channels while concatenation and retained activations cost memory. MobileNetV2 uses expansion, depthwise spatial filtering and a linear bottleneck, with residuals only when interfaces permit. ShuffleNetV2 splits and exchanges channel information while considering memory access and practical execution. A depthwise layer dramatically reduces arithmetic but can still be limited by data movement or inefficient small kernels.</p><h3>Scaling and modern convolution</h3><p>EfficientNet balances depth, width and resolution through a constrained scaling recipe, with mobile inverted bottlenecks and channel attention. ConvNeXt revisits convolutional design with choices influenced by modern training and transformer-era comparisons. Do not attribute all accuracy gains to the block diagram: augmentation, optimizer, schedule, regularization and data can be decisive. Detector and segmentation backbones add feature taps and task heads; classification timings are not whole-perception timings.</p><h3>An independently calculable MAC example</h3><p>A dense 3×3 convolution from 32 to 64 channels over 32×32 outputs costs HWCoutCinK²=18,874,368 multiply-accumulates. Depthwise 3×3 plus pointwise 1×1 costs HWCinK²+HWCinCout=2,392,064, about 7.89× less under these assumptions. This excludes bias, normalization, activations, padding work, launches and memory movement. Some reports call a MAC two FLOPs; declare the convention before comparing figures.</p><h3>What the native measurements actually run</h3><p>The explorer records complete torchvision AlexNet, VGG11, GoogLeNet, ResNet18, DenseNet121, MobileNetV2, ShuffleNetV2 x0.5, EfficientNet-B0 and ConvNeXt-Tiny. Every network uses random weights, batch one, RGB 64×64, CPU float32, eval mode and one thread. Two warmups precede five timed forward passes; the median and individual samples are retained. Hooks count Conv2d and Linear MACs only. ResNet18 has 11,689,512 parameters in this configuration. These are actual CPU runs, not measured Jetson/Qualcomm/Renesas results.</p><h3>Fair selection for embedded perception</h3><p>Use a representative input shape and trained checkpoint, validate accuracy by scenario and object size, then profile capture, preprocessing, inference, postprocessing and copies. Inspect peak memory, allocator behavior and unsupported operators. Dynamic shapes and batch size can alter kernel selection. Quantization may shift both accuracy and speed. Report p50/p95 end-to-end latency, throughput under sustained load, power and thermal conditions. Five CPU samples are a bounded illustration, not a statistically strong device ranking.</p><h3>Interview comparison method</h3><p>Choose the constrained resource first: compute, bandwidth, capacity, latency or annotation budget. Explain the mechanism, estimate its cost, identify which backend operation could dominate, and propose a measurement that could disprove the prediction. Keep accuracy claims tied to a dataset and recipe. The native classifier table establishes shape, parameter count and a timed forward path; it does not establish useful classification accuracy from random weights.</p>",
    "deep": "<h3>Analogy: engines and road tests</h3><p>Comparing model parameter counts is like comparing engine sizes. It explains one design dimension, not journey time or fuel use under every route. The analogy is limited because software kernels, fusion, layouts and accelerators can change the ranking without changing the mathematical model.</p><h3>From LeNet to VGG</h3><p>LeNet established a small convolution/pooling classifier pattern for compact images. AlexNet scaled convolutional learning with ReLU-based training and a much larger classifier. VGG uses stacks of small 3×3 convolutions: stacked nonlinear transforms grow receptive fields while keeping a regular design, but large fully connected layers can dominate parameters. These historical ideas explain architecture choices; a different input resolution or training recipe changes the comparison.</p><h3>Inception and residual learning</h3><p>Inception mixes parallel transformations with different receptive fields, using projections to control expensive channel dimensions. ResNet uses additive shortcuts; projections handle changing channel or spatial dimensions. The identity path changes optimization but can still be canceled by the learned branch. A block count is not directly comparable across families. GoogLeNet auxiliary heads affect training and parameter count; the measured fixture explicitly disables auxiliary logits and uses evaluation mode.</p><h3>Dense reuse and mobile blocks</h3><p>DenseNet concatenates earlier features so later layers can reuse them; growth rate controls new channels while concatenation and retained activations cost memory. MobileNetV2 uses expansion, depthwise spatial filtering and a linear bottleneck, with residuals only when interfaces permit. ShuffleNetV2 splits and exchanges channel information while considering memory access and practical execution. A depthwise layer dramatically reduces arithmetic but can still be limited by data movement or inefficient small kernels.</p><h3>Scaling and modern convolution</h3><p>EfficientNet balances depth, width and resolution through a constrained scaling recipe, with mobile inverted bottlenecks and channel attention. ConvNeXt revisits convolutional design with choices influenced by modern training and transformer-era comparisons. Do not attribute all accuracy gains to the block diagram: augmentation, optimizer, schedule, regularization and data can be decisive. Detector and segmentation backbones add feature taps and task heads; classification timings are not whole-perception timings.</p><h3>An independently calculable MAC example</h3><p>A dense 3×3 convolution from 32 to 64 channels over 32×32 outputs costs HWCoutCinK²=18,874,368 multiply-accumulates. Depthwise 3×3 plus pointwise 1×1 costs HWCinK²+HWCinCout=2,392,064, about 7.89× less under these assumptions. This excludes bias, normalization, activations, padding work, launches and memory movement. Some reports call a MAC two FLOPs; declare the convention before comparing figures.</p><h3>What the native measurements actually run</h3><p>The explorer records complete torchvision AlexNet, VGG11, GoogLeNet, ResNet18, DenseNet121, MobileNetV2, ShuffleNetV2 x0.5, EfficientNet-B0 and ConvNeXt-Tiny. Every network uses random weights, batch one, RGB 64×64, CPU float32, eval mode and one thread. Two warmups precede five timed forward passes; the median and individual samples are retained. Hooks count Conv2d and Linear MACs only. ResNet18 has 11,689,512 parameters in this configuration. These are actual CPU runs, not measured Jetson/Qualcomm/Renesas results.</p><h3>Fair selection for embedded perception</h3><p>Use a representative input shape and trained checkpoint, validate accuracy by scenario and object size, then profile capture, preprocessing, inference, postprocessing and copies. Inspect peak memory, allocator behavior and unsupported operators. Dynamic shapes and batch size can alter kernel selection. Quantization may shift both accuracy and speed. Report p50/p95 end-to-end latency, throughput under sustained load, power and thermal conditions. Five CPU samples are a bounded illustration, not a statistically strong device ranking.</p><h3>Interview comparison method</h3><p>Choose the constrained resource first: compute, bandwidth, capacity, latency or annotation budget. Explain the mechanism, estimate its cost, identify which backend operation could dominate, and propose a measurement that could disprove the prediction. Keep accuracy claims tied to a dataset and recipe. The native classifier table establishes shape, parameter count and a timed forward path; it does not establish useful classification accuracy from random weights.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch/torchvision CPU region extraction, dense heads, classifiers, attention and recurrent state. <a href=\"native/ai-models/README.md\">Native lab instructions</a> · <a href=\"native/ai-models/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Calculate dense versus depthwise-separable MACs for 32×32, Cin=32, Cout=64, kernel=3. Why might the lower-MAC model still be slower?</p><details><summary>Worked answer</summary><p>Dense: 18,874,368. Separable: 2,392,064. Runtime can be dominated by memory traffic, launches, layout conversions or weak kernel support; MAC ratio is not latency ratio.</p></details>",
    "prerequisites": [
      "cnn-families"
    ],
    "cards": [
      [
        "What must accompany a timing?",
        "Device, versions, shape, dtype, batch, mode, warmups, samples and included pipeline stages."
      ],
      [
        "Does a random-weight classifier benchmark show accuracy?",
        "No. It measures a forward execution path only."
      ],
      [
        "Calculate dense versus depthwise-separable MACs for 32×32, Cin=32, Cout=64, kernel=3. Why might the lower-MAC model still be slower?",
        "Dense: 18,874,368. Separable: 2,392,064. Runtime can be dominated by memory traffic, launches, layout conversions or weak kernel support; MAC ratio is not latency ratio."
      ]
    ],
    "quiz": {
      "q": "Which conclusion follows from lower MACs alone?",
      "options": [
        "Less arithmetic under the stated counting convention",
        "Guaranteed lower latency",
        "Guaranteed higher accuracy"
      ],
      "answer": 0,
      "why": "Kernel and memory costs must be measured separately."
    },
    "sources": [
      [
        "Torchvision models",
        "https://docs.pytorch.org/vision/0.24/models.html"
      ],
      [
        "MobileNetV2",
        "https://arxiv.org/abs/1801.04381"
      ],
      [
        "ShuffleNetV2",
        "https://arxiv.org/abs/1807.11164"
      ],
      [
        "ConvNeXt",
        "https://arxiv.org/abs/2201.03545"
      ]
    ],
    "scenarios": [
      {
        "id": "cnn-family-contracts-trace",
        "title": "Follow the checked calculation",
        "file": "cnn_family_contracts.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){long long h=32,w=32,ci=32,co=64,k=3;auto dense=h*w*ci*co*k*k,sep=h*w*(ci*k*k+ci*co);std::cout<<\"dense_MAC \"<<dense<<\"\\nseparable_MAC \"<<sep<<'\\n'<<std::fixed<<std::setprecision(6)<<\"ratio \"<<double(dense)/sep<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "dense_MAC 18874368\nseparable_MAC 2392064\nratio 7.890411\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "Batch one; 32×32 output grid."
          },
          {
            "label": "Dense",
            "detail": "Every output channel sees every input channel."
          },
          {
            "label": "Separate",
            "detail": "Depthwise spatial filter then channel mixing."
          },
          {
            "label": "Measure",
            "detail": "MAC reduction is a hypothesis about speed."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "Batch one; 32×32 output grid."
              }
            ]
          },
          {
            "expression": "Dense",
            "objects": [
              {
                "name": "State",
                "detail": "Every output channel sees every input channel."
              }
            ]
          },
          {
            "expression": "Separate",
            "objects": [
              {
                "name": "State",
                "detail": "Depthwise spatial filter then channel mixing."
              }
            ]
          },
          {
            "expression": "Measure",
            "objects": [
              {
                "name": "State",
                "detail": "MAC reduction is a hypothesis about speed."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "attention-contracts",
    "number": "102",
    "path": 3,
    "subject": "ai",
    "topic": "AI-28",
    "title": "Attention is a weighted sum with strict axes and masks.",
    "subtitle": "Multi-head layouts, patch projection and local/shifted attention.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-28 attention-contracts Attention is a weighted sum with strict axes and masks. Multi-head layouts, patch projection and local/shifted attention.",
    "file": "attention_contracts.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::cout<<std::fixed<<std::setprecision(6);std::vector<double>v{1,2,3,4};for(int q=0;q<4;q++){double sum=0;for(int k=0;k<=q;k++)sum+=v[k];std::cout<<\"query \"<<q<<\" output \"<<sum/(q+1)<<'\\n';}std::cout<<\"global_pairs \"<<16*16<<\"\\nwindow_pairs \"<<4*4*4<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Attention computes softmax(QKᵀ/√d) V. Normalize over keys for each query and head. Track masks, positions, head layout and dropout explicitly. Global attention has quadratic token-pair work; fixed-window attention has linear total pair work in token count.</p>",
    "understand": "<h3>Analogy: asking several specialists</h3><p>A query asks which stored keys are relevant; weights combine their values. Several heads can learn different questions. This analogy does not mean the system reasons like a person. A large attention weight is not automatically calibrated relevance or causal importance.</p><h3>Track every dimension</h3><p>The fixture has Q,K=[1,2,4,3] and V=[1,2,4,2]: batch, heads, tokens and per-head width. Scores are [1,2,4,4]. Divide by √3 and normalize the last axis, one distribution over keys for each query. The resulting weighted values have [1,2,4,2]. A separate six-dimensional, two-head MultiheadAttention module is decomposed into Q/K/V projection, reshape/transpose, attention, head concatenation and output projection and compared against the real API.</p><h3>Masks are API contracts</h3><p>In tested scaled_dot_product_attention, boolean True allows participation. In MultiheadAttention, boolean True blocks a location. A lower-triangle allowed mask includes current and past tokens; upper entries are zero after normalization. Changing only the final value token must not affect earlier causal outputs. This is a stronger test than inspecting shape. Additive masks commonly use negative infinity for blocked scores, but dtype and backend conventions still matter.</p><h3>All-masked rows and dropout</h3><p>Softmax of an entirely negative-infinity row is undefined and produces NaN in the naive fixture. The tested PyTorch SDPA CPU path returns a zero vector for an all-blocked row. Do not assume all APIs/backends do. Define and test an empty-key policy. Functional SDPA dropout must be explicitly set appropriately, including zero for inference; module evaluation does not automatically alter every functional argument. Residual and normalization placement also change the function and optimization behavior.</p><h3>Patch embedding and positions</h3><p>A stride-two 2×2 convolution projects RGB patches into six channels. For a 4×6 image it produces six tokens, checked against unfold followed by a linear projection. Patch boundaries and padding determine which pixels contribute. Without position information, global self-attention is permutation equivariant: rearranging input tokens rearranges outputs correspondingly. Positional embeddings, relative biases or rotary schemes inject different coordinate assumptions; interpolating learned positions for a new image grid requires its own policy.</p><h3>Multi-head and transformer blocks</h3><p>Heads use separate learned projections and per-head attention, then concatenate and mix outputs. A standard block also contains a feed-forward MLP, residual paths and normalization. Pre-norm computes a transformation of normalized input before adding to the residual; post-norm normalizes after the addition. Equal parameter counts do not make the equations interchangeable. ViT-style classification can pool tokens or use a designated token; dense vision requires keeping the spatial correspondence for downstream heads.</p><h3>Local and shifted windows</h3><p>On a 4×4 token grid, four disjoint 2×2 windows allow 4×4²=64 query-key pairs versus 16²=256 globally. With fixed window size M, total pair work scales as N×M², not N². The shifted fixture groups coordinates using floor((coordinate−1)/2) and prevents wraparound links; tokens 5 and 10 can interact while opposite corners 0 and 15 cannot. This is a bounded connectivity illustration, not a full padded Swin implementation. Alternating windows spreads information across layers.</p><h3>Practical failures and limits</h3><p>Test key-axis sums, all-blocked rows, causal future invariance, head reshaping and patch projection. A transposed tensor may require contiguous storage before a view. Fused attention can reduce memory traffic without changing the intended operation, while numerical tolerances depend on precision and kernels. Inspect token count before choosing global attention for high-resolution images. The recorded native maps establish these tiny arithmetic contracts, not a trained transformer’s accuracy or target latency.</p>",
    "deep": "<h3>Analogy: asking several specialists</h3><p>A query asks which stored keys are relevant; weights combine their values. Several heads can learn different questions. This analogy does not mean the system reasons like a person. A large attention weight is not automatically calibrated relevance or causal importance.</p><h3>Track every dimension</h3><p>The fixture has Q,K=[1,2,4,3] and V=[1,2,4,2]: batch, heads, tokens and per-head width. Scores are [1,2,4,4]. Divide by √3 and normalize the last axis, one distribution over keys for each query. The resulting weighted values have [1,2,4,2]. A separate six-dimensional, two-head MultiheadAttention module is decomposed into Q/K/V projection, reshape/transpose, attention, head concatenation and output projection and compared against the real API.</p><h3>Masks are API contracts</h3><p>In tested scaled_dot_product_attention, boolean True allows participation. In MultiheadAttention, boolean True blocks a location. A lower-triangle allowed mask includes current and past tokens; upper entries are zero after normalization. Changing only the final value token must not affect earlier causal outputs. This is a stronger test than inspecting shape. Additive masks commonly use negative infinity for blocked scores, but dtype and backend conventions still matter.</p><h3>All-masked rows and dropout</h3><p>Softmax of an entirely negative-infinity row is undefined and produces NaN in the naive fixture. The tested PyTorch SDPA CPU path returns a zero vector for an all-blocked row. Do not assume all APIs/backends do. Define and test an empty-key policy. Functional SDPA dropout must be explicitly set appropriately, including zero for inference; module evaluation does not automatically alter every functional argument. Residual and normalization placement also change the function and optimization behavior.</p><h3>Patch embedding and positions</h3><p>A stride-two 2×2 convolution projects RGB patches into six channels. For a 4×6 image it produces six tokens, checked against unfold followed by a linear projection. Patch boundaries and padding determine which pixels contribute. Without position information, global self-attention is permutation equivariant: rearranging input tokens rearranges outputs correspondingly. Positional embeddings, relative biases or rotary schemes inject different coordinate assumptions; interpolating learned positions for a new image grid requires its own policy.</p><h3>Multi-head and transformer blocks</h3><p>Heads use separate learned projections and per-head attention, then concatenate and mix outputs. A standard block also contains a feed-forward MLP, residual paths and normalization. Pre-norm computes a transformation of normalized input before adding to the residual; post-norm normalizes after the addition. Equal parameter counts do not make the equations interchangeable. ViT-style classification can pool tokens or use a designated token; dense vision requires keeping the spatial correspondence for downstream heads.</p><h3>Local and shifted windows</h3><p>On a 4×4 token grid, four disjoint 2×2 windows allow 4×4²=64 query-key pairs versus 16²=256 globally. With fixed window size M, total pair work scales as N×M², not N². The shifted fixture groups coordinates using floor((coordinate−1)/2) and prevents wraparound links; tokens 5 and 10 can interact while opposite corners 0 and 15 cannot. This is a bounded connectivity illustration, not a full padded Swin implementation. Alternating windows spreads information across layers.</p><h3>Practical failures and limits</h3><p>Test key-axis sums, all-blocked rows, causal future invariance, head reshaping and patch projection. A transposed tensor may require contiguous storage before a view. Fused attention can reduce memory traffic without changing the intended operation, while numerical tolerances depend on precision and kernels. Inspect token count before choosing global attention for high-resolution images. The recorded native maps establish these tiny arithmetic contracts, not a trained transformer’s accuracy or target latency.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch/torchvision CPU region extraction, dense heads, classifiers, attention and recurrent state. <a href=\"native/ai-models/README.md\">Native lab instructions</a> · <a href=\"native/ai-models/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>With zero logits and causal values [1,2,3,4], predict each output. How many allowed pairs exist for four 2×2 windows?</p><details><summary>Worked answer</summary><p>Each row averages only its allowed prefix: [1,1.5,2,2.5]. Four windows each contain four tokens, so there are 4×16=64 pairs.</p></details>",
    "prerequisites": [
      "vision-attention"
    ],
    "cards": [
      [
        "What does the softmax axis represent?",
        "Keys for one query and one head."
      ],
      [
        "Does True mean the same in both APIs?",
        "No: tested SDPA allows True, whereas MultiheadAttention blocks True."
      ],
      [
        "With zero logits and causal values [1,2,3,4], predict each output. How many allowed pairs exist for four 2×2 windows?",
        "Each row averages only its allowed prefix: [1,1.5,2,2.5]. Four windows each contain four tokens, so there are 4×16=64 pairs."
      ]
    ],
    "quiz": {
      "q": "Which property detects causal leakage?",
      "options": [
        "Changing a future value leaves earlier outputs unchanged",
        "Only checking output shape",
        "Only checking parameter count"
      ],
      "answer": 0,
      "why": "Causality is a dependency contract."
    },
    "sources": [
      [
        "SDPA",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.functional.scaled_dot_product_attention.html"
      ],
      [
        "MultiheadAttention",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.MultiheadAttention.html"
      ],
      [
        "ViT",
        "https://arxiv.org/abs/2010.11929"
      ],
      [
        "Swin",
        "https://arxiv.org/abs/2103.14030"
      ]
    ],
    "scenarios": [
      {
        "id": "attention-contracts-trace",
        "title": "Follow the checked calculation",
        "file": "attention_contracts.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::cout<<std::fixed<<std::setprecision(6);std::vector<double>v{1,2,3,4};for(int q=0;q<4;q++){double sum=0;for(int k=0;k<=q;k++)sum+=v[k];std::cout<<\"query \"<<q<<\" output \"<<sum/(q+1)<<'\\n';}std::cout<<\"global_pairs \"<<16*16<<\"\\nwindow_pairs \"<<4*4*4<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "query 0 output 1.000000\nquery 1 output 1.500000\nquery 2 output 2.000000\nquery 3 output 2.500000\nglobal_pairs 256\nwindow_pairs 64\n",
        "steps": [
          {
            "label": "Mask",
            "detail": "Query q sees keys 0 through q."
          },
          {
            "label": "Normalize",
            "detail": "Zero logits produce uniform allowed weights."
          },
          {
            "label": "Combine",
            "detail": "Average the allowed values."
          },
          {
            "label": "Count",
            "detail": "Compare all-token and fixed-window pairs."
          }
        ],
        "frames": [
          {
            "expression": "Mask",
            "objects": [
              {
                "name": "State",
                "detail": "Query q sees keys 0 through q."
              }
            ]
          },
          {
            "expression": "Normalize",
            "objects": [
              {
                "name": "State",
                "detail": "Zero logits produce uniform allowed weights."
              }
            ]
          },
          {
            "expression": "Combine",
            "objects": [
              {
                "name": "State",
                "detail": "Average the allowed values."
              }
            ]
          },
          {
            "expression": "Count",
            "objects": [
              {
                "name": "State",
                "detail": "Compare all-token and fixed-window pairs."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "sequence-state",
    "number": "103",
    "path": 3,
    "subject": "ai",
    "topic": "AI-29",
    "title": "A sequence model includes its state and clock.",
    "subtitle": "Cell equations, chunk replay, causal convolution and timestamp gaps.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-29 sequence-state A sequence model includes its state and clock. Cell equations, chunk replay, causal convolution and timestamp gaps.",
    "file": "sequence_state.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::cout<<std::fixed<<std::setprecision(6);double t[]{0,.1,.2,1.2,1.3},x[]{0,1,1,0,1},state=0;for(int i=0;i<5;i++){bool reset=i==0||t[i]-t[i-1]>.5;if(reset)state=x[i];else{double a=1-std::exp(-(t[i]-t[i-1])/.2);state=(1-a)*state+a*x[i];}std::cout<<t[i]<<' '<<state<<' '<<reset<<'\\n';}std::cout<<\"causal\";for(int t2=0;t2<8;t2++){int sum=0;for(int j=0;j<3;j++){int at=t2-4+2*j;if(at>=0)sum+=at*(j+1);}std::cout<<' '<<sum;}std::cout<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Carry state across chunks only for the same sequence. Reset at declared boundaries and handle timestamp gaps. Causal training splits and inference dependencies must agree. Frame counts are not durations when sampling is irregular.</p>",
    "understand": "<h3>Analogy: a notebook with timestamps</h3><p>A recurrent state is a compressed notebook of earlier observations. Passing the notebook across chunks preserves context; replacing it loses history. The analogy has limits: the state is learned numerical memory, not a complete log, and carrying it between different people or cameras can contaminate predictions.</p><h3>RNN and vanishing gradients</h3><p>A simple RNN updates h=tanh(Wx+Uh_previous+b). Repeated Jacobian products can shrink or grow gradients, depending on activations and weights. Truncated backpropagation detaches carried states at chosen training boundaries to control graph length; detaching is different from resetting values. Clip gradients when appropriate and inspect finite values, but clipping alone does not repair sequence leakage or an incorrect state layout.</p><h3>LSTM gates and cell state</h3><p>An LSTM computes input, forget and output sigmoid gates plus a candidate tanh state. It updates c=f*c_previous+i*g, then h=o*tanh(c). The cell path can preserve information when gates permit; it does not guarantee indefinite memory. The fixture independently evaluates the gate equations using the framework weights and compares the complete five-step output. Hidden state and cell state must both be carried for chunk parity.</p><h3>GRU formula details matter</h3><p>The tested PyTorch GRU uses r=sigmoid(Wir*x+bir+Whr*h+bhr), z=sigmoid(Wiz*x+biz+Whz*h+bhz), n=tanh(Win*x+bin+r*(Whn*h+bhn)), then h=(1−z)*n+z*h_previous. Applying reset before the recurrent matrix multiplication is generally different. Gate order, bias placement and update convention must match when porting weights. Our independent equation replay verifies the tested implementation rather than treating all GRU descriptions as interchangeable.</p><h3>Chunking and stream identity</h3><p>For RNN, LSTM and GRU, the native lab compares a full five-step sequence with a three-step chunk followed by two steps carrying the returned state. Outputs agree. Resetting before the second chunk changes them. Keep a separate state per stream identity and reset on identity changes, intentional new sequences or declared discontinuities. Bidirectional models use future context and are not interchangeable with causal streaming deployment.</p><h3>Causal temporal convolution</h3><p>A three-tap kernel at dilation two requires four zeros of left padding for a same-length causal output. The fixture uses taps [1,2,3] in the framework’s correlation order and compares against an explicit indexed loop. Modifying inputs at time five and later cannot alter earlier outputs. Symmetric same padding would leak future context. Temporal attention similarly needs an appropriate mask and state/cache policy; a history limit changes the effective model.</p><h3>Timestamp-aware smoothing</h3><p>For elapsed time Δt and time constant τ, alpha=1−exp(−Δt/τ) and s_new=(1−alpha)*s_old+alpha*x. With τ=.2 seconds, a .1-second update from 0 toward 1 gives .393469. The teaching rule resets after gaps greater than .5 seconds, so a gap from .2 to 1.2 seconds initializes state from the new sample. Those constants are not validated DMS alarm thresholds. Reject or explicitly handle nonmonotonic timestamps and missing samples in a production implementation.</p><h3>Hysteresis, leakage and evaluation</h3><p>Separate enter and exit thresholds reduce rapid toggling; minimum-duration rules must use elapsed time and account for missing observations. Excessive smoothing can delay a safety-relevant transition. Split video data by person, recording or time boundary before extracting overlapping windows, otherwise neighboring frames can leak across train and test. Report event-level false alarms, missed events, detection delay and behavior after resets. Random frame accuracy alone hides temporal failures.</p><h3>Interview repair sequence</h3><p>State whether the model is causal, define sequence boundaries, specify h/c shapes, then trace preprocessing timestamps and state ownership. Compare whole-sequence and chunked inference before optimizing. Use recorded and synthetic gap/reset cases, then evaluate representative labeled sequences. These native cells and EMA fixtures verify arithmetic and state contracts; they do not certify a DMS decision policy or real-world alert timing.</p>",
    "deep": "<h3>Analogy: a notebook with timestamps</h3><p>A recurrent state is a compressed notebook of earlier observations. Passing the notebook across chunks preserves context; replacing it loses history. The analogy has limits: the state is learned numerical memory, not a complete log, and carrying it between different people or cameras can contaminate predictions.</p><h3>RNN and vanishing gradients</h3><p>A simple RNN updates h=tanh(Wx+Uh_previous+b). Repeated Jacobian products can shrink or grow gradients, depending on activations and weights. Truncated backpropagation detaches carried states at chosen training boundaries to control graph length; detaching is different from resetting values. Clip gradients when appropriate and inspect finite values, but clipping alone does not repair sequence leakage or an incorrect state layout.</p><h3>LSTM gates and cell state</h3><p>An LSTM computes input, forget and output sigmoid gates plus a candidate tanh state. It updates c=f*c_previous+i*g, then h=o*tanh(c). The cell path can preserve information when gates permit; it does not guarantee indefinite memory. The fixture independently evaluates the gate equations using the framework weights and compares the complete five-step output. Hidden state and cell state must both be carried for chunk parity.</p><h3>GRU formula details matter</h3><p>The tested PyTorch GRU uses r=sigmoid(Wir*x+bir+Whr*h+bhr), z=sigmoid(Wiz*x+biz+Whz*h+bhz), n=tanh(Win*x+bin+r*(Whn*h+bhn)), then h=(1−z)*n+z*h_previous. Applying reset before the recurrent matrix multiplication is generally different. Gate order, bias placement and update convention must match when porting weights. Our independent equation replay verifies the tested implementation rather than treating all GRU descriptions as interchangeable.</p><h3>Chunking and stream identity</h3><p>For RNN, LSTM and GRU, the native lab compares a full five-step sequence with a three-step chunk followed by two steps carrying the returned state. Outputs agree. Resetting before the second chunk changes them. Keep a separate state per stream identity and reset on identity changes, intentional new sequences or declared discontinuities. Bidirectional models use future context and are not interchangeable with causal streaming deployment.</p><h3>Causal temporal convolution</h3><p>A three-tap kernel at dilation two requires four zeros of left padding for a same-length causal output. The fixture uses taps [1,2,3] in the framework’s correlation order and compares against an explicit indexed loop. Modifying inputs at time five and later cannot alter earlier outputs. Symmetric same padding would leak future context. Temporal attention similarly needs an appropriate mask and state/cache policy; a history limit changes the effective model.</p><h3>Timestamp-aware smoothing</h3><p>For elapsed time Δt and time constant τ, alpha=1−exp(−Δt/τ) and s_new=(1−alpha)*s_old+alpha*x. With τ=.2 seconds, a .1-second update from 0 toward 1 gives .393469. The teaching rule resets after gaps greater than .5 seconds, so a gap from .2 to 1.2 seconds initializes state from the new sample. Those constants are not validated DMS alarm thresholds. Reject or explicitly handle nonmonotonic timestamps and missing samples in a production implementation.</p><h3>Hysteresis, leakage and evaluation</h3><p>Separate enter and exit thresholds reduce rapid toggling; minimum-duration rules must use elapsed time and account for missing observations. Excessive smoothing can delay a safety-relevant transition. Split video data by person, recording or time boundary before extracting overlapping windows, otherwise neighboring frames can leak across train and test. Report event-level false alarms, missed events, detection delay and behavior after resets. Random frame accuracy alone hides temporal failures.</p><h3>Interview repair sequence</h3><p>State whether the model is causal, define sequence boundaries, specify h/c shapes, then trace preprocessing timestamps and state ownership. Compare whole-sequence and chunked inference before optimizing. Use recorded and synthetic gap/reset cases, then evaluate representative labeled sequences. These native cells and EMA fixtures verify arithmetic and state contracts; they do not certify a DMS decision policy or real-world alert timing.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch/torchvision CPU region extraction, dense heads, classifiers, attention and recurrent state. <a href=\"native/ai-models/README.md\">Native lab instructions</a> · <a href=\"native/ai-models/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Compute the .1-second EMA update for tau=.2 from state 0 toward 1. What must LSTM carry across a chunk boundary?</p><details><summary>Worked answer</summary><p>The new state is 1−exp(−.5)=.393469. LSTM carries both hidden and cell states for the same sequence; resetting changes the computation.</p></details>",
    "prerequisites": [
      "temporal-smoothing"
    ],
    "cards": [
      [
        "Detach versus reset?",
        "Detach preserves values but stops gradient history; reset changes values."
      ],
      [
        "Why avoid random overlapping video splits?",
        "Nearly identical neighboring frames can leak between training and test."
      ],
      [
        "Compute the .1-second EMA update for tau=.2 from state 0 toward 1. What must LSTM carry across a chunk boundary?",
        "The new state is 1−exp(−.5)=.393469. LSTM carries both hidden and cell states for the same sequence; resetting changes the computation."
      ]
    ],
    "quiz": {
      "q": "Which chunk test establishes state continuity?",
      "options": [
        "Full sequence equals chunks with carried state",
        "Every chunk has the same shape",
        "Resetting all chunks to zero"
      ],
      "answer": 0,
      "why": "Output parity tests the actual state handoff."
    },
    "sources": [
      [
        "GRU",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.GRU.html"
      ],
      [
        "LSTM",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.LSTM.html"
      ],
      [
        "RNN",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.RNN.html"
      ],
      [
        "Temporal convolution",
        "https://arxiv.org/abs/1803.01271"
      ]
    ],
    "scenarios": [
      {
        "id": "sequence-state-trace",
        "title": "Follow the checked calculation",
        "file": "sequence_state.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::cout<<std::fixed<<std::setprecision(6);double t[]{0,.1,.2,1.2,1.3},x[]{0,1,1,0,1},state=0;for(int i=0;i<5;i++){bool reset=i==0||t[i]-t[i-1]>.5;if(reset)state=x[i];else{double a=1-std::exp(-(t[i]-t[i-1])/.2);state=(1-a)*state+a*x[i];}std::cout<<t[i]<<' '<<state<<' '<<reset<<'\\n';}std::cout<<\"causal\";for(int t2=0;t2<8;t2++){int sum=0;for(int j=0;j<3;j++){int at=t2-4+2*j;if(at>=0)sum+=at*(j+1);}std::cout<<' '<<sum;}std::cout<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "0.000000 0.000000 1\n0.100000 0.393469 0\n0.200000 0.632121 0\n1.200000 0.000000 1\n1.300000 0.393469 0\ncausal 0 3 6 11 16 22 28 34\n",
        "steps": [
          {
            "label": "Measure",
            "detail": "Compute actual elapsed time."
          },
          {
            "label": "Reset",
            "detail": "Apply the declared discontinuity policy."
          },
          {
            "label": "Update",
            "detail": "Convert time constant to a sample-specific alpha."
          },
          {
            "label": "Replay",
            "detail": "Compare carried chunks against full sequences."
          }
        ],
        "frames": [
          {
            "expression": "Measure",
            "objects": [
              {
                "name": "State",
                "detail": "Compute actual elapsed time."
              }
            ]
          },
          {
            "expression": "Reset",
            "objects": [
              {
                "name": "State",
                "detail": "Apply the declared discontinuity policy."
              }
            ]
          },
          {
            "expression": "Update",
            "objects": [
              {
                "name": "State",
                "detail": "Convert time constant to a sample-specific alpha."
              }
            ]
          },
          {
            "expression": "Replay",
            "objects": [
              {
                "name": "State",
                "detail": "Compare carried chunks against full sequences."
              }
            ]
          }
        ]
      }
    ]
  }
]);
