#include <algorithm>
#include <array>
#include <cmath>
#include <deque>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>

int main(){
    unsigned generation=0;std::string view="Not run";
    auto start=[&](){view="Running";return ++generation;};
    auto finish=[&](unsigned ticket,const std::string& output){if(ticket==generation)view=output;};
    auto old=start();++generation;view="Stopped";auto current=start();
    finish(old,"old output");std::cout<<"after late A: "<<view<<"\n";
    finish(current,"42");std::cout<<"after current B: "<<view<<"\n";
    ++generation;view="Original source restored";finish(current,"obsolete");
    std::cout<<"after reset: "<<view<<"\n";
}
