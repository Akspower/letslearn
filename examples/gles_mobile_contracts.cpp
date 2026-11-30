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

int main(){const int width=4096;for(int bits:{10,12}){double levels=std::pow(2.0,bits);double u=.3333,q=std::round(u*levels)/levels;
 std::cout<<std::fixed<<std::setprecision(4)<<"bits="<<bits<<" bound_px="<<width/(2*levels)<<" observed_px="<<std::abs(q-u)*width<<"\n";}}
