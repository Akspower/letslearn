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

std::optional<std::array<unsigned,5>> pack(std::array<unsigned,4> p){
    std::array<unsigned,5> b{};for(int i=0;i<4;++i){if(p[i]>1023)return std::nullopt;b[i]=p[i]>>2;b[4]|=(p[i]&3)<<(2*i);}return b;
}
std::optional<std::array<unsigned,4>> unpack(const std::vector<unsigned>& b){
    if(b.size()!=5)return std::nullopt;
    for(auto v:b)if(v>255)return std::nullopt;
    std::array<unsigned,4> p{};for(int i=0;i<4;++i)p[i]=(b[i]<<2)|((b[4]>>(2*i))&3);return p;
}
int main(){auto b=pack({0,1,512,1023});std::cout<<"bytes";for(auto v:*b)std::cout<<' '<<v;std::cout<<'\n';
    auto p=unpack(std::vector<unsigned>(b->begin(),b->end()));std::cout<<"samples";for(auto v:*p)std::cout<<' '<<v;std::cout<<'\n';
    std::cout<<"corrected "<<std::max(0.,164.-64)*2<<" wrong_order "<<164*2-64<<'\n';
    std::cout<<"truncated_rejected "<<(!unpack({0,0,128,255}))<<" overflow_rejected "<<(!pack({0,0,0,1024}))<<'\n';
}
