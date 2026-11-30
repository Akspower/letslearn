#include <condition_variable>
#include <cstddef>
#include <deque>
#include <future>
#include <iostream>
#include <mutex>
#include <optional>
#include <stdexcept>
#include <thread>
// Close and join all users before destruction. Positive capacity required.
class Queue {
 std::mutex mutex_; std::condition_variable readable_,writable_;
 std::deque<int> items_; const std::size_t capacity_; bool closed_=false;
public:
 explicit Queue(std::size_t capacity):capacity_(capacity){
  if(!capacity)throw std::invalid_argument("zero capacity");
 }
 bool push(int value){
  std::unique_lock<std::mutex> lock(mutex_);
  writable_.wait(lock,[&]{return closed_||items_.size()<capacity_;});
  if(closed_)return false;
  items_.push_back(value);
  lock.unlock();readable_.notify_one();return true;
 }
 std::optional<int> pop(){
  std::unique_lock<std::mutex> lock(mutex_);
  readable_.wait(lock,[&]{return closed_||!items_.empty();});
  if(items_.empty())return std::nullopt;
  int value=items_.front();items_.pop_front();
  lock.unlock();writable_.notify_one();return value;
 }
 void close(){
  {std::lock_guard<std::mutex> lock(mutex_);closed_=true;}
  readable_.notify_all();writable_.notify_all();
 }
};
void require(bool value){if(!value)throw std::runtime_error("queue contract failed");}
int main(){
 bool rejected=false;try{Queue zero(0);}catch(const std::invalid_argument&){rejected=true;}
 require(rejected);
 for(int trial=0;trial<20;++trial){
  Queue queue(3);long long sum=0;int count=0;
  std::thread reader([&]{while(auto n=queue.pop()){sum+=*n;++count;}});
  for(int i=0;i<1000;++i)require(queue.push(i));
  queue.close();queue.close();reader.join();
  require(count==1000&&sum==499500);require(!queue.push(5));require(!queue.pop());
 }
 Queue full(1);require(full.push(7));
 auto producer=std::async(std::launch::async,[&]{return full.push(8);});
 full.close();require(!producer.get());require(full.pop()==7);require(!full.pop());
 Queue empty(1);auto consumer=std::async(std::launch::async,[&]{return empty.pop();});
 empty.close();require(!consumer.get());
 std::cout<<"queue: 20 drains; close/full/empty/zero contracts passed\n";
}
