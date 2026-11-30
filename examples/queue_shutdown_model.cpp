#include <cassert>
#include <iostream>
#include <optional>
#include <queue>
// Sequential state model only: real mutex/CV code is in native/concurrency.
struct QueueModel {
    std::queue<int> items;bool closed=false;
    bool push(int x){if(closed)return false;items.push(x);return true;}
    void close(){closed=true;}
    std::optional<int> take(){if(items.empty())return std::nullopt;int x=items.front();items.pop();return x;}
    bool finished() const{return closed&&items.empty();}
};
int main(){QueueModel q;bool first=q.push(7),second=q.push(8);assert(first&&second);q.close();assert(!q.push(9));
    while(auto value=q.take())std::cout<<*value<<' ';std::cout<<"drained "<<q.finished()<<'\n';
    QueueModel empty;assert(!empty.finished());empty.close();assert(empty.finished());
}
