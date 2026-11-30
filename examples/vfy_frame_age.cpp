#include <algorithm>
#include <array>
#include <cmath>
#include <deque>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>

int main(){
    // Same-clock capture and delivery times in ms. Steady output spacing hides increasing age.
    std::vector<int> ages; const int capture[]{0,33,66,99,132},delivery[]{30,65,100,135,170};
    for(int i=0;i<5;++i)ages.push_back(delivery[i]-capture[i]);
    std::sort(ages.begin(),ages.end());
    for(double p:{.5,.95,.99}){
        auto rank=static_cast<std::size_t>(std::ceil(p*ages.size()));
        std::cout<<"p"<<static_cast<int>(p*100)<<" age="<<ages.at(rank-1)<<" ms\n";
    }
    std::cout<<std::fixed<<std::setprecision(2)<<"output FPS="<<4000./(delivery[4]-delivery[0])<<"\n";
}
