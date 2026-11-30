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

bool valid(unsigned w,unsigned h,unsigned stride,unsigned used,unsigned allocation){
 if(!w||!h||w%2||w>4096||h>4096||stride<w*2)return false;
 std::uint64_t end=std::uint64_t(h-1)*stride+w*2;
 return used<=allocation&&end<=used;
}
int main(){for(unsigned used:{19u,20u,24u,25u})std::cout<<"bytesused "<<used<<" valid "<<valid(4,2,12,used,24)<<'\n';std::uint32_t previous=0xffffffffu,current=0;std::cout<<"wrap_delta "<<std::uint32_t(current-previous)<<'\n';}
