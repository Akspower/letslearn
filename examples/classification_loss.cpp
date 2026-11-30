#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
double sigmoid(double x) { if(x>=0) return 1/(1+std::exp(-x)); const double e=std::exp(x);return e/(1+e); }
double bce(double z,double y) {return std::max(z,0.0)-z*y+std::log1p(std::exp(-std::abs(z)));}
int main() {
    const double z=2, target=1; // binary target in [0,1]
    if(target<0 || target>1 || !std::isfinite(z)) return 1;
    std::cout << std::fixed << std::setprecision(6);
    std::cout << "binary probability " << sigmoid(z) << " loss " << bce(z,target) << " gradient " << sigmoid(z)-target << '\n';
    const std::array<double,3> logits{-1,2,.5}; const int label=1;
    if(label<0 || label>=3) return 1;
    const double m=*std::max_element(logits.begin(),logits.end());
    double sum=0;for(double x:logits) sum+=std::exp(x-m);
    std::cout << "categorical loss " << (m-logits[label])+std::log(sum) << '\n';
    for(int i=0;i<3;++i) { const double p=std::exp(logits[i]-m)/sum;std::cout << "class " << i << " probability " << p << " gradient " << p-(i==label?1:0) << '\n'; }
    std::cout << "wrong extreme binary loss " << bce(1000,0) << '\n';
}
