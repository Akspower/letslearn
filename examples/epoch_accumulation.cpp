#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

struct Result{double w=0,b=0;int seen=0,updates=0;};
Result train(const std::vector<std::vector<int>>& windows){
 Result r;int x=1;
 for(const auto& win:windows){double gw=0,gb=0;int count=0;
  for(int n:win)for(int i=0;i<n;++i,++x){double e=r.w*x+r.b-(2*x+1);gw+=e*x;gb+=e;++count;}
  if(count){r.w-=.001*gw/count;r.b-=.001*gb/count;r.seen+=count;++r.updates;}}
 return r;
}
int main(){auto a=train({{4,4},{2}}),b=train({{8},{2}});
 std::cout<<std::fixed<<std::setprecision(6)<<"seen "<<a.seen<<" updates "<<a.updates<<"\nw "<<a.w<<" b "<<a.b<<"\ninference_x11 "<<11*a.w+a.b<<'\n';
 return a.seen==10&&a.updates==2&&std::abs(a.w-b.w)<1e-12&&std::abs(a.w-.24088225)<1e-12?0:1;
}
