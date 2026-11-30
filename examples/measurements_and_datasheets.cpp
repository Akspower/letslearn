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

struct Reading{double value,sigma;};
std::optional<Reading> invert(double v,double a,double b,double sv,double sa,double sb){
    for(double x:{v,a,b,sv,sa,sb})if(!std::isfinite(x))return std::nullopt;
    if(a<=0||sv<0||sa<0||sb<0)return std::nullopt;
    double x=(v-b)/a;
    if(x<0||x>100)return std::nullopt; // declared calibrated pressure range
    return Reading{x,std::sqrt(std::pow(sv/a,2)+std::pow(sb/a,2)+std::pow(x*sa/a,2))};
}
int main(){auto r=invert(2.5,.04,.5,.004,.0002,.002);
    std::cout<<std::fixed<<std::setprecision(5)<<"pressure_kPa "<<r->value<<" sigma_kPa "<<r->sigma<<'\n';
    std::cout<<"outside_range "<<(!invert(5,.04,.5,.004,.0002,.002))<<'\n';
    std::cout<<"step_at_tau "<<1-std::exp(-1.)<<" bandwidth_Hz "<<1/(2*std::acos(-1.)*.02)<<'\n';
}
