#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

double hs(double x){return x*std::clamp(x/6+.5,0.,1.);}
int main(){double x=-2,h=1e-5,s=x/3+.5,fd=(hs(x+h)-hs(x-h))/(2*h);std::cout<<std::fixed<<std::setprecision(6)<<"hard_sigmoid "<<std::clamp(x/6+.5,0.,1.)<<"\nhard_swish "<<hs(x)<<"\nslope "<<s<<" finite_difference "<<fd<<"\nselu_at_minus1 "<<1.0507009873554805*1.6732632423543772*std::expm1(-1.)<<"\nprelu_parameter_grad "<<x<<'\n';return std::abs(s-fd)<1e-9?0:1;}
