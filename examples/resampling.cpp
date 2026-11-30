#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
int main() {
    constexpr int phase=0; // change to 1: nearest aliases to the opposite constant
    std::array<double,36> x{};
    for(int y=0;y<6;++y) for(int c=0;c<6;++c) x[y*6+c]=(y+c+phase)%2;
    double near_sum=0,area_sum=0;
    for(int y=0;y<3;++y) for(int c=0;c<3;++c) {
        near_sum+=x[(2*y)*6+2*c];
        area_sum+=(x[2*y*6+2*c]+x[2*y*6+2*c+1]+x[(2*y+1)*6+2*c]+x[(2*y+1)*6+2*c+1])/4;
    }
    std::cout << std::fixed << std::setprecision(3);
    std::cout << "nearest mean " << near_sum/9 << " area mean " << area_sum/9 << '\n';
    const double src=(1+.5)*6/9-.5; // destination x=1 for 6 -> 9 half-pixel resize
    std::cout << "half-pixel source x " << src << '\n';
    // Explicit letterbox contract; boxes use continuous edge coordinates.
    const int w=640,h=480,dw=640,dh=640;
    const double r=std::min(double(dw)/w,double(dh)/h);
    const int rw=static_cast<int>(std::lround(w*r)),rh=static_cast<int>(std::lround(h*r));
    const int left=(dw-rw)/2,top=(dh-rh)/2;
    const double sx=double(rw)/w,sy=double(rh)/h;
    const double x0=100,y0=50,x1=300,y1=200;
    const std::array<double,4> box{x0*sx+left,y0*sy+top,x1*sx+left,y1*sy+top};
    std::cout << "resized " << rw << ' ' << rh << " padding " << left << ' ' << top << '\n';
    std::cout << "model box";for(auto v:box) std::cout << ' ' << v;std::cout << '\n';
    std::cout << "original box " << (box[0]-left)/sx << ' ' << (box[1]-top)/sy << ' ' << (box[2]-left)/sx << ' ' << (box[3]-top)/sy << '\n';
    return std::abs(area_sum/9-.5)<1e-12 ? 0 : 1;
}
