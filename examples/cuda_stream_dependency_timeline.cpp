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

int main(){int h=3,k=7,d=2,copyEnd=0,computeEnd=0,outEnd=0;for(int frame=0;frame<3;frame++){copyEnd+=h;computeEnd=std::max(copyEnd,computeEnd)+k;outEnd=std::max(computeEnd,outEnd)+d;std::cout<<"frame="<<frame<<" complete_ms="<<outEnd<<'\n';}std::cout<<"serial_ms="<<3*(h+k+d)<<'\n';}
