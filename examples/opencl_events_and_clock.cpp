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

int main(){long queued=100,submit=130,start=200,end=260;std::cout<<"submit_delay_ns="<<submit-queued<<" queue_delay_ns="<<start-queued<<" execution_ns="<<end-start<<'\n';}
