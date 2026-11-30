#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

double fuse(double x,double y,double a,double b){a=std::max(0.,a);b=std::max(0.,b);return (a*x+b*y)/(a+b+1e-4);}
int main(){std::cout<<std::fixed<<std::setprecision(6)<<"weighted "<<fuse(1,3,1,2)<<"\ninactive "<<fuse(1,3,-1,0)<<"\ndouble_size 10 12\ntarget_size 9 11\nadd_channels 4 concat_channels 8\n";}
