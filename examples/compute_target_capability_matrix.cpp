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

int main(){std::array<double,4> gib{2,3,1,1};double required=std::accumulate(gib.begin(),gib.end(),0.0);
 for(double free:{6.0,8.0})std::cout<<"required "<<required<<" GiB, free "<<free<<", budget fits="<<(required<=free)<<'\n';}
