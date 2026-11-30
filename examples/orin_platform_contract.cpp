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

int main(){const double w=1920,h=1080,bpp=1.5;const int cameras=4,buffers=4;
 for(int fps:{30,60})std::cout<<std::fixed<<std::setprecision(3)<<fps<<" fps: "<<w*h*bpp*cameras*fps/1e6<<" MB/s\n";
 std::cout<<"buffer bytes "<<static_cast<long long>(w*h*bpp*cameras*buffers)<<'\n';}
