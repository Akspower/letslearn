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

struct Platform{std::string isa,os,format;};
bool basicMatch(const Platform&a,const Platform&b){return a.isa==b.isa&&a.os==b.os&&a.format==b.format;}
int main(){Platform target{"aarch64","Linux","ELF"},mac{"aarch64","macOS","Mach-O"};
 std::cout<<"Linux artifact on Mac native="<<basicMatch(target,mac)<<'\n';
 std::cout<<"same basic target="<<basicMatch(target,target)<<" (libraries still unchecked)\n";}
