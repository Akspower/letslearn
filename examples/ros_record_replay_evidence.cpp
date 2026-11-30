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

int main(){std::vector<int> seq{10,11,14};std::vector<double> stamp{1,1.1,.9};int gaps=0,jumps=0;
 for(std::size_t i=1;i<seq.size();++i){if(seq[i]>seq[i-1]+1)gaps+=seq[i]-seq[i-1]-1;if(stamp[i]<stamp[i-1])++jumps;}
 std::cout<<"missing="<<gaps<<" backward_jumps="<<jumps<<'\n';}
