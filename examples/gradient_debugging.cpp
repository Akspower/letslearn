#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <set>
#include <string>
#include <vector>

double loss(double x,double w,double target) {double y=std::max(0.0,w*x)+x;return 0.5*(y-target)*(y-target);}
int main() {
    const double x=2,w=0.5,target=0,h=1e-5;
    const double y=std::max(0.0,w*x)+x,g=y-target,gate=w*x>0?1:0;
    const double dx=g*(gate*w+1),dw=g*gate*x;
    const double fdx=(loss(x+h,w,target)-loss(x-h,w,target))/(2*h);
    const double fdw=(loss(x,w+h,target)-loss(x,w-h,target))/(2*h);
    const double norm=std::sqrt(dx*dx+dw*dw),scale=norm>1?1/norm:1;
    std::cout<<std::fixed<<std::setprecision(6)<<"y "<<y<<"\ndx "<<dx<<"\ndw "<<dw<<"\nfinite dx "<<fdx<<"\nfinite dw "<<fdw<<"\nclipped joint norm "<<norm*scale<<'\n';
    return std::abs(dx-fdx)<1e-7 && std::abs(dw-fdw)<1e-7 ? 0:1;
}
