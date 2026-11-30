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

int main(){const int capture=100,ready=140,finished=145,applied=160;
 std::cout<<"queue "<<ready-capture<<" ms, compute "<<finished-ready<<" ms, transport "<<applied-finished<<" ms\n";
 std::cout<<"capture-to-application "<<applied-capture<<" ms\n";}
