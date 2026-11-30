#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

struct State{double w=0,v=0;int step=0;};
void update(State& s){s.v=.9*s.v+(s.w-2);s.w-=.1*s.v;s.step++;}
int main(){State full;for(int i=0;i<8;i++)update(full);State saved;for(int i=0;i<4;i++)update(saved);State good=saved,bad=saved;bad.v=0;for(int i=0;i<4;i++){update(good);update(bad);}std::cout<<std::fixed<<std::setprecision(6)<<"full "<<full.w<<"\nresumed "<<good.w<<"\nmissing_momentum "<<bad.w<<"\nweighted "<<(.5*2+2*3)/5<<"\nworker_mean "<<(.5+2)/2<<'\n';return std::abs(full.w-good.w)>1e-12;}
