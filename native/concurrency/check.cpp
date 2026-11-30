#include <atomic>
#include <cassert>
#include <condition_variable>
#include <future>
#include <memory>
#include <mutex>
#include <optional>
#include <queue>
#include <stdexcept>
#include <thread>
#include <utility>
class Queue {
    std::mutex mutex;std::condition_variable cv;std::queue<int> items;bool closed=false;
public:
    bool push(int value){std::lock_guard<std::mutex> lock(mutex);if(closed)return false;items.push(value);cv.notify_one();return true;}
    void close(){std::lock_guard<std::mutex> lock(mutex);closed=true;cv.notify_all();}
    std::optional<int> pop(){std::unique_lock<std::mutex> lock(mutex);cv.wait(lock,[&]{return closed||!items.empty();});if(items.empty())return std::nullopt;int value=items.front();items.pop();return value;}
};
int main(){
    for(int round=0;round<20;++round){Queue q;long long sum=0;int count=0;
        std::thread consumer([&]{while(auto value=q.pop()){sum+=*value;++count;}});
        for(int i=0;i<1000;++i){bool ok=q.push(i);assert(ok);}q.close();consumer.join();
        assert(sum==499500&&count==1000);assert(!q.push(1));assert(!q.pop());}
    Queue empty;std::thread waiter([&]{assert(!empty.pop());});empty.close();waiter.join();
    for(int round=0;round<100;++round){int payload=0;std::atomic<bool> ready{false};
        std::thread consumer([&]{while(!ready.load(std::memory_order_acquire))std::this_thread::yield();assert(payload==42);});
        payload=42;ready.store(true,std::memory_order_release);consumer.join();}
    auto resource=std::make_unique<int>(21);
    auto result=std::async(std::launch::async,[owner=std::move(resource)]{return *owner*2;});
    assert(!resource);assert(result.get()==42);assert(!result.valid());
    auto failure=std::async(std::launch::async,[]()->int{throw std::runtime_error("worker error");});
    bool caught=false;try{failure.get();}catch(const std::runtime_error&){caught=true;}assert(caught);
}
