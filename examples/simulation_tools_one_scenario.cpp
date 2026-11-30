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

int main(){int now=45,limit=30;for(int t:{0,20,40}){int age=now-t;std::cout<<"age="<<age<<" "<<(age>=0&&age<=limit?"fresh":"reject")<<'\n';}}
