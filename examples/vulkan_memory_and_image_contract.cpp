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

int main(){const std::size_t atom=64,start=70,length=100;auto lo=start/atom*atom,hi=(start+length+atom-1)/atom*atom;
 std::cout<<"flush ["<<lo<<","<<hi<<") bytes="<<hi-lo<<"\n";
 const std::size_t cursor=17,alignment=64,size=100;auto offset=(cursor+alignment-1)/alignment*alignment;
 std::cout<<"bind offset="<<offset<<" end="<<offset+size<<"\n";}
