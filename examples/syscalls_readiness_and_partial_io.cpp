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
    std::size_t done=0,total=6; // -1: EINTR, -2: EAGAIN in this explicit replay only.
    for(int result:{2,-1,-2,4}){
        if(result>0){auto n=static_cast<std::size_t>(result);if(n>total-done)return 1;done+=n;std::cout<<"advanced "<<done<<'\n';}
        else if(result==-1)std::cout<<"retry_same_offset "<<done<<'\n';
        else std::cout<<"wait_readiness offset "<<done<<'\n';
    }std::cout<<"complete "<<(done==total)<<'\n';
}
