#include <cassert>
#include <cstddef>
#include <iostream>
#include <new>
struct Item {
    int value;
    explicit Item(int x):value(x){std::cout<<"construct "<<value<<'\n';}
    ~Item(){std::cout<<"destroy "<<value<<'\n';}
};
int main(){
    alignas(Item) unsigned char storage[sizeof(Item)];
    Item* first=::new(static_cast<void*>(storage)) Item(7);
    assert(first->value==7);first->~Item();
    // Storage remains, but there is no live Item until reconstruction.
    Item* second=::new(static_cast<void*>(storage)) Item(9);
    assert(second->value==9);second->~Item();
    std::cout<<"two lifetimes, one storage region\n";
}
