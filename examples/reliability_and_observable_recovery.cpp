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
#include <memory>
#include <stdexcept>
#include <utility>
#include <deque>

struct Health {
    bool degraded=false; int goodStreak=0;
    void observe(bool valid,double age) {
        bool good=valid && std::isfinite(age) && age>=0 && age<=100;
        if(!good){degraded=true;goodStreak=0;}
        else if(degraded && ++goodStreak>=2){degraded=false;goodStreak=0;}
    }
};
int main(){
    std::vector<double> ages{40,60,120,80,90};
    std::vector<bool> valid{true,false,true,true,true};
    int onTime=0;Health h;
    for(std::size_t i=0;i<ages.size();++i){
        if(valid[i] && ages[i]>=0 && ages[i]<=100) ++onTime;
        h.observe(valid[i],ages[i]);
        std::cout<<(h.degraded?"degraded":"ready")<<'\n';
    }
    auto sorted=ages;std::sort(sorted.begin(),sorted.end());
    auto rank=static_cast<std::size_t>(std::ceil(.95*sorted.size()))-1;
    std::cout<<"on_time_valid "<<onTime<<'/'<<ages.size()<<" p95_ms "<<sorted[rank]<<'\n';
    const double now=1000,lastHeartbeat=990,lastProgress=750;
    std::cout<<"heartbeat_fresh "<<(now-lastHeartbeat<=200)
             <<" progress_stalled "<<(now-lastProgress>200)<<'\n';
    int delay=100,total=0;
    std::cout<<"retry_waits_ms";
    for(int i=0;i<4;++i){std::cout<<' '<<delay;total+=delay;delay=std::min(800,delay*2);}
    std::cout<<" total "<<total<<'\n';
}
