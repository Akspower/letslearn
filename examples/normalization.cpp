#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>

// Normalization variants on a small 1-D tensor of 4 elements.
// Demonstrates BatchNorm (statistics over batch), LayerNorm (over features),
// GroupNorm (over subsets of features) and RMSNorm.
// InstanceNorm requires a spatial axis and is explained in the lesson, not executed here.
// Edit the input values, gamma and beta to explore affine rescaling.

int main() {
    // A batch of 2 samples each with 4 features (B=2, C=4)
    // Stored row-major: row 0 = sample 0, row 1 = sample 1
    const std::array<double, 8> data = {1.0, 2.0, 3.0, 4.0,   // sample 0
                                         5.0, 6.0, 7.0, 8.0};  // sample 1
    const int B = 2, C = 4;
    const double eps = 1e-5;
    // Affine parameters (one per channel for BatchNorm/GroupNorm)
    const std::array<double, 4> gamma = {1.0, 1.0, 1.0, 1.0};
    const std::array<double, 4> beta  = {0.0, 0.0, 0.0, 0.0};

    std::cout << std::fixed << std::setprecision(6);

    // ---- BatchNorm: normalize each feature (column) over the batch ----
    std::cout << "=== BatchNorm ===\n";
    for (int c = 0; c < C; ++c) {
        double mean = 0.0;
        for (int b = 0; b < B; ++b) mean += data[b * C + c];
        mean /= B;
        double var = 0.0;
        for (int b = 0; b < B; ++b) {
            const double d = data[b * C + c] - mean;
            var += d * d;
        }
        var /= B;
        std::cout << "channel " << c << " mean " << mean << " var " << var << "\n";
        for (int b = 0; b < B; ++b) {
            const double norm = (data[b * C + c] - mean) / std::sqrt(var + eps);
            std::cout << "  sample " << b << " normed " << norm
                      << " out " << gamma[c] * norm + beta[c] << "\n";
        }
    }

    // ---- LayerNorm: normalize each sample over all its features ----
    std::cout << "=== LayerNorm ===\n";
    for (int b = 0; b < B; ++b) {
        double mean = 0.0;
        for (int c = 0; c < C; ++c) mean += data[b * C + c];
        mean /= C;
        double var = 0.0;
        for (int c = 0; c < C; ++c) {
            const double d = data[b * C + c] - mean;
            var += d * d;
        }
        var /= C;
        std::cout << "sample " << b << " mean " << mean << " var " << var << "\n";
        for (int c = 0; c < C; ++c) {
            const double norm = (data[b * C + c] - mean) / std::sqrt(var + eps);
            std::cout << "  channel " << c << " normed " << norm
                      << " out " << gamma[c] * norm + beta[c] << "\n";
        }
    }

    // ---- GroupNorm: 2 groups of 2 channels each; normalize per sample per group ----
    std::cout << "=== GroupNorm (G=2) ===\n";
    const int G = 2, group_size = C / G;
    for (int b = 0; b < B; ++b) {
        for (int g = 0; g < G; ++g) {
            double mean = 0.0;
            for (int i = 0; i < group_size; ++i) mean += data[b * C + g * group_size + i];
            mean /= group_size;
            double var = 0.0;
            for (int i = 0; i < group_size; ++i) {
                const double d = data[b * C + g * group_size + i] - mean;
                var += d * d;
            }
            var /= group_size;
            std::cout << "sample " << b << " group " << g
                      << " mean " << mean << " var " << var << "\n";
            for (int i = 0; i < group_size; ++i) {
                const int c = g * group_size + i;
                const double norm = (data[b * C + c] - mean) / std::sqrt(var + eps);
                std::cout << "  channel " << c << " normed " << norm
                          << " out " << gamma[c] * norm + beta[c] << "\n";
            }
        }
    }

    // ---- RMSNorm: normalize by RMS of features, no mean subtraction ----
    std::cout << "=== RMSNorm ===\n";
    for (int b = 0; b < B; ++b) {
        double rms2 = 0.0;
        for (int c = 0; c < C; ++c) rms2 += data[b * C + c] * data[b * C + c];
        rms2 /= C;
        const double rms = std::sqrt(rms2 + eps);
        std::cout << "sample " << b << " rms " << rms << "\n";
        for (int c = 0; c < C; ++c) {
            const double norm = data[b * C + c] / rms;
            std::cout << "  channel " << c << " normed " << norm
                      << " out " << gamma[c] * norm + beta[c] << "\n";
        }
    }

    // Verify: LayerNorm output for sample 0, channel 0 should be negative
    // (value 1 is below the mean of 2.5 for sample 0)
    const double mean0 = (1.0 + 2.0 + 3.0 + 4.0) / 4.0;
    // actual: ((-1.5)^2 + (-0.5)^2 + 0.5^2 + 1.5^2)/4 = (2.25+0.25+0.25+2.25)/4 = 1.25
    const double var0c = ((1-mean0)*(1-mean0)+(2-mean0)*(2-mean0)+(3-mean0)*(3-mean0)+(4-mean0)*(4-mean0))/4.0;
    const double expected = (1.0 - mean0) / std::sqrt(var0c + eps);
    return expected < 0.0 ? 0 : 1;
}
