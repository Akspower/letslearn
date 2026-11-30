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

using Mat=std::array<double,9>;using Point=std::array<double,2>;
std::optional<Point> map(const Mat& h,Point p) {
    double w=h[6]*p[0]+h[7]*p[1]+h[8];
    if(std::abs(w)<1e-10)return std::nullopt;
    return Point{(h[0]*p[0]+h[1]*p[1]+h[2])/w,(h[3]*p[0]+h[4]*p[1]+h[5])/w};
}
std::optional<Mat> inverse(const Mat& a) {
    Mat c{a[4]*a[8]-a[5]*a[7],a[2]*a[7]-a[1]*a[8],a[1]*a[5]-a[2]*a[4],
          a[5]*a[6]-a[3]*a[8],a[0]*a[8]-a[2]*a[6],a[2]*a[3]-a[0]*a[5],
          a[3]*a[7]-a[4]*a[6],a[1]*a[6]-a[0]*a[7],a[0]*a[4]-a[1]*a[3]};
    double det=a[0]*c[0]+a[1]*c[3]+a[2]*c[6];
    if(std::abs(det)<1e-10)return std::nullopt;
    for(double& v:c)v/=det;
    return c;
}
int main() {
    Mat h{1,0,2,0,1,1,.1,0,1};auto q=map(h,{2,1});auto inv=inverse(h);
    if(!q||!inv)return 1;
    auto back=map(*inv,*q);if(!back)return 1;
    std::cout<<std::fixed<<std::setprecision(6);
    std::cout<<"project "<<(*q)[0]<<' '<<(*q)[1]<<'\n';
    std::cout<<"roundtrip "<<(*back)[0]<<' '<<(*back)[1]<<'\n';
    double a=.25,b=.5;
    std::cout<<"bilinear "<<a*(1-b)*10+(1-a)*b*20+a*b*30<<'\n';
    std::cout<<"invalid "<<(!map(h,{-10,0}))<<'\n';
}
