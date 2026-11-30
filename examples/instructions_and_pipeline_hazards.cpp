#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <optional>
#include <numeric>
#include <string>
#include <vector>
#include <memory>
#include <stdexcept>
#include <utility>
#include <deque>
#include <cstdint>
#include <sstream>

int main(){
    int instructions=8,depth=5,loadUse=2,misses=1,penalty=3;
    int cycles=instructions+depth-1+loadUse+misses*penalty;
    std::cout<<"ideal_cycles "<<instructions+depth-1<<" modeled_cycles "<<cycles<<'\n';
    std::cout<<"CPI_with_fill_drain "<<double(cycles)/instructions<<'\n';
    int r0=10,r1=7;int r2=r0+r1;std::cout<<"functional_ADD_result "<<r2<<'\n';
}
