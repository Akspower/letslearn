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

int main(){
    std::uint64_t x0=5,x1=7,savedX19=99,x19=savedX19;
    x0=x0+x1;x19=123;x19=savedX19;
    std::cout<<"scalar_ABI_result "<<x0<<" preserved_x19 "<<x19<<'\n';
    std::uint64_t x=0xffffffffffffffffull;std::uint32_t w=3;x=w;
    std::cout<<"write_w_zero_extends_model "<<x<<'\n';
    std::array<int,4>a{1,2,3,4},b{10,20,30,40};std::cout<<"scalar_lane_reference";
    for(int i=0;i<4;++i){std::cout<<' '<<a[i]+b[i];}std::cout<<'\n';
}
