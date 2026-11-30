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

int main(){const int target=41;std::vector<int> arrivals{40,42,41};int stale=0,future=0;bool matched=false;
 for(int frame:arrivals){if(frame<target)++stale;else if(frame>target)++future;else{matched=true;break;}}
 std::cout<<"target="<<target<<" match="<<matched<<" stale="<<stale<<" future="<<future<<'\n';
 std::cout<<"Only an equal frame is accepted.\n";}
