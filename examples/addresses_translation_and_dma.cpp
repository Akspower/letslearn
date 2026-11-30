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

std::optional<unsigned> translate(unsigned va,bool writable){
    unsigned page=va/4096,offset=va%4096;
    if(page!=1 || !writable)return std::nullopt;
    return 9*4096+offset;
}
int main(){auto p=translate(0x1234,true);std::cout<<std::hex<<"virtual 0x1234 physical 0x"<<*p<<" toy_DMA 0x"<<(10*4096+0x234)<<'\n';std::cout<<"missing_rejected "<<!translate(0x2234,true)<<" permission_rejected "<<!translate(0x1234,false)<<'\n';}
