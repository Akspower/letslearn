#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <optional>
#include <numeric>
#include <string>
#include <vector>
#include <memory>
#include <stdexcept>
#include <utility>
#include <deque>
#include <cstdint>
#include <sstream>

int main(){const std::size_t w=640,h=480,pitch=672;const auto uv=pitch*h,end=uv+pitch*(h/2);
 std::cout<<"linear NV12 valid="<<(w%2==0&&h%2==0&&pitch>=w)<<"\n";
 std::cout<<"Y offset=0 UV offset="<<uv<<" allocation="<<end<<"\n";
 std::cout<<"producer FD ownership retained; completion tracked separately\n";}
