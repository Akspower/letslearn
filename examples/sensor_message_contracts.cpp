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

struct Message{double value,variance,timeMs;int sequence;std::string unit,frame,clock,calibration;bool valid;};
std::string validate(const Message&m,double now,int last){
    if(!m.valid)return "invalid";
    if(m.unit!="m"||m.frame!="vehicle"||m.clock!="mono"||m.calibration!="v1")return "contract";
    if(!std::isfinite(m.value)||!std::isfinite(m.variance)||!std::isfinite(m.timeMs)||!std::isfinite(now)||m.value<0||m.variance<0)return "numeric";
    double age=now-m.timeMs;if(age<0||age>50)return "time";
    if(m.sequence<=last)return "sequence";
    return "accept";
}
int main(){int last=9;Message m{10,.04,980,10,"m","vehicle","mono","v1",true};
    auto receive=[&](Message a){auto result=validate(a,1000,last);if(result=="accept")last=a.sequence;std::cout<<result<<" last "<<last<<'\n';};
    receive(m);receive(m);m.sequence=100;m.calibration="old";receive(m);
    m.sequence=11;m.calibration="v1";receive(m);m.sequence=12;m.timeMs=900;receive(m);
}
