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

int main() {
    double x=10,p=4,z=12,r=1,k=p/(p+r);
    double posterior=x+k*(z-x),variance=(1-k)*p*(1-k)+k*r*k;
    std::cout<<std::fixed<<std::setprecision(3)<<"gain "<<k<<" posterior "<<posterior<<" variance "<<variance<<'\n';
    std::array<std::array<double,2>,2> cost{{{1,2},{1.1,100}}};
    double direct=cost[0][0]+cost[1][1],cross=cost[0][1]+cost[1][0];
    std::cout<<"assignment "<<(cross<direct?"cross":"direct")<<" cost "<<std::min(direct,cross)<<'\n';
    int hits=0,misses=0;
    for(bool match:{true,true,false,true,false,false,false}) {
        if(match){++hits;misses=0;}else ++misses;
        std::string state=misses>2?"deleted":hits<2?"tentative":misses?"coasting":"confirmed";
        std::cout<<state<<'\n';
    }
}
