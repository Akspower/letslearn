#include <cassert>
#include <iostream>
#include <memory>
#include <utility>
// Sequential ownership demonstration; not a future or worker-thread simulation.
int main(){auto owner=std::make_unique<int>(21);
    auto task=[value=std::move(owner)]{return *value*2;};
    assert(!owner);std::cout<<"caller empty "<<(!owner)<<'\n';
    const int result=task();assert(result==42);std::cout<<"task result "<<result<<'\n';
}
