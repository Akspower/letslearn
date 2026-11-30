window.STUDIO_DATA.lessons.push(...[
  {
    "id": "checkpoint-replay",
    "number": "99",
    "path": 3,
    "subject": "ai",
    "topic": "AI-30",
    "title": "Resume the process, not just the weights.",
    "subtitle": "Actual mixed-precision training, state recovery and interrupted-run parity.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-30 checkpoint-replay Resume the process, not just the weights. Actual mixed-precision training, state recovery and interrupted-run parity.",
    "file": "checkpoint_replay.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct State{double w=0,v=0;int step=0;};\nvoid update(State& s){s.v=.9*s.v+(s.w-2);s.w-=.1*s.v;s.step++;}\nint main(){State full;for(int i=0;i<8;i++)update(full);State saved;for(int i=0;i<4;i++)update(saved);State good=saved,bad=saved;bad.v=0;for(int i=0;i<4;i++){update(good);update(bad);}std::cout<<std::fixed<<std::setprecision(6)<<\"full \"<<full.w<<\"\\nresumed \"<<good.w<<\"\\nmissing_momentum \"<<bad.w<<\"\\nweighted \"<<(.5*2+2*3)/5<<\"\\nworker_mean \"<<(.5+2)/2<<'\\n';return std::abs(full.w-good.w)>1e-12;}\n",
    "quick": "<h3>Recall in one minute</h3><p>A checkpoint is the state of a computation. Save model, optimizer, scheduler, scaler, RNG, data order and cursor at a declared boundary. Compare the resumed trajectory against an uninterrupted run before claiming replay.</p>",
    "understand": "<h3>Analogy: a paused assembly line</h3><p>Saving the product without conveyor position, tool settings and partially completed work does not recreate the next operation. Model weights are the product; optimizer moments, data order and random state influence the next update. Unlike a physical line, exact floating-point replay also depends on software versions, device and kernel choices.</p><h3>One successful update in order</h3><p>Set training mode, clear gradients at the start of an accumulation window, run forward and loss, scale/backpropagate, unscale, inspect or clip gradients, step the optimizer, update the scaler, and advance the schedule under a declared policy. Validation uses evaluation mode and no-grad/inference mode for different reasons: evaluation changes dropout/normalization behavior, while no-grad changes graph recording. Accidentally validating in training mode can consume RNG and update running statistics.</p><h3>What the native replay really saves</h3><p>A two-layer classifier with dropout trains on twenty fixed synthetic RGB-like feature vectors. AdamW, StepLR, CPU bfloat16 autocast and CPU GradScaler run for four updates, then a real torch.save/torch.load round trip captures model parameters/buffers, optimizer, scheduler, scaler, torch RNG, sampler generator state, permutation, cursor and update count. Four additional uninterrupted updates are compared with four resumed updates after constructing fresh objects. Every final parameter, loss, sampler position and scaler state agrees in this fixed environment.</p><h3>A deliberate incomplete checkpoint</h3><p>The second replay restores weights and RNG but leaves AdamW moments fresh. Its trajectory differs. This is expected, not a serialization defect: AdamW uses previous first and second moments plus the step counter. A weights-only restart can be intentional fine-tuning, but it is a different experiment. Record checkpoint schema, model configuration, preprocessing, dataset revision, precision and version metadata. Save to a temporary file then atomically replace a known-good checkpoint in a production workflow.</p><h3>Accumulation with unequal microbatches</h3><p>To reproduce a five-sample mean loss using batches of sizes two and three, backpropagate each summed loss divided by five. Averaging the two microbatch means equally overweights the smaller batch. The native linear-model gradients agree under correct weighting. Dropout and BatchNorm can prevent exact equivalence to a physical large batch, so distinguish a mathematical normalization check from whole-model equivalence. When saving mid-window, pending gradients and position within the window are also state; our checkpoint is at an optimizer boundary.</p><h3>Mixed precision and skipped steps</h3><p>Autocast selects precision for eligible operations; a gradient scaler adjusts the loss to manage finite-range issues. Bfloat16 has a wider exponent range than FP16 and often does not need scaling, but the CPU scaler is used here to exercise its state contract. An explicit infinite-gradient fixture confirms that the optimizer update is skipped and scale is reduced. Unscale before clipping, and keep the same scale through an accumulation window. A scheduler tied to successful optimizer updates must not silently advance on a skipped update.</p><h3>Freezing parameters versus behavior</h3><p>Setting requires_grad=False prevents parameter gradients but does not stop BatchNorm running-statistic updates in training mode. The native example confirms this and then confirms that eval mode preserves those buffers. Fine-tuning must define which layers, buffers and optimizer parameter groups change. Rebuild or audit optimizer groups when changing trainable parameters. Never infer that no parameter gradient means no mutable model state.</p><h3>Distributed arithmetic and limits</h3><p>Data-parallel workers aggregate gradients, but worker-mean averaging equals a sample mean only under appropriate sample counts and loss reductions. Two workers with means .5 and 2 over two and three samples have global mean 1.4; averaging worker means gives 1.25. This is an arithmetic exercise, not a distributed-process test. Real DDP additionally needs data sharding, collective ordering, per-rank RNG, sampler epoch/state and synchronized failure handling. Changing world size, device, kernels or worker behavior can change replay.</p><h3>Debug the first divergent update</h3><p>Compare data IDs, preprocessing, model mode, RNG, learning rate, loss, unscaled gradient norms and optimizer state at the first mismatch. A final accuracy difference alone cannot locate the error. Checkpoint loading should validate keys and shapes; do not load untrusted pickle payloads indiscriminately. These synthetic tests establish a reproducible training contract, not convergence or production checkpoint durability under power loss.</p>",
    "deep": "<h3>Analogy: a paused assembly line</h3><p>Saving the product without conveyor position, tool settings and partially completed work does not recreate the next operation. Model weights are the product; optimizer moments, data order and random state influence the next update. Unlike a physical line, exact floating-point replay also depends on software versions, device and kernel choices.</p><h3>One successful update in order</h3><p>Set training mode, clear gradients at the start of an accumulation window, run forward and loss, scale/backpropagate, unscale, inspect or clip gradients, step the optimizer, update the scaler, and advance the schedule under a declared policy. Validation uses evaluation mode and no-grad/inference mode for different reasons: evaluation changes dropout/normalization behavior, while no-grad changes graph recording. Accidentally validating in training mode can consume RNG and update running statistics.</p><h3>What the native replay really saves</h3><p>A two-layer classifier with dropout trains on twenty fixed synthetic RGB-like feature vectors. AdamW, StepLR, CPU bfloat16 autocast and CPU GradScaler run for four updates, then a real torch.save/torch.load round trip captures model parameters/buffers, optimizer, scheduler, scaler, torch RNG, sampler generator state, permutation, cursor and update count. Four additional uninterrupted updates are compared with four resumed updates after constructing fresh objects. Every final parameter, loss, sampler position and scaler state agrees in this fixed environment.</p><h3>A deliberate incomplete checkpoint</h3><p>The second replay restores weights and RNG but leaves AdamW moments fresh. Its trajectory differs. This is expected, not a serialization defect: AdamW uses previous first and second moments plus the step counter. A weights-only restart can be intentional fine-tuning, but it is a different experiment. Record checkpoint schema, model configuration, preprocessing, dataset revision, precision and version metadata. Save to a temporary file then atomically replace a known-good checkpoint in a production workflow.</p><h3>Accumulation with unequal microbatches</h3><p>To reproduce a five-sample mean loss using batches of sizes two and three, backpropagate each summed loss divided by five. Averaging the two microbatch means equally overweights the smaller batch. The native linear-model gradients agree under correct weighting. Dropout and BatchNorm can prevent exact equivalence to a physical large batch, so distinguish a mathematical normalization check from whole-model equivalence. When saving mid-window, pending gradients and position within the window are also state; our checkpoint is at an optimizer boundary.</p><h3>Mixed precision and skipped steps</h3><p>Autocast selects precision for eligible operations; a gradient scaler adjusts the loss to manage finite-range issues. Bfloat16 has a wider exponent range than FP16 and often does not need scaling, but the CPU scaler is used here to exercise its state contract. An explicit infinite-gradient fixture confirms that the optimizer update is skipped and scale is reduced. Unscale before clipping, and keep the same scale through an accumulation window. A scheduler tied to successful optimizer updates must not silently advance on a skipped update.</p><h3>Freezing parameters versus behavior</h3><p>Setting requires_grad=False prevents parameter gradients but does not stop BatchNorm running-statistic updates in training mode. The native example confirms this and then confirms that eval mode preserves those buffers. Fine-tuning must define which layers, buffers and optimizer parameter groups change. Rebuild or audit optimizer groups when changing trainable parameters. Never infer that no parameter gradient means no mutable model state.</p><h3>Distributed arithmetic and limits</h3><p>Data-parallel workers aggregate gradients, but worker-mean averaging equals a sample mean only under appropriate sample counts and loss reductions. Two workers with means .5 and 2 over two and three samples have global mean 1.4; averaging worker means gives 1.25. This is an arithmetic exercise, not a distributed-process test. Real DDP additionally needs data sharding, collective ordering, per-rank RNG, sampler epoch/state and synchronized failure handling. Changing world size, device, kernels or worker behavior can change replay.</p><h3>Debug the first divergent update</h3><p>Compare data IDs, preprocessing, model mode, RNG, learning rate, loss, unscaled gradient norms and optimizer state at the first mismatch. A final accuracy difference alone cannot locate the error. Checkpoint loading should validate keys and shapes; do not load untrusted pickle payloads indiscriminately. These synthetic tests establish a reproducible training contract, not convergence or production checkpoint durability under power loss.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU checkpoint replay, reference evaluation and small learned objectives. <a href=\"native/ai-training/README.md\">Native lab instructions</a> · <a href=\"native/ai-training/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Why does weights-only recovery diverge with AdamW? Compute the correctly weighted mean of worker means .5 and 2 for counts two and three.</p><details><summary>Worked answer</summary><p>Optimizer moments and step counters affect the next update. The weighted mean is (.5×2+2×3)/5=1.4; an unweighted worker mean is 1.25.</p></details>",
    "prerequisites": [
      "training-resume"
    ],
    "cards": [
      [
        "Which checkpoint boundary avoids pending-gradient state?",
        "Immediately after a completed optimizer update and declared scheduler/scaler updates."
      ],
      [
        "Does freezing parameters freeze BatchNorm?",
        "No. Running buffers still change in training mode."
      ],
      [
        "Why does weights-only recovery diverge with AdamW? Compute the correctly weighted mean of worker means .5 and 2 for counts two and three.",
        "Optimizer moments and step counters affect the next update. The weighted mean is (.5×2+2×3)/5=1.4; an unweighted worker mean is 1.25."
      ]
    ],
    "quiz": {
      "q": "Which comparison best verifies replay?",
      "options": [
        "The same subsequent losses and parameters from the same saved boundary",
        "Only the same parameter shapes",
        "Only a similar final accuracy"
      ],
      "answer": 0,
      "why": "A trajectory comparison checks the actual continuation state."
    },
    "sources": [
      [
        "General checkpoint",
        "https://docs.pytorch.org/tutorials/recipes/recipes/saving_and_loading_a_general_checkpoint.html"
      ],
      [
        "AMP examples",
        "https://docs.pytorch.org/docs/2.9/notes/amp_examples.html"
      ],
      [
        "Reproducibility",
        "https://docs.pytorch.org/docs/2.9/notes/randomness.html"
      ],
      [
        "DistributedDataParallel",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.parallel.DistributedDataParallel.html"
      ]
    ],
    "scenarios": [
      {
        "id": "checkpoint-replay-trace",
        "title": "Follow the checked calculation",
        "file": "checkpoint_replay.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct State{double w=0,v=0;int step=0;};\nvoid update(State& s){s.v=.9*s.v+(s.w-2);s.w-=.1*s.v;s.step++;}\nint main(){State full;for(int i=0;i<8;i++)update(full);State saved;for(int i=0;i<4;i++)update(saved);State good=saved,bad=saved;bad.v=0;for(int i=0;i<4;i++){update(good);update(bad);}std::cout<<std::fixed<<std::setprecision(6)<<\"full \"<<full.w<<\"\\nresumed \"<<good.w<<\"\\nmissing_momentum \"<<bad.w<<\"\\nweighted \"<<(.5*2+2*3)/5<<\"\\nworker_mean \"<<(.5+2)/2<<'\\n';return std::abs(full.w-good.w)>1e-12;}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "full 3.106447\nresumed 3.106447\nmissing_momentum 1.897124\nweighted 1.400000\nworker_mean 1.250000\n",
        "steps": [
          {
            "label": "Pause",
            "detail": "Save w, momentum and step at update four."
          },
          {
            "label": "Restore",
            "detail": "Resume all state versus omit momentum."
          },
          {
            "label": "Compare",
            "detail": "Continue to update eight."
          },
          {
            "label": "Normalize",
            "detail": "Use sample counts when averaging."
          }
        ],
        "frames": [
          {
            "expression": "Pause",
            "objects": [
              {
                "name": "State",
                "detail": "Save w, momentum and step at update four."
              }
            ]
          },
          {
            "expression": "Restore",
            "objects": [
              {
                "name": "State",
                "detail": "Resume all state versus omit momentum."
              }
            ]
          },
          {
            "expression": "Compare",
            "objects": [
              {
                "name": "State",
                "detail": "Continue to update eight."
              }
            ]
          },
          {
            "expression": "Normalize",
            "objects": [
              {
                "name": "State",
                "detail": "Use sample counts when averaging."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "reference-evaluation",
    "number": "100",
    "path": 3,
    "subject": "ai",
    "topic": "AI-31",
    "title": "A metric is an algorithm with policies.",
    "subtitle": "Reference COCO evaluation, calibration, grouped intervals and identity errors.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-31 reference-evaluation A metric is an algorithm with policies. Reference COCO evaluation, calibration, grouped intervals and identity errors.",
    "file": "reference_evaluation.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){double ap=0;for(int i=0;i<=100;i++)ap+=(i<=50?1.:2./3);ap/=101;double p[]{.1,.4,.35,.8};int y[]{0,0,1,1};double brier=0;for(int i=0;i<4;i++)brier+=(p[i]-y[i])*(p[i]-y[i])/4;double ece=.75*std::abs((.1+.4+.35)/3-1./3)+.25*std::abs(.8-1);std::cout<<std::fixed<<std::setprecision(6)<<\"AP101 \"<<ap<<\"\\nBrier \"<<brier<<\"\\nECE_two_bins \"<<ece<<\"\\nIDF1 \"<<4./6<<\"\\nMOTA \"<<1.-1./3<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Declare matching, interpolation, empty-class policy, operating threshold and resampling unit. Ranking, calibration and temporal identity are distinct properties. Evaluate the complete pipeline on held-out data.</p>",
    "understand": "<h3>Analogy: a score needs examination rules</h3><p>The same answers can receive different scores under different marking rules. Likewise a number called AP is incomplete without an evaluator and settings. Unlike an exam, perception observations may be correlated across frames and conditions, so sample count alone does not determine statistical confidence.</p><h3>Matching precedes counting</h3><p>Detection matching must stay within image and class, respect ignore/crowd rules and follow the selected evaluator. Greedily selecting a previously matched target can be wrong if another eligible target remains. Duplicate predictions normally add false positives. Our synthetic COCO fixture has two ground-truth cars in separate images and ranked detections TP, duplicate FP, TP. Boxes have perfect coordinates so IoU-threshold averaging does not alter this fixture. A second category has no ground truth and follows COCO’s absent-category policy.</p><h3>Why AP values differ</h3><p>The precision envelope is 1 through recall .5 and 2/3 above it. COCO samples 101 recall values from 0 to 1: 51 samples get 1 and 50 get 2/3, yielding (51+50×2/3)/101=.8349835. The real pycocotools evaluator confirms this. The base C++ example uses a different step-integral fixture, not the full COCO algorithm. Do not compare these numbers as if interpolation, matching and data were identical. COCO precision entries of −1 for absent categories are excluded rather than interpreted as zero.</p><h3>Classification and operating points</h3><p>For truth [0,0,1,1] and class-1 scores [.1,.4,.35,.8], a .5 threshold gives confusion [[2,0],[1,1]] with rows as truth and columns as prediction. Reference ROC AUC is .75; average precision is 5/6. ROC uses TPR/FPR across thresholds; PR emphasizes retrieved positives and depends on prevalence. A threshold can have acceptable aggregate F1 but unacceptable missed-event cost in one slice. Choose operating policies on validation data, then freeze them before final evaluation.</p><h3>Calibration is not ranking</h3><p>Brier score averages squared probability errors; the fixture gives .158125. A two-bin class-1 reliability table compares mean probability with observed positive frequency and gives ECE .0875 under explicit bins [0,.5) and [.5,1]. ECE changes with binning and may hide class/slice errors. Temperature scaling divides logits by a positive scalar and can improve calibration without changing ranking. The native fit uses one synthetic partition and reports NLL on a separate partition; improvement on calibration data does not guarantee every test metric improves.</p><h3>Intervals and slices</h3><p>Correlated video frames are not independent samples. The native bootstrap resamples four entire session-level means, preserving the declared grouping unit, and records a percentile interval. Four synthetic sessions illustrate mechanics, not trustworthy coverage for a deployed system. Real evaluation should predefine class, object size, weather, lighting, camera, person and motion slices. Report denominators and uncertainty; very small slices cannot support confident conclusions. Repeatedly tuning on a reported test set invalidates its role as an untouched estimate.</p><h3>Tracking adds association</h3><p>Per-frame boxes can be correct while identity changes. With one true identity across three frames and predicted IDs [7,8,8], a best global identity assignment matches two detections: IDTP=2, IDFP=1, IDFN=1, so IDF1=2/3. One identity switch and no missed/false detections also gives MOTA=1−1/3=2/3 under this stated counting. Their equal values here are coincidental; MOTA and IDF1 measure different combinations. This tiny arithmetic fixture does not implement every tracking evaluator convention or HOTA.</p><h3>Uncertainty and failure diagnosis</h3><p>A confident wrong prediction is possible even with good aggregate calibration. Distinguish data ambiguity from uncertainty about model parameters; ensembles, stochastic methods and distribution-shift detectors have their own assumptions and costs. Inspect reliability and risk/coverage after any selective rejection policy. Test empty predictions, no positives, duplicate scores, missing classes, ignored regions and changing detection limits. A NaN or undefined denominator should trigger a declared policy rather than silently become a perfect score.</p><h3>Interview method</h3><p>Name the task, prediction format, truth format, matching policy, averaging unit and threshold before choosing a metric. Separate ranking from calibration and detection from association. Verify a hand-calculable fixture against the pinned reference implementation, then evaluate representative data. These exercises validate metric arithmetic and policies; they do not certify the accuracy or safety of a trained ADAS model.</p>",
    "deep": "<h3>Analogy: a score needs examination rules</h3><p>The same answers can receive different scores under different marking rules. Likewise a number called AP is incomplete without an evaluator and settings. Unlike an exam, perception observations may be correlated across frames and conditions, so sample count alone does not determine statistical confidence.</p><h3>Matching precedes counting</h3><p>Detection matching must stay within image and class, respect ignore/crowd rules and follow the selected evaluator. Greedily selecting a previously matched target can be wrong if another eligible target remains. Duplicate predictions normally add false positives. Our synthetic COCO fixture has two ground-truth cars in separate images and ranked detections TP, duplicate FP, TP. Boxes have perfect coordinates so IoU-threshold averaging does not alter this fixture. A second category has no ground truth and follows COCO’s absent-category policy.</p><h3>Why AP values differ</h3><p>The precision envelope is 1 through recall .5 and 2/3 above it. COCO samples 101 recall values from 0 to 1: 51 samples get 1 and 50 get 2/3, yielding (51+50×2/3)/101=.8349835. The real pycocotools evaluator confirms this. The base C++ example uses a different step-integral fixture, not the full COCO algorithm. Do not compare these numbers as if interpolation, matching and data were identical. COCO precision entries of −1 for absent categories are excluded rather than interpreted as zero.</p><h3>Classification and operating points</h3><p>For truth [0,0,1,1] and class-1 scores [.1,.4,.35,.8], a .5 threshold gives confusion [[2,0],[1,1]] with rows as truth and columns as prediction. Reference ROC AUC is .75; average precision is 5/6. ROC uses TPR/FPR across thresholds; PR emphasizes retrieved positives and depends on prevalence. A threshold can have acceptable aggregate F1 but unacceptable missed-event cost in one slice. Choose operating policies on validation data, then freeze them before final evaluation.</p><h3>Calibration is not ranking</h3><p>Brier score averages squared probability errors; the fixture gives .158125. A two-bin class-1 reliability table compares mean probability with observed positive frequency and gives ECE .0875 under explicit bins [0,.5) and [.5,1]. ECE changes with binning and may hide class/slice errors. Temperature scaling divides logits by a positive scalar and can improve calibration without changing ranking. The native fit uses one synthetic partition and reports NLL on a separate partition; improvement on calibration data does not guarantee every test metric improves.</p><h3>Intervals and slices</h3><p>Correlated video frames are not independent samples. The native bootstrap resamples four entire session-level means, preserving the declared grouping unit, and records a percentile interval. Four synthetic sessions illustrate mechanics, not trustworthy coverage for a deployed system. Real evaluation should predefine class, object size, weather, lighting, camera, person and motion slices. Report denominators and uncertainty; very small slices cannot support confident conclusions. Repeatedly tuning on a reported test set invalidates its role as an untouched estimate.</p><h3>Tracking adds association</h3><p>Per-frame boxes can be correct while identity changes. With one true identity across three frames and predicted IDs [7,8,8], a best global identity assignment matches two detections: IDTP=2, IDFP=1, IDFN=1, so IDF1=2/3. One identity switch and no missed/false detections also gives MOTA=1−1/3=2/3 under this stated counting. Their equal values here are coincidental; MOTA and IDF1 measure different combinations. This tiny arithmetic fixture does not implement every tracking evaluator convention or HOTA.</p><h3>Uncertainty and failure diagnosis</h3><p>A confident wrong prediction is possible even with good aggregate calibration. Distinguish data ambiguity from uncertainty about model parameters; ensembles, stochastic methods and distribution-shift detectors have their own assumptions and costs. Inspect reliability and risk/coverage after any selective rejection policy. Test empty predictions, no positives, duplicate scores, missing classes, ignored regions and changing detection limits. A NaN or undefined denominator should trigger a declared policy rather than silently become a perfect score.</p><h3>Interview method</h3><p>Name the task, prediction format, truth format, matching policy, averaging unit and threshold before choosing a metric. Separate ranking from calibration and detection from association. Verify a hand-calculable fixture against the pinned reference implementation, then evaluate representative data. These exercises validate metric arithmetic and policies; they do not certify the accuracy or safety of a trained ADAS model.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU checkpoint replay, reference evaluation and small learned objectives. <a href=\"native/ai-training/README.md\">Native lab instructions</a> · <a href=\"native/ai-training/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Compute COCO-style 101-point AP for precision 1 at recall 0–.5 and 2/3 at .51–1. Explain the absent-class −1 entries.</p><details><summary>Worked answer</summary><p>The result is (51+50×2/3)/101=.8349835. The −1 entries identify unavailable evaluation cells and are excluded by the reference averaging policy.</p></details>",
    "prerequisites": [
      "precision-recall-map"
    ],
    "cards": [
      [
        "Can good ROC AUC imply calibrated probabilities?",
        "No. Ranking and probability calibration are distinct."
      ],
      [
        "Why bootstrap by session?",
        "To avoid treating highly correlated frames as independent evidence."
      ],
      [
        "Compute COCO-style 101-point AP for precision 1 at recall 0–.5 and 2/3 at .51–1. Explain the absent-class −1 entries.",
        "The result is (51+50×2/3)/101=.8349835. The −1 entries identify unavailable evaluation cells and are excluded by the reference averaging policy."
      ]
    ],
    "quiz": {
      "q": "What must accompany an AP number?",
      "options": [
        "Evaluator, matching/interpolation rules and evaluation settings",
        "Only model name",
        "Only image resolution"
      ],
      "answer": 0,
      "why": "AP is an algorithm, not a universal formula with identical conventions."
    },
    "sources": [
      [
        "COCO evaluator source",
        "https://raw.githubusercontent.com/cocodataset/cocoapi/master/PythonAPI/pycocotools/cocoeval.py"
      ],
      [
        "Scikit-learn metrics",
        "https://scikit-learn.org/1.7/modules/model_evaluation.html"
      ],
      [
        "Calibration",
        "https://scikit-learn.org/1.7/modules/calibration.html"
      ],
      [
        "Identity-based metrics",
        "https://arxiv.org/abs/1609.01775"
      ]
    ],
    "scenarios": [
      {
        "id": "reference-evaluation-trace",
        "title": "Follow the checked calculation",
        "file": "reference_evaluation.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){double ap=0;for(int i=0;i<=100;i++)ap+=(i<=50?1.:2./3);ap/=101;double p[]{.1,.4,.35,.8};int y[]{0,0,1,1};double brier=0;for(int i=0;i<4;i++)brier+=(p[i]-y[i])*(p[i]-y[i])/4;double ece=.75*std::abs((.1+.4+.35)/3-1./3)+.25*std::abs(.8-1);std::cout<<std::fixed<<std::setprecision(6)<<\"AP101 \"<<ap<<\"\\nBrier \"<<brier<<\"\\nECE_two_bins \"<<ece<<\"\\nIDF1 \"<<4./6<<\"\\nMOTA \"<<1.-1./3<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "AP101 0.834983\nBrier 0.158125\nECE_two_bins 0.087500\nIDF1 0.666667\nMOTA 0.666667\n",
        "steps": [
          {
            "label": "Interpolate",
            "detail": "Use the declared precision envelope."
          },
          {
            "label": "Sample",
            "detail": "Evaluate 101 equally spaced recall levels."
          },
          {
            "label": "Calibrate",
            "detail": "Compare probabilities with observed frequencies."
          },
          {
            "label": "Associate",
            "detail": "Count identity errors separately from boxes."
          }
        ],
        "frames": [
          {
            "expression": "Interpolate",
            "objects": [
              {
                "name": "State",
                "detail": "Use the declared precision envelope."
              }
            ]
          },
          {
            "expression": "Sample",
            "objects": [
              {
                "name": "State",
                "detail": "Evaluate 101 equally spaced recall levels."
              }
            ]
          },
          {
            "expression": "Calibrate",
            "objects": [
              {
                "name": "State",
                "detail": "Compare probabilities with observed frequencies."
              }
            ]
          },
          {
            "expression": "Associate",
            "objects": [
              {
                "name": "State",
                "detail": "Count identity errors separately from boxes."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "learning-signal-lab",
    "number": "101",
    "path": 3,
    "subject": "ai",
    "topic": "AI-32",
    "title": "Unlabeled learning still needs a signal and an audit.",
    "subtitle": "Trained contrastive, masked and consistency fixtures with bounded label selection.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-32 learning-signal-lab Unlabeled learning still needs a signal and an audit. Trained contrastive, masked and consistency fixtures with bounded label selection.",
    "file": "learning_signal_lab.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){double p[]{.95,.55,.10,.99};int truth[]{1,0,0,0},accepted=0,correct=0;std::cout<<\"accepted\";for(int i=0;i<4;i++)if(std::max(p[i],1-p[i])>=.9){std::cout<<' '<<i;accepted++;correct+=(p[i]>=.5)==truth[i];}std::cout<<'\\n'<<std::fixed<<std::setprecision(6)<<\"audited_precision \"<<double(correct)/accepted<<\"\\nQ_nonterminal \"<<1+.1*(2+.9*3-1)<<\"\\nQ_terminal \"<<1+.1*(2-1)<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Self-supervision derives targets from data structure. Semi-supervision mixes real labels with assumptions about unlabeled examples. Active learning chooses what to label; domain adaptation addresses a distribution shift; RL optimizes interaction rewards. These are different contracts.</p>",
    "understand": "<h3>Analogy: puzzles, teachers and experiments</h3><p>A puzzle hides an answer inside the available data; a teacher supplies an external answer; an experiment reveals consequences of an action. These correspond loosely to self-supervision, supervision and reinforcement learning. The analogy does not imply that any invented puzzle teaches the downstream distinctions you need. The training signal defines what information can be retained or discarded.</p><h3>Contrastive pairs and negatives</h3><p>Our actual CPU encoder maps four-dimensional records through a small MLP into eight-dimensional representations. Two lightly perturbed views of each of sixteen records form positive pairs. Normalized embeddings produce pairwise dot-product logits divided by temperature .2; cross-entropy selects the matching row/column in both directions. Eighty optimizer updates reduce this fixed objective, and representation spread is checked to expose trivial collapse. This is a small paired contrastive recipe, not a complete SimCLR implementation or a downstream accuracy result.</p><h3>View design controls invariance</h3><p>A positive pair asserts that two views should retain the same semantic identity. Aggressive crops can remove a target, color changes can erase traffic-light state, and temporal pairs can cross an event boundary. False negatives can push semantically related objects apart. Temperature changes the relative sharpness of similarity scores and gradients. A falling training loss may simply fit sixteen instances; assess representations on an independent task and split, including minority classes and domain shifts.</p><h3>Masked reconstruction</h3><p>The second experiment hides one correlated feature and predicts it from two visible features with a learned linear map. Training uses the first eighty synthetic records; the final twenty provide a separate error measurement. The masked target is not supplied as an input. This exercises a reconstruction objective and data separation, not full image MAE pretraining. Pixel reconstruction can emphasize textures or shortcuts that do not help detection. State the mask distribution, target space, loss normalization and downstream evaluation before generalizing.</p><h3>Pseudo-labels can reinforce mistakes</h3><p>A deliberately biased teacher returns probabilities [.95,.55,.10,.99]. Confidence filtering at .9 accepts records 0,2,3 and assigns labels [1,0,0,1] before filtering. An independent audit truth [1,0,0,0] reveals that the last accepted prediction is confidently wrong: accepted precision is 2/3. Confidence is an acceptance rule, not evidence of correctness. Raising a threshold can reduce coverage and change class balance without eliminating systematic errors.</p><h3>Actual student and consistency steps</h3><p>A small student trains on accepted pseudo-labels and an additional consistency loss between weak and shifted feature views. The weak prediction is detached so it supplies a target without that target branch’s gradient. This declared one-way recipe reduces its training objective, but the retained teacher error remains a warning about the objective. It is not a full FixMatch reproduction. Real pipelines must separate labeled validation, audit accepted samples, track class counts and avoid using evaluation labels to tune the student.</p><h3>Active learning under a budget</h3><p>Uncertainty-only selection can spend a labeling budget on nearly identical video frames. The fixture ranks candidates by closeness to .5 but allows only one record per session, selecting IDs [0,2] under a budget of two. This explicitly demonstrates a diversity constraint; it does not establish that uncertainty sampling is universally optimal. Compare with random selection on a fixed labeling budget, include annotation cost and disagreements, and keep an untouched evaluation set. Human labels are external evidence, not model-generated certainty.</p><h3>Domain adaptation and shift</h3><p>Deployment may change covariates, label prevalence or the relationship between input and target. Normalizing images or aligning representations can help some shifts while harming others. Unlabeled target data cannot generally resolve an arbitrary change in label semantics. Separate target adaptation data from target evaluation; inspect per-camera, lighting, geography and object slices. Do not call a toy training-loss reduction proof of domain robustness.</p><h3>RL vocabulary and the terminal boundary</h3><p>A state summarizes observations; actions influence interaction; rewards specify immediate feedback; a policy selects actions; a value estimates future return. Q-learning uses target r+gamma max Q(next,action), except a terminal transition has target r. With Q=1,r=2,gamma=.9,next=3,alpha=.1, updates are 1.37 and 1.1 respectively. Exploration and reward design determine what the agent learns. This arithmetic bridge does not train a driving policy, validate a simulator or justify transferring simulated behavior to a real vehicle.</p>",
    "deep": "<h3>Analogy: puzzles, teachers and experiments</h3><p>A puzzle hides an answer inside the available data; a teacher supplies an external answer; an experiment reveals consequences of an action. These correspond loosely to self-supervision, supervision and reinforcement learning. The analogy does not imply that any invented puzzle teaches the downstream distinctions you need. The training signal defines what information can be retained or discarded.</p><h3>Contrastive pairs and negatives</h3><p>Our actual CPU encoder maps four-dimensional records through a small MLP into eight-dimensional representations. Two lightly perturbed views of each of sixteen records form positive pairs. Normalized embeddings produce pairwise dot-product logits divided by temperature .2; cross-entropy selects the matching row/column in both directions. Eighty optimizer updates reduce this fixed objective, and representation spread is checked to expose trivial collapse. This is a small paired contrastive recipe, not a complete SimCLR implementation or a downstream accuracy result.</p><h3>View design controls invariance</h3><p>A positive pair asserts that two views should retain the same semantic identity. Aggressive crops can remove a target, color changes can erase traffic-light state, and temporal pairs can cross an event boundary. False negatives can push semantically related objects apart. Temperature changes the relative sharpness of similarity scores and gradients. A falling training loss may simply fit sixteen instances; assess representations on an independent task and split, including minority classes and domain shifts.</p><h3>Masked reconstruction</h3><p>The second experiment hides one correlated feature and predicts it from two visible features with a learned linear map. Training uses the first eighty synthetic records; the final twenty provide a separate error measurement. The masked target is not supplied as an input. This exercises a reconstruction objective and data separation, not full image MAE pretraining. Pixel reconstruction can emphasize textures or shortcuts that do not help detection. State the mask distribution, target space, loss normalization and downstream evaluation before generalizing.</p><h3>Pseudo-labels can reinforce mistakes</h3><p>A deliberately biased teacher returns probabilities [.95,.55,.10,.99]. Confidence filtering at .9 accepts records 0,2,3 and assigns labels [1,0,0,1] before filtering. An independent audit truth [1,0,0,0] reveals that the last accepted prediction is confidently wrong: accepted precision is 2/3. Confidence is an acceptance rule, not evidence of correctness. Raising a threshold can reduce coverage and change class balance without eliminating systematic errors.</p><h3>Actual student and consistency steps</h3><p>A small student trains on accepted pseudo-labels and an additional consistency loss between weak and shifted feature views. The weak prediction is detached so it supplies a target without that target branch’s gradient. This declared one-way recipe reduces its training objective, but the retained teacher error remains a warning about the objective. It is not a full FixMatch reproduction. Real pipelines must separate labeled validation, audit accepted samples, track class counts and avoid using evaluation labels to tune the student.</p><h3>Active learning under a budget</h3><p>Uncertainty-only selection can spend a labeling budget on nearly identical video frames. The fixture ranks candidates by closeness to .5 but allows only one record per session, selecting IDs [0,2] under a budget of two. This explicitly demonstrates a diversity constraint; it does not establish that uncertainty sampling is universally optimal. Compare with random selection on a fixed labeling budget, include annotation cost and disagreements, and keep an untouched evaluation set. Human labels are external evidence, not model-generated certainty.</p><h3>Domain adaptation and shift</h3><p>Deployment may change covariates, label prevalence or the relationship between input and target. Normalizing images or aligning representations can help some shifts while harming others. Unlabeled target data cannot generally resolve an arbitrary change in label semantics. Separate target adaptation data from target evaluation; inspect per-camera, lighting, geography and object slices. Do not call a toy training-loss reduction proof of domain robustness.</p><h3>RL vocabulary and the terminal boundary</h3><p>A state summarizes observations; actions influence interaction; rewards specify immediate feedback; a policy selects actions; a value estimates future return. Q-learning uses target r+gamma max Q(next,action), except a terminal transition has target r. With Q=1,r=2,gamma=.9,next=3,alpha=.1, updates are 1.37 and 1.1 respectively. Exploration and reward design determine what the agent learns. This arithmetic bridge does not train a driving policy, validate a simulator or justify transferring simulated behavior to a real vehicle.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU checkpoint replay, reference evaluation and small learned objectives. <a href=\"native/ai-training/README.md\">Native lab instructions</a> · <a href=\"native/ai-training/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>For teacher probabilities [.95,.55,.10,.99] and threshold .9, identify accepted IDs and audit their correctness against [1,0,0,0].</p><details><summary>Worked answer</summary><p>Accept IDs 0,2,3. Their pseudo-labels are 1,0,1; two are correct and one is a confident error. Accepted precision is 2/3, not 100%.</p></details>",
    "prerequisites": [
      "learning-without-labels"
    ],
    "cards": [
      [
        "Does a falling contrastive loss prove useful perception?",
        "No. It must transfer to an independently evaluated downstream task."
      ],
      [
        "Why detach the teacher target in this recipe?",
        "To define a one-way target rather than backpropagate through both target and student branches."
      ],
      [
        "For teacher probabilities [.95,.55,.10,.99] and threshold .9, identify accepted IDs and audit their correctness against [1,0,0,0].",
        "Accept IDs 0,2,3. Their pseudo-labels are 1,0,1; two are correct and one is a confident error. Accepted precision is 2/3, not 100%."
      ]
    ],
    "quiz": {
      "q": "Which Q-learning transition omits bootstrapping?",
      "options": [
        "A terminal transition",
        "Every high-reward transition",
        "Every uncertain action"
      ],
      "answer": 0,
      "why": "Terminal means no future return under the stated episode contract."
    },
    "sources": [
      [
        "SimCLR",
        "https://arxiv.org/abs/2002.05709"
      ],
      [
        "FixMatch",
        "https://arxiv.org/abs/2001.07685"
      ],
      [
        "Masked autoencoders",
        "https://arxiv.org/abs/2111.06377"
      ],
      [
        "Reinforcement learning text",
        "http://incompleteideas.net/book/the-book-2nd.html"
      ]
    ],
    "scenarios": [
      {
        "id": "learning-signal-lab-trace",
        "title": "Follow the checked calculation",
        "file": "learning_signal_lab.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){double p[]{.95,.55,.10,.99};int truth[]{1,0,0,0},accepted=0,correct=0;std::cout<<\"accepted\";for(int i=0;i<4;i++)if(std::max(p[i],1-p[i])>=.9){std::cout<<' '<<i;accepted++;correct+=(p[i]>=.5)==truth[i];}std::cout<<'\\n'<<std::fixed<<std::setprecision(6)<<\"audited_precision \"<<double(correct)/accepted<<\"\\nQ_nonterminal \"<<1+.1*(2+.9*3-1)<<\"\\nQ_terminal \"<<1+.1*(2-1)<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "accepted 0 2 3\naudited_precision 0.666667\nQ_nonterminal 1.370000\nQ_terminal 1.100000\n",
        "steps": [
          {
            "label": "Filter",
            "detail": "Retain confidence at least .9."
          },
          {
            "label": "Audit",
            "detail": "Compare accepted targets against independent labels."
          },
          {
            "label": "Diagnose",
            "detail": "A confident error can be reinforced."
          },
          {
            "label": "Terminate",
            "detail": "Remove future-value bootstrap at episode end."
          }
        ],
        "frames": [
          {
            "expression": "Filter",
            "objects": [
              {
                "name": "State",
                "detail": "Retain confidence at least .9."
              }
            ]
          },
          {
            "expression": "Audit",
            "objects": [
              {
                "name": "State",
                "detail": "Compare accepted targets against independent labels."
              }
            ]
          },
          {
            "expression": "Diagnose",
            "objects": [
              {
                "name": "State",
                "detail": "A confident error can be reinforced."
              }
            ]
          },
          {
            "expression": "Terminate",
            "objects": [
              {
                "name": "State",
                "detail": "Remove future-value bootstrap at episode end."
              }
            ]
          }
        ]
      }
    ]
  }
]);
