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

int quantize(double x,double scale,int zero){if(!(scale>0)||!std::isfinite(x))return -1;
 return static_cast<int>(std::clamp(std::round(x/scale)+zero,0.0,255.0));}
int main(){for(double x:{0.23,20.0}){int q=quantize(x,.1,128);std::cout<<std::fixed<<std::setprecision(2)<<x<<" -> "<<q<<" -> "<<.1*(q-128)<<'\n';}
 std::cout<<"CPU 8 ms, partition "<<4+2*3<<" ms\n";}
