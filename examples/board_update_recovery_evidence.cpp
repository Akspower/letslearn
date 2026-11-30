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

int main(){int remaining=2;bool healthy=false;while(remaining>0&&!healthy){--remaining;std::cout<<"trial failed; remaining="<<remaining<<'\n';}std::cout<<(healthy?"accept new slot":"select known-good slot")<<'\n';}
