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

int signed12(unsigned raw){raw&=0xfffu;return raw>=2048?static_cast<int>(raw)-4096:static_cast<int>(raw);}
int main(){
    const unsigned lo=255,hi=15;unsigned raw=(hi<<8)|lo;
    std::cout<<"signed_count "<<signed12(raw)<<" scaled "<<signed12(raw)/16.0<<'\n';
    for(unsigned x:{0u,2047u,2048u,4095u})std::cout<<x<<" -> "<<signed12(x)<<'\n';
    unsigned a=1,b=1,carry=1;
    std::cout<<"full_adder sum "<<(a^b^carry)<<" carry "<<((a&b)|(carry&(a^b)))<<'\n';
    std::cout<<"little_endian "<<(0x34u|(0x12u<<8))<<" big_endian "<<((0x34u<<8)|0x12u)<<'\n';
}
