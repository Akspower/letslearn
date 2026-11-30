#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

std::vector<int> collapse(std::vector<int>p){std::vector<int>o;int last=-1;for(int t:p){if(t!=last&&t!=0)o.push_back(t);last=t;}return o;}
int main(){for(auto p:{std::vector<int>{1,1,0},std::vector<int>{1,0,1}}){std::cout<<"CTC";for(int t:collapse(p))std::cout<<' '<<t;std::cout<<'\n';}std::cout<<"KV_bytes "<<2*2*1*5*2*4*4<<"\ntop_p";double sum=0;std::vector<double>p{.5,.3,.15,.05};for(int i=0;i<4&&sum<.7;i++){std::cout<<' '<<i;sum+=p[i];}std::cout<<'\n';}
