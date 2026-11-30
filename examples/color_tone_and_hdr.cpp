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

double encode(double x){return x<=.0031308?12.92*x:1.055*std::pow(x,1/2.4)-.055;}
std::optional<double> hdr(const std::vector<std::array<double,3>>& rows){double sum=0,weight=0;
    for(auto r:rows){if(!std::isfinite(r[0])||!std::isfinite(r[1])||!std::isfinite(r[2])||r[1]<=0||r[2]<0)return std::nullopt;
        if(r[0]<=0||r[0]>=1)continue;
        sum+=r[2]*r[0]/r[1];weight+=r[2];}
    if(weight<=0)return std::nullopt;
    return sum/weight;
}
int main(){std::array<double,3> rgb{.1,.2,.05},gains{2,1,2};for(int i=0;i<3;++i)rgb[i]*=gains[i];
    std::array<std::array<double,3>,3> m{{{1.1,-.1,0},{0,1,0},{0,-.1,1.1}}};std::array<double,3> out{};
    for(int i=0;i<3;++i)for(int j=0;j<3;++j)out[i]+=m[i][j]*rgb[j];
    std::cout<<std::fixed<<std::setprecision(5)<<"linear";for(double v:out)std::cout<<' '<<v;std::cout<<"\nencoded";for(double v:out)std::cout<<' '<<encode(std::clamp(v,0.,1.));std::cout<<'\n';
    std::cout<<"HDR_radiance "<<*hdr({{.8,1,1},{.4,.5,1}})<<" all_clipped_unknown "<<(!hdr({{1,1,1},{1,.5,1}}))<<'\n';
}
