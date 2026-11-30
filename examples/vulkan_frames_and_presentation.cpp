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

int main(){bool fenceSignaled=true;bool acquired=false;if(acquired)fenceSignaled=false;
 std::cout<<"out-of-date retains signaled fence="<<fenceSignaled<<"\n";
 const unsigned start=250,end=10,bits=8;unsigned ticks=(end-start)&((1u<<bits)-1);
 std::cout<<"ticks="<<ticks<<" elapsed_ns="<<ticks*2<<"\n";
 std::array<int,3> presentOwner{{-1,-1,-1}};int image=2;presentOwner[image]=0;
 std::cout<<"frame0 owns present semaphore for image="<<image<<"\n";}
