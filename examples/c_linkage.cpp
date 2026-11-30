#include <cassert>
#include <iostream>
extern "C" int score_limit(int value){return value<0?0:(value>100?100:value);}
int main(){assert(score_limit(-1)==0);assert(score_limit(101)==100);std::cout<<"C linkage result "<<score_limit(42)<<'\n';}
