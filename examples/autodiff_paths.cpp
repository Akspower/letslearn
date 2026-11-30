#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

double loss(double x,double y){double u=x*y;return 2*(u+x*x)-(u+y);}
int main(){double x=2,y=3,h=1e-5;double J[2][2]={{y+2*x,x},{y,x+1}};
 std::cout<<"J "<<J[0][0]<<' '<<J[0][1]<<" / "<<J[1][0]<<' '<<J[1][1]<<'\n'<<std::fixed<<std::setprecision(6);
 std::cout<<"Jv "<<J[0][0]-J[0][1]<<' '<<J[1][0]-J[1][1]<<"\nVJP "<<2*J[0][0]-J[1][0]<<' '<<2*J[0][1]-J[1][1]<<'\n';
 double gx=(loss(x+h,y)-loss(x-h,y))/(2*h),gy=(loss(x,y+h)-loss(x,y-h))/(2*h);
 std::cout<<"finite_difference "<<gx<<' '<<gy<<'\n';return std::abs(gx-11)<1e-8&&std::abs(gy-1)<1e-8?0:1;
}
