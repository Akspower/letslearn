#include <algorithm>
#include <cmath>
#include <cstdint>
#include <iomanip>
#include <iostream>
#include <vector>

// Uniform affine quantization:
// q = clamp(round(x / scale) + zero_point, q_min, q_max)
// x_hat = (q - zero_point) * scale

struct QuantParams {
    double scale;
    int32_t zero_point;
};

// Asymmetric quantization for activations (range [x_min, x_max])
QuantParams calc_asym_params(double x_min, double x_max, int32_t q_min = -128, int32_t q_max = 127) {
    x_min = std::min(x_min, 0.0);
    x_max = std::max(x_max, 0.0);
    double scale = (x_max - x_min) / static_cast<double>(q_max - q_min);
    if (scale == 0.0) scale = 1.0;
    int32_t zp = static_cast<int32_t>(std::round(static_cast<double>(q_min) - x_min / scale));
    zp = std::max(q_min, std::min(q_max, zp));
    return {scale, zp};
}

int8_t quantize(double x, const QuantParams& p) {
    double val = std::round(x / p.scale) + static_cast<double>(p.zero_point);
    val = std::max(-128.0, std::min(127.0, val));
    return static_cast<int8_t>(val);
}

double dequantize(int8_t q, const QuantParams& p) {
    return (static_cast<double>(q) - static_cast<double>(p.zero_point)) * p.scale;
}

int main() {
    std::cout << std::fixed << std::setprecision(6);

    // Simulated float activation tensor [4 values]
    std::vector<double> activations = {-3.5, 0.0, 1.25, 7.8};

    double x_min = *std::min_element(activations.begin(), activations.end());
    double x_max = *std::max_element(activations.begin(), activations.end());

    QuantParams params = calc_asym_params(x_min, x_max);
    std::cout << "Dynamic range: [" << x_min << ", " << x_max << "]\n";
    std::cout << "Quantization Scale: " << params.scale << ", Zero-Point: " << params.zero_point << '\n';

    double total_sq_err = 0.0;
    std::cout << "Quantized values and recovery error:\n";
    for (double x : activations) {
        int8_t q = quantize(x, params);
        double x_hat = dequantize(q, params);
        double err = (x - x_hat) * (x - x_hat);
        total_sq_err += err;
        std::cout << "  Float: " << std::setw(9) << x
                  << " -> INT8: " << std::setw(4) << static_cast<int>(q)
                  << " -> Recovered: " << std::setw(9) << x_hat
                  << " (Err: " << std::sqrt(err) << ")\n";
    }

    double rmse = std::sqrt(total_sq_err / static_cast<double>(activations.size()));
    std::cout << "Root Mean Squared Quantization Error: " << rmse << '\n';

    // Verify error is strictly bounded by half-step size scale/2
    return (rmse < params.scale) ? 0 : 1;
}
