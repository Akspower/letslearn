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

std::optional<double> wheel(double radius,double counts,double cpr){if(!std::isfinite(radius)||!std::isfinite(counts)||!std::isfinite(cpr)||radius<=0||cpr<=0)return std::nullopt;return 2*std::acos(-1.)*radius*counts/cpr;}
int main(){double bias=.02,dt=.01,v=0,x=0;
    for(int i=0;i<1000;++i){x+=v*dt+.5*bias*dt*dt;v+=bias*dt;}
    std::cout<<std::fixed<<std::setprecision(5)<<"velocity_error "<<v<<" position_error "<<x<<'\n';
    std::cout<<"gyro_angle_error_deg "<<.1*10<<'\n';
    std::cout<<"gravity_leak_m_s2 "<<9.80665*std::sin(std::acos(-1.)/180)<<'\n';
    std::cout<<"wheel_distance_m "<<*wheel(.3,1024,2048)<<" invalid_CPR "<<(!wheel(.3,1024,0))<<'\n';
    double dl=1,dr=1.2,track=.5;std::cout<<"diff_drive_distance "<<(dl+dr)/2<<" turn_rad "<<(dr-dl)/track<<'\n';
}
