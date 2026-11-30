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

bool packet(const std::vector<int>& b){if(b.size()<3||b.size()>19||b[0]!=0xA5||b[1]<0||b[1]>16||b.size()!=static_cast<std::size_t>(b[1]+3))return false;
 int x=0;for(std::size_t i=0;i+1<b.size();++i){if(b[i]<0||b[i]>255)return false;x^=b[i];}return x==b.back();}
int main(){const std::vector<int> valid{0xA5,2,1,2,0xA4};std::cout<<"valid="<<packet(valid)<<'\n';
 for(std::size_t n=0;n<valid.size();++n)std::cout<<"prefix"<<n<<"="<<packet(std::vector<int>(valid.begin(),valid.begin()+static_cast<std::ptrdiff_t>(n)))<<'\n';
 std::cout<<"malformed="<<packet({0xA5,2,9})<<"\nrecovery="<<packet(valid)<<'\n';
}
