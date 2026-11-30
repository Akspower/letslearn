#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){std::cout<<std::fixed<<std::setprecision(6);std::array<double,4>d{1,.5,2,1.5};std::cout<<"distance_box "<<12-8*d[0]<<' '<<12-8*d[1]<<' '<<12+8*d[2]<<' '<<12+8*d[3]<<'\n';std::array<double,4>p{.1,.2,.4,.3};double e=0;for(int k=0;k<4;++k)e+=k*p[k];std::cout<<"expected_bins "<<e<<" pixels "<<e*8<<"\nDFL "<<-.75*std::log(p[1])-.25*std::log(p[2])<<"\ncenterness "<<std::sqrt(1./6)<<'\n';std::cout<<"anchor_cxcywh "<<12+.25*8<<' '<<12-.25*16<<' '<<8*std::exp(std::log(2.))<<' '<<16*std::exp(std::log(.5))<<'\n';}
