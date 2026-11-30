#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){std::cout<<std::fixed<<std::setprecision(6);for(double x:{-2.,-.2,0.,.2,2.}){int q=std::clamp(int(std::nearbyint(x/.1)),-8,7);std::cout<<x<<' '<<q<<' '<<q*.1<<'\n';}std::cout<<"range -0.800000 0.700000\n";}
