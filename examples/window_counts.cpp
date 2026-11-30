#include <cassert>
#include <cstddef>
#include <cstdint>
#include <iostream>
#include <vector>
// Input contract: nondecreasing unsigned timestamps in one non-wrapping epoch.
std::vector<std::size_t> counts(const std::vector<std::uint64_t>& t,
                                std::uint64_t width) {
    std::vector<std::size_t> result;
    std::size_t left=0;
    for(std::size_t right=0;right<t.size();++right) {
        assert(right==0 || t[right]>=t[right-1]);
        while(t[right]-t[left]>width) ++left;
        result.push_back(right-left+1);
    }
    return result;
}
int main() {
    for(auto n:counts({0,10,10,25,40},15)) std::cout<<n<<' ';
    std::cout<<'\n';
    std::size_t checks=0;
    for(std::size_t n=0;n<=6;++n) {
        std::size_t total=1;
        for(std::size_t i=0;i<n;++i) total*=3;
        for(std::size_t mask=0;mask<total;++mask) {
            auto digits=mask;std::vector<std::uint64_t> t(n);
            std::uint64_t time=0;
            for(auto& v:t){time+=digits%3;digits/=3;v=time;}
            for(std::uint64_t w=0;w<=4;++w) {
                auto got=counts(t,w);
                for(std::size_t right=0;right<n;++right) {
                    std::size_t expected=0;
                    for(std::size_t j=0;j<=right;++j)
                        if(t[right]-t[j]<=w) ++expected;
                    assert(got[right]==expected);
                }
                ++checks;
            }
        }
    }
    assert(counts({},0).empty());
    std::cout<<"checked "<<checks<<" windows\n";
}
