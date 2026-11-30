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

int main(){std::vector<std::array<double,2>> residual{{.3,.4},{0,1}};double sum=0;
 for(auto r:residual)sum+=r[0]*r[0]+r[1]*r[1];
 std::cout<<std::fixed<<std::setprecision(4)<<"RMS per 2D point "<<std::sqrt(sum/residual.size())<<" pixels\n";}
