#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

// Scaled Dot-Product Attention:
// Attention(Q, K, V) = softmax(Q * K^T / sqrt(d_k)) * V
// 3 tokens, embedding dimension d_k = 4

std::vector<double> softmax_row(const std::vector<double>& row) {
    double max_v = -1e9;
    for (double v : row) if (v > max_v) max_v = v;

    double sum = 0.0;
    std::vector<double> exp_row(row.size());
    for (size_t i = 0; i < row.size(); ++i) {
        exp_row[i] = std::exp(row[i] - max_v);
        sum += exp_row[i];
    }
    for (size_t i = 0; i < row.size(); ++i) {
        exp_row[i] /= sum;
    }
    return exp_row;
}

int main() {
    std::cout << std::fixed << std::setprecision(4);

    const int N = 3;  // tokens / patch tokens
    const int D = 4;  // head dimension d_k
    const double scale = 1.0 / std::sqrt(static_cast<double>(D));

    // Q: [3, 4]
    std::vector<std::vector<double>> Q = {
        {1.0, 0.0, 1.0, 0.0},
        {0.0, 1.0, 0.0, 1.0},
        {1.0, 1.0, 0.0, 0.0}
    };

    // K: [3, 4]
    std::vector<std::vector<double>> K = {
        {1.0, 0.0, 1.0, 0.0},
        {0.0, 1.0, 0.0, 1.0},
        {0.5, 0.5, 0.5, 0.5}
    };

    // V: [3, 4]
    std::vector<std::vector<double>> V = {
        {10.0, 0.0, 0.0, 0.0},
        {0.0, 20.0, 0.0, 0.0},
        {0.0, 0.0, 30.0, 0.0}
    };

    // 1. Compute raw scores: S = Q * K^T * scale [3, 3]
    std::vector<std::vector<double>> scores(N, std::vector<double>(N, 0.0));
    for (int i = 0; i < N; ++i) {
        for (int j = 0; j < N; ++j) {
            double dot = 0.0;
            for (int k = 0; k < D; ++k) {
                dot += Q[i][k] * K[j][k];
            }
            scores[i][j] = dot * scale;
        }
    }

    // 2. Softmax along last axis (columns) -> Attention Weights A [3, 3]
    std::vector<std::vector<double>> A(N);
    for (int i = 0; i < N; ++i) {
        A[i] = softmax_row(scores[i]);
    }

    std::cout << "Attention weights matrix A (rows sum to 1.0):\n";
    for (int i = 0; i < N; ++i) {
        std::cout << "  Token " << i << ": [ ";
        double row_sum = 0.0;
        for (int j = 0; j < N; ++j) {
            std::cout << A[i][j] << ' ';
            row_sum += A[i][j];
        }
        std::cout << "] (sum: " << row_sum << ")\n";
    }

    // 3. Output = A * V [3, 4]
    std::vector<std::vector<double>> Out(N, std::vector<double>(D, 0.0));
    for (int i = 0; i < N; ++i) {
        for (int j = 0; j < D; ++j) {
            for (int k = 0; k < N; ++k) {
                Out[i][j] += A[i][k] * V[k][j];
            }
        }
    }

    std::cout << "Contextualized output tokens (A * V):\n";
    for (int i = 0; i < N; ++i) {
        std::cout << "  Out " << i << ": [ ";
        for (int j = 0; j < D; ++j) {
            std::cout << Out[i][j] << ' ';
        }
        std::cout << "]\n";
    }

    return (std::abs(A[0][0] - 0.5065) < 0.001) ? 0 : 1;
}
