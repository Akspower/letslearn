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
    int last=-1,deadline=2;bool previous=false;
    for(int tick=0;tick<8;++tick){
        bool arrival=tick<=1 || tick>=5;if(arrival)last=tick;
        bool healthy=last>=0 && tick-last<=deadline;
        std::cout<<"tick "<<tick<<" arrival "<<arrival<<" healthy "<<healthy;
        if(healthy!=previous){std::cout<<" transition";} previous=healthy;
        std::cout<<"\n";
    }
}
