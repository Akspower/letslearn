#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){double fan=64,xv=2/(fan+fan),hv=2/fan,xq=1,hq=1;std::cout<<std::fixed<<std::setprecision(6)<<"xavier_variance "<<xv<<" he_variance "<<hv<<'\n';for(int i=1;i<=6;++i){xq*=fan*xv*.5;hq*=fan*hv*.5;std::cout<<"ideal_layer "<<i<<" xavier_q "<<xq<<" he_q "<<hq<<'\n';}std::array<double,4>a{0,0,1,3};double mean=std::accumulate(a.begin(),a.end(),0.)/4,q=0;for(double v:a)q+=v*v/4;std::cout<<"mean "<<mean<<" second_moment "<<q<<" variance "<<q-mean*mean<<'\n';return xq==1./64&&hq==1&&q-mean*mean==1.5?0:1;}
