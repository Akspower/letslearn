#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <set>
#include <string>
#include <vector>

struct State {double w=0,v=0;int step=0;};
void update(State& s){s.v=0.9*s.v+(s.w-2);s.w-=0.1*s.v;++s.step;}
int main(){
    State full,partial;for(int i=0;i<8;++i)update(full);for(int i=0;i<4;++i)update(partial);
    State restored=partial,broken=partial;broken.v=0;
    for(int i=0;i<4;++i){update(restored);update(broken);}
    const double mean=(1.0+3.0+5.0)/3,wrong=(1.0+(3.0+5.0)/2)/2;
    std::cout<<std::fixed<<std::setprecision(6)<<"full "<<full.w<<"\nresumed "<<restored.w<<"\nreset momentum "<<broken.w<<"\nsample mean "<<mean<<"\nmean of batch means "<<wrong<<'\n';
    return std::abs(full.w-restored.w)<1e-12 && std::abs(full.w-broken.w)>1e-3 ? 0:1;
}
