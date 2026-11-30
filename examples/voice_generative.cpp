#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <set>
#include <string>
#include <vector>

int main(){
    const std::array<double,3> logits{2,1,0};const double temperature=1,top_p=0.8;
    if(temperature<=0 || top_p<=0 || top_p>1)return 2;
    std::vector<double> p;double sum=0;const double maxlog=*std::max_element(logits.begin(),logits.end());
    for(double z:logits){p.push_back(std::exp((z-maxlog)/temperature));sum+=p.back();}
    for(double& v:p) { v/=sum; }
    std::sort(p.begin(),p.end(),std::greater<double>());
    std::cout<<std::fixed<<std::setprecision(6);for(double v:p)std::cout<<"probability "<<v<<'\n';
    double mass=0;int keep=0;for(double v:p){mass+=v;++keep;if(mass>=top_p)break;}
    std::cout<<"top-p count "<<keep<<'\n';for(int i=0;i<keep;++i)std::cout<<"retained probability "<<p[i]/mass<<'\n';
    const long long layers=2,batch=1,tokens=16,heads=4,dim=8,bytes=2;
    std::cout<<"KV bytes "<<2*layers*batch*tokens*heads*dim*bytes<<'\n';return 0;
}
