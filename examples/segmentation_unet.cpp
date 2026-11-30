#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

// Semantic segmentation mask loss calculation: BCE + Dice Loss
// Dice coefficient = (2 * |P ∩ G| + eps) / (|P| + |G| + eps)
// Dice loss = 1 - Dice coefficient

double sigmoid(double x) {
    if (x >= 0.0) return 1.0 / (1.0 + std::exp(-x));
    double e = std::exp(x);
    return e / (1.0 + e);
}

int main() {
    std::cout << std::fixed << std::setprecision(6);

    // Simulated 4-pixel output mask (e.g. lane line segmentation)
    // Ground truth binary mask: 1 = lane, 0 = road
    std::vector<double> targets = {1.0, 1.0, 0.0, 0.0};

    // Raw logits from segmentation head
    std::vector<double> logits = {2.2, 0.8, -1.5, -3.0};

    // Forward probabilities
    std::vector<double> preds(logits.size());
    for (size_t i = 0; i < logits.size(); ++i) {
        preds[i] = sigmoid(logits[i]);
    }

    std::cout << "Pixel predictions vs targets:\n";
    for (size_t i = 0; i < preds.size(); ++i) {
        std::cout << "  Pixel " << i << ": pred=" << preds[i]
                  << " (target=" << targets[i] << ")\n";
    }

    // Binary Cross Entropy (BCE) Loss
    double bce_loss = 0.0;
    for (size_t i = 0; i < preds.size(); ++i) {
        double p = std::max(1e-7, std::min(1.0 - 1e-7, preds[i]));
        double y = targets[i];
        bce_loss += -(y * std::log(p) + (1.0 - y) * std::log(1.0 - p));
    }
    bce_loss /= static_cast<double>(preds.size());

    // Dice Loss
    const double eps = 1e-5;
    double intersection = 0.0;
    double sum_preds = 0.0;
    double sum_targets = 0.0;

    for (size_t i = 0; i < preds.size(); ++i) {
        intersection += preds[i] * targets[i];
        sum_preds += preds[i];
        sum_targets += targets[i];
    }

    double dice_coeff = (2.0 * intersection + eps) / (sum_preds + sum_targets + eps);
    double dice_loss = 1.0 - dice_coeff;

    // Combined Loss: 0.5 * BCE + 0.5 * Dice
    double total_loss = 0.5 * bce_loss + 0.5 * dice_loss;

    std::cout << "BCE loss: " << bce_loss << '\n';
    std::cout << "Dice coefficient: " << dice_coeff << " (Dice loss: " << dice_loss << ")\n";
    std::cout << "Combined segmentation loss: " << total_loss << '\n';

    return (total_loss > 0.0 && dice_coeff > 0.5) ? 0 : 1;
}
