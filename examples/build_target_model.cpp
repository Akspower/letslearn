#include <cassert>
#include <iostream>
// Single-file core/adapter model; real target boundaries are in native/toolchain.
int core_limit(int value){return value<0?0:(value>100?100:value);}
struct HostAdapter {int read()const{return 120;}};
int main(){HostAdapter host;assert(core_limit(host.read())==100);std::cout<<"host adapter -> core: "<<core_limit(host.read())<<'\n';}
