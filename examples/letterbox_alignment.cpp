#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>
struct Params {double sx,sy;int left,top,right,bottom;};
struct Box {double x1,y1,x2,y2;};
Params letterbox(int w,int h,int dw,int dh){double s=std::min(double(dw)/w,double(dh)/h);int nw=int(std::round(w*s)),nh=int(std::round(h*s));int dx=dw-nw,dy=dh-nh;return {double(nw)/w,double(nh)/h,dx/2,dy/2,dx-dx/2,dy-dy/2};}
Box forward(Box b,Params p){return {b.x1*p.sx+p.left,b.y1*p.sy+p.top,b.x2*p.sx+p.left,b.y2*p.sy+p.top};}
Box inverse(Box b,Params p){return {(b.x1-p.left)/p.sx,(b.y1-p.top)/p.sy,(b.x2-p.left)/p.sx,(b.y2-p.top)/p.sy};}
int main(){
// Positive dimensions; continuous edge coordinates. This example uses actual rounded raster scales.
auto p=letterbox(641,479,640,640);Box original{100,50,300,200};auto mapped=forward(original,p),restored=inverse(mapped,p);double error=std::abs(restored.x1-original.x1)+std::abs(restored.y1-original.y1)+std::abs(restored.x2-original.x2)+std::abs(restored.y2-original.y2);
std::cout<<std::fixed<<std::setprecision(6)<<"scales "<<p.sx<<' '<<p.sy<<"\npadding "<<p.left<<' '<<p.top<<' '<<p.right<<' '<<p.bottom<<"\nmapped x1 y1 "<<mapped.x1<<' '<<mapped.y1<<"\nroundtrip error "<<error<<'\n';return error<1e-9?0:1;
}
