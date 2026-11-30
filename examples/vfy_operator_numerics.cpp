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

int main(){int x[3][3]={{1,2,3},{4,5,6},{7,8,9}};for(int y=0;y<2;++y){for(int c=0;c<2;++c)std::cout<<x[y][c]-x[y+1][c+1]<<' ';std::cout<<'\n';}
 const double a=3,h=1e-4;const double numeric=((a+h)*(a+h)-(a-h)*(a-h))/(2*h);
 std::cout<<std::fixed<<std::setprecision(6)<<"derivative="<<numeric<<" analytic="<<2*a<<'\n';
 std::cout<<"near zero passes="<<(std::abs(1e-8)<=1e-7+1e-5*0.0)<<'\n';}
