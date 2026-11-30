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

std::optional<double> pairVariance(const std::vector<double>& a,const std::vector<double>& b){
    if(a.size()!=b.size()||a.size()<2)return std::nullopt;
    std::vector<double> d;double mean=0;
    for(std::size_t i=0;i<a.size();++i){if(!std::isfinite(a[i])||!std::isfinite(b[i]))return std::nullopt;d.push_back(a[i]-b[i]);mean+=d.back();}
    mean/=d.size();double variance=0;for(double v:d)variance+=(v-mean)*(v-mean);return variance/(2*d.size());
}
int main(){auto v=pairVariance({9,11,9,11},{11,9,11,9});std::cout<<"temporal_estimate_DN2 "<<*v<<'\n';
    std::cout<<"fixed_pattern_cancels "<<*pairVariance({19,31,39,51},{21,29,41,49})<<'\n';
    std::cout<<"shape_rejected "<<(!pairVariance({1,2},{1}))<<'\n';
    double gain=2,meanElectrons=100;std::cout<<"signal_DN "<<gain*meanElectrons<<" shot_variance_DN2 "<<gain*gain*meanElectrons<<'\n';
}
