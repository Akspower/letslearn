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

int main(){std::array<int,3>cost{10,20,30};int firstChanged=2,total=0;for(int x:cost)total+=x;int rebuild=std::accumulate(cost.begin()+firstChanged,cost.end(),0);std::cout<<"clean_s="<<total<<" rebuild_s="<<rebuild<<'\n';}
