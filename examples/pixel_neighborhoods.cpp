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

int border_index(int i,int n,int mode) {
    if(i>=0&&i<n) return i;
    if(mode==0) return -1;
    if(mode==1) return std::clamp(i,0,n-1);
    if(n==1) return 0;
    while(i<0||i>=n) i=i<0?-i:2*n-i-2;
    return i;
}
int main() {
    const std::array<double,5> row{0,1,2,3,4};
    const std::array<double,3> kernel{-1,0,1};
    const std::array<std::string,3> names{"zero","replicate","reflect101"};
    for(int mode=0;mode<3;++mode) {
        std::cout<<names[mode];
        for(int x=0;x<5;++x) {
            double sum=0;
            for(int j=0;j<3;++j) {
                int ix=border_index(x+j-1,5,mode);
                if(ix>=0) sum+=row[ix]*kernel[j];
            }
            std::cout<<' '<<sum;
        }
        std::cout<<'\n';
    }
    std::cout<<"direct "<<1920LL*1080*49<<" separable "<<1920LL*1080*14<<'\n';
}
