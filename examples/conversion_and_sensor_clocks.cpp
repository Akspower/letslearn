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

struct Code{int value;double reconstructed;bool clipped;};
std::optional<Code> convert(double v,double ref,int bits){
    if(!std::isfinite(v)||!std::isfinite(ref)||ref<=0||bits<1||bits>20)return std::nullopt;
    int count=1<<bits;double step=ref/count;bool clipped=v<0||v>ref;
    double safe=std::clamp(v,0.,ref);int c=std::min(count-1,int(std::floor(safe/step)));
    return Code{c,(c+.5)*step,clipped};
}
int main(){auto a=convert(1.65,3.3,12),b=convert(4.,3.3,12);
    std::cout<<std::fixed<<std::setprecision(6)<<"LSB_mV "<<3300./4096<<'\n';
    std::cout<<"code "<<a->value<<" reconstructed_V "<<a->reconstructed<<'\n';
    std::cout<<"overrange_clipped "<<b->clipped<<" invalid_bits "<<(!convert(1,3.3,0))<<'\n';
    std::cout<<"clock_drift_ms "<<60*20e-6*1000<<" motion_m "<<20*.002<<'\n';
}
