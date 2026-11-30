#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){double ap=0;for(int i=0;i<=100;i++)ap+=(i<=50?1.:2./3);ap/=101;double p[]{.1,.4,.35,.8};int y[]{0,0,1,1};double brier=0;for(int i=0;i<4;i++)brier+=(p[i]-y[i])*(p[i]-y[i])/4;double ece=.75*std::abs((.1+.4+.35)/3-1./3)+.25*std::abs(.8-1);std::cout<<std::fixed<<std::setprecision(6)<<"AP101 "<<ap<<"\nBrier "<<brier<<"\nECE_two_bins "<<ece<<"\nIDF1 "<<4./6<<"\nMOTA "<<1.-1./3<<'\n';}
