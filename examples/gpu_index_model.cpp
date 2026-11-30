// CPU enumeration of a GPU launch. No GPU API is called.
#include <cstddef>
#include <iostream>
#include <vector>
constexpr std::size_t ceil_div(std::size_t n, std::size_t d) {
    return n / d + (n % d != 0);
}
int main() {
    constexpr std::size_t width = 13, height = 7, depth = 1;
    constexpr std::size_t bx = 4, by = 3, bz = 1;
    static_assert(width && height && depth && bx && by && bz);
    constexpr auto gx = ceil_div(width, bx), gy = ceil_div(height, by), gz = ceil_div(depth, bz);
    std::vector<unsigned> hits(width * height * depth, 0);
    std::size_t active = 0, padded = 0;
    for (std::size_t group_z = 0; group_z < gz; ++group_z)
      for (std::size_t group_y = 0; group_y < gy; ++group_y)
       for (std::size_t group_x = 0; group_x < gx; ++group_x)
        for (std::size_t local_z = 0; local_z < bz; ++local_z)
         for (std::size_t local_y = 0; local_y < by; ++local_y)
          for (std::size_t local_x = 0; local_x < bx; ++local_x) {
            const auto x = group_x * bx + local_x;
            const auto y = group_y * by + local_y;
            const auto z = group_z * bz + local_z;
            if (x >= width || y >= height || z >= depth) { ++padded; continue; }
            ++hits[(z * height + y) * width + x];
            ++active;
          }
    bool exactly_once = true;
    for (auto n : hits) exactly_once = exactly_once && n == 1;
    std::cout << "groups " << gx << ' ' << gy << ' ' << gz << '\n';
    std::cout << "active " << active << " padded " << padded << '\n';
    std::cout << "covered once " << std::boolalpha << exactly_once << '\n';
    return exactly_once ? 0 : 1;
}
