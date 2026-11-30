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

int main(){std::vector<std::string> source{"UYVY","NV12"},sink{"RGB"};
 auto intersection=[](const auto&a,const auto&b){std::vector<std::string> out;for(const auto&x:a)if(std::find(b.begin(),b.end(),x)!=b.end())out.push_back(x);return out;};
 auto direct=intersection(source,sink);std::cout<<"direct common formats="<<direct.size()<<"\n";
 std::vector<std::string> converter_output{"RGB","GRAY8"};auto fixed=intersection(converter_output,sink);
 std::cout<<"after supported conversion="<<fixed.at(0)<<"\n";
 std::cout<<"capsfilter alone converts=0; allocation still separate\n";}
