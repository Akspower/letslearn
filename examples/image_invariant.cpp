#include <cassert>
#include <cstddef>
#include <iostream>
#include <limits>
#include <optional>
class ImageLayout {
    std::size_t width_,height_,pitch_,extent_;
    ImageLayout(std::size_t w,std::size_t h,std::size_t p,std::size_t e):width_(w),height_(h),pitch_(p),extent_(e){}
public:
    static std::optional<ImageLayout> make(std::size_t w,std::size_t h,std::size_t pitch,std::size_t allocation){
        constexpr auto max=std::numeric_limits<std::size_t>::max();
        if(w==0 || h==0 || w>max/3)return std::nullopt;
        const auto row=w*3; // RGB8 only
        if(pitch<row)return std::nullopt;
        if(h-1>(max-row)/pitch)return std::nullopt;
        const auto extent=(h-1)*pitch+row;
        if(allocation<extent)return std::nullopt;
        return ImageLayout(w,h,pitch,extent);
    }
    std::size_t extent() const noexcept{return extent_;}
    std::optional<std::size_t> offset(std::size_t x,std::size_t y) const noexcept{
        if(x>=width_ || y>=height_)return std::nullopt;
        return y*pitch_+x*3;
    }
};
int main(){
    const auto image=ImageLayout::make(4,3,16,44);
    assert(image && image->extent()==44);
    assert(image->offset(3,2).value()==41);
    assert(!image->offset(4,2));
    assert(!ImageLayout::make(0,3,16,44));
    assert(!ImageLayout::make(4,3,11,44));
    assert(!ImageLayout::make(4,3,16,43));
    const auto max=std::numeric_limits<std::size_t>::max();
    assert(!ImageLayout::make(max,1,max,max));
    assert(!ImageLayout::make(1,max,3,max));
    assert(ImageLayout::make(1,1,max,3)); // final-row padding is not accessed
    std::cout<<"extent "<<image->extent()<<" last pixel "<<image->offset(3,2).value()<<'\n';
    std::cout<<"invalid dimensions, pitch, allocation and overflow rejected\n";
}
