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

int main(){for(double sample:{1e6,2e6})std::cout<<std::fixed<<std::setprecision(3)<<"samples/bit "<<sample/115200<<", capture ms "<<100000/sample*1000<<'\n';
 unsigned byte=0;std::array<int,8> bits{1,0,1,0,0,1,0,1};for(unsigned i=0;i<bits.size();++i)byte|=unsigned(bits[i])<<i;
 std::cout<<"LSB-first payload "<<byte<<'\n';}
