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

int main(){struct Binding{int set,binding,type;};const Binding shader{0,0,1};
 for(const Binding host:std::array<Binding,2>{{{0,0,1},{0,0,2}}})std::cout<<"host type="<<host.type<<" compatible="<<(host.set==shader.set&&host.binding==shader.binding&&host.type==shader.type)<<"\n";
 const int n=1003,local=64,groups=(n+local-1)/local;std::cout<<"groups="<<groups<<" guarded="<<groups*local-n<<"\n";}
