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

int main(){for(double infer:{12.0,20.0}){const double pre=4,post=3;
 std::cout<<std::fixed<<std::setprecision(2)<<"serial "<<pre+infer+post<<" ms, ideal "<<1000/std::max({pre,infer,post})<<" fps\n";}
 for(bool done:{false,true})std::cout<<"consumer complete="<<done<<" reuse="<<done<<'\n';}
