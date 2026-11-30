#include <iostream>
#include <memory>
#include <utility>
void choose(int){std::cout<<"int\n";}
void choose(double){std::cout<<"double\n";}
void choose(const char*){std::cout<<"text\n";}
void repeat(int value,int times=2){std::cout<<"repeat "<<value<<" times "<<times<<'\n';}
int main(){
    short small=3;float fraction=2.5f;
    choose(small);choose(fraction);choose("frame");repeat(7);
    int threshold=5;
    auto snapshot=[threshold](){return threshold;};
    auto live=[&threshold](){return threshold;};
    threshold=9;
    std::cout<<"snapshot "<<snapshot()<<" live "<<live()<<'\n';
    auto counter=[n=0]() mutable {return ++n;};
    std::cout<<"counter "<<counter()<<'\n';
    std::cout<<"counter "<<counter()<<'\n';
    auto resource=std::make_unique<int>(42);
    auto task=[owner=std::move(resource)](){return *owner;};
    std::cout<<"source empty "<<(!resource)<<" task "<<task()<<'\n';
}
