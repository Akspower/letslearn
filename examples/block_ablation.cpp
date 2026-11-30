#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){std::array<double,4>x{1,-2,3,-4},f{.5,1,-1,2};std::cout<<std::fixed<<std::setprecision(6)<<"add";for(int i=0;i<4;++i)std::cout<<' '<<x[i]+f[i];std::cout<<"\nconcat_channels 8\nfixed_gate";for(double v:x)std::cout<<' '<<.5*v;std::cout<<"\nresidual_derivative "<<1.-1.<<"\nSPPF_windows 1 5 9 13\n";}
