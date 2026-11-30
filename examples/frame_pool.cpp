#include <array>
#include <cassert>
#include <iostream>
#include <memory>
struct Pool {
    std::array<bool,2> busy{};
    int returns=0;
};
class Lease {
    std::shared_ptr<Pool> pool_;
    int slot_=-1;
    friend Lease acquire(const std::shared_ptr<Pool>&);
    Lease(std::shared_ptr<Pool> pool,int slot):pool_(std::move(pool)),slot_(slot){}
public:
    Lease()=default;
    Lease(const Lease&)=delete;
    Lease& operator=(const Lease&)=delete;
    Lease(Lease&& other) noexcept:pool_(std::move(other.pool_)),slot_(other.slot_){other.slot_=-1;}
    Lease& operator=(Lease&& other) noexcept {
        if(this!=&other){reset();pool_=std::move(other.pool_);slot_=other.slot_;other.slot_=-1;}return *this;
    }
    ~Lease(){reset();}
    void reset() noexcept {if(pool_){pool_->busy[slot_]=false;++pool_->returns;pool_.reset();slot_=-1;}}
    int slot() const noexcept{return slot_;}
};
Lease acquire(const std::shared_ptr<Pool>& pool){
    for(int i=0;i<2;++i)if(!pool->busy[i]){pool->busy[i]=true;return Lease(pool,i);}
    return {};
}
int main(){
    auto pool=std::make_shared<Pool>();
    auto a=acquire(pool),b=acquire(pool),full=acquire(pool);
    assert(a.slot()==0 && b.slot()==1 && full.slot()==-1);
    std::cout<<"slots "<<a.slot()<<' '<<b.slot()<<" full "<<full.slot()<<'\n';
    auto consumer=std::move(a);assert(a.slot()==-1);
    assert(acquire(pool).slot()==-1); // a move does not return the slot
    consumer.reset();consumer.reset();assert(pool->returns==1);
    auto reused=acquire(pool);assert(reused.slot()==0);
    b=std::move(reused); // releases slot 1 before taking slot 0
    assert(pool->returns==2 && b.slot()==0 && reused.slot()==-1);
    b.reset();assert(pool->returns==3 && !pool->busy[0] && !pool->busy[1]);
    std::cout<<"returns "<<pool->returns<<" all free\n";
    auto early_return=[&pool](){auto local=acquire(pool);assert(local.slot()==0);return;};
    early_return();assert(pool->returns==4 && !pool->busy[0]);
    std::weak_ptr<Pool> observer=pool;
    auto retained=acquire(pool);pool.reset();
    assert(!observer.expired()); // the live lease retains its pool state
    retained.reset();assert(observer.expired());
}
