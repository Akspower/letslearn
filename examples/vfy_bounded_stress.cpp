#include <algorithm>
#include <array>
#include <cmath>
#include <deque>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>

int main(){
    constexpr int capacity=4;std::deque<int> q;int produced=0,served=0,dropped=0,peak=0;
    for(int t=0;t<150;++t){++produced;
        if(static_cast<int>(q.size())==capacity){q.pop_front();++dropped;}
        q.push_back(t);peak=std::max(peak,static_cast<int>(q.size()));
        if(t%2==0 && !(t>=40 && t<60)){q.pop_front();++served;}
    }
    int drained=static_cast<int>(q.size());q.clear();
    std::cout<<"produced "<<produced<<" served "<<served<<" dropped "<<dropped<<" drained "<<drained<<"\npeak "<<peak<<" conserved "<<(produced==served+dropped+drained)<<" empty "<<q.empty()<<"\n";
}
