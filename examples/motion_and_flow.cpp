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

std::optional<std::array<double,2>> solve(const std::vector<std::array<double,3>>& rows) {
    double xx=0,xy=0,yy=0,xb=0,yb=0;
    for(auto r:rows) {xx+=r[0]*r[0];xy+=r[0]*r[1];yy+=r[1]*r[1];xb+=r[0]*r[2];yb+=r[1]*r[2];}
    double det=xx*yy-xy*xy;
    if(det<1e-10)return std::nullopt;
    return std::array<double,2>{(yy*xb-xy*yb)/det,(xx*yb-xy*xb)/det};
}
int main() {
    auto flow=solve({{1,0,3},{0,1,2},{1,1,5}});
    if(!flow)return 1;
    std::cout<<"flow "<<(*flow)[0]<<' '<<(*flow)[1]<<'\n';
    std::cout<<"edge_underconstrained "<<(!solve({{1,0,3},{2,0,6}}))<<'\n';
    std::cout<<"pixels_per_second "<<6/.020<<'\n';
}
