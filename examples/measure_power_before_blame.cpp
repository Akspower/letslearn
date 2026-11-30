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

int main(){double set=5,resistance=2,limit=2;double current=std::min(set/resistance,limit);
 std::cout<<"load "<<current<<" A "<<current*resistance<<" V "<<current*current*resistance<<" W\n";
 std::cout<<std::fixed<<std::setprecision(2)<<"cable drop "<<3*.2<<" V, loss "<<3*3*.2<<" W\n";}
