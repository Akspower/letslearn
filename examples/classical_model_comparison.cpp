#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

// Python fits all seven models. This C++ experiment isolates distance scaling.
int nearest(const std::array<std::array<double,2>,2>& x,const std::array<double,2>& q,const std::array<double,2>& scale){
 int best=0;double distance=std::numeric_limits<double>::infinity();
 for(int i=0;i<2;++i){double d=0;for(int j=0;j<2;++j){double v=(x[i][j]-q[j])/scale[j];d+=v*v;}if(d<distance){distance=d;best=i;}}return best;
}
int main(){const std::array<std::array<double,2>,2>x{{{0,0},{1,1000}}};const std::array<double,2>q{.9,200};int raw=nearest(x,q,{1,1}),scaled=nearest(x,q,{1,1000});
 std::cout<<"nearest_raw "<<raw<<" nearest_scaled "<<scaled<<"\nregression_at_9 "<<3*9-2<<'\n';return raw==0&&scaled==1?0:1;
}
