#include "metrics.hpp"
#include <limits>
namespace fieldwork {
std::optional<Extent> rgb_extent(std::size_t width, std::size_t height, std::size_t stride) {
  constexpr auto max = std::numeric_limits<std::size_t>::max();
  if (width == 0 || height == 0 || width > max/3) return {};
  const auto active = width*3;
  if (stride < active || stride > max/height) return {};
  // Full allocation fits, therefore the last active extent fits too.
  return Extent{(height-1)*stride+active, height*stride};
}
std::optional<int> checked(const std::vector<int>& values, int index) {
  if (index < 0 || static_cast<std::size_t>(index) >= values.size()) return {};
  return values[static_cast<std::size_t>(index)];
}
}
