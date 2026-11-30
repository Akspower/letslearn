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

bool matches(bool offeredReliable,bool requestedReliable,bool offeredTransient,bool requestedTransient){return (!requestedReliable||offeredReliable)&&(!requestedTransient||offeredTransient);}
int main(){for(bool pub:{false,true})for(bool sub:{false,true})std::cout<<"reliability pub="<<pub<<" sub="<<sub<<" match="<<matches(pub,sub,false,false)<<'\n';
 std::cout<<"volatile to transient="<<matches(true,true,false,true)<<'\n';
 std::cout<<"45ms work at 30Hz overloaded="<<(45.0>1000.0/30)<<'\n';}
