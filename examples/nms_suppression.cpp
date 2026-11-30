#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

// Non-Maximum Suppression (NMS) for object detection
struct BBox {
    int id;
    double score;
    double x1, y1, x2, y2;
};

// Calculate Intersection over Union (IoU) of two boxes
double calculate_iou(const BBox& a, const BBox& b) {
    double inter_x1 = std::max(a.x1, b.x1);
    double inter_y1 = std::max(a.y1, b.y1);
    double inter_x2 = std::min(a.x2, b.x2);
    double inter_y2 = std::min(a.y2, b.y2);

    double inter_w = std::max(0.0, inter_x2 - inter_x1);
    double inter_h = std::max(0.0, inter_y2 - inter_y1);
    double inter_area = inter_w * inter_h;

    double area_a = (a.x2 - a.x1) * (a.y2 - a.y1);
    double area_b = (b.x2 - b.x1) * (b.y2 - b.y1);
    double union_area = area_a + area_b - inter_area;

    if (union_area <= 0.0) return 0.0;
    return inter_area / union_area;
}

// Greedy NMS
std::vector<BBox> non_max_suppression(std::vector<BBox> boxes, double iou_threshold) {
    // 1. Sort boxes by confidence score descending
    std::sort(boxes.begin(), boxes.end(), [](const BBox& a, const BBox& b) {
        return a.score > b.score;
    });

    std::vector<BBox> kept;
    std::vector<bool> suppressed(boxes.size(), false);

    for (size_t i = 0; i < boxes.size(); ++i) {
        if (suppressed[i]) continue;
        kept.push_back(boxes[i]);

        for (size_t j = i + 1; j < boxes.size(); ++j) {
            if (suppressed[j]) continue;
            double iou = calculate_iou(boxes[i], boxes[j]);
            if (iou > iou_threshold) {
                suppressed[j] = true;
            }
        }
    }
    return kept;
}

int main() {
    std::cout << std::fixed << std::setprecision(4);

    // Three detection candidates for one vehicle, plus one separate vehicle
    std::vector<BBox> proposals = {
        {1, 0.92, 100.0, 100.0, 200.0, 200.0}, // primary detection (100x100)
        {2, 0.78, 105.0, 102.0, 202.0, 198.0}, // duplicate slightly shifted
        {3, 0.65,  95.0,  98.0, 195.0, 205.0}, // another duplicate
        {4, 0.88, 300.0, 300.0, 400.0, 400.0}  // separate object far away
    };

    double iou_1_2 = calculate_iou(proposals[0], proposals[1]);
    double iou_1_4 = calculate_iou(proposals[0], proposals[3]);

    std::cout << "IoU between Box 1 and duplicate Box 2: " << iou_1_2 << '\n';
    std::cout << "IoU between Box 1 and separate Box 4: " << iou_1_4 << '\n';

    const double iou_thresh = 0.5;
    std::vector<BBox> final_boxes = non_max_suppression(proposals, iou_thresh);

    std::cout << "Input proposals: " << proposals.size() << '\n';
    std::cout << "Kept detections after NMS (threshold " << iou_thresh << "):\n";
    for (const auto& b : final_boxes) {
        std::cout << "  Box " << b.id << " (score: " << b.score << ") ["
                  << b.x1 << ", " << b.y1 << ", " << b.x2 << ", " << b.y2 << "]\n";
    }

    // Expected: Box 1 (0.92) kept, Box 2 and 3 suppressed, Box 4 (0.88) kept
    bool ok = (final_boxes.size() == 2 &&
               final_boxes[0].id == 1 &&
               final_boxes[1].id == 4);

    return ok ? 0 : 1;
}
