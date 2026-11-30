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

int main(){std::array<int,2> owner{{0,1}}; const int frame=2,slot=frame%2;
 std::cout<<"frame2 before completion="<<(owner[slot]<0?"accepted":"blocked")<<"\n";
 owner[0]=-1;if(owner[slot]<0)owner[slot]=frame;
 std::cout<<"slot0 owner="<<owner[0]<<" slot1 owner="<<owner[1]<<"\n";
}
