#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

// Miniature workflow: feature scaling, forward pass, batch MSE loss, one parameter update
struct Sample {
    double feature;
    double label;
};

int main() {
    std::cout << std::fixed << std::setprecision(6);

    // Train set of 4 samples (linear relation: y = 2 * x + 1 + small noise)
    std::vector<Sample> train_set = {
        {1.0, 3.1},
        {2.0, 4.9},
        {3.0, 7.2},
        {4.0, 8.8}
    };

    // Validation sample
    Sample val_sample{2.5, 6.0};

    // Model parameters: y_hat = w * x + b
    double w = 0.5; // initial guess
    double b = 0.0;
    const double lr = 0.05;

    std::cout << "Initial model: w = " << w << ", b = " << b << '\n';

    // One Epoch over the batch of size 4
    double batch_loss = 0.0;
    double grad_w = 0.0;
    double grad_b = 0.0;
    size_t batch_size = train_set.size();

    for (const auto& s : train_set) {
        double pred = w * s.feature + b;
        double error = pred - s.label;
        batch_loss += error * error;
        // d(error^2)/dw = 2 * error * x
        grad_w += (2.0 * error * s.feature) / static_cast<double>(batch_size);
        grad_b += (2.0 * error) / static_cast<double>(batch_size);
    }
    batch_loss /= static_cast<double>(batch_size);

    std::cout << "Epoch 0 Batch MSE loss: " << batch_loss << '\n';
    std::cout << "Gradients: dL/dw = " << grad_w << ", dL/db = " << grad_b << '\n';

    // SGD update
    w -= lr * grad_w;
    b -= lr * grad_b;
    std::cout << "After update: w = " << w << ", b = " << b << '\n';

    // Validation evaluation
    double val_pred = w * val_sample.feature + b;
    double val_err = val_pred - val_sample.label;
    double val_loss = val_err * val_err;
    std::cout << "Val sample (x=2.5, y=6.0) pred: " << val_pred << ", loss: " << val_loss << '\n';

    return (batch_loss > 0.0 && w > 0.5) ? 0 : 1;
}
