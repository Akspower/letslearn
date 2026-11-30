#include <algorithm>
#include <array>
#include <cmath>
#include <deque>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>

int main(){
    // One pair per independent drive; positive A-B favors B.
    std::array<double,6> a{17,24,20,30,18,25},b{16,22,19,28,19,23};std::vector<double>d;
    for(std::size_t i=0;i<a.size();++i)d.push_back(a[i]-b[i]);
    double m=std::accumulate(d.begin(),d.end(),0.)/d.size(),ss=0;
    for(auto x:d)ss+=(x-m)*(x-m);
    std::cout<<std::fixed<<std::setprecision(3)<<"mean saving "<<m<<" ms\nsample SD "<<std::sqrt(ss/(d.size()-1))<<" ms\n";
    std::cout<<"drives slower under B="<<std::count_if(d.begin(),d.end(),[](double x){return x<0;})<<"\n";
}
