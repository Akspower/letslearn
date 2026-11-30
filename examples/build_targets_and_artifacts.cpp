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

int main(){std::array<bool,4> dirty{true,false,false,false};
 // Edges A->B and A->C; D is independent.
 if(dirty[0]){dirty[1]=true;dirty[2]=true;}
 for(std::size_t i=0;i<dirty.size();++i)std::cout<<char('A'+i)<<" rebuild="<<dirty[i]<<'\n';}
