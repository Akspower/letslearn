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

int main(){int n=1003,local=64,groups=(n+local-1)/local;std::cout<<"partials="<<groups<<" last_valid="<<n-(groups-1)*local<<" last_padding="<<groups*local-n<<'\n';}
