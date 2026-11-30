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

std::optional<int> checked(const std::vector<int>& v,int index){if(index<0||static_cast<std::size_t>(index)>=v.size())return {};return v[static_cast<std::size_t>(index)];}
int main(){std::vector<int> v{10,20,30,40};for(int i:{-1,0,3,4}){auto x=checked(v,i);std::cout<<"index "<<i<<": "<<(x?std::to_string(*x):"reject")<<'\n';}}
