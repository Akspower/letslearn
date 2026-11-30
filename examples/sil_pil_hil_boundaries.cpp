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

int main(){for(int compute:{4,6}){int total=3+compute+2;std::cout<<"serial loop "<<total<<" ms, 10ms deadline met="<<(total<=10)<<'\n';}
 for(double error:{-3.0,.5,4.0})std::cout<<"command "<<std::clamp(2*error,-1.0,1.0)<<'\n';}
