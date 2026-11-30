#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

using P=std::array<double,4>;const std::array<double,3>x{-1,.5,2},target{-.5,.25,1};
double loss(P p){double s=0;for(int i=0;i<3;++i){double e=p[2]*std::tanh(p[0]*x[i]+p[1])+p[3]-target[i];s+=e*e/6;}return s;}
P gradient(P p){P g{};for(int i=0;i<3;++i){double h=std::tanh(p[0]*x[i]+p[1]),e=(p[2]*h+p[3]-target[i])/3,d=e*p[2]*(1-h*h);g[0]+=d*x[i];g[1]+=d;g[2]+=e*h;g[3]+=e;}return g;}
int main(){P p{.4,.1,1.2,-.2},g=gradient(p);double max_error=0;std::array<const char*,4>names{"w","b","a","c"};std::cout<<std::fixed<<std::setprecision(6)<<"loss "<<loss(p)<<'\n';
 for(int k=0;k<4;++k){P plus=p,minus=p;plus[k]+=1e-5;minus[k]-=1e-5;double fd=(loss(plus)-loss(minus))/2e-5;max_error=std::max(max_error,std::abs(fd-g[k]));std::cout<<names[k]<<" analytic "<<g[k]<<" finite_difference "<<fd<<'\n';}
 double h=std::tanh(p[0]*x[2]+p[1]),wrong=(p[2]*h+p[3]-target[2])/3*p[2]*(1-h*h)*x[2];std::cout<<"last_only_is_wrong "<<(std::abs(wrong-g[0])>1e-6)<<'\n';return max_error<1e-8&&std::abs(wrong-g[0])>1e-6?0:1;
}
