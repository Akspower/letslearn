#include <cassert>
#include <stdexcept>
#include <vector>
struct Guard {int& live;explicit Guard(int& n):live(n){++live;}~Guard(){--live;}};
void replace(std::vector<int>& target,bool fail){
    auto candidate=target;candidate.push_back(3);
    if(fail)throw std::runtime_error("injected before commit");
    target.swap(candidate);
}
int main(){int live=0;std::vector<int> values{1,2};
    try{Guard g(live);replace(values,true);assert(false);}catch(const std::runtime_error&){assert(live==0);assert((values==std::vector<int>{1,2}));}
    replace(values,false);assert((values==std::vector<int>{1,2,3}));
}
