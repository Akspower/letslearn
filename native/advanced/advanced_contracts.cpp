#include <array>
#include <atomic>
#include <condition_variable>
#include <coroutine>
#include <exception>
#include <functional>
#include <future>
#include <iostream>
#include <memory>
#include <mutex>
#include <queue>
#include <stdexcept>
#include <thread>
#include <utility>
#include <vector>
void require(bool b){if(!b)throw std::runtime_error("contract failed");}
// Exactly one producer and one consumer; N-1 usable slots; join before destruction.
template<std::size_t N> class Spsc {
 static_assert(N>1);std::array<unsigned,N> slots_{};
 std::atomic<std::size_t> head_{0},tail_{0};
public:
 bool push(unsigned value){auto h=head_.load(std::memory_order_relaxed),next=(h+1)%N;
  if(next==tail_.load(std::memory_order_acquire))return false;
  slots_[h]=value;head_.store(next,std::memory_order_release);return true;}
 bool pop(unsigned& value){auto t=tail_.load(std::memory_order_relaxed);
  if(t==head_.load(std::memory_order_acquire))return false;
  value=slots_[t];tail_.store((t+1)%N,std::memory_order_release);return true;}
};
void spsc_test(){
 Spsc<3> small;unsigned n;require(!small.pop(n));require(small.push(7)&&small.push(8)&&!small.push(9));
 require(small.pop(n)&&n==7);require(small.push(9));require(small.pop(n)&&n==8);require(small.pop(n)&&n==9);
 for(int trial=0;trial<5;++trial){Spsc<17> ring;bool ordered=true;
  std::thread reader([&]{for(unsigned i=0;i<100000;++i){unsigned value;while(!ring.pop(value))std::this_thread::yield();if(value!=i)ordered=false;}});
  for(unsigned i=0;i<100000;++i)while(!ring.push(i))std::this_thread::yield();
  reader.join();require(ordered);require(!ring.pop(n));}
 std::cout<<"SPSC: 500000 ordered transfers; full, empty and wrap checked\n";
}
void stop_test(){
 std::mutex mutex;std::condition_variable_any changed;bool ready=false,processed=false;
 {std::jthread worker([&](std::stop_token stop){std::unique_lock lock(mutex);if(changed.wait(lock,stop,[&]{return ready;}))processed=true;});worker.request_stop();}
 require(!processed); // join precedes this read; cancellation is cooperative
 std::mutex a,b;int x=0,y=0;
 auto transfer=[&]{for(int i=0;i<1000;++i){std::scoped_lock both(a,b);++x;--y;}};
 std::jthread first(transfer),second(transfer);first.join();second.join();require(x==2000&&y==-2000);
 std::cout<<"stop-aware wait; paired-lock invariant 2000 -2000\n";
}
// Teaching executor: unbounded queue, drain on close, no self-destruction from jobs.
class Pool {
 std::mutex mutex_;std::condition_variable ready_;bool closed_=false;
 std::queue<std::function<void()>> jobs_;std::vector<std::thread> workers_;
 void work(){for(;;){std::function<void()> job;{std::unique_lock lock(mutex_);ready_.wait(lock,[&]{return closed_||!jobs_.empty();});if(jobs_.empty())return;job=std::move(jobs_.front());jobs_.pop();}job();}}
public:
 explicit Pool(unsigned n){if(!n)throw std::invalid_argument("zero workers");try{for(unsigned i=0;i<n;++i)workers_.emplace_back([this]{work();});}catch(...){close();for(auto& w:workers_)w.join();throw;}}
 Pool(const Pool&)=delete;Pool& operator=(const Pool&)=delete;
 template<class F> auto submit(F function){using R=std::invoke_result_t<F&>;auto task=std::make_shared<std::packaged_task<R()>>(std::move(function));auto result=task->get_future();{std::lock_guard lock(mutex_);if(closed_)throw std::runtime_error("closed");jobs_.emplace([task]{(*task)();});}ready_.notify_one();return result;}
 void close(){{std::lock_guard lock(mutex_);closed_=true;}ready_.notify_all();}
 ~Pool(){close();for(auto& w:workers_)w.join();}
};
void pool_test(){std::vector<std::future<int>> values;std::future<int> error;bool rejected=false;
 {Pool pool(3);for(int i=0;i<100;++i)values.push_back(pool.submit([i]{return i*i;}));error=pool.submit([]()->int{throw std::runtime_error("job error");});pool.close();try{pool.submit([]{return 1;});}catch(const std::runtime_error&){rejected=true;}}
 int sum=0;for(auto& f:values)sum+=f.get();bool delivered=false;try{error.get();}catch(const std::runtime_error&){delivered=true;}require(sum==328350&&delivered&&rejected);
 std::cout<<"pool: 100 results drained; exception and closed rejection checked\n";
}
// Lazy synchronous generator. Owns its suspended frame, not a background thread.
class Sequence {
public:
 struct promise_type{int current=0;std::exception_ptr error;
  Sequence get_return_object(){return Sequence{std::coroutine_handle<promise_type>::from_promise(*this)};}
  std::suspend_always initial_suspend()noexcept{return {};}
  std::suspend_always final_suspend()noexcept{return {};}
  std::suspend_always yield_value(int n)noexcept{current=n;return {};}
  void return_void()noexcept{}void unhandled_exception()noexcept{error=std::current_exception();}};
private:
 std::coroutine_handle<promise_type> handle_;
 explicit Sequence(std::coroutine_handle<promise_type> h):handle_(h){}
public:
 Sequence(const Sequence&)=delete;Sequence& operator=(const Sequence&)=delete;
 Sequence(Sequence&& s)noexcept:handle_(std::exchange(s.handle_,{})){}
 ~Sequence(){if(handle_)handle_.destroy();}
 bool next(){if(!handle_||handle_.done())return false;handle_.resume();if(handle_.promise().error)std::rethrow_exception(handle_.promise().error);return !handle_.done();}
 int value()const{return handle_.promise().current;} // precondition: next() returned true
};
Sequence count(int n){for(int i=0;i<n;++i)co_yield i;}
Sequence fail(){co_yield 7;throw std::runtime_error("generator error");}
void coroutine_test(){auto s=count(4);int sum=0;while(s.next())sum+=s.value();require(sum==6&&!s.next());auto f=fail();require(f.next()&&f.value()==7);bool caught=false;try{f.next();}catch(const std::runtime_error&){caught=true;}require(caught);{auto early=count(100);early.next();auto moved=std::move(early);require(moved.next()&&moved.value()==1);}
 std::cout<<"coroutine: sum 6; exhausted, exception, move and early destruction checked\n";
}
int main(){spsc_test();stop_test();pool_test();coroutine_test();}
