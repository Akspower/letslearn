#include <chrono>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <vector>
using Values=std::vector<std::int64_t>;
Values naive(const Values& input,std::size_t width) {
  Values out(input.size()-width+1);
  for(std::size_t i=0;i<out.size();++i)
    for(std::size_t j=0;j<width;++j) out[i]+=input[i+j];
  return out;
}
Values sliding(const Values& input,std::size_t width) {
  Values out(input.size()-width+1);
  auto sum=std::accumulate(input.begin(),input.begin()+width,std::int64_t{0});
  out[0]=sum;
  for(std::size_t i=1;i<out.size();++i) { sum+=input[i+width-1]-input[i-1]; out[i]=sum; }
  return out;
}
int main() {
  Values input(200000);for(std::size_t i=0;i<input.size();++i)input[i]=static_cast<std::int64_t>(i%251);
  const std::size_t width=129;
  if(naive(input,width)!=sliding(input,width))return 1; // correctness + warm-up
  for(int trial=0;trial<5;++trial){
    const auto a=std::chrono::steady_clock::now();auto slow=naive(input,width);
    const auto b=std::chrono::steady_clock::now();auto fast=sliding(input,width);
    const auto c=std::chrono::steady_clock::now();if(slow!=fast)return 2;
    std::cout<<std::chrono::duration<double,std::milli>(b-a).count()<<','
             <<std::chrono::duration<double,std::milli>(c-b).count()<<','
             <<std::accumulate(fast.begin(),fast.end(),std::int64_t{0})<<'\n';
  }
}
