#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
int main() {
    constexpr int H=2,W=3,C=3;
    std::array<double,H*W*C> hwc{},chw{};
    for(int y=0;y<H;++y) for(int x=0;x<W;++x) for(int c=0;c<C;++c)
        hwc[(y*W+x)*C+c]=20+60*c+20*y+5*x;
    // A permutation copies into this new contiguous buffer; reshaping does not.
    for(int y=0;y<H;++y) for(int x=0;x<W;++x) for(int c=0;c<C;++c)
        chw[(c*H+y)*W+x]=hwc[(y*W+x)*C+c];
    constexpr int y=0,x=1,c=0;
    const int from=(y*W+x)*C+c, to=(c*H+y)*W+x;
    std::cout << "source " << from << " destination " << to << '\n';
    std::cout << "correct " << chw[to] << " reshape-only " << hwc[to] << '\n';
    const std::array<double,3> mean{.5,.4,.3},stddev{.25,.2,.1};
    std::cout << std::fixed << std::setprecision(3);
    std::cout << "normalized " << (chw[to]/255.0-mean[c])/stddev[c] << '\n';
    // Borrowed transpose of a 2x3 matrix: shape 3x2, strides 1,3.
    std::array<int,6> storage{0,1,2,3,4,5};
    auto transposed = [&](int row,int col)->int& { return storage[row+3*col]; };
    std::cout << "transpose(2,1) " << transposed(2,1) << '\n';
    transposed(1,0)=99;
    std::cout << "alias changed storage[1] " << storage[1] << '\n';
    // NCHW [1,3,2,3]: a length-3 trailing vector aligns to W, not C.
    constexpr int channel=1,column=2;
    std::cout << "channel mean " << mean[channel] << " wrong trailing mean " << mean[column] << '\n';
    bool same=true;
    for(int yy=0;yy<H;++yy) for(int xx=0;xx<W;++xx) for(int cc=0;cc<C;++cc)
        same=same && chw[(cc*H+yy)*W+xx]==hwc[(yy*W+xx)*C+cc];
    std::cout << "permutation preserved values " << std::boolalpha << same << '\n';
    return same && storage[1]==99 ? 0 : 1;
}
