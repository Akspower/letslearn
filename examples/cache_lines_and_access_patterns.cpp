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

int misses(int ways){
    std::array<std::deque<unsigned>,2> sets;int count=0;
    for(unsigned address:{0u,128u,0u,128u}){
        unsigned block=address/64,set=block%2,tag=block/2;auto& q=sets[set];
        auto it=std::find(q.begin(),q.end(),tag);
        if(it==q.end()){++count;if(int(q.size())==ways)q.pop_front();}
        else q.erase(it);
        q.push_back(tag);
    }return count;
}
int main(){std::cout<<"one_way_misses "<<misses(1)<<" two_way_misses "<<misses(2)<<'\n';}
