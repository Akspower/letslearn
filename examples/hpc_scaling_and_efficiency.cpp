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

int main(){double s=.1,n=8,intensity=2,bandwidth=100,peak=1000;
 std::cout<<std::fixed<<std::setprecision(6)<<"amdahl="<<1/(s+(1-s)/n)<<" gustafson="<<n-s*(n-1)<<"\n";
 std::cout<<"roofline_Gops_s="<<std::min(peak,intensity*bandwidth)<<"\n";
 std::cout<<"J_per_result_A="<<80.0/200<<" B="<<100.0/300<<"\n";}
