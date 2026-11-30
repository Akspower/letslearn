#pragma once
#include <cstddef>
#include <optional>
#include <vector>
namespace fieldwork {
struct Extent { std::size_t required, allocation; };
std::optional<Extent> rgb_extent(std::size_t width, std::size_t height, std::size_t stride);
std::optional<int> checked(const std::vector<int>& values, int index);
}
