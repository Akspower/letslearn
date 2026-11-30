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

using V=std::array<double,3>;using M=std::array<V,3>;
V mul(M a,V p){V r{};for(int i=0;i<3;++i)for(int j=0;j<3;++j)r[i]+=a[i][j]*p[j];return r;}
V add(V a,V b){for(int i=0;i<3;++i)a[i]+=b[i];return a;}
std::optional<M> quat(std::array<double,4> q){
    double n=std::sqrt(std::inner_product(q.begin(),q.end(),q.begin(),0.));
    if(!std::isfinite(n)||n<1e-12)return std::nullopt;
    for(auto& x:q)x/=n;
    double w=q[0],x=q[1],y=q[2],z=q[3];
    return M{{{1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)},
              {2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)},
              {2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)}}};
}
int main(){
    M r{{{0,-1,0},{1,0,0},{0,0,1}}};V p{1,0,0},t{1,0,0};
    auto first=mul(r,add(p,t)),second=add(mul(r,p),t);M rt{};
    for(int i=0;i<3;++i)for(int j=0;j<3;++j)rt[i][j]=r[j][i];
    auto back=mul(rt,add(second,{-1,0,0}));double s=std::sqrt(.5);
    auto q=quat({s,0,0,s}),neg=quat({-s,0,0,-s});
    double error=0;for(int i=0;i<3;++i)for(int j=0;j<3;++j)error+=std::abs((*q)[i][j]-(*neg)[i][j]);
    std::cout<<"translate_rotate "<<first[0]<<' '<<first[1]<<'\n';
    std::cout<<"rotate_translate "<<second[0]<<' '<<second[1]<<'\n';
    std::cout<<"roundtrip "<<back[0]<<' '<<back[1]<<'\n';
    std::cout<<"quaternion_sign_error "<<error<<" zero_rejected "<<(!quat({0,0,0,0}))<<'\n';
}
