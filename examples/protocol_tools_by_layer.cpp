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

int main(){std::array<unsigned,2>b{0x34,0x12};unsigned raw=b[0]|(b[1]<<8);std::cout<<"raw="<<raw<<" scaled="<<raw*.01<<'\n';}
