#include <array>
#include <atomic>
#include <cassert>
#include <chrono>
#include <cstddef>
#include <iostream>
#include <memory_resource>
#include <thread>
#include <vector>
struct Counting:std::pmr::memory_resource{unsigned allocations=0;void* do_allocate(std::size_t n,std::size_t a)override{++allocations;return std::pmr::new_delete_resource()->allocate(n,a);}void do_deallocate(void*p,std::size_t n,std::size_t a)override{std::pmr::new_delete_resource()->deallocate(p,n,a);}bool do_is_equal(const std::pmr::memory_resource& o)const noexcept override{return this==&o;}};
long long counters(bool shared){std::atomic<unsigned> total{0};std::array<unsigned,4> local{};std::vector<std::thread> workers;auto start=std::chrono::steady_clock::now();for(unsigned t=0;t<4;++t)workers.emplace_back([&,t]{for(unsigned i=0;i<100000;++i){if(shared)total.fetch_add(1,std::memory_order_relaxed);else ++local[t];}});for(auto& w:workers)w.join();auto elapsed=std::chrono::duration_cast<std::chrono::nanoseconds>(std::chrono::steady_clock::now()-start).count();unsigned result=total.load();for(auto x:local)result+=x;assert(result==400000);return elapsed;}
int main(){std::cout<<"{\"shared_ns\":[";std::array<long long,7> shared{},local{};for(int i=0;i<7;++i){if(i%2){local[i]=counters(false);shared[i]=counters(true);}else{shared[i]=counters(true);local[i]=counters(false);}if(i)std::cout<<',';std::cout<<shared[i];}std::cout<<"],\"local_ns\":[";for(int i=0;i<7;++i){if(i)std::cout<<',';std::cout<<local[i];}
 Counting heap;alignas(std::max_align_t) std::array<std::byte,65536> storage{};std::pmr::monotonic_buffer_resource arena(storage.data(),storage.size(),std::pmr::null_memory_resource());long long a=0,b=0;for(int pass=0;pass<100;++pass){{std::pmr::vector<int> h(4096,pass,&heap),p(4096,pass,&arena);for(int x:h)a+=x;for(int x:p)b+=x;}arena.release();}assert(a==b&&heap.allocations==100);
 struct Point{float x,y,z,score;};std::vector<Point> aos(4096,{1,2,3,4});std::vector<float>x(4096,1),y(4096,2),z(4096,3),score(4096,4);float c=0,d=0;for(auto p:aos)c+=p.score;for(auto v:score)d+=v;assert(c==d);std::cout<<"],\"heap_allocations\":"<<heap.allocations<<",\"arena_upstream_allocations\":0,\"resource_checksum\":"<<a<<",\"aos_stride\":"<<sizeof(Point)<<",\"soa_score_stride\":"<<sizeof(float)<<",\"layout_checksum\":"<<c<<"}\n";
}
