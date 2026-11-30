#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

// Feature Pyramid Network (FPN) top-down lateral pathway simulation
// Backbone feature maps:
// C3: 8x8 spatial, stride 8
// C4: 4x4 spatial, stride 16
// C5: 2x2 spatial, stride 32
//
// FPN construction:
// P5 = Conv1x1(C5)
// P4 = Conv1x1(C4) + Upsample2x(P5)
// P3 = Conv1x1(C3) + Upsample2x(P4)

// 2x Nearest-neighbor upsampling for a 1D row (illustrative spatial grid)
std::vector<double> upsample_2x(const std::vector<double>& in) {
    std::vector<double> out(in.size() * 2);
    for (size_t i = 0; i < in.size(); ++i) {
        out[2 * i] = in[i];
        out[2 * i + 1] = in[i];
    }
    return out;
}

// 1x1 conv simulation (scalar scale factor)
std::vector<double> conv_1x1(const std::vector<double>& in, double weight) {
    std::vector<double> out(in.size());
    for (size_t i = 0; i < in.size(); ++i) {
        out[i] = in[i] * weight;
    }
    return out;
}

std::vector<double> add_tensors(const std::vector<double>& a, const std::vector<double>& b) {
    std::vector<double> out(a.size());
    for (size_t i = 0; i < a.size(); ++i) {
        out[i] = a[i] + b[i];
    }
    return out;
}

int main() {
    std::cout << std::fixed << std::setprecision(6);

    // C5: coarse resolution (2 elements), high semantic level
    std::vector<double> C5 = {10.0, 20.0};
    // C4: medium resolution (4 elements)
    std::vector<double> C4 = {1.0, 2.0, 3.0, 4.0};
    // C3: fine resolution (8 elements), low semantic level
    std::vector<double> C3 = {0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8};

    const double lateral_weight = 0.5;

    // Top-down path
    // 1. P5 is projection of C5
    std::vector<double> P5 = conv_1x1(C5, lateral_weight);

    // 2. P4 = lateral(C4) + upsample(P5)
    std::vector<double> P5_up = upsample_2x(P5);
    std::vector<double> C4_lat = conv_1x1(C4, lateral_weight);
    std::vector<double> P4 = add_tensors(C4_lat, P5_up);

    // 3. P3 = lateral(C3) + upsample(P4)
    std::vector<double> P4_up = upsample_2x(P4);
    std::vector<double> C3_lat = conv_1x1(C3, lateral_weight);
    std::vector<double> P3 = add_tensors(C3_lat, P4_up);

    std::cout << "P5 (size " << P5.size() << ", stride 32):\n";
    for (double v : P5) std::cout << "  " << v;
    std::cout << '\n';

    std::cout << "P4 (size " << P4.size() << ", stride 16):\n";
    for (double v : P4) std::cout << "  " << v;
    std::cout << '\n';

    std::cout << "P3 (size " << P3.size() << ", stride 8):\n";
    for (double v : P3) std::cout << "  " << v;
    std::cout << '\n';

    return (P5.size() == 2 && P4.size() == 4 && P3.size() == 8) ? 0 : 1;
}

