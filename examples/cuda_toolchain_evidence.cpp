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

int main(){int n=33,bad=0,fixed=0;for(int i=0;i<64;i++){if(i<=n&&i>=n){std::cout<<"bad_index="<<i<<'\n';++bad;}if(i<n&&i>=n)++fixed;}std::cout<<"bad_count="<<bad<<" fixed_count="<<fixed<<'\n';}
