#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <set>
#include <string>
#include <vector>

int main() {
    const double prior=0.01, sensitivity=0.9, fpr=0.1;
    const double posterior=sensitivity*prior/(sensitivity*prior+fpr*(1-prior));
    const std::array<double,2> p{0.5,0.5}, q{0.8,0.2};
    double h=0,ce=0,kl=0;
    for(int i=0;i<2;++i) {h-=p[i]*std::log(p[i]);ce-=p[i]*std::log(q[i]);kl+=p[i]*std::log(p[i]/q[i]);}
    std::cout<<std::fixed<<std::setprecision(6);
    std::cout<<"posterior "<<posterior<<"\nlikelihood "<<0.8*0.8*0.2<<"\nentropy "<<h<<"\ncross_entropy "<<ce<<"\nKL "<<kl<<'\n';
    return std::abs(ce-h-kl)<1e-12 ? 0:1;
}
