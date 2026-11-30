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
    // Recorded metadata and payloads are independent. Four bytes/row; only three are pixels.
    const int seq[]{0,1,3,4},ms[]{0,33,25,132};
    std::vector<std::vector<int>> frames{{9,9,9,250,9,9,9,250},{0,0,0,250,0,0,0,250},{9,9,9},{9,9,9,250,9,9,9,250}};
    for(std::size_t i=0;i<frames.size();++i){
        auto& f=frames[i];std::cout<<"seq "<<seq[i]<<":";
        if(i && seq[i]!=seq[i-1]+1)std::cout<<" gap";
        if(i && ms[i]<ms[i-1])std::cout<<" time-regression";
        if(f.size()!=8){std::cout<<" short-plane\n";continue;}
        int sum=0;for(int y=0;y<2;++y)for(int x=0;x<3;++x)sum+=f[4*y+x];
        std::cout<<(sum?" visible":" black")<<"\n";
    }
}
