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

using V=std::array<double,3>;
double dot(V a,V b){return std::inner_product(a.begin(),a.end(),b.begin(),0.);}
V cross(V a,V b){return {a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]};}
std::optional<V> unit(V a){double n=std::sqrt(dot(a,a));if(!std::isfinite(n)||n<1e-9)return std::nullopt;for(auto& x:a)x/=n;return a;}
V opticalToBody(V p){return {p[2],-p[0],-p[1]};}
int main(){
    V a{3,4,0};auto u=unit(a);auto c=cross({1,0,0},{0,2,0});auto d=opticalToBody({1,2,3});
    V t{.5,0,1};std::cout<<std::fixed<<std::setprecision(3);
    std::cout<<"norm "<<std::sqrt(dot(a,a))<<" unit "<<(*u)[0]<<' '<<(*u)[1]<<'\n';
    std::cout<<"cross_z "<<c[2]<<" zero_rejected "<<(!unit({0,0,0}))<<'\n';
    std::cout<<"direction";for(double x:d)std::cout<<' '<<x;std::cout<<'\n';
    std::cout<<"point";for(int i=0;i<3;++i)std::cout<<' '<<d[i]+t[i];std::cout<<'\n';
}
