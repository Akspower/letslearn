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

int main(){std::array<int,3> rgb{255,128,0};std::cout<<std::fixed<<std::setprecision(6);for(auto x:rgb)std::cout<<x/255.0-0.5<<'\n';}
