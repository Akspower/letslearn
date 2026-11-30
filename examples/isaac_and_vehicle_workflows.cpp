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

int main(){const double v=20,a=5;for(double delay:{.2,.5})std::cout<<std::fixed<<std::setprecision(1)<<"delay "<<delay<<" s: model distance "<<v*delay+v*v/(2*a)<<" m\n";
 std::cout<<"Illustrative kinematics, not vehicle validation.\n";}
