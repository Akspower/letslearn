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

int hamming(unsigned a,unsigned b) {
    unsigned x=a^b;int n=0;
    while(x) {n+=int(x&1u);x>>=1;}
    return n;
}
int trials(double w,double p,int sample) {
    if(!(w>0&&w<=1&&p>0&&p<1&&sample>0)) return -1;
    if(w==1)return 1;
    return int(std::ceil(std::log1p(-p)/std::log1p(-std::pow(w,sample))));
}
int main() {
    std::cout<<"Hamming "<<hamming(0b10101010u,0b11110000u)<<'\n';
    for(double r:{.75,.9})std::cout<<"ratio "<<r<<' '<<(4<r*5)<<'\n';
    std::cout<<"duplicates "<<(0<.75*0)<<'\n';
    std::cout<<"trials "<<trials(.5,.99,4)<<' '<<trials(.2,.99,4)<<'\n';
    for(auto e:{std::array<double,2>{0,0},{10,0},{10,10}})
        std::cout<<"Harris "<<e[0]*e[1]-.04*std::pow(e[0]+e[1],2)<<'\n';
}
