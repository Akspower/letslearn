#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){std::array<double,5>v{.5,.4,.41,.42,.43};double best=std::numeric_limits<double>::infinity();int bad=0,best_epoch=0,stop=0;for(int i=0;i<5;++i){if(v[i]<best){best=v[i];best_epoch=i+1;bad=0;}else ++bad;if(bad>=2){stop=i+1;break;}}std::array<double,4>x{1,2,3,4},m{1,0,1,0};double sum=0;std::cout<<"best_epoch "<<best_epoch<<" stop_epoch "<<stop<<"\ndropout";for(int i=0;i<4;++i){double a=x[i]*m[i]/.5;sum+=a;std::cout<<' '<<a;}std::cout<<std::fixed<<std::setprecision(6)<<"\noutput_mean "<<sum/4<<" input_mean "<<2.5<<"\nL1 "<<.1*5<<" half_L2 "<<.05*13<<'\n';return best_epoch==2&&stop==4&&sum==8?0:1;}
