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

int main(){const int width=5, rows=3, useful=width*3, aligned=(useful+3)/4*4;
 double linear=.5; double encoded=1.055*std::pow(linear,1.0/2.4)-.055;
 std::cout<<"useful="<<useful<<" stride4="<<aligned<<" allocation="<<aligned*rows<<"\n";
 std::cout<<std::fixed<<std::setprecision(6)<<"linear half encoded="<<encoded<<"\n";
}
