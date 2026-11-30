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

int main(){std::vector<int> statuses{503,503,200};int attempts=0;for(int s:statuses){++attempts;if(s==200||s<500||attempts==3)break;}std::cout<<"attempts="<<attempts<<'\n';}
