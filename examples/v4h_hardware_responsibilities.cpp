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

int main(){const std::uint64_t bytes=1280ULL*720*3;
 std::cout<<"RGB frame "<<bytes<<" bytes\n"<<"intermediate roundtrip "<<2*bytes<<" bytes/frame\n";
 std::cout<<std::fixed<<std::setprecision(3)<<"extra traffic "<<2*bytes*30/1e6<<" MB/s\n";
 for(const auto& role:{"A76: application","R52 lockstep: qualified real-time role","ISP: image formation","IMR: geometry","CNN engine: supported inference"})std::cout<<role<<'\n';}
