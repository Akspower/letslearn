#include <algorithm>
#include <cassert>
#include <cstddef>
#include <functional>
#include <iostream>
#include <optional>
#include <queue>
#include <vector>
using Graph=std::vector<std::vector<int>>;
std::optional<std::vector<int>> order(const Graph& g){
    std::vector<std::size_t> degree(g.size(),0);
    for(const auto& edges:g) for(int v:edges){assert(v>=0&&std::size_t(v)<g.size());++degree[v];}
    std::priority_queue<int,std::vector<int>,std::greater<int>> ready;
    for(std::size_t i=0;i<g.size();++i) if(degree[i]==0) ready.push(static_cast<int>(i));
    std::vector<int> result;
    while(!ready.empty()){
        int u=ready.top();ready.pop();result.push_back(u);
        for(int v:g[u]) if(--degree[v]==0) ready.push(v);
    }
    if(result.size()!=g.size()) return std::nullopt;
    return result;
}
bool valid(const Graph& g,const std::vector<int>& candidate){
    if(candidate.size()!=g.size()) return false;
    std::vector<std::size_t> position(g.size());
    for(std::size_t i=0;i<candidate.size();++i) position[candidate[i]]=i;
    for(std::size_t u=0;u<g.size();++u) for(int v:g[u]) if(position[u]>=position[v]) return false;
    return true;
}
int main(){
    auto result=order({{2},{2},{3},{}});assert(result);
    for(int v:*result) std::cout<<v<<' ';std::cout<<'\n';
    std::cout<<"cycle accepted "<<order({{1},{0}}).has_value()<<'\n';
    unsigned checked=0;
    for(unsigned mask=0;mask<4096;++mask){
        Graph g(4);unsigned bit=0;
        for(int u=0;u<4;++u) for(int v=0;v<4;++v) if(u!=v){if(mask&(1u<<bit)) g[u].push_back(v);++bit;}
        std::vector<int> permutation{0,1,2,3};bool possible=false;
        do{if(valid(g,permutation)){possible=true;break;}}while(std::next_permutation(permutation.begin(),permutation.end()));
        auto got=order(g);assert(got.has_value()==possible);if(got) assert(valid(g,*got));++checked;
    }
    assert(order({})->empty());assert(!order({{0}}));
    std::cout<<"checked "<<checked<<" dependency graphs\n";
}
