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

std::optional<double> posterior(double prior,double sensitivity,double falsePositive){
    for(double p:{prior,sensitivity,falsePositive})if(!std::isfinite(p)||p<0||p>1)return std::nullopt;
    double yes=prior*sensitivity,no=(1-prior)*falsePositive;
    if(yes+no<=0)return std::nullopt;
    return yes/(yes+no);
}
std::optional<double> sumVariance(double a,double b,double cov){
    if(!std::isfinite(a)||!std::isfinite(b)||!std::isfinite(cov)||a<0||b<0||cov*cov>a*b)return std::nullopt;
    return a+b+2*cov;
}
int main(){
    std::cout<<std::fixed<<std::setprecision(6);
    std::cout<<"posterior "<<*posterior(.01,.9,.05)<<'\n';
    std::cout<<"positive_event_impossible "<<(!posterior(.2,0,0))<<'\n';
    std::cout<<"sum_variance "<<*sumVariance(4,9,3)<<'\n';
    std::cout<<"invalid_covariance "<<(!sumVariance(4,9,7))<<'\n';
    std::cout<<"independent_mean_variance "<<4./10<<'\n';
}
