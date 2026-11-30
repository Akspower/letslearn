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

int main(){std::array<double,3>a{1,2,4},b{1.01,1.98,4.04};double e=0;for(std::size_t i=0;i<a.size();i++)e=std::max(e,std::abs(a[i]-b[i]));std::cout<<std::fixed<<std::setprecision(3)<<"max_abs="<<e<<'\n';}
