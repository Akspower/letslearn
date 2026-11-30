#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

// Step-envelope AP with preassigned TP/FP labels; NOT full COCO AP50.
struct DetResult {
    double score;
    bool is_tp; // True Positive (IoU >= 0.5 with ground truth)
};

int main() {
    std::cout << std::fixed << std::setprecision(4);

    const int total_ground_truths = 4;

    // Detection proposals sorted by descending confidence score
    std::vector<DetResult> detections = {
        {0.95, true},   // Detection 1: TP
        {0.88, true},   // Detection 2: TP
        {0.72, false},  // Detection 3: FP (background / misclassification)
        {0.65, true},   // Detection 4: TP
        {0.40, false}   // Detection 5: FP
    };

    // Calculate cumulative TP, FP, Precision, Recall
    std::vector<double> precisions(detections.size());
    std::vector<double> recalls(detections.size());

    int tp_accum = 0;
    int fp_accum = 0;

    std::cout << "Rank | Score  | Result | Precision | Recall\n";
    std::cout << "-----|--------|--------|-----------|-------\n";

    for (size_t i = 0; i < detections.size(); ++i) {
        if (detections[i].is_tp) tp_accum++;
        else fp_accum++;

        double p = static_cast<double>(tp_accum) / static_cast<double>(tp_accum + fp_accum);
        double r = static_cast<double>(tp_accum) / static_cast<double>(total_ground_truths);
        precisions[i] = p;
        recalls[i] = r;

        std::cout << std::setw(4) << (i + 1) << " | "
                  << detections[i].score << " | "
                  << (detections[i].is_tp ? "  TP  " : "  FP  ") << " | "
                  << std::setw(9) << p << " | "
                  << std::setw(6) << r << '\n';
    }

    // Monotonic Precision envelope (Precision at recall r is max precision for any r' >= r)
    for (int i = static_cast<int>(precisions.size()) - 2; i >= 0; --i) {
        precisions[i] = std::max(precisions[i], precisions[i + 1]);
    }

    // Step integration of the precision envelope; not trapezoidal or COCO 101-point.
    double ap = 0.0;
    double prev_r = 0.0;
    for (size_t i = 0; i < detections.size(); ++i) {
        double delta_r = recalls[i] - prev_r;
        ap += delta_r * precisions[i];
        prev_r = recalls[i];
    }

    std::cout << "Monotonic envelope AP: " << ap << " (Max possible recall achieved: " << recalls.back() << ")\n";

    return (std::abs(ap-0.6875)<1e-12 && recalls.back() == 0.75) ? 0 : 1;
}
