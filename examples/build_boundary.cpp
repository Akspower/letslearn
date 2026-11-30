#include <cassert>
#include <iostream>
int clamp_score(int value); // Declaration: calls can be checked before definition.
int main(){assert(clamp_score(-1)==0);assert(clamp_score(120)==100);std::cout<<clamp_score(80)<<'\n';}
int clamp_score(int value){return value<0?0:(value>100?100:value);}
