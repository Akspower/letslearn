#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

// Demonstrate gradient scaling, norm calculation, and clipping
double l2_norm(const std::vector<double>& grads) {
    double sum = 0.0;
    for (double g : grads) {
        sum += g * g;
    }
    return std::sqrt(sum);
}

void clip_by_norm(std::vector<double>& grads, double max_norm) {
    double norm = l2_norm(grads);
    if (norm > max_norm && norm > 0.0) {
        double scale = max_norm / norm;
        for (double& g : grads) {
            g *= scale;
        }
    }
}

int main() {
    std::cout << std::fixed << std::setprecision(6);

    // Simulated 5-layer network gradients without skip connection
    // Let each layer have derivative weight = 0.25 (e.g. saturating sigmoid)
    const int layers = 5;
    std::vector<double> layer_grads(layers);
    double signal = 1.0;
    for (int i = layers - 1; i >= 0; --i) {
        signal *= 0.25; // vanishing gradient
        layer_grads[i] = signal;
    }

    std::cout << "Vanishing gradient chain (factor 0.25):\n";
    for (int i = 0; i < layers; ++i) {
        std::cout << "  Layer " << i << " grad: " << layer_grads[i] << '\n';
    }

    // Now simulate an exploding gradient case
    std::vector<double> exploding_grads = {15.2, -42.8, 88.5, -12.1, 55.4};
    double pre_norm = l2_norm(exploding_grads);
    std::cout << "Exploding gradient pre-clip L2 norm: " << pre_norm << '\n';

    const double max_norm = 10.0;
    clip_by_norm(exploding_grads, max_norm);
    double post_norm = l2_norm(exploding_grads);
    std::cout << "Post-clip L2 norm (target " << max_norm << "): " << post_norm << '\n';
    std::cout << "Clipped grads:\n";
    for (size_t i = 0; i < exploding_grads.size(); ++i) {
        std::cout << "  [" << i << "] " << exploding_grads[i] << '\n';
    }

    return (std::abs(post_norm - max_norm) < 1e-5) ? 0 : 1;
}

