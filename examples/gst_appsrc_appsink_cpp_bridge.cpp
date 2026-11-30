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

int main(){const int width=3,height=2,stride=4;std::vector<int> storage{10,20,30,0,40,50,60,0},owned;
 for(int y=0;y<height;++y)for(int x=0;x<width;++x)owned.push_back(storage[y*stride+x]);
 storage.assign(8,0);std::cout<<"owned pixels:";for(int v:owned)std::cout<<' '<<v;std::cout<<"\ncopy_bytes="<<owned.size()<<" original_stride="<<stride<<"\n";}
