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

struct Estimate {double x,var;};
bool valid(Estimate e){return std::isfinite(e.x)&&std::isfinite(e.var)&&e.var>0;}
std::optional<Estimate> fuse(std::optional<Estimate> a,std::optional<Estimate> b) {
    if(a&&!valid(*a))a.reset();
    if(b&&!valid(*b))b.reset();
    if(!a)return b;
    if(!b)return a;
    double p=1/(1/a->var+1/b->var);
    return Estimate{p*(a->x/a->var+b->x/b->var),p};
}
int main(){
    auto both=fuse(Estimate{10,4},Estimate{12,1});
    auto single=fuse(Estimate{10,4},std::nullopt);
    std::cout<<std::fixed<<std::setprecision(3);
    std::cout<<"independent "<<both->x<<" variance "<<both->var<<'\n';
    std::cout<<"dropout "<<single->x<<" variance "<<single->var<<'\n';
    std::cout<<"all_missing "<<(!fuse(std::nullopt,std::nullopt))<<'\n';
    std::cout<<"invalid_variance "<<(!fuse(Estimate{1,-1},std::nullopt))<<'\n';
    std::cout<<"propagated "<<10+20*.05<<'\n';
    std::cout<<"shared_variance "<<1/(.5/4+.5/4)<<'\n';
}
