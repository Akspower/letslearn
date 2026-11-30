#include <iostream>
#include <memory>
#include <utility>
struct Frame { int id; explicit Frame(int n):id(n){std::cout<<"acquire "<<id<<'\n';} ~Frame(){std::cout<<"destroy "<<id<<'\n';} };
struct ReturnFrame {void operator()(Frame* p) const noexcept {if(p){std::cout<<"return "<<p->id<<'\n';delete p;}}};
struct Node {std::shared_ptr<Node> next;std::weak_ptr<Node> previous;~Node(){std::cout<<"node destroyed\n";}};
int main(){
    {
        std::unique_ptr<Frame,ReturnFrame> capture(new Frame(7));
        Frame* borrowed=capture.get();
        auto consumer=std::move(capture);
        std::cout<<"source empty "<<(!capture)<<" borrow "<<borrowed->id<<'\n';
        consumer.reset(); // borrowed now dangles: do not dereference it
    }
    std::weak_ptr<Frame> observer;
    {
        auto owner=std::make_shared<Frame>(8);observer=owner;
        auto second=owner;
        std::cout<<"owners "<<owner.use_count()<<'\n';
        owner.reset();
        if(auto lease=observer.lock())std::cout<<"locked "<<lease->id<<'\n';
        second.reset();
    }
    std::cout<<"expired "<<observer.expired()<<'\n';
    {auto a=std::make_shared<Node>();auto b=std::make_shared<Node>();a->next=b;b->previous=a;}
}
