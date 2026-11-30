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

int main(){const int clock=90000,fps=30;std::cout<<"ticks_per_frame="<<clock/fps<<"\n";
 std::vector<unsigned> seq{100,102,101,104};std::sort(seq.begin(),seq.end());int missing=0;for(std::size_t i=1;i<seq.size();++i)missing+=static_cast<int>(seq[i]-seq[i-1]-1);
 std::cout<<"ordered sequence:";for(auto n:seq)std::cout<<' '<<n;std::cout<<"\nmissing_packets="<<missing<<" decoded_frames_lost=not_determined\n";}
