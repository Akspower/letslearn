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
    const double cell=.5;
    std::cout<<"voxel_indices";
    for(double x:{-.1,.1,.9,1.1})std::cout<<' '<<int(std::floor(x/cell));
    std::cout<<'\n';
    std::vector<std::array<double,3>> source{{0,0,0},{1,0,0},{0,2,0},{0,0,3}};
    std::vector<std::array<double,3>> target=source;
    for(auto& p:target){p[0]+=.4;p[1]-=.2;p[2]+=.1;}
    std::array<double,3> shift{}; // known correspondences, translation-only fit
    for(std::size_t i=0;i<source.size();++i)for(int j=0;j<3;++j)
        shift[j]+=(target[i][j]-source[i][j])/source.size();
    std::cout<<"translation "<<shift[0]<<' '<<shift[1]<<' '<<shift[2]<<'\n';
    auto lo=target[0],hi=target[0];
    for(auto p:target)for(int j=0;j<3;++j){lo[j]=std::min(lo[j],p[j]);hi[j]=std::max(hi[j],p[j]);}
    std::cout<<"AABB_extent "<<hi[0]-lo[0]<<' '<<hi[1]-lo[1]<<' '<<hi[2]-lo[2]<<'\n';
}
