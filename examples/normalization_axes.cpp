#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){std::array<double,32>x{};for(int i=0;i<32;++i)x[i]=i/4.;double mean=0,var=0;for(int n=0;n<2;++n)for(int hw=0;hw<4;++hw)mean+=x[n*16+hw]/8;for(int n=0;n<2;++n)for(int hw=0;hw<4;++hw)var+=std::pow(x[n*16+hw]-mean,2)/8;double rm=.1*mean,rv=.9+.1*var*8/7;std::cout<<std::fixed<<std::setprecision(6)<<"mean "<<mean<<" biased_var "<<var<<" running_mean "<<rm<<" running_var "<<rv<<'\n';for(int n=0;n<2;++n)for(int hw=0;hw<4;++hw){double a=x[n*16+hw];std::cout<<"x "<<a<<" train "<<(a-mean)/std::sqrt(var+1e-5)+.5<<" eval "<<(a-rm)/std::sqrt(rv+1e-5)+.5<<'\n';}return mean==2.375&&var==4.078125?0:1;}
