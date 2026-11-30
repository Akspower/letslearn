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

struct OpenFile{std::string bytes="ABCDEF";std::size_t offset=0;std::string read(std::size_t n){auto x=bytes.substr(offset,n);offset+=x.size();return x;}};
int main(){auto fd1=std::make_shared<OpenFile>();std::cout<<"first "<<fd1->read(2)<<'\n';auto fd2=fd1;std::cout<<"duplicate "<<fd2->read(2)<<'\n';auto independent=std::make_shared<OpenFile>();std::cout<<"fresh_open "<<independent->read(2)<<" shared_offset "<<fd1->offset<<'\n';}
