#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

// Simulate Operator Fusion: Conv1D + BatchNorm + ReLU
// Unfused:
//   1. Conv: y = w * x + b
//   2. BN:   z = (y - mean) / sqrt(var + eps) * gamma + beta
//   3. ReLU: a = max(0, z)
// Fused:
//   w_fused = w * gamma / sqrt(var + eps)
//   b_fused = (b - mean) * gamma / sqrt(var + eps) + beta
//   Single step: a = max(0, w_fused * x + b_fused)

int main() {
    std::cout << std::fixed << std::setprecision(6);

    const double x = 2.4;
    const double w = 1.5;
    const double b = -0.5;

    // BatchNorm trained running parameters
    const double mean = 2.8;
    const double var = 1.44;
    const double gamma = 1.2;
    const double beta = 0.3;
    const double eps = 1e-5;

    // 1. Algebraic unfused reference (no GPU memory passes measured)
    double conv_out = w * x + b; // 1.5 * 2.4 - 0.5 = 3.1
    double inv_std = gamma / std::sqrt(var + eps);
    double bn_out = (conv_out - mean) * inv_std + beta;
    double unfused_result = bn_out > 0.0 ? bn_out : 0.0;

    // 2. Algebraically folded reference (no kernel execution measured)
    double w_fused = w * inv_std;
    double b_fused = (b - mean) * inv_std + beta;
    double fused_linear = w_fused * x + b_fused;
    double fused_result = fused_linear > 0.0 ? fused_linear : 0.0;

    std::cout << "Unfused pipeline intermediate values:\n";
    std::cout << "  Conv: " << conv_out << " -> BN: " << bn_out << " -> ReLU: " << unfused_result << '\n';

    std::cout << "Fused operator weights:\n";
    std::cout << "  w_fused: " << w_fused << ", b_fused: " << b_fused << '\n';
    std::cout << "  Fused result: " << fused_result << '\n';

    double diff = std::abs(unfused_result - fused_result);
    std::cout << "Discrepancy (Parity check): " << diff << '\n';

    return (diff < 1e-6) ? 0 : 1;
}
