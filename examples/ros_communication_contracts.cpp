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

int main(){std::deque<int> q;int dropped=0;for(int seq=1;seq<=5;++seq){if(q.size()==3){q.pop_front();++dropped;}q.push_back(seq);}
 std::cout<<"retained:";for(int x:q)std::cout<<' '<<x;std::cout<<"\ndropped="<<dropped<<'\n';}
