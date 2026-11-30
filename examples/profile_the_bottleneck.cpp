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

int main(){double fraction=.6,speedup=3;std::cout<<std::fixed<<std::setprecision(4)<<"ideal overall speedup "<<1/(1-fraction+fraction/speedup)<<'\n';
 std::array<int,3> samples{60,25,15};for(int n:samples)std::cout<<"sample share "<<n<<" percent (not wall-time proof)\n";}
