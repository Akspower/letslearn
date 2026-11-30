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

using Point=std::array<double,2>;
double distance(Point a,Point b){return std::hypot(a[0]-b[0],a[1]-b[1]);}
std::optional<double> ear(const std::array<Point,6>& p){
    for(auto q:p)for(double x:q)if(!std::isfinite(x))return std::nullopt;
    double w=distance(p[0],p[3]);if(w<=1e-9)return std::nullopt;
    return (distance(p[1],p[5])+distance(p[2],p[4]))/(2*w);
}
int main(){
    std::array<Point,6> eye{{{0,0},{1,1},{3,1},{4,0},{3,-1},{1,-1}}};
    std::array<double,4> dt{.1,.2,.1,.2};std::array<int,4> label{0,1,-1,1};
    double valid=0,closed=0,total=0,run=0,longest=0;
    for(int i=0;i<4;++i){total+=dt[i];if(label[i]>=0)valid+=dt[i];
        if(label[i]==1){closed+=dt[i];run+=dt[i];longest=std::max(longest,run);}else run=0;}
    std::cout<<std::fixed<<std::setprecision(3)<<"EAR "<<*ear(eye)<<'\n';
    std::cout<<"coverage "<<valid/total<<" closed_fraction "<<closed/valid<<'\n';
    std::cout<<"longest_known_closure "<<longest<<'\n';
    eye[3]=eye[0];std::cout<<"degenerate_rejected "<<(!ear(eye))<<'\n';
}
