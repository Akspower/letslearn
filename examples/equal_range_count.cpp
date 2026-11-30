#include <algorithm>
#include <cassert>
#include <cstddef>
#include <iostream>
#include <vector>
std::size_t boundary(const std::vector<int>& a, int key, bool upper) {
    std::size_t lo=0, hi=a.size();
    while(lo<hi) {
        const auto mid=lo+(hi-lo)/2;
        const bool discard=upper ? a[mid]<=key : a[mid]<key;
        if(discard) lo=mid+1; else hi=mid;
    }
    return lo;
}
int main() {
    const std::vector<int> a{10,20,20,20,40};
    for(int key : {5,20,30,50}) {
        auto first=boundary(a,key,false), last=boundary(a,key,true);
        std::cout<<key<<" range ["<<first<<","<<last<<") count "<<last-first<<'\n';
    }
    std::size_t tests=0;
    for(std::size_t n=0;n<=6;++n) {
        std::size_t total=1;
        for(std::size_t i=0;i<n;++i) total*=3;
        for(std::size_t mask=0;mask<total;++mask) {
            auto digits=mask; std::vector<int> v(n);
            for(auto& x:v){x=static_cast<int>(digits%3);digits/=3;}
            if(!std::is_sorted(v.begin(),v.end())) continue;
            for(int key=-1;key<=3;++key) {
                auto lo=boundary(v,key,false),hi=boundary(v,key,true);
                auto expected=std::equal_range(v.begin(),v.end(),key);
                assert(lo==static_cast<std::size_t>(expected.first-v.begin()));
                assert(hi==static_cast<std::size_t>(expected.second-v.begin()));
                assert(hi-lo==static_cast<std::size_t>(std::count(v.begin(),v.end(),key)));
                ++tests;
            }
        }
    }
    std::cout<<"checked "<<tests<<" ranges\n";
}
