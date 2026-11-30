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

std::optional<std::array<double,2>> fit(const std::vector<double>& x,const std::vector<double>& y){
    if(x.size()!=y.size()||x.size()<2)return std::nullopt;
    double mx=0,my=0;for(std::size_t i=0;i<x.size();++i){if(!std::isfinite(x[i])||!std::isfinite(y[i]))return std::nullopt;mx+=x[i];my+=y[i];}
    mx/=x.size();my/=y.size();double xx=0,xy=0;
    for(std::size_t i=0;i<x.size();++i){xx+=(x[i]-mx)*(x[i]-mx);xy+=(x[i]-mx)*(y[i]-my);}
    if(xx<=1e-12)return std::nullopt;
    double m=xy/xx;return std::array<double,2>{m,my-m*mx};
}
int main(){
    auto line=fit({0,1,2},{1,3,5});std::cout<<"slope "<<(*line)[0]<<" intercept "<<(*line)[1]<<'\n';
    std::cout<<"rank_rejected "<<(!fit({1,1,1},{1,3,5}))<<'\n';
    for(double alpha:{.25,.5,1.}){double x=0;for(int i=0;i<4;++i)x-=alpha*2*(x-3);std::cout<<"alpha "<<alpha<<" after4 "<<x<<'\n';}
    double x=0;for(int i=0;i<10;++i)x=std::clamp(x-.25*2*(x-3),0.,2.);
    std::cout<<"constrained "<<x<<" gradient "<<2*(x-3)<<'\n';
}
