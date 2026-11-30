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

int main(){std::array<double,3> optical{.2,.1,2};std::array<double,3> base{optical[2]+1,-optical[0],1-optical[1]};
 std::cout<<std::fixed<<std::setprecision(2)<<"base "<<base[0]<<' '<<base[1]<<' '<<base[2]<<'\n';
 std::cout<<"yaw90 "<<-base[1]<<' '<<base[0]<<' '<<base[2]<<'\n';}
