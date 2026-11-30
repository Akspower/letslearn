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

int main(){std::array<bool,4> covered{true,true,false,true};int n=std::count(covered.begin(),covered.end(),true);std::cout<<"requirements="<<n<<"/4 percent="<<n*100.0/4<<'\n';}
