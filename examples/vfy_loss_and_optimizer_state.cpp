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

int main(){double w=2,v=0;const double lr=.1,momentum=.9;
 for(double g:{3.,0.}){v=momentum*v+g;w-=lr*v;std::cout<<std::fixed<<std::setprecision(3)<<"gradient="<<g<<" buffer="<<v<<" w="<<w<<'\n';}
 const double loss=std::log(2.0),grad=.5-1.;std::cout<<"BCE="<<loss<<" dlogit="<<grad<<'\n';
 const double g1=-2.,g2=-18.;std::cout<<"full mean gradient="<<(g1+g2)/2<<" scaled accumulation="<<g1/2+g2/2<<'\n';}
