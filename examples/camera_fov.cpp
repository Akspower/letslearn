#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    const double sensor_width_mm = 6.4;
    const double focal_length_mm = 4.0;
    const double distance_m = 10.0;
    const double pi = std::acos(-1.0);
    const double angle_rad = 2.0 * std::atan(sensor_width_mm /
                                          (2.0 * focal_length_mm));
    const double width_m = 2.0 * distance_m * std::tan(angle_rad / 2.0);
    std::cout << std::fixed << std::setprecision(2)
              << "horizontal FOV: " << angle_rad * 180.0 / pi << " deg\n"
              << "width on forward plane: " << width_m << " m\n";
}
