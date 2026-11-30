#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>

// Reverse-mode autodiff for a tiny two-layer network.
// Forward: z1 = w1*x + b1 (affine), a1 = relu(z1) (activation)
//          z2 = w2*a1 + b2 (affine), L = 0.5*(z2 - target)^2 (loss)
// Backward: chain rule accumulates gradients from L back to w1, b1.
// Edit x, target, w1, b1, w2, b2 to explore gradient flow.

double relu(double x) { return x > 0 ? x : 0.0; }
double relu_grad(double x) { return x > 0 ? 1.0 : 0.0; }

int main() {
    // Inputs and parameters – edit these
    const double x      = 2.0;
    const double target = 1.0;
    const double w1 = 0.5,  b1 = -0.3;
    const double w2 = 0.8,  b2 =  0.1;
    const double clip  = 1.0;   // gradient clip threshold (global parameter L2 norm)

    std::cout << std::fixed << std::setprecision(6);

    // ---- Forward pass ----
    const double z1 = w1 * x + b1;
    const double a1 = relu(z1);
    const double z2 = w2 * a1 + b2;
    const double loss = 0.5 * (z2 - target) * (z2 - target);

    std::cout << "forward z1 " << z1 << "\n";
    std::cout << "forward a1 (relu) " << a1 << "\n";
    std::cout << "forward z2 " << z2 << "\n";
    std::cout << "loss " << loss << "\n";

    // ---- Backward pass (reverse mode) ----
    // dL/dz2 = z2 - target
    const double dL_dz2 = z2 - target;
    // dL/dw2 = dL/dz2 * a1
    const double dL_dw2 = dL_dz2 * a1;
    // dL/db2 = dL/dz2
    const double dL_db2 = dL_dz2;
    // dL/da1 = dL/dz2 * w2
    const double dL_da1 = dL_dz2 * w2;
    // dL/dz1 = dL/da1 * relu'(z1)   <- chain rule through activation
    const double dL_dz1 = dL_da1 * relu_grad(z1);
    // dL/dw1 = dL/dz1 * x
    const double dL_dw1 = dL_dz1 * x;
    // dL/db1 = dL/dz1
    const double dL_db1 = dL_dz1;
    // dL/dx  = dL/dz1 * w1  (leaf, not updated but useful to inspect)
    const double dL_dx  = dL_dz1 * w1;

    std::cout << "grad dL/dz2 " << dL_dz2 << "\n";
    std::cout << "grad dL/dw2 " << dL_dw2 << "\n";
    std::cout << "grad dL/db2 " << dL_db2 << "\n";
    std::cout << "grad dL/da1 " << dL_da1 << "\n";
    std::cout << "grad dL/dz1 (thru relu) " << dL_dz1 << "\n";
    std::cout << "grad dL/dw1 " << dL_dw1 << "\n";
    std::cout << "grad dL/db1 " << dL_db1 << "\n";
    std::cout << "grad dL/dx  " << dL_dx  << "\n";

    // ---- Finite-difference check for dL/dw1 ----
    const double h = 1e-5;
    const auto fwd = [&](double w1_p) {
        const double z1p = w1_p * x + b1;
        const double a1p = relu(z1p);
        const double z2p = w2 * a1p + b2;
        return 0.5 * (z2p - target) * (z2p - target);
    };
    const double fd_dw1 = (fwd(w1 + h) - fwd(w1 - h)) / (2.0 * h);
    std::cout << "finite-diff dL/dw1 " << fd_dw1 << "\n";
    std::cout << "analytic vs finite-diff error " << std::abs(dL_dw1 - fd_dw1) << "\n";

    // ---- Gradient clipping demo ----
    // Clip by global L2 norm across all parameters
    const double gnorm = std::sqrt(dL_dw1*dL_dw1 + dL_db1*dL_db1 +
                                   dL_dw2*dL_dw2 + dL_db2*dL_db2);
    const double scale = (gnorm > clip) ? clip / gnorm : 1.0;
    std::cout << "gradient L2 norm " << gnorm << "\n";
    std::cout << "clip scale " << scale << "\n";
    std::cout << "dL/dw1 after clip " << dL_dw1 * scale << "\n";

    // ---- Vanishing gradient demo: 10-layer chain ----
    // Each layer multiplies gradient by a small slope (e.g. sigmoid-like 0.25)
    double g = 1.0;
    const double slope = 0.25; // maximum sigmoid derivative at zero; saturation has a smaller derivative
    for (int i = 0; i < 10; ++i) g *= slope;
    std::cout << "gradient after 10 sigmoid-slope multiplications " << g << "\n";

    // Validation: finite-difference error should be small
    return std::abs(dL_dw1 - fd_dw1) < 1e-6 ? 0 : 1;
}
