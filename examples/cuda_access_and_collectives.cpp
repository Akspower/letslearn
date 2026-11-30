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

int main(){std::array<int,8>a{1,2,3,4,5,6,7,8};for(int stride=4;stride>0;stride/=2){for(int i=0;i<stride;i++)a[i]+=a[i+stride];std::cout<<"stride="<<stride<<" partial="<<a[0]<<'\n';}std::cout<<"sum="<<a[0]<<'\n';}
