#include "metrics.hpp"
#include <iostream>
#include <limits>
int main() {
  const auto x=fieldwork::rgb_extent(3,2,12);
  if (!x || x->required!=21 || x->allocation!=24) return 1;
  if (fieldwork::rgb_extent(3,2,8) || fieldwork::rgb_extent(0,2,12) || fieldwork::rgb_extent(3,0,12)) return 2;
  const auto max=std::numeric_limits<std::size_t>::max();
  if (fieldwork::rgb_extent(max,2,12) || fieldwork::rgb_extent(1,2,max)) return 3;
  const std::vector<int> values{10,20,30,40};
  if (fieldwork::checked(values,-1) || fieldwork::checked(values,4) || fieldwork::checked({},0)) return 4;
  if (fieldwork::checked(values,0)!=10 || fieldwork::checked(values,3)!=40) return 5;
  std::cout << "extent overflow and accessor boundaries passed\n";
}
