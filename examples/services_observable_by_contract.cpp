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

int main(){std::vector<int>s{10,11,14,15};int gaps=0;for(std::size_t i=1;i<s.size();i++)gaps+=std::max(0,s[i]-s[i-1]-1);std::cout<<"missing_sequences="<<gaps<<'\n';}
