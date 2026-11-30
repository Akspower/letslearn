#include "metrics.hpp"
#include <charconv>
#include <iostream>
#include <string_view>
int main(int argc, char** argv) {
  if (argc != 2) { std::cerr << "usage: frame_budget STRIDE\n"; return 2; }
  std::string_view text(argv[1]);
  std::size_t stride = 0;
  const auto parsed = std::from_chars(text.data(), text.data()+text.size(), stride);
  if (parsed.ec != std::errc{} || parsed.ptr != text.data()+text.size()) return 2;
  const auto extent = fieldwork::rgb_extent(3, 2, stride);
  if (!extent) { std::cerr << "invalid RGB extent\n"; return 2; }
  std::cout << "required=" << extent->required << " allocation=" << extent->allocation << '\n';
}
