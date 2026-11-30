#include <algorithm>
#include <cassert>
#include <iostream>
#include <utility>
#include <vector>
using Time = long long;
using Pair = std::pair<std::size_t, std::size_t>;
// Preconditions: sorted timestamps in [0, 1e9], tolerance in [0, 1e9].
// Each sample is used at most once. Objective: maximum number of feasible pairs.
std::vector<Pair> match(const std::vector<Time>& a, const std::vector<Time>& b, Time tolerance) {
    auto valid = [](const auto& x) {
        return std::is_sorted(x.begin(), x.end()) &&
            std::all_of(x.begin(), x.end(), [](Time t){return t >= 0 && t <= 1000000000;});
    };
    assert(valid(a) && valid(b) && tolerance >= 0 && tolerance <= 1000000000);
    // Preconditions are asserted for this lab; production input rejection must remain active in Release.
    std::vector<Pair> out;
    std::size_t i=0, j=0;
    while(i<a.size() && j<b.size()) {
        if(a[i] < b[j]-tolerance) ++i;
        else if(b[j] < a[i]-tolerance) ++j;
        else {out.emplace_back(i,j); ++i; ++j;}
    }
    return out;
}
// Independent tiny-input oracle: skip either sample or match both.
std::size_t oracle(const std::vector<Time>& a,const std::vector<Time>& b,Time t,
                   std::size_t i=0,std::size_t j=0) {
    if(i==a.size() || j==b.size()) return 0;
    auto best=std::max(oracle(a,b,t,i+1,j),oracle(a,b,t,i,j+1));
    auto difference=a[i]>b[j]?a[i]-b[j]:b[j]-a[i];
    if(difference<=t) best=std::max(best,1+oracle(a,b,t,i+1,j+1));
    return best;
}
int main() {
    const std::vector<Time> a{0,5},b{4,6};
    for(auto [i,j]:match(a,b,4)) std::cout<<a[i]<<" -> "<<b[j]<<'\n';
    for(int mask=0;mask<64;++mask) {
        std::vector<Time> x,y;
        for(int i=0;i<3;++i){if(mask&(1<<i))x.push_back(i*3);if(mask&(1<<(i+3)))y.push_back(i*3+1);}
        for(Time t=0;t<4;++t) assert(match(x,y,t).size()==oracle(x,y,t));
    }
    assert(match({1,1},{1,1},0).size()==2);
    std::cout<<"256 oracle comparisons; duplicates checked\n";
}
