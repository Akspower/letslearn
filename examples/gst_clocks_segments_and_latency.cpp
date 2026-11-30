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

int main(){const std::int64_t start=5000000000ll,base=2000000000ll,pts=5100000000ll,latency=50000000ll;
 const auto running=pts-start+base,due=running+latency;
 std::cout<<"running_ns="<<running<<" due_ns="<<due<<"\n";
 for(std::int64_t arrival:{2120000000ll,2180000000ll})std::cout<<"arrival="<<arrival<<" lateness_ms="<<(arrival-due)/1000000<<"\n";
 std::cout<<"model: rate1 offset0 known timestamps; not camera-to-display measurement\n";}
