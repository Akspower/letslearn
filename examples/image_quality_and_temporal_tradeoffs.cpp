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

std::vector<double> unsharp(const std::vector<double>& x,double k){auto y=x;for(std::size_t i=1;i+1<x.size();++i){double b=(x[i-1]+x[i]+x[i+1])/3;y[i]=x[i]+k*(x[i]-b);}return y;}
int main(){auto y=unsharp({0,0,1,1},1);std::cout<<std::fixed<<std::setprecision(6)<<"unclipped";for(double v:y)std::cout<<' '<<v;std::cout<<'\n';
    double alpha=.25,history=0;std::cout<<"temporal_step";for(int i=0;i<3;++i){history=(1-alpha)*history+alpha;std::cout<<' '<<history;}std::cout<<'\n';
    std::cout<<"variance_factor "<<alpha/(2-alpha)<<'\n';
    double mse=(.01+.01)/2;std::cout<<"PSNR_peak1_dB "<<10*std::log10(1/mse)<<'\n';
}
