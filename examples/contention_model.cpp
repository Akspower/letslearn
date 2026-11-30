#include <cassert>
#include <iostream>
// Logical aggregation model; does not measure false sharing or run threads.
int main(){unsigned shared_updates=0,local[4]{};
for(unsigned worker=0;worker<4;++worker)for(unsigned i=0;i<1000;++i){++shared_updates;++local[worker];}
unsigned merged=0;for(unsigned n:local)merged+=n;assert(merged==shared_updates);
std::cout<<"result "<<merged<<" shared updates "<<shared_updates<<" merge inputs 4\n";}
