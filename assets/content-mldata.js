window.STUDIO_DATA.lessons.push(...[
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
    "quick": "<h2>Parameters learn. Hyperparameters guide.</h2><p><strong>Parameters</strong> (weights, biases) are adjusted automatically by optimization. <strong>Hyperparameters</strong> (learning rate, batch size, weight decay) are chosen before training and tuned using a held-out validation set. The test set evaluates the final policy exactly once.</p><p><strong>Rule of thumb:</strong> An epoch is one complete traversal of training data; an iteration is one gradient update step. Minibatches amortize vector operations while providing stochastic gradient regularization.</p>",
    "understand": "<h3>The three splits</h3><p>Never tune hyperparameters on test data. Data leakage occurs when statistics, transformations or normalization parameters computed across the entire dataset bleed into the evaluation sets. Always fit scalers exclusively on the training partition.</p><h3>The forward-loss-update loop</h3><p>Every supervised learner performs four phases per iteration: (1) forward pass computing predictions from features and current weights, (2) objective loss evaluation comparing predictions against ground-truth labels, (3) backward pass accumulating parameter gradients, and (4) optimizer step shifting parameters down the loss landscape.</p><h3>Epoch vs Iteration</h3><p>With N training samples and batch size B, one epoch requires ceil(N / B) iterations. When N is not divisible by B, decide whether to drop the remainder or compute a smaller final batch with correctly scaled reduction.</p>",
    "deep": "<h3>Overfitting to the validation split</h3><p>Repeated validation sweeps during architecture search turn the validation set into training signal through human decision loops. A true test split remains untouched until final verification.</p><h3>Stratification and temporal splits</h3><p>For time-series or multi-camera automotive datasets, random uniform splits leak correlated frames across train and validation. Use sequence-level, scene-level or temporal boundaries instead of per-frame shuffling.</p>",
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
      ["Parameter vs Hyperparameter?", "Parameters are learned by optimization (weights, biases); hyperparameters are set externally (learning rate, batch size)."],
      ["Why separate validation from test?", "Hyperparameter tuning overfits the validation split; the test split measures true generalization on unseen distributions."],
      ["What constitutes an iteration?", "One parameter update step computed over one batch of training samples."],
      ["How to split time-series or camera streams?", "Group by scene or sequence; random frame shuffling causes massive temporal leakage."],
      ["Where must feature scalers be fit?", "Exclusively on training data, then applied symmetrically to validation and test samples."]
    ],
    "prerequisites": ["network"],
    "sources": [
      ["Deep Learning (Goodfellow et al.) Chapter 5", "https://www.deeplearningbook.org/"],
      ["Scikit-learn Cross-Validation Guidelines", "https://scikit-learn.org/stable/modules/cross_validation.html"]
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
    "understand": "<h3>Why constant initialization fails</h3><p>When all weights in a layer share value c, every neuron computes the exact same linear combination. In backpropagation, each weight receives the identical gradient signal, locking all units into redundant duplicates. Random sampling breaks this symmetry.</p><h3>The variance preservation principle</h3><p>Consider y = sum(w_i * x_i). Assuming independent zero-mean weights and inputs, Var(y) = fan_in * Var(w) * Var(x). To preserve variance through depth (Var(y) = Var(x)), we require Var(w) = 1 / fan_in. Incorporating backward gradient flow balances this to 2 / (fan_in + fan_out).</p><h3>ReLU halves active units</h3><p>Because ReLU zeros out all negative inputs, half the signal variance is destroyed on average. He/Kaiming initialization compensates by setting Var(w) = 2 / fan_in, maintaining steady activation scale through deep stacks.</p>",
    "deep": "<h3>Uniform vs Normal bounds</h3><p>A uniform distribution over [-L, L] has variance L^2 / 3. To match target variance V, set L = sqrt(3 * V). A normal distribution simply samples from N(0, V). Truncated normal distributions clamp values beyond two standard deviations to prevent rare extreme outliers.</p><h3>Biases initialization</h3><p>Biases are typically initialized to zero. For layers preceding ReLU, small positive values (e.g. 0.01) were historically tested to avoid immediate dead units, but standard modern practice pairs zero-bias with He normal weights.</p>",
    "quiz": {
      "q": "Why does He/Kaiming initialization use twice the variance of standard linear initialization?",
      "options": [
        "Because ReLU zeros out approximately half of all activations, halving output variance",
        "To allow twice as many weights to be updated in parallel",
        "Because backward gradients through linear layers are doubled"
      ],
      "answer": 0,
      "why": "ReLU sets negative inputs to zero, cutting active variance in half; doubling weight variance restores unit variance across layers."
    },
    "cards": [
      ["Why is zero weight initialization fatal for hidden layers?", "Identical weights produce identical gradients; all neurons remain symmetric duplicates forever."],
      ["What is fan_in and fan_out?", "fan_in is the number of input connections; fan_out is the number of output connections for a layer."],
      ["When to choose Xavier vs He initialization?", "Xavier for symmetric activations like tanh or sigmoid; He for rectified activations like ReLU or LeakyReLU."],
      ["How is uniform initialization limit related to variance?", "For uniform [-L, L], Var = L^2 / 3, so L = sqrt(3 * Var)."],
      ["Why truncate normal initialization?", "Clamping beyond 2 standard deviations eliminates outlier weights that could cause localized gradient explosion."]
    ],
    "prerequisites": ["activations", "backprop"],
    "sources": [
      ["Glorot & Bengio (2010) Understanding the difficulty of training deep feedforward neural networks", "http://proceedings.mlr.press/v9/glorot10a.html"],
      ["He et al. (2015) Delving Deep into Rectifiers", "https://arxiv.org/abs/1502.01852"]
    ],
    "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n\n// Calculate standard deviations and uniform bounds for Xavier (Glorot) vs He (Kaiming)\nstruct InitBounds {\n    double std_normal;\n    double limit_uniform;\n};\n\nInitBounds xavier_init(int fan_in, int fan_out) {\n    // Xavier: Var = 2 / (fan_in + fan_out)\n    double var = 2.0 / static_cast<double>(fan_in + fan_out);\n    double std_dev = std::sqrt(var);\n    double limit = std::sqrt(3.0) * std_dev; // Uniform [-limit, limit] has variance = limit^2 / 3\n    return {std_dev, limit};\n}\n\nInitBounds he_init(int fan_in) {\n    // He / Kaiming (for ReLU): Var = 2 / fan_in\n    double var = 2.0 / static_cast<double>(fan_in);\n    double std_dev = std::sqrt(var);\n    double limit = std::sqrt(3.0) * std_dev;\n    return {std_dev, limit};\n}\n\nint main() {\n    std::cout << std::fixed << std::setprecision(6);\n\n    const int fan_in = 512;\n    const int fan_out = 256;\n\n    InitBounds xavier = xavier_init(fan_in, fan_out);\n    InitBounds he = he_init(fan_in);\n\n    std::cout << \"Layer dimensions: fan_in = \" << fan_in << \", fan_out = \" << fan_out << '\\n';\n    std::cout << \"Xavier / Glorot (tanh / sigmoid):\\n\";\n    std::cout << \"  Normal std: \" << xavier.std_normal << '\\n';\n    std::cout << \"  Uniform limit: +/- \" << xavier.limit_uniform << '\\n';\n\n    std::cout << \"He / Kaiming (ReLU):\\n\";\n    std::cout << \"  Normal std: \" << he.std_normal << '\\n';\n    std::cout << \"  Uniform limit: +/- \" << he.limit_uniform << '\\n';\n\n    // Verify expected relationship: He variance is larger by factor (fan_in+fan_out)/fan_in for same fan_in\n    double expected_he_std = std::sqrt(2.0 / 512.0);\n    std::cout << \"Verification He std: \" << expected_he_std << '\\n';\n\n    return (std::abs(he.std_normal - expected_he_std) < 1e-6) ? 0 : 1;\n}\n"
  }
]);