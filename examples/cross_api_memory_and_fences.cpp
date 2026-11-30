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

int main(){struct Contract{bool capability,layout,ownership,completion;};
 for(const auto c:std::array<Contract,3>{{{true,true,true,false},{true,false,true,true},{true,true,true,true}}})
 std::cout<<"handoff="<<(c.capability&&c.layout&&c.ownership&&c.completion)<<"\n";
 const std::uint64_t bytes=1920ull*1080*4;std::cout<<"frame_bytes="<<bytes<<" copy_bytes_per_s="<<bytes*2*30<<"\n";}
