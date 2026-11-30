#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <set>
#include <string>
#include <vector>

int main() {
    const int input=256,classes=3; const std::array<int,3> strides{8,16,32},channels{64,128,256};
    long long total=0,cells=0;
    for(int i=0;i<3;++i){const int side=(input+strides[i]-1)/strides[i];const long long bytes=1LL*channels[i]*side*side*4;total+=bytes;cells+=1LL*side*side;std::cout<<"C"<<i+3<<" shape 1 "<<channels[i]<<' '<<side<<' '<<side<<" bytes "<<bytes<<'\n';}
    std::cout<<"tap bytes "<<total<<"\nhead values "<<cells*(classes+4)<<'\n';
    return 0;
}
