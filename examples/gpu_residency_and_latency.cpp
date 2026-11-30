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

int main(){int threads=256,registers=64,shared=16384;
int blocks=std::min({2048/threads,65536/(threads*registers),65536/shared,16});
int warps=blocks*((threads+31)/32);
std::cout<<"resident_blocks="<<blocks<<" warps="<<warps<<" occupancy_model="<<100.0*warps/64<<"%\n";}
