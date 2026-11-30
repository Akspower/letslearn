#include <cassert>
#include <iostream>
unsigned sum(unsigned n){unsigned total=0;for(unsigned i=0;i<n;++i)total+=i;return total;}
int main(){for(unsigned n=0;n<=1000;++n)assert(sum(n)==n*(n-1)/2);std::cout<<"checked 1001 bounded sums\n";}
