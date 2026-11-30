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

int main(){double copyEnd=0,computeEnd=0;for(int frame=0;frame<3;++frame){copyEnd+=3;double start=std::max(copyEnd,computeEnd);computeEnd=start+7;std::cout<<"frame "<<frame<<" compute ["<<start<<','<<computeEnd<<"] ms\n";}
 std::cout<<"serial 30 ms, ideal overlap "<<computeEnd<<" ms\n";}
