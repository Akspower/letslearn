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

int main(){int width=5,height=3,bx=4,by=2,gx=(width+bx-1)/bx,gy=(height+by-1)/by;std::vector<int>hits(width*height);
for(int blockY=0;blockY<gy;blockY++)for(int blockX=0;blockX<gx;blockX++)for(int ty=0;ty<by;ty++)for(int tx=0;tx<bx;tx++){int x=blockX*bx+tx,y=blockY*by+ty;if(x<width&&y<height)++hits[y*width+x];}
std::cout<<"grid="<<gx<<'x'<<gy<<" launched="<<gx*gy*bx*by<<" covered="<<std::count(hits.begin(),hits.end(),1)<<" inactive="<<gx*gy*bx*by-width*height<<'\n';}
