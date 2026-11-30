#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

// Simulate a Bottleneck Residual Block with skip connection
// y = relu(F(x) + x) where F(x) = W2 * relu(W1 * x)
// Gradient: dL/dx = dL/dy * (1 + dF/dx) -- identity ensures gradient signal never collapses to zero

double relu(double v) {
    return v > 0.0 ? v : 0.0;
}

double relu_grad(double v) {
    return v > 0.0 ? 1.0 : 0.0;
}

int main() {
    std::cout << std::fixed << std::setprecision(6);

    // Scalar illustration of bottleneck residual unit
    double x = 1.2;
    double w1 = 0.5; // 1x1 reduce
    double w2 = 1.4; // 3x3 + 1x1 expand

    // Forward through residual branch F(x)
    double z1 = w1 * x;
    double a1 = relu(z1);
    double fx = w2 * a1;

    // Additive skip connection
    double sum = fx + x;
    double y = relu(sum);

    std::cout << "Input x: " << x << '\n';
    std::cout << "Branch F(x): " << fx << '\n';
    std::cout << "Sum (F(x) + x): " << sum << '\n';
    std::cout << "Output y: " << y << '\n';

    // Upstream gradient from subsequent layers
    double dL_dy = 1.0;
    double dL_dsum = dL_dy * relu_grad(sum);

    // Gradient through residual branch
    double dL_dfx = dL_dsum;
    double dL_da1 = dL_dfx * w2;
    double dL_dz1 = dL_da1 * relu_grad(z1);
    double dL_dx_branch = dL_dz1 * w1;

    // Gradient through identity shortcut
    double dL_dx_skip = dL_dsum * 1.0;

    // Total gradient back to input x
    double dL_dx_total = dL_dx_branch + dL_dx_skip;

    std::cout << "Gradient via branch: " << dL_dx_branch << '\n';
    std::cout << "Gradient via identity skip: " << dL_dx_skip << '\n';
    std::cout << "Total dL/dx: " << dL_dx_total << '\n';

    // Even if branch weights were zero (untrained block), identity passes 1.0 gradient!
    double zero_w_branch_grad = 0.0;
    double zero_w_total_grad = zero_w_branch_grad + dL_dx_skip;
    std::cout << "Zero-branch total grad highway: " << zero_w_total_grad << '\n';

    return (dL_dx_total == dL_dx_branch + dL_dx_skip && dL_dx_skip == 1.0) ? 0 : 1;
}

