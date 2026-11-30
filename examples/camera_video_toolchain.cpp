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

int main(){const int width=3,height=2,channels=3,stride=12;const int row=width*channels,required=(height-1)*stride+row;
 std::cout<<"active "<<row*height<<", allocated "<<stride*height<<", required extent "<<required<<" bytes\n";
 for(int used:{20,21,24,25})std::cout<<"bytesused "<<used<<" valid="<<(used>=required&&used<=stride*height)<<'\n';}
