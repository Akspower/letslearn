#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>

// ML learning setup: vocabulary and training workflow.
// Traces one sample through feature extraction, forward pass, loss, gradient
// and a parameter update. Illustrates epoch/batch/iteration counting.
// Edit num_epochs, batch_size and lr to explore.

int main() {
    std::cout << std::fixed << std::setprecision(6);

    // ---- Dataset ----
    // 6 samples: each has 2 features [x0, x1] and a scalar label y.
    // Task: regression. Architecture: single linear layer. Training method: SGD.
    const int N = 6, F = 2;
    const std::array<double, 12> X = {
        1.0, 2.0,   // sample 0
        3.0, 4.0,   // sample 1
        5.0, 6.0,   // sample 2
        7.0, 8.0,   // sample 3
        2.0, 1.0,   // sample 4
        4.0, 3.0,   // sample 5
    };
    const std::array<double, 6> Y = {3.0, 7.0, 11.0, 15.0, 3.0, 7.0};

    // Splits: indices 0-3 train, 4-5 validation
    const int N_train = 4, N_val = 2;

    // ---- Hyperparameters ----
    const int num_epochs = 3;
    const int batch_size = 2;
    const double lr = 0.01;

    // ---- Parameters: w[0], w[1], b ----
    double w0 = 0.1, w1 = 0.1, b = 0.0;

    std::cout << "=== Training ===\n";
    for (int epoch = 0; epoch < num_epochs; ++epoch) {
        double epoch_loss = 0.0;
        int iteration = 0;
        // Mini-batch SGD over training set
        for (int start = 0; start < N_train; start += batch_size) {
            const int end = start + batch_size;
            double gw0 = 0.0, gw1 = 0.0, gb = 0.0, batch_loss = 0.0;
            for (int i = start; i < end; ++i) {
                const double pred = w0 * X[i * F] + w1 * X[i * F + 1] + b;
                const double err  = pred - Y[i];
                batch_loss += 0.5 * err * err;
                gw0 += err * X[i * F];
                gw1 += err * X[i * F + 1];
                gb  += err;
            }
            const int bs = end - start;
            gw0 /= bs; gw1 /= bs; gb /= bs; batch_loss /= bs;
            // Parameter update
            w0 -= lr * gw0;
            w1 -= lr * gw1;
            b  -= lr * gb;
            epoch_loss += batch_loss;
            std::cout << "epoch " << epoch << " batch " << iteration
                      << " loss " << batch_loss << "\n";
            ++iteration;
        }
        const int num_batches = N_train / batch_size;
        std::cout << "epoch " << epoch << " avg_train_loss "
                  << epoch_loss / num_batches << "\n";
    }

    // ---- Validation ----
    std::cout << "=== Validation ===\n";
    double val_loss = 0.0;
    for (int i = N_train; i < N; ++i) {
        const double pred = w0 * X[i * F] + w1 * X[i * F + 1] + b;
        const double err  = pred - Y[i];
        val_loss += 0.5 * err * err;
        std::cout << "val sample " << i << " pred " << pred
                  << " label " << Y[i] << " error " << err << "\n";
    }
    std::cout << "val_loss " << val_loss / N_val << "\n";

    // ---- Parameter and hyperparameter report ----
    std::cout << "=== Final parameters ===\n";
    std::cout << "w0 " << w0 << " w1 " << w1 << " b " << b << "\n";
    std::cout << "=== Hyperparameters ===\n";
    std::cout << "num_epochs " << num_epochs
              << " batch_size " << batch_size
              << " lr " << lr << "\n";
    const int iterations_per_epoch = N_train / batch_size;
    const int total_iterations = num_epochs * iterations_per_epoch;
    std::cout << "total iterations " << total_iterations << "\n";

    // Validation: loss should be finite
    return std::isfinite(val_loss) ? 0 : 1;
}
