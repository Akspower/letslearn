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

struct Request { std::uint32_t value; std::array<std::uint32_t,3> reserved; };
static_assert(sizeof(Request)==16,"ABI model size");
bool valid(const Request& r){return r.value<=4095 && std::all_of(r.reserved.begin(),r.reserved.end(),[](auto x){return x==0;});}
int main(){std::uint32_t state=3;for(auto r:{Request{7,{0,0,0}},Request{4096,{0,0,0}},Request{8,{0,1,0}}}){bool ok=valid(r);if(ok)state=r.value;std::cout<<"accepted "<<ok<<" state "<<state<<'\n';}}
