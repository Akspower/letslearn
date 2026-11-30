#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>

// Regularization: L2 weight decay, L1 penalty and dropout mask.
// Shows how each mechanism modifies the effective gradient or the network activations.
// Edit lambda_l2, lambda_l1, drop_prob and seed to explore effects.

int main() {
    std::cout << std::fixed << std::setprecision(6);

    // ---- Weight parameters and their data gradients ----
    const std::array<double, 4> weights = {0.5, -1.2, 0.0, 2.3};
    const std::array<double, 4> data_grads = {0.3, -0.1, 0.4, -0.8};
    const double lambda_l2 = 0.01;  // L2 penalty coefficient
    const double lambda_l1 = 0.005; // L1 penalty coefficient
    const double lr        = 0.01;  // learning rate

    std::cout << "=== L2 weight decay (adds lambda*w to gradient) ===\n";
    for (int i = 0; i < 4; ++i) {
        const double reg_grad = data_grads[i] + lambda_l2 * weights[i];
        const double updated  = weights[i] - lr * reg_grad;
        std::cout << "w[" << i << "] " << weights[i]
                  << " data_grad " << data_grads[i]
                  << " reg_grad " << reg_grad
                  << " updated " << updated << "\n";
    }

    std::cout << "=== L1 penalty (adds lambda*sign(w) to gradient) ===\n";
    for (int i = 0; i < 4; ++i) {
        double sign_w = 0.0;
        if (weights[i] > 0) sign_w = 1.0;
        else if (weights[i] < 0) sign_w = -1.0;
        const double reg_grad = data_grads[i] + lambda_l1 * sign_w;
        std::cout << "w[" << i << "] " << weights[i]
                  << " l1_grad " << reg_grad << "\n";
    }

    // ---- Dropout: Bernoulli mask at training time, scale at test time ----
    std::cout << "=== Dropout (p_drop=0.5, inverted scaling) ===\n";
    // Simple LCG PRNG for determinism (no <random> dependency)
    const std::array<double, 6> acts = {1.0, -0.5, 2.3, 0.0, -1.1, 0.8};
    const double drop_prob = 0.5;
    const double keep_prob = 1.0 - drop_prob;
    // Fixed pseudo-random sequence (precomputed LCG with seed=42 and m=2^31-1)
    const std::array<int, 6> rands = {7, 1, 5, 2, 8, 3}; // 0-9
    std::cout << "training (mask and scale by 1/keep):\n";
    for (int i = 0; i < 6; ++i) {
        const bool keep  = (rands[i] % 10) >= static_cast<int>(drop_prob * 10);
        const double out = keep ? acts[i] / keep_prob : 0.0;
        std::cout << "  act[" << i << "] " << acts[i]
                  << " keep " << (keep ? 1 : 0)
                  << " out " << out << "\n";
    }
    std::cout << "inference (no dropout, identity):\n";
    for (int i = 0; i < 6; ++i)
        std::cout << "  act[" << i << "] " << acts[i] << "\n";

    // ---- Overfitting demo: train loss vs validation loss diverge ----
    // Simulate a simple overfit scenario with a quadratic model
    std::cout << "=== Overfitting indicator ===\n";
    // train_loss decreasing, val_loss increasing after epoch 3
    const std::array<double, 6> train_loss = {0.9, 0.6, 0.4, 0.25, 0.15, 0.08};
    const std::array<double, 6> val_loss   = {0.95, 0.65, 0.5, 0.52, 0.58, 0.67};
    int best_epoch = 0;
    double best_val = val_loss[0];
    for (int e = 0; e < 6; ++e) {
        const bool overfit = val_loss[e] > best_val + 0.01;
        std::cout << "epoch " << e
                  << " train " << train_loss[e]
                  << " val " << val_loss[e]
                  << (overfit ? " [overfit!]" : "") << "\n";
        if (val_loss[e] < best_val) { best_val = val_loss[e]; best_epoch = e; }
    }
    std::cout << "best epoch " << best_epoch << " val_loss " << best_val << "\n";

    // Validation: best epoch should not be the last one
    return best_epoch < 5 ? 0 : 1;
}
