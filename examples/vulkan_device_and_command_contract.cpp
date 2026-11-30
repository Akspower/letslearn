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

int main(){struct Family{bool compute;int requested;};std::array<Family,3> f{{{true,1},{false,1},{true,0}}};const int pool=0;
 for(int i=0;i<3;++i)std::cout<<"family="<<i<<" compatible="<<(f[i].compute&&f[i].requested>0&&i==pool)<<"\n";
 std::string state="executable";state="pending";std::cout<<"reset while "<<state<<"="<<(state!="pending")<<"\n";
 state="executable";std::cout<<"after completion reset="<<(state!="pending")<<"\n";}
