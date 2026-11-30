#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>
struct Shape { int h=5,w=5,ci=4,co=4,k=3,s=2,d=1,p=1,g=2; };
bool convolve(const std::vector<int>& x, const Shape& a, std::vector<int>& out) {
    // Small explicit limits keep this teaching implementation's integer arithmetic safe.
    if(a.h<1||a.h>12||a.w<1||a.w>12||a.ci<1||a.ci>8||a.co<1||a.co>8||
       a.k<1||a.k>5||a.s<1||a.s>4||a.d<1||a.d>3||a.p<0||a.p>3||a.g<1||
       a.ci%a.g||a.co%a.g||x.size()!=static_cast<std::size_t>(a.ci*a.h*a.w)) return false;
    if (!std::all_of(x.begin(), x.end(), [](int v){ return v >= -100 && v <= 100; })) return false;
    const int effective=a.d*(a.k-1)+1;
    if(a.h+2*a.p<effective || a.w+2*a.p<effective) return false;
    const int oh=(a.h+2*a.p-effective)/a.s+1,ow=(a.w+2*a.p-effective)/a.s+1;
    out.assign(a.co*oh*ow,0);
    for(int o=0;o<a.co;++o) for(int y=0;y<oh;++y) for(int xx=0;xx<ow;++xx) {
        int sum=0, first=(o/(a.co/a.g))*(a.ci/a.g);
        for(int c=first;c<first+a.ci/a.g;++c) for(int ky=0;ky<a.k;++ky) for(int kx=0;kx<a.k;++kx) {
            const int iy=y*a.s-a.p+ky*a.d,ix=xx*a.s-a.p+kx*a.d;
            if(iy<0||iy>=a.h||ix<0||ix>=a.w) continue;
            const int weight=(o+(c-first)+ky+kx)%3-1;
            sum+=x[(c*a.h+iy)*a.w+ix]*weight; // cross-correlation: no spatial flip
        }
        out[(o*oh+y)*ow+xx]=sum;
    }
    return true;
}
int main() {
    Shape a;
    std::vector<int> x(a.ci*a.h*a.w),out,changed;
    for(std::size_t i=0;i<x.size();++i) x[i]=static_cast<int>(i%9)-4;
    if(!convolve(x,a,out)) return 1;
    const int effective=a.d*(a.k-1)+1,oh=(a.h+2*a.p-effective)/a.s+1,ow=(a.w+2*a.p-effective)/a.s+1;
    const int weights=a.co*(a.ci/a.g)*a.k*a.k;
    std::cout << "output " << a.co << ' ' << oh << ' ' << ow << '\n';
    std::cout << "weights " << weights << " dense MACs " << weights*oh*ow << '\n';
    std::cout << "first channel";
    for(int i=0;i<oh*ow;++i) std::cout << ' ' << out[i];
    std::cout << '\n';
    for(int i=0;i<a.h*a.w;++i) x[i]+=5; // perturb only input channel 0
    if(!convolve(x,a,changed)) return 1;
    bool isolated=std::equal(out.begin()+(a.co/a.g)*oh*ow,out.end(),changed.begin()+(a.co/a.g)*oh*ow);
    std::cout << "other group unchanged " << std::boolalpha << isolated << '\n';
    auto bad=a;bad.g=3;
    std::cout << "bad group rejected " << !convolve(x,bad,changed) << '\n';
    return isolated ? 0 : 1;
}
