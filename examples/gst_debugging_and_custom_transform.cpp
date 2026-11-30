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

int main(){std::array<int,8> image{{10,250,30,7,40,50,60,9}};const int width=3,height=2,stride=4,bias=20;
 for(int y=0;y<height;++y)for(int x=0;x<width;++x)image[y*stride+x]=std::min(255,image[y*stride+x]+bias);
 for(int y=0;y<height;++y){std::cout<<"row"<<y<<":";for(int x=0;x<stride;++x)std::cout<<' '<<image[y*stride+x];std::cout<<"\n";}}
