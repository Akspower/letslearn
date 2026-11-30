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

int main(){auto pixels=std::make_shared<std::vector<int>>(std::initializer_list<int>{10,20,30});auto other=pixels;
 std::cout<<"shared users="<<pixels.use_count()<<"\n";
 if(!pixels.unique())pixels=std::make_shared<std::vector<int>>(*pixels);
 (*pixels)[0]=99;std::cout<<"edited="<<(*pixels)[0]<<" original="<<(*other)[0]<<"\n";
 std::array<bool,2> held{{true,true}};auto free_slots=[&]{return std::count(held.begin(),held.end(),false);};
 std::cout<<"free pool slots="<<free_slots()<<"\n";held[0]=false;std::cout<<"after release="<<free_slots()<<"\n";}
