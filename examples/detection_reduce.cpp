#include <algorithm>
#include <cassert>
#include <iostream>
#include <map>
#include <unordered_map>
#include <vector>
struct Detection { int id, score, sequence; }; // score: integer 0..100
std::vector<Detection> reduce(const std::vector<Detection>& input) {
    std::unordered_map<int,Detection> best;
    best.reserve(input.size());
    for(const auto& d:input) {
        auto found=best.find(d.id);
        if(found==best.end()) best.emplace(d.id,d);
        else if(d.score>found->second.score) found->second=d;
        // Equal score retains first arrival, independent of sequence value.
    }
    std::vector<Detection> out;
    for(const auto& entry:best) out.push_back(entry.second);
    std::sort(out.begin(),out.end(),[](const auto& a,const auto& b){return a.id<b.id;});
    return out;
}
int main() {
    for(auto d:reduce({{2,80,0},{1,90,1},{2,95,2},{1,90,3}}))
        std::cout<<d.id<<' '<<d.score<<' '<<d.sequence<<'\n';
    std::size_t checks=0;
    for(unsigned n=0;n<=5;++n) {
        unsigned total=1;for(unsigned i=0;i<n;++i) total*=4;
        for(unsigned mask=0;mask<total;++mask) {
            auto digits=mask;std::vector<Detection> in;
            for(unsigned i=0;i<n;++i){unsigned x=digits%4;digits/=4;in.push_back({int(x/2),int(x%2),int(i)});}
            auto got=reduce(in);std::map<int,Detection> reference;
            for(auto d:in){auto it=reference.find(d.id);if(it==reference.end()||d.score>it->second.score)reference.insert_or_assign(d.id,d);}
            assert(got.size()==reference.size());std::size_t i=0;
            for(const auto& p:reference){assert(got[i].id==p.second.id&&got[i].score==p.second.score&&got[i].sequence==p.second.sequence);++i;}
            ++checks;
        }
    }
    std::cout<<"checked "<<checks<<" reductions\n";
}
