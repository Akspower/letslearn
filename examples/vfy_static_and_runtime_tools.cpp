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

std::optional<int> checked_add(int a,int b){
 if((b>0&&a>std::numeric_limits<int>::max()-b)||(b<0&&a<std::numeric_limits<int>::min()-b))return {};
 return a+b;
}
int main(){const int top=std::numeric_limits<int>::max();auto bad=checked_add(top,1);auto good=checked_add(40,2);
 std::cout<<"int overflow rejected="<<!bad<<"\nvalid="<<*good<<"\nwide="<<static_cast<long long>(top)+1<<'\n';
 auto owner=std::make_unique<int>(7);std::cout<<"owned value="<<*owner<<'\n';
}
