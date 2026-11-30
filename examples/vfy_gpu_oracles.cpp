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
    const int n=17,width=8;std::vector<unsigned> buf(n+1,0xfeedu);
    for(int i=0;i<n;++i)buf[i]=i;
    int groups=(n+width-1)/width, skipped=0;
    for(int pass=0;pass<2;++pass)
        for(int i=0;i<groups*width;++i)if(i<n)buf[i]=2*buf[i]+1;else ++skipped;
    bool oracle=true;for(int i=0;i<n;++i)oracle=oracle&&(buf[i]==static_cast<unsigned>(4*i+3));
    std::cout<<"groups="<<groups<<" skipped over two passes="<<skipped<<"\nlast="<<buf[n-1]<<" guard intact="<<(buf[n]==0xfeedu)<<" oracle="<<oracle<<"\n";
}
