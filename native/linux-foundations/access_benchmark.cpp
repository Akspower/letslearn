// Host-only access-pattern benchmark; timings are observations, not cache counters.
#include <chrono>
#include <cstdint>
#include <iostream>
#include <vector>
#include <algorithm>
int main(){
    constexpr std::size_t n=1u<<20;std::vector<std::uint64_t> data(n);
    for(std::size_t i=0;i<n;++i)data[i]=i;
    double bestLinear=1e9,bestStrided=1e9;std::uint64_t checksum=0;
    for(int repetition=0;repetition<3;++repetition){
        data[0]=repetition;
        for(std::size_t stride:{std::size_t(1),std::size_t(4097)}){
            auto start=std::chrono::steady_clock::now();std::uint64_t sum=0;std::size_t index=0;
            for(std::size_t i=0;i<n;++i){sum+=data[index];index=(index+stride)&(n-1);}
            double ms=std::chrono::duration<double,std::milli>(std::chrono::steady_clock::now()-start).count();
            if(sum!=std::uint64_t(n)*(n-1)/2+repetition)return 1;
            if(stride==1)bestLinear=std::min(bestLinear,ms);else bestStrided=std::min(bestStrided,ms);
            checksum=sum;
        }
    }
    std::cout<<bestLinear<<' '<<bestStrided<<' '<<checksum<<'\n';
}
