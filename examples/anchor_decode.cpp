#include <cmath>
#include <iomanip>
#include <iostream>

// Decode detector head predictions to absolute image bounding box coordinates
// YOLO-style anchor decoding:
// bx = (2 * sigma(tx) - 0.5 + cx) * stride
// by = (2 * sigma(ty) - 0.5 + cy) * stride
// bw = anchor_w * (2 * sigma(tw))^2
// bh = anchor_h * (2 * sigma(th))^2

double sigmoid(double x) {
    if (x >= 0.0) return 1.0 / (1.0 + std::exp(-x));
    double e = std::exp(x);
    return e / (1.0 + e);
}

struct BoxXYXY {
    double x1, y1, x2, y2;
};

BoxXYXY decode_box(double tx, double ty, double tw, double th,
                   int cx, int cy, double stride,
                   double anchor_w, double anchor_h) {
    // Center coordinates
    double bx = (2.0 * sigmoid(tx) - 0.5 + static_cast<double>(cx)) * stride;
    double by = (2.0 * sigmoid(ty) - 0.5 + static_cast<double>(cy)) * stride;

    // Dimensions
    double sw = 2.0 * sigmoid(tw);
    double sh = 2.0 * sigmoid(th);
    double bw = anchor_w * (sw * sw);
    double bh = anchor_h * (sh * sh);

    // Convert center-size (cx, cy, w, h) to corner (x1, y1, x2, y2)
    return {
        bx - bw * 0.5,
        by - bh * 0.5,
        bx + bw * 0.5,
        by + bh * 0.5
    };
}

int main() {
    std::cout << std::fixed << std::setprecision(6);

    // Feature map cell (cx=4, cy=3) at stride 16 (input image coordinates: 64x48)
    const int cx = 4;
    const int cy = 3;
    const double stride = 16.0;

    // Prior anchor box dimensions (e.g. car anchor: 64x32)
    const double anchor_w = 64.0;
    const double anchor_h = 32.0;

    // Raw logits from detector head:
    // tx = 0.0 -> sigma(tx)=0.5 -> offset = 0.5 -> center exactly on cell center
    // tw = 0.0 -> sigma(tw)=0.5 -> sw = 1.0 -> bw = anchor_w * 1.0
    double tx = 0.0, ty = 0.0, tw = 0.0, th = 0.0;

    BoxXYXY box = decode_box(tx, ty, tw, th, cx, cy, stride, anchor_w, anchor_h);

    std::cout << "Grid cell: (" << cx << ", " << cy << "), Stride: " << stride << '\n';
    std::cout << "Decoded corner coordinates (x1, y1, x2, y2):\n";
    std::cout << "  x1: " << box.x1 << ", y1: " << box.y1 << '\n';
    std::cout << "  x2: " << box.x2 << ", y2: " << box.y2 << '\n';

    double center_x = (box.x1 + box.x2) * 0.5;
    double center_y = (box.y1 + box.y2) * 0.5;
    double width = box.x2 - box.x1;
    double height = box.y2 - box.y1;

    std::cout << "Decoded center: (" << center_x << ", " << center_y << ")\n";
    std::cout << "Decoded size: (" << width << ", " << height << ")\n";

    // Expected center: (4 + 0.5) * 16 = 72, (3 + 0.5) * 16 = 56
    bool ok = (std::abs(center_x - 72.0) < 1e-5 &&
               std::abs(center_y - 56.0) < 1e-5 &&
               std::abs(width - anchor_w) < 1e-5 &&
               std::abs(height - anchor_h) < 1e-5);

    return ok ? 0 : 1;
}

