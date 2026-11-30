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

std::uint64_t footprint(int h,int w,int ci,int co){return std::uint64_t(h+2)*(w+2)*ci+std::uint64_t(h)*w*co+9ULL*ci*co;}
int main(){for(int tile:{16,14}){auto bytes=footprint(tile,tile,16,32);
 std::cout<<tile<<"x"<<tile<<": "<<bytes<<" bytes, fits simplified 16KiB="<<(bytes<=16384)<<'\n';}}
