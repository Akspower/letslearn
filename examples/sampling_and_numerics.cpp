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

int main(){
    const double pi=std::acos(-1.);double aliasError=0;
    for(int n=0;n<8;++n)aliasError=std::max(aliasError,std::abs(std::cos(2*pi*6*n/8)-std::cos(2*pi*2*n/8)));
    std::cout<<"alias_agrees "<<(aliasError<1e-12)<<'\n';
    std::array<double,3> h{1./3,1./3,1./3};std::cout<<"FIR_DC_gain "<<std::accumulate(h.begin(),h.end(),0.)<<'\n';
    for(double dt:{.25,1.1}){double x=1;for(int i=0;i<4;++i)x*=1-2*dt;std::cout<<"Euler_dt "<<dt<<" after4 "<<x<<'\n';}
    std::cout<<std::fixed<<std::setprecision(6);
    for(double step:{.1,.01,.001}){double d=(std::cos(1+step)-std::cos(1-step))/(2*step);std::cout<<"h "<<step<<" derivative "<<d<<" error "<<std::abs(d+std::sin(1.))<<'\n';}
    double large=1e16;std::cout<<"small_increment_lost "<<((large+1)==large)<<'\n';
}
