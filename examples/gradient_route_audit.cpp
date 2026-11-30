#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){std::array<double,3>x{1,2,3},dx{},mx{},av{};std::array<double,2>k{2,-1},up{3,5},dk{};
 for(int o=0;o<2;++o)for(int j=0;j<2;++j){dx[o+j]+=up[o]*k[j];dk[j]+=up[o]*x[o+j];}
 std::array<double,3>p{1,3,2};for(int o=0;o<2;++o){int winner=p[o]>p[o+1]?o:o+1;mx[winner]+=1;av[o]+=.5;av[o+1]+=.5;}
 std::cout<<"conv_dx";for(auto v:dx)std::cout<<' '<<v;std::cout<<"\nconv_dk";for(auto v:dk)std::cout<<' '<<v;std::cout<<"\nmax_pool_dx";for(auto v:mx)std::cout<<' '<<v;std::cout<<"\navg_pool_dx";for(auto v:av)std::cout<<' '<<v;std::cout<<'\n';return dx[1]==7&&dk[1]==21&&mx[1]==2?0:1;
}
