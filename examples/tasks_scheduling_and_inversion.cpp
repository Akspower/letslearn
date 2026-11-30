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

int main(){
    std::array<int,3> burst{3,2,1},left=burst,done{};std::deque<int> ready{0,1,2};int time=0;
    while(!ready.empty()){int i=ready.front();ready.pop_front();int run=std::min(2,left[i]);time+=run;left[i]-=run;if(left[i])ready.push_back(i);else done[i]=time;}
    for(int i=0;i<3;++i){std::cout<<char('A'+i)<<" finish "<<done[i]<<" wait "<<done[i]-burst[i]<<'\n';}
}
