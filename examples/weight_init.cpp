#include <cmath>
#include <iomanip>
#include <iostream>

// Calculate standard deviations and uniform bounds for Xavier (Glorot) vs He (Kaiming)
struct InitBounds {
    double std_normal;
    double limit_uniform;
};

InitBounds xavier_init(int fan_in, int fan_out) {
    // Xavier: Var = 2 / (fan_in + fan_out)
    double var = 2.0 / static_cast<double>(fan_in + fan_out);
    double std_dev = std::sqrt(var);
    double limit = std::sqrt(3.0) * std_dev; // Uniform [-limit, limit] has variance = limit^2 / 3
    return {std_dev, limit};
}

InitBounds he_init(int fan_in) {
    // He / Kaiming (for ReLU): Var = 2 / fan_in
    double var = 2.0 / static_cast<double>(fan_in);
    double std_dev = std::sqrt(var);
    double limit = std::sqrt(3.0) * std_dev;
    return {std_dev, limit};
}

int main() {
    std::cout << std::fixed << std::setprecision(6);

    const int fan_in = 512;
    const int fan_out = 256;

    InitBounds xavier = xavier_init(fan_in, fan_out);
    InitBounds he = he_init(fan_in);

    std::cout << "Layer dimensions: fan_in = " << fan_in << ", fan_out = " << fan_out << '\n';
    std::cout << "Xavier / Glorot (tanh / sigmoid):\n";
    std::cout << "  Normal std: " << xavier.std_normal << '\n';
    std::cout << "  Uniform limit: +/- " << xavier.limit_uniform << '\n';

    std::cout << "He / Kaiming (ReLU):\n";
    std::cout << "  Normal std: " << he.std_normal << '\n';
    std::cout << "  Uniform limit: +/- " << he.limit_uniform << '\n';

    // Verify expected relationship: He variance is larger by factor (fan_in+fan_out)/fan_in for same fan_in
    double expected_he_std = std::sqrt(2.0 / 512.0);
    std::cout << "Verification He std: " << expected_he_std << '\n';

    return (std::abs(he.std_normal - expected_he_std) < 1e-6) ? 0 : 1;
}
