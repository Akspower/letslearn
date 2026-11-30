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

std::optional<double> snr(double signal,double dark,double read){
    if(!std::isfinite(signal)||!std::isfinite(dark)||!std::isfinite(read)||signal<0||dark<0||read<0)return std::nullopt;
    double variance=signal+dark+read*read;if(variance<=0)return std::nullopt;
    return signal/std::sqrt(variance);
}
int main(){std::cout<<std::fixed<<std::setprecision(3);
    for(double s:{100.,400.})std::cout<<"signal_e "<<s<<" SNR "<<*snr(s,0,5)<<'\n';
    double skew=(1000-1)*10e-6,exposure=.002,speed=1000;
    std::cout<<"row_skew_ms "<<skew*1000<<" motion_skew_px "<<speed*skew<<'\n';
    std::cout<<"exposure_blur_px "<<speed*exposure<<'\n';
    double fullWell=500;std::cout<<"saturated "<<(600>=fullWell)<<" stored_charge "<<std::min(600.,fullWell)<<'\n';
    std::cout<<"invalid_noise "<<(!snr(100,0,-1))<<'\n';
}
