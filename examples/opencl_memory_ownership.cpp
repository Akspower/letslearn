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

int main(){int alignmentBits=128,alignmentBytes=alignmentBits/8;for(int offset:{0,8,16,24})std::cout<<offset<<": "<<(offset%alignmentBytes==0?"aligned":"reject")<<'\n';}
