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
#include <cstdint>
#include <sstream>

int main(){const std::array<double,5>x{{-2,-1,0,1,2}};double w=0,b=0;const double lr=.1;
 for(int step=0;step<=100;++step){double loss=0,dw=0,db=0;for(double a:x){double e=w*a+b-(2*a+1);loss+=e*e/5;dw+=2*e*a/5;db+=2*e/5;}
 if(step==0||step==10||step==100)std::cout<<std::fixed<<std::setprecision(6)<<"step="<<step<<" loss="<<loss<<" w="<<w<<" b="<<b<<'\n';
 if(step<100){w-=lr*dw;b-=lr*db;}}
}
