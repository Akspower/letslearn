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

bool accept(const std::array<int,4>& t,int now,int skew_limit=5){
 for(int x:t)if(x<0||x>now||now-x>100)return false;
 auto mm=std::minmax_element(t.begin(),t.end());return *mm.second-*mm.first<=skew_limit;
}
int main(){
 const std::array<std::array<int,4>,3> inputs{{{{900,901,903,905}},{{900,901,903,906}},{{899,901,903,905}}}};
 const std::array<bool,3> expected{{true,false,false}};
 for(std::size_t i=0;i<inputs.size();++i)std::cout<<"R-SYNC case"<<i<<" expected="<<expected[i]<<" observed="<<accept(inputs[i],1000)<<'\n';
}
