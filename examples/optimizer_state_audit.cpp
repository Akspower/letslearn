#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){double mom=1,nes=1,adam=1,adamw=1,b=0,m=0,v=0;int t=0;for(double g:{.3,-.2,.4}){++t;b=.9*b+g;mom-=.1*b;nes-=.1*(g+.9*b);m=.9*m+.1*g;v=.999*v+.001*g*g;double u=.1*(m/(1-std::pow(.9,t)))/(std::sqrt(v/(1-std::pow(.999,t)))+1e-8);adam-=u;adamw=.99*adamw-u;std::cout<<std::fixed<<std::setprecision(6)<<"step "<<t<<" momentum "<<mom<<" nesterov "<<nes<<" adam "<<adam<<" adamw "<<adamw<<'\n';}return std::isfinite(adamw)?0:1;}
