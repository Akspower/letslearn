#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

// Knowledge Distillation (Hinton et al.)
// Soft probability with temperature T: p_i = exp(z_i / T) / sum(exp(z_j / T))
// Loss = alpha * T^2 * KL_divergence(p_teacher, p_student) + (1 - alpha) * CrossEntropy(target, p_student)

std::vector<double> softmax_temp(const std::vector<double>& logits, double T) {
    double max_l = -1e9;
    for (double z : logits) if (z > max_l) max_l = z;

    double sum = 0.0;
    std::vector<double> probs(logits.size());
    for (size_t i = 0; i < logits.size(); ++i) {
        probs[i] = std::exp((logits[i] - max_l) / T);
        sum += probs[i];
    }
    for (size_t i = 0; i < probs.size(); ++i) {
        probs[i] /= sum;
    }
    return probs;
}

int main() {
    std::cout << std::fixed << std::setprecision(6);

    // 3 classes: [Pedestrian, Cyclist, Background]
    // Ground truth is class 0 (Pedestrian)
    const int target_class = 0;

    // Heavy Teacher model logits (e.g. ResNet-101)
    // Teacher knows Pedestrian (5.0) has subtle similarity to Cyclist (2.5), unlike Background (-2.0)
    std::vector<double> teacher_logits = {5.0, 2.5, -2.0};

    // Compact Student model raw logits (e.g. MobileNet / edge micro-backbone)
    std::vector<double> student_logits = {2.1, 0.8, -0.5};

    const double T = 3.0; // Distillation temperature
    const double alpha = 0.7;

    // 1. Soft probabilities with temperature T
    std::vector<double> p_teacher = softmax_temp(teacher_logits, T);
    std::vector<double> p_student_soft = softmax_temp(student_logits, T);

    // 2. Standard hard student prediction (T = 1.0)
    std::vector<double> p_student_hard = softmax_temp(student_logits, 1.0);

    // Hard Cross-Entropy Loss
    double ce_loss = -std::log(std::max(1e-9, p_student_hard[target_class]));

    // Soft Distillation KL Divergence: sum(p_teacher * log(p_teacher / p_student_soft))
    double kl_div = 0.0;
    for (size_t i = 0; i < p_teacher.size(); ++i) {
        if (p_teacher[i] > 1e-9) {
            kl_div += p_teacher[i] * std::log(p_teacher[i] / std::max(1e-9, p_student_soft[i]));
        }
    }
    double kd_loss = (T * T) * kl_div;

    // Combined Loss
    double total_loss = alpha * kd_loss + (1.0 - alpha) * ce_loss;

    std::cout << "Teacher soft probabilities (T=3.0):\n";
    for (size_t i = 0; i < p_teacher.size(); ++i) {
        std::cout << "  Class " << i << ": " << p_teacher[i] << '\n';
    }

    std::cout << "Student soft probabilities (T=3.0):\n";
    for (size_t i = 0; i < p_student_soft.size(); ++i) {
        std::cout << "  Class " << i << ": " << p_student_soft[i] << '\n';
    }

    std::cout << "Hard CE loss (T=1.0): " << ce_loss << '\n';
    std::cout << "Distillation loss (T^2 * KL): " << kd_loss << '\n';
    std::cout << "Total blended loss: " << total_loss << '\n';

    return (total_loss > 0.0 && kd_loss > 0.0) ? 0 : 1;
}
