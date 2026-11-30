#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

struct State{double p=1,q=2,bp=0,bq=0;int next=0;};
void step(State& s){int i=s.next;double lr=.1*std::pow(.5,i/3);s.bp=.9*s.bp+.2+.01*i;s.bq=.9*s.bq-.1;s.p-=lr*s.bp;s.q-=lr*.1*s.bq;++s.next;}
int main(){State full,saved;std::cout<<std::fixed<<std::setprecision(6);for(int i=0;i<12;++i){double rate=.1*std::pow(.5,i/3);step(full);if(i==4)saved=full;std::cout<<"update "<<i+1<<" lr "<<rate<<" p "<<full.p<<" q "<<full.q<<'\n';}while(saved.next<12)step(saved);double ema=1;ema=.8*ema+.2*3;ema=.8*ema+.2*5;std::cout<<"resume_error "<<std::abs(full.p-saved.p)+std::abs(full.q-saved.q)<<"\nSWA "<<(1.+3+5)/3<<" EMA "<<ema<<'\n';return full.p==saved.p&&full.q==saved.q?0:1;}
