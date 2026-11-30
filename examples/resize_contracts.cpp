#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

double at(int y,int x){double a[2][3]={{0,1,0},{1,0,1}};return a[y][x];}
int main(){std::cout<<std::fixed<<std::setprecision(6);for(bool align:{false,true}){std::cout<<(align?"corners":"half_pixel")<<'\n';for(int y=0;y<5;++y){for(int x=0;x<7;++x){double sy=align?y/4.:(y+.5)*2/5.-.5,sx=align?x/3.:(x+.5)*3/7.-.5;sy=std::clamp(sy,0.,1.);sx=std::clamp(sx,0.,2.);int y0=int(sy),x0=int(sx),y1=std::min(1,y0+1),x1=std::min(2,x0+1);double dy=sy-y0,dx=sx-x0;double v=(1-dy)*((1-dx)*at(y0,x0)+dx*at(y0,x1))+dy*((1-dx)*at(y1,x0)+dx*at(y1,x1));std::cout<<(x?" ":"")<<v;}std::cout<<'\n';}}}
