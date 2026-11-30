#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){const int W=6,H=4;std::array<int,4>b{1,1,4,3},flip{W-b[2],b[1],W-b[0],b[3]},crop{std::max(0,b[0]-2),b[1],std::min(3,b[2]-2),b[3]};int keypoint=W-1-1,area=0,after=0;
 for(int y=0;y<H;++y)for(int x=0;x<W;++x){bool fg=x>=b[0]&&x<b[2]&&y>=b[1]&&y<b[3];area+=fg;after+=fg&&x>=2&&x<5;}
 std::cout<<"flipped_box";for(int v:flip)std::cout<<' '<<v;std::cout<<"\nflipped_keypoint_x "<<keypoint<<"\ncropped_box";for(int v:crop)std::cout<<' '<<v;
 double mix=.25,cut=1.-6./(W*H);std::cout<<"\nmask_area "<<area<<" cropped_area "<<after<<std::fixed<<std::setprecision(6)<<"\nmixup_target "<<mix<<' '<<1-mix<<"\ncutmix_source_weight "<<cut<<'\n';return flip==std::array<int,4>{2,1,5,3}&&keypoint==4&&after==4&&cut==.75?0:1;
}
