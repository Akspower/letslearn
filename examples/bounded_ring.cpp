#include <array>
#include <cassert>
#include <cstddef>
#include <deque>
#include <iostream>
#include <optional>
template<std::size_t N> class Ring {
    static_assert(N>0,"capacity must be positive");
    std::array<int,N> data{};
    std::size_t head=0,used=0;
public:
    bool push(int value) {
        if(used==N) return false; // Explicit reject-new policy.
        data[(head+used)%N]=value; ++used; return true;
    }
    std::optional<int> pop() {
        if(used==0) return std::nullopt;
        int value=data[head];head=(head+1)%N;--used;return value;
    }
    std::size_t size() const {return used;}
};
int main() {
    Ring<3> q;
    assert(q.push(10)&&q.push(20)&&q.push(30));
    std::cout<<"full accepts "<<q.push(40)<<'\n';
    auto first=q.pop(); assert(first); std::cout<<"pop "<<*first<<'\n';
    assert(q.push(40));
    while(auto v=q.pop()) std::cout<<*v<<' ';
    std::cout<<'\n';
    std::size_t checks=0;
    for(unsigned mask=0;mask<4096;++mask) {
        Ring<3> test;std::deque<int> reference;
        for(unsigned step=0;step<12;++step) {
            if(mask&(1u<<step)) {
                bool expected=reference.size()<3;
                assert(test.push(static_cast<int>(step))==expected);
                if(expected) reference.push_back(static_cast<int>(step));
            } else {
                auto v=test.pop();assert(v.has_value()==!reference.empty());
                if(v){assert(*v==reference.front());reference.pop_front();}
            }
            assert(test.size()==reference.size());++checks;
        }
    }
    std::cout<<"checked "<<checks<<" queue operations\n";
}
