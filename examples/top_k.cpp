#include <algorithm>
#include <cassert>
#include <functional>
#include <iostream>
#include <queue>
#include <vector>
std::vector<int> top_k(const std::vector<int>& values,std::size_t k) {
    if(k==0) return {};
    std::priority_queue<int,std::vector<int>,std::greater<int>> kept;
    for(int x:values) {
        if(kept.size()<k) kept.push(x);
        else if(x>kept.top()){kept.pop();kept.push(x);}
    }
    std::vector<int> result;
    while(!kept.empty()){result.push_back(kept.top());kept.pop();}
    std::reverse(result.begin(),result.end());return result;
}
int main() {
    for(int v:top_k({8,3,9,9,1},3))std::cout<<v<<' ';
    std::cout<<'\n';std::size_t checks=0;
    for(unsigned n=0;n<=6;++n) {
        unsigned total=1;for(unsigned i=0;i<n;++i)total*=3;
        for(unsigned mask=0;mask<total;++mask){
            auto digits=mask;std::vector<int> values;
            for(unsigned i=0;i<n;++i){values.push_back(int(digits%3)-1);digits/=3;}
            for(std::size_t k=0;k<=n+1;++k){
                auto expected=values;std::sort(expected.begin(),expected.end(),std::greater<int>());
                expected.resize(std::min(k,expected.size()));assert(top_k(values,k)==expected);++checks;
            }
        }
    }
    std::cout<<"checked "<<checks<<" selections\n";
}
