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

double stop(double dt){double x=0,v=10;while(v>1e-9){x+=v*dt;v=std::max(0.0,v-5*dt);}return x;}
int main(){for(double dt:{.1,.01})std::cout<<std::fixed<<std::setprecision(3)<<"dt="<<dt<<" distance="<<stop(dt)<<'\n';std::cout<<"analytic=10.000\n";}
