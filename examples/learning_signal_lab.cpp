#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){double p[]{.95,.55,.10,.99};int truth[]{1,0,0,0},accepted=0,correct=0;std::cout<<"accepted";for(int i=0;i<4;i++)if(std::max(p[i],1-p[i])>=.9){std::cout<<' '<<i;accepted++;correct+=(p[i]>=.5)==truth[i];}std::cout<<'\n'<<std::fixed<<std::setprecision(6)<<"audited_precision "<<double(correct)/accepted<<"\nQ_nonterminal "<<1+.1*(2+.9*3-1)<<"\nQ_terminal "<<1+.1*(2-1)<<'\n';}
