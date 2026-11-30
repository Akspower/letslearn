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

std::optional<double> project_u(double x,double y,double curvature) {
    double z=curvature*(x*x+y*y),zc=3-z;
    if(zc<=1e-9)return std::nullopt;
    return 600*x/zc+320;
}
std::optional<double> blend(double a,double b,double wa,double wb) {
    if(wa<0||wb<0||wa+wb<=0)return std::nullopt;
    return (wa*a+wb*b)/(wa+wb);
}
int main() {
    std::cout<<std::fixed<<std::setprecision(3);
    for(double c:{0.,.1}) {auto u=project_u(2,0,c);if(!u)return 1;std::cout<<"curvature "<<c<<" u "<<*u<<'\n';}
    std::cout<<"blend "<<*blend(100,140,.25,.75)<<'\n';
    std::cout<<"corrected "<<*blend(100,140*(100./140),.25,.75)<<'\n';
    std::cout<<"empty_overlap "<<(!blend(100,140,0,0))<<'\n';
}
