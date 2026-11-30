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

struct Focus{double hyper,near;std::optional<double> far;};
std::optional<Focus> dof(double f,double aperture,double coc,double distance){
    for(double v:{f,aperture,coc,distance})if(!std::isfinite(v)||v<=0)return std::nullopt;
    if(distance<=f)return std::nullopt;
    double h=f*f/(aperture*coc)+f,den=h-distance+f;
    return Focus{h,h*distance/(h+distance-f),den>0?std::optional<double>(h*distance/den):std::nullopt};
}
int main(){auto a=dof(8,4,.005,1000);std::cout<<std::fixed<<std::setprecision(2);
    std::cout<<"FOV_deg "<<2*std::atan(6.4/8)*180/std::acos(-1.)<<'\n';
    std::cout<<"hyper_mm "<<a->hyper<<" near_mm "<<a->near<<" far_mm "<<*a->far<<'\n';
    std::cout<<"far_infinite "<<(!dof(8,4,.005,4000)->far)<<" invalid_aperture "<<(!dof(8,0,.005,1000))<<'\n';
    double fx=600,cx=320;std::cout<<"projection_u "<<fx*.2/2+cx<<" cx_shift_error "<<5.<<'\n';
}
