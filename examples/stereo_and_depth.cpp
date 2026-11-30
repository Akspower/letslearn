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

struct Depth {double z,sigma;};
std::optional<Depth> estimate(double f,double baseline,double disparity,double sd) {
    if(!(f>0&&baseline>0&&disparity>0&&sd>=0))return std::nullopt;
    return Depth{f*baseline/disparity,f*baseline*sd/(disparity*disparity)};
}
int main() {
    std::cout<<std::fixed<<std::setprecision(3);
    for(double d:{20.,5.}) {auto v=estimate(200,.2,d,.5);if(!v)return 1;std::cout<<"disparity "<<d<<" depth "<<v->z<<" sigma "<<v->sigma<<'\n';}
    std::cout<<"raw320_pixels "<<320/16.0<<'\n';
    std::cout<<"invalid_zero "<<(!estimate(200,.2,0,.5))<<'\n';
}
