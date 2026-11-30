#include <atomic>
#include <iostream>
#include <memory>
#include <stdexcept>
#include <thread>
struct Frame{int sequence;};
void require(bool b){if(!b)throw std::runtime_error("snapshot contract failed");}
int main(){
 // Once shared, access current only through atomic shared_ptr free functions.
 std::shared_ptr<const Frame> current=std::make_shared<const Frame>(Frame{1});
 auto reader=std::atomic_load_explicit(&current,std::memory_order_acquire);
 std::weak_ptr<const Frame> old=reader;
 std::thread writer([&]{
  auto next=std::make_shared<const Frame>(Frame{2});
  std::atomic_store_explicit(&current,next,std::memory_order_release);
 });
 writer.join();require(reader->sequence==1);require(!old.expired());
 require(std::atomic_load_explicit(&current,std::memory_order_acquire)->sequence==2);
 reader.reset();require(old.expired());
 std::cout<<"old frame stays alive until last reader releases; new frame 2\n";
}
