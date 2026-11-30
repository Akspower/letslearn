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
    for(bool stale:{false,true})for(bool monitor_available:{false,true}){
        bool stale_used=stale && !monitor_available;
        std::cout<<"stale "<<stale<<" monitor "<<monitor_available<<" stale used "<<stale_used<<"\n";
    }
    // Illustrative failure-mode exposures with equal weight only. Units are counts.
    int injected=20,detected=18;std::cout<<"observed detection fraction "<<detected<<"/"<<injected<<"\n";
    std::cout<<"A fresh frame can still be obscured by glare.\n";
}
