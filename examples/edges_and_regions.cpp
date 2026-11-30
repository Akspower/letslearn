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

using Mask=std::vector<std::vector<int>>;
int components(const Mask& a,bool eight) {
    int h=int(a.size()),w=int(a[0].size()),n=0;
    Mask seen(h,std::vector<int>(w));
    for(int y=0;y<h;++y) for(int x=0;x<w;++x) {
        if(!a[y][x]||seen[y][x]) continue;
        ++n;std::vector<std::array<int,2>> queue{{x,y}};seen[y][x]=1;
        for(std::size_t pos=0;pos<queue.size();++pos) {
            auto p=queue[pos];
            for(int dy=-1;dy<=1;++dy) for(int dx=-1;dx<=1;++dx) {
                if((dx==0&&dy==0)||(!eight&&std::abs(dx)+std::abs(dy)!=1)) continue;
                int nx=p[0]+dx,ny=p[1]+dy;
                if(nx>=0&&nx<w&&ny>=0&&ny<h&&a[ny][nx]&&!seen[ny][nx]) {
                    seen[ny][nx]=1;queue.push_back({nx,ny});
                }
            }
        }
    }
    return n;
}
int main() {
    Mask a{{1,0,0},{0,1,0},{0,0,1}};
    std::cout<<"diagonal "<<components(a,false)<<' '<<components(a,true)<<'\n';
    a[1][0]=1;
    std::cout<<"bridge "<<components(a,false)<<' '<<components(a,true)<<'\n';
    std::cout<<"threshold";for(int v:{99,100,101})std::cout<<' '<<(v>100);
    std::cout<<'\n';
}
