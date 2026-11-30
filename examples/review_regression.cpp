#include <cassert>
#include <cstddef>
#include <iostream>
#include <optional>
std::optional<std::size_t> byte_offset(std::size_t allocation,std::size_t width,
    std::size_t height,std::size_t pitch,std::size_t x,std::size_t y){
    if(width==0||height==0||x>=width||y>=height||pitch<width)return std::nullopt;
    if(x>=allocation)return std::nullopt;
    if(y>(allocation-1-x)/pitch)return std::nullopt;
    return y*pitch+x;
}
int main(){
    auto fixed=byte_offset(18,4,3,6,2,1);assert(fixed&&*fixed==8);
    std::cout<<"wrong packed offset "<<(1*4+2)<<" fixed "<<*fixed<<'\n';
    unsigned checks=0;
    for(std::size_t w=1;w<=5;++w)for(std::size_t h=1;h<=4;++h)
    for(std::size_t pad=0;pad<=3;++pad)for(std::size_t y=0;y<=h;++y)
    for(std::size_t x=0;x<=w;++x){auto pitch=w+pad;auto got=byte_offset(h*pitch,w,h,pitch,x,y);
        bool valid=x<w&&y<h;assert(got.has_value()==valid);if(got)assert(*got==y*pitch+x);++checks;}
    assert(!byte_offset(1,4,3,6,2,1));assert(!byte_offset(0,1,1,1,0,0));
    std::cout<<"checked "<<checks<<" coordinates\n";
}
