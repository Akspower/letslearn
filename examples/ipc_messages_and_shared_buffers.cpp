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

std::optional<std::vector<unsigned>> decode(const std::vector<unsigned>& bytes){
    if(bytes.size()<2 || std::any_of(bytes.begin(),bytes.end(),[](unsigned b){return b>255;}))return std::nullopt;
    unsigned length=(bytes[0]<<8)|bytes[1];if(length>8 || bytes.size()!=length+2)return std::nullopt;
    return std::vector<unsigned>(bytes.begin()+2,bytes.end());
}
int main(){auto p=decode({0,3,65,66,67});std::cout<<"payload";for(auto b:*p){std::cout<<' '<<b;}std::cout<<"\ntruncated_rejected "<<!decode({0,3,65})<<" oversized_rejected "<<!decode({0,9})<<'\n';}
