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

int main(){std::size_t width=5,height=3,pitch=32,element=4;std::cout<<"active="<<width*height*element<<" allocation="<<pitch*height<<" extent="<<(height-1)*pitch+width*element<<'\n';for(std::size_t y=0;y<height;y++)std::cout<<"row"<<y<<" starts="<<y*pitch<<'\n';}
