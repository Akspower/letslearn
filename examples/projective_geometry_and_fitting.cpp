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

using P=std::array<double,3>;
std::optional<std::array<double,2>> project(P p,double f){
    for(double x:p)if(!std::isfinite(x))return std::nullopt;
    if(!std::isfinite(f)||f<=0||p[2]<=1e-9)return std::nullopt;
    return std::array<double,2>{f*p[0]/p[2],f*p[1]/p[2]};
}
std::optional<int> trials(double w,int s,double confidence){
    if(!std::isfinite(w)||!std::isfinite(confidence)||w<=0||w>1||s<1||confidence<=0||confidence>=1)return std::nullopt;
    if(w==1)return 1;
    double n=std::ceil(std::log1p(-confidence)/std::log1p(-std::pow(w,s)));
    if(!std::isfinite(n)||n>std::numeric_limits<int>::max())return std::nullopt;
    return int(n);
}
int main(){
    auto left=project({.2,.1,2},200),right=project({0,.1,2},200);
    double d=(*left)[0]-(*right)[0];
    std::cout<<"left "<<(*left)[0]<<' '<<(*left)[1]<<" right "<<(*right)[0]<<' '<<(*right)[1]<<'\n';
    std::cout<<"depth "<<200*.2/d<<" row_residual "<<(*right)[1]-(*left)[1]<<'\n';
    std::cout<<"trials "<<*trials(.5,2,.99)<<" no_inliers_rejected "<<(!trials(0,2,.99))<<'\n';
    std::cout<<"behind_camera_rejected "<<(!project({1,1,-1},200))<<'\n';
}
