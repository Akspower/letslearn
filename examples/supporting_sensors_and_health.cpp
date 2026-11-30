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

std::optional<double> current(double volts,double ohms){if(!std::isfinite(volts)||!std::isfinite(ohms)||ohms<=0)return std::nullopt;return volts/ohms;}
int main(){auto i=current(.05,.01);std::cout<<std::fixed<<std::setprecision(3);
    std::cout<<"current_A "<<*i<<" shunt_W "<<(*i)*(*i)*.01<<'\n';
    // Linear RTD teaching approximation near its reference, not a full sensor law.
    std::cout<<"RTD_temperature_C "<<(119.25/100-1)/.00385<<'\n';
    bool hot=false;for(double t:{79.,81.,78.,76.,74.}){if(t>=80)hot=true;else if(t<75)hot=false;std::cout<<(hot?"hot":"normal")<<'\n';}
    std::cout<<"invalid_shunt "<<(!current(.05,0))<<'\n';
}
