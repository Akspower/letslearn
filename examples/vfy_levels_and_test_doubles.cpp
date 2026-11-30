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

std::optional<double> mean(const std::vector<int>& b,int width,int height,int stride){
 if(width<=0||height<=0||stride<width||static_cast<std::size_t>(stride)>b.size()/static_cast<std::size_t>(height))return {};
 double sum=0;for(int y=0;y<height;++y)for(int x=0;x<width;++x)sum+=b[static_cast<std::size_t>(y*stride+x)];
 return sum/width/height;
}
int main(){auto a=mean({10,20,30,255,40,50,60,255},3,2,4);auto b=mean({10,20},3,2,4);
 std::cout<<"padded mean="<<*a<<"\ntruncated valid="<<b.has_value()<<'\n';
 std::vector<std::optional<int>> fake{0,std::nullopt,255};
 for(auto x:fake)std::cout<<(x?(*x>=128?"bright":"dark"):"missing")<<'\n';
}
