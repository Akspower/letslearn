// Deliberately defective specimens. Run only isolated diagnostic builds, never production.
#include <climits>
#include <cstdlib>
#include <thread>
#include <atomic>
#include <memory>
#include <iostream>
#ifndef CASE
#define CASE 0
#endif
int main(){
#if CASE == 1
 int* p=new int(7);delete p;std::cout<<*p; // ASan: heap-use-after-free
#elif CASE == 2
 volatile int a=INT_MAX;volatile int b=1;std::cout<<a+b; // UBSan: signed overflow
#elif CASE == 3
 auto* p=new int[16];p[0]=7;std::cout<<p[0]; // LSan: allocation not released
#elif CASE == 4
 int counter=0;std::thread a([&]{for(int i=0;i<10000;++i)++counter;});
 std::thread b([&]{for(int i=0;i<10000;++i)++counter;});a.join();b.join();std::cout<<counter; // TSan
#else
 auto p=std::make_unique<int>(7);const long long a=INT_MAX;std::cout<<*p<<' '<<a+1<<' ';
 std::atomic<int> counter{0};std::thread x([&]{for(int i=0;i<10000;++i)counter.fetch_add(1);});
 std::thread y([&]{for(int i=0;i<10000;++i)counter.fetch_add(1);});x.join();y.join();std::cout<<counter<<'\n';
#endif
}
