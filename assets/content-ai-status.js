// Gates 2/3 certify a worked experiment and practice, not full topic completion.
window.STUDIO_AI_REVIEW=[
  {
    "id": "AI-01",
    "title": "Tensor shape and storage",
    "scope": "Scalars/vectors/matrices/tensors; batch/channel/spatial/time axes; shape/rank/size; dtype/device; contiguous storage; strides; views/reshape/transpose; broadcasting; NCHW/NHWC",
    "lessons": [
      "tensor-layout"
    ],
    "change": "Existing lesson retained",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted earlier; retained layout and broadcasting regression tests."
  },
  {
    "id": "AI-02",
    "title": "Learning tasks and terminology",
    "scope": "Features/labels/parameters/hyperparameters; train/validation/test; epoch/batch/iteration; task versus architecture versus training method",
    "lessons": [
      "ml-learning-setup",
      "epoch-accumulation"
    ],
    "change": "Foundation scope completed with companion and native evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared foundation scope. Retain native/numeric/source/compiler regressions. Device and framework performance is not certified."
  },
  {
    "id": "AI-03",
    "title": "Probability for learning",
    "scope": "Probability, likelihood/log-likelihood, Bayes, expectation/variance/covariance, entropy/cross-entropy/KL, sampling distributions",
    "lessons": [
      "probability-learning",
      "probability-uncertainty"
    ],
    "change": "Foundation scope completed with companion and native evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared foundation scope. Retain native/numeric/source/compiler regressions. Device and framework performance is not certified."
  },
  {
    "id": "AI-04",
    "title": "Datasets and annotation",
    "scope": "Data collection, annotation formats, label ambiguity, imbalance, missing/corrupt data, dataset statistics, leakage, group/time splits, stratification, cross-validation",
    "lessons": [
      "dataset-integrity",
      "annotation-audit"
    ],
    "change": "Foundation scope completed with companion and native evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared foundation scope. Retain native/numeric/source/compiler regressions. Device and framework performance is not certified."
  },
  {
    "id": "AI-05",
    "title": "Sampling and imbalance",
    "scope": "Dataset samplers, shuffling, weighting, replacement, mini-batches, collate, variable shapes, padding, loader workers and prefetch",
    "lessons": [
      "sampling-batches",
      "sampler-verification"
    ],
    "change": "Foundation scope completed with companion and native evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared foundation scope. Retain native/numeric/source/compiler regressions. Device and framework performance is not certified."
  },
  {
    "id": "AI-06",
    "title": "Preprocessing and augmentation",
    "scope": "Standardization/normalization, color order/range, resize/letterbox, geometric and photometric augmentation, mixup/CutMix/mosaic concepts, augmentation-label consistency",
    "lessons": [
      "letterbox-alignment",
      "augmentation-contracts"
    ],
    "change": "Foundation scope completed with companion and native evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared foundation scope. Retain native/numeric/source/compiler regressions. Device and framework performance is not certified."
  },
  {
    "id": "AI-07",
    "title": "Classical machine learning",
    "scope": "Linear/logistic regression, kNN, SVM/kernels, decision trees, forests/boosting, k-means/DBSCAN, PCA, model assumptions and bias/variance",
    "lessons": [
      "classical-baselines",
      "classical-model-comparison"
    ],
    "change": "Foundation scope completed with companion and native evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared foundation scope. Retain native/numeric/source/compiler regressions. Device and framework performance is not certified."
  },
  {
    "id": "AI-08",
    "title": "Neurons and network arithmetic",
    "scope": "Neuron, weights/bias, affine transform, linear/dense layers, nonlinear composition, forward graph and parameter sharing",
    "lessons": [
      "network",
      "shared-parameter-network"
    ],
    "change": "Foundation scope completed with companion and native evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared foundation scope. Retain native/numeric/source/compiler regressions. Device and framework performance is not certified."
  },
  {
    "id": "AI-09",
    "title": "Gradients and autodiff",
    "scope": "Derivative/partial derivative, gradient/Jacobian, chain rule, computational graphs, reverse-mode autodiff, gradient accumulation, leaf tensors, detach and no-grad contexts",
    "lessons": [
      "backprop",
      "autodiff-paths"
    ],
    "change": "Training mechanics completed with PyTorch CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope with CPU framework, numeric and compiler evidence. Retain regressions; target backend behavior is separate."
  },
  {
    "id": "AI-10",
    "title": "Backpropagation and gradient failures",
    "scope": "Backpropagation through affine/activation/convolution/pooling/branches; vanishing/exploding gradients; zero gradients; nonfinite values; gradient clipping",
    "lessons": [
      "gradient-debugging",
      "gradient-route-audit"
    ],
    "change": "Training mechanics completed with PyTorch CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope with CPU framework, numeric and compiler evidence. Retain regressions; target backend behavior is separate."
  },
  {
    "id": "AI-11",
    "title": "Activation functions",
    "scope": "Sigmoid, tanh, ReLU, LeakyReLU, PReLU, ELU/SELU, GELU, SiLU/Swish, Mish, softplus, hard variants; softmax/log-softmax as appropriate output/normalization operations",
    "lessons": [
      "activations",
      "activation-contracts"
    ],
    "change": "Training mechanics completed with PyTorch CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope with CPU framework, numeric and compiler evidence. Retain regressions; target backend behavior is separate."
  },
  {
    "id": "AI-12",
    "title": "Loss functions",
    "scope": "MSE/MAE/Huber; BCE and logits variants; cross-entropy/NLL; class weights, label smoothing, focal; Dice; IoU-family losses; contrastive/triplet/angular-margin objectives",
    "lessons": [
      "classification-loss",
      "regression-loss",
      "loss-contract-audit"
    ],
    "change": "Training mechanics completed with PyTorch CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope with CPU framework, numeric and compiler evidence. Retain regressions; target backend behavior is separate."
  },
  {
    "id": "AI-13",
    "title": "Optimization algorithms",
    "scope": "Batch/stochastic/mini-batch gradient descent; momentum; Nesterov; Adagrad; RMSprop; Adam; AdamW; L-BFGS context; optimizer state, bias correction and epsilon",
    "lessons": [
      "optimizers",
      "optimizer-state-audit"
    ],
    "change": "Training mechanics completed with PyTorch CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope with CPU framework, numeric and compiler evidence. Retain regressions; target backend behavior is separate."
  },
  {
    "id": "AI-14",
    "title": "Learning rates and schedules",
    "scope": "Learning rate, parameter groups, weight decay versus loss regularization, warm-up, step/exponential/cosine schedules, plateau scheduling, OneCycle, restarts, EMA/SWA",
    "lessons": [
      "learning-rate",
      "scheduler-replay"
    ],
    "change": "Training stability verified with CPU experiments",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope using actual CPU experiments and compiler evidence. Preserve regressions; full training/deployment remains a separate contract."
  },
  {
    "id": "AI-15",
    "title": "Initialization and numerical stability",
    "scope": "Initialization, symmetry breaking, Xavier/He concepts, distribution scale, seed control and reproducibility limits",
    "lessons": [
      "weight-init",
      "initialization-depth"
    ],
    "change": "Training stability verified with CPU experiments",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope using actual CPU experiments and compiler evidence. Preserve regressions; full training/deployment remains a separate contract."
  },
  {
    "id": "AI-16",
    "title": "Normalization layers",
    "scope": "BatchNorm, LayerNorm, GroupNorm, InstanceNorm, RMSNorm; normalization axes; running statistics; affine parameters; train/eval differences; folding where valid",
    "lessons": [
      "normalization",
      "normalization-axes"
    ],
    "change": "Training stability verified with CPU experiments",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope using actual CPU experiments and compiler evidence. Preserve regressions; full training/deployment remains a separate contract."
  },
  {
    "id": "AI-17",
    "title": "Regularization and generalization",
    "scope": "Overfit/underfit, capacity, L1/L2 concepts, dropout/drop-path, early stopping, augmentation and transfer learning/frozen layers",
    "lessons": [
      "regularization",
      "generalization-experiment"
    ],
    "change": "Training stability verified with CPU experiments",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope using actual CPU experiments and compiler evidence. Preserve regressions; full training/deployment remains a separate contract."
  },
  {
    "id": "AI-18",
    "title": "Convolution and receptive fields",
    "scope": "Convolution versus correlation; 1D/2D/3D; channels/filter banks; stride/padding/dilation; grouped/depthwise/pointwise/separable convolution; receptive field",
    "lessons": [
      "convolution"
    ],
    "change": "Existing lesson retained",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted earlier; retain 522 convolution configuration comparisons and dimensional-cost checks."
  },
  {
    "id": "AI-19",
    "title": "Pooling and gradient routing",
    "scope": "Max/average/global/adaptive pooling, min pooling as a comparison operation, indices/unpooling, Lp/stochastic pooling concepts; strided convolution comparison",
    "lessons": [
      "pooling"
    ],
    "change": "Existing lesson retained",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted earlier; retain pooling values, border conventions and backward finite-difference checks."
  },
  {
    "id": "AI-20",
    "title": "Sampling and resizing",
    "scope": "Signal sampling/Nyquist/aliasing; image downsampling/upsampling; nearest/bilinear/bicubic/area; antialiasing; transposed convolution; resize-convolution; pixel shuffle; coordinate conventions",
    "lessons": [
      "resampling",
      "resize-contracts"
    ],
    "change": "Architecture teaching contracts verified on CPU",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope. Minimal recipes are explicitly bounded; trained accuracy, full paper reproduction and target-device timing require separate evidence."
  },
  {
    "id": "AI-21",
    "title": "Skip connections and feature fusion",
    "scope": "Residual/additive and concatenative skips; bottlenecks; inception branches; squeeze-excitation/channel/spatial attention; feature reuse; CSP-style blocks; SPP/SPPF concepts",
    "lessons": [
      "residual-blocks",
      "block-ablation"
    ],
    "change": "Architecture teaching contracts verified on CPU",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope. Minimal recipes are explicitly bounded; trained accuracy, full paper reproduction and target-device timing require separate evidence."
  },
  {
    "id": "AI-22",
    "title": "Backbones, necks and heads",
    "scope": "Backbone, stem/stages, neck, head, encoder/decoder; resolution/semantic/detail tradeoffs; feature taps and multi-task heads",
    "lessons": [
      "network-anatomy",
      "tiny-perception-graph"
    ],
    "change": "Architecture teaching contracts verified on CPU",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope. Minimal recipes are explicitly bounded; trained accuracy, full paper reproduction and target-device timing require separate evidence."
  },
  {
    "id": "AI-23",
    "title": "Feature pyramids: FPN and PAN",
    "scope": "Image pyramids versus feature pyramids; FPN top-down/lateral construction; PAN/PANet bottom-up path augmentation; BiFPN-style weighted fusion; add versus concat; scale selection",
    "lessons": [
      "feature-pyramids",
      "pyramid-paths"
    ],
    "change": "Architecture teaching contracts verified on CPU",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope. Minimal recipes are explicitly bounded; trained accuracy, full paper reproduction and target-device timing require separate evidence."
  },
  {
    "id": "AI-24",
    "title": "Detector head design",
    "scope": "Coupled/decoupled detector heads; class/box/objectness/quality branches where applicable; anchor-based/free formulations; box parameterizations; target assignment; sample matching; distributional box regression",
    "lessons": [
      "anchor-decode",
      "detector-contracts"
    ],
    "change": "Architecture teaching contracts verified on CPU",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope. Minimal recipes are explicitly bounded; trained accuracy, full paper reproduction and target-device timing require separate evidence."
  },
  {
    "id": "AI-25",
    "title": "Detection and postprocessing",
    "scope": "One/two-stage detection; proposals; RoI pooling/align; NMS/soft-NMS; top-k; class-aware/agnostic processing; set prediction/matching; version-specific YOLO designs",
    "lessons": [
      "nms-suppression",
      "detection-operators"
    ],
    "change": "Model contracts verified with native CPU and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope by reviewing base and companion together. Random-weight CPU experiments do not establish task accuracy, complete paper reproduction, target-device performance or production safety."
  },
  {
    "id": "AI-26",
    "title": "Segmentation architectures",
    "scope": "Segmentation encoders/decoders, U-Net skip paths, FCN/DeepLab-style ideas, instance/panoptic outputs, depth/pose/keypoint heads, multi-task loss weighting",
    "lessons": [
      "segmentation-unet",
      "dense-task-heads"
    ],
    "change": "Model contracts verified with native CPU and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope by reviewing base and companion together. Random-weight CPU experiments do not establish task accuracy, complete paper reproduction, target-device performance or production safety."
  },
  {
    "id": "AI-27",
    "title": "CNN architecture families",
    "scope": "LeNet/AlexNet/VGG/Inception/ResNet/DenseNet; MobileNet/ShuffleNet/EfficientNet; ConvNeXt; FCN/U-Net/DeepLab; representative detector families",
    "lessons": [
      "cnn-families",
      "cnn-family-contracts"
    ],
    "change": "Model contracts verified with native CPU and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope by reviewing base and companion together. Random-weight CPU experiments do not establish task accuracy, complete paper reproduction, target-device performance or production safety."
  },
  {
    "id": "AI-28",
    "title": "Attention and vision transformers",
    "scope": "Tokens/patch embedding, positional encodings, Q/K/V, scaled dot-product attention, softmax axis, multi-head attention, residual/MLP/norm order, masks, ViT/hierarchical-window designs",
    "lessons": [
      "vision-attention",
      "attention-contracts"
    ],
    "change": "Model contracts verified with native CPU and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope by reviewing base and companion together. Random-weight CPU experiments do not establish task accuracy, complete paper reproduction, target-device performance or production safety."
  },
  {
    "id": "AI-29",
    "title": "Temporal models",
    "scope": "RNN/LSTM/GRU, temporal convolutions, temporal attention, frame sampling, state/reset, temporal leakage, DMS smoothing/hysteresis",
    "lessons": [
      "temporal-smoothing",
      "sequence-state"
    ],
    "change": "Model contracts verified with native CPU and compiler evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope by reviewing base and companion together. Random-weight CPU experiments do not establish task accuracy, complete paper reproduction, target-device performance or production safety."
  },
  {
    "id": "AI-30",
    "title": "Training-loop engineering",
    "scope": "Training-loop order, zeroing versus accumulating gradients, mixed precision/loss scaling, gradient accumulation, validation, checkpoints, freezing/fine-tuning, distributed-training concepts",
    "lessons": [
      "training-resume",
      "checkpoint-replay"
    ],
    "change": "Learning workflow contracts verified with native CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the stated teaching scope across base and companion. Fixed CPU/synthetic fixtures do not certify real data accuracy, target performance, distributed execution or safety."
  },
  {
    "id": "AI-31",
    "title": "Metrics and calibration",
    "scope": "Accuracy/precision/recall/F1, confusion matrix, ROC/PR, AP/mAP, IoU/Dice, class/size/slice metrics, tracking IDs and metrics, calibration/reliability, uncertainty, confidence intervals",
    "lessons": [
      "precision-recall-map",
      "reference-evaluation"
    ],
    "change": "Learning workflow contracts verified with native CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the stated teaching scope across base and companion. Fixed CPU/synthetic fixtures do not certify real data accuracy, target performance, distributed execution or safety."
  },
  {
    "id": "AI-32",
    "title": "Semi-supervised and self-supervised learning",
    "scope": "Semi/self-supervision, pseudo-labeling, consistency, contrastive/masked pretraining, active learning/domain adaptation; RL state/action/reward/policy/value and exploration",
    "lessons": [
      "learning-without-labels",
      "learning-signal-lab"
    ],
    "change": "Learning workflow contracts verified with native CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the stated teaching scope across base and companion. Fixed CPU/synthetic fixtures do not certify real data accuracy, target performance, distributed execution or safety."
  },
  {
    "id": "AI-33",
    "title": "Export and inference parity",
    "scope": "Export/eval parity, ONNX/opsets, shape inference, graph partitioning, CPU fallback, layout conversion, constant folding, operator fusion, backend/plugin support",
    "lessons": [
      "onnx-export-parity",
      "runtime-parity"
    ],
    "change": "Deployment and compact generative scope verified with bounded CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope across base and companion, with explicit component/CPU boundaries. Production accuracy, all exporter/backends, deployed QAT, hardware performance and complete speech/LLM applications require separate work."
  },
  {
    "id": "AI-34",
    "title": "Precision and quantization",
    "scope": "FP32/TF32/FP16/BF16/INT8 concepts as supported; quantization ranges, scales/zero points, symmetric/asymmetric, per-tensor/per-channel, PTQ/QAT, calibration, clipping/rounding",
    "lessons": [
      "quantization-int8",
      "quantization-evidence"
    ],
    "change": "Deployment and compact generative scope verified with bounded CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope across base and companion, with explicit component/CPU boundaries. Production accuracy, all exporter/backends, deployed QAT, hardware performance and complete speech/LLM applications require separate work."
  },
  {
    "id": "AI-35",
    "title": "Compression and deployment",
    "scope": "Pruning, sparsity, distillation, low-rank ideas, compiler/kernel selection, memory planning, batch/dynamic shapes, latency versus throughput",
    "lessons": [
      "knowledge-distillation",
      "compression-measurements"
    ],
    "change": "Deployment and compact generative scope verified with bounded CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope across base and companion, with explicit component/CPU boundaries. Production accuracy, all exporter/backends, deployed QAT, hardware performance and complete speech/LLM applications require separate work."
  },
  {
    "id": "AI-36",
    "title": "Voice and generative AI",
    "scope": "Voice/ASR/TTS and LLM/VLM compact track: spectrogram/tokenization/embedding, encoder-decoder, prefill/decode/KV cache, sampling/temperature/top-k/top-p, RAG/fine-tuning and evaluation",
    "lessons": [
      "voice-generative",
      "voice-token-workflows"
    ],
    "change": "Deployment and compact generative scope verified with bounded CPU evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Accepted for the declared teaching scope across base and companion, with explicit component/CPU boundaries. Production accuracy, all exporter/backends, deployed QAT, hardware performance and complete speech/LLM applications require separate work."
  }
];
