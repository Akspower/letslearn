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

std::optional<double> tof(double dt,double speed){if(!std::isfinite(dt)||!std::isfinite(speed)||dt<0||speed<=0)return std::nullopt;return speed*dt/2;}
int main(){const double c=3e8,carrier=77e9,mod=20e6,pi=std::acos(-1.);
    std::cout<<std::fixed<<std::setprecision(3)<<"optical_range_m "<<*tof(100e-9,c)<<'\n';
    std::cout<<"ultrasound_m "<<*tof(.010,343)<<" radar_resolution_m "<<c/(2*1e9)<<'\n';
    std::cout<<"radial_doppler_Hz "<<2*10/(c/carrier)<<'\n';
    double period=c/(2*mod);std::cout<<"phase_period_m "<<period<<'\n';
    for(double r:{2.,9.5}){double phase=std::fmod(4*pi*mod*r/c,2*pi);std::cout<<"true_m "<<r<<" wrapped_m "<<c*phase/(4*pi*mod)<<'\n';}
    std::cout<<"negative_time_rejected "<<(!tof(-1,c))<<'\n';
}
