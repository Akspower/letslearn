#include <array>
#include <iomanip>
#include <iostream>
int main() {
    const std::array<double,16> x{-4,-2,-2,-5,-3,6,6,-1,-8,2,4,3,-7,-6,1,0};
    std::array<double,4> maxima{},averages{};
    std::array<int,4> indices{};
    for(int oy=0;oy<2;++oy) for(int ox=0;ox<2;++ox) {
        const int out=oy*2+ox; int best=(2*oy)*4+2*ox; double sum=0;
        for(int ky=0;ky<2;++ky) for(int kx=0;kx<2;++kx) {
            const int i=(2*oy+ky)*4+2*ox+kx;
            if(x[i]>x[best]) best=i; // strict > keeps the first row-major tie
            sum+=x[i];
        }
        maxima[out]=x[best];indices[out]=best;averages[out]=sum/4;
    }
    std::cout << "max";for(auto v:maxima) std::cout << ' ' << v;std::cout << '\n';
    std::cout << "indices";for(auto v:indices) std::cout << ' ' << v;std::cout << '\n';
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "average";for(auto v:averages) std::cout << ' ' << v;std::cout << '\n';
    // Corner 2x2 window with top/left padding contains one real sample x[0].
    std::cout << "corner avg exclude " << x[0] << " include " << x[0]/4 << '\n';
    std::cout << "corner max " << x[0] << " wrong zero-pad max " << 0 << '\n';
    std::array<double,16> grad{};grad[indices[0]]=1;
    std::cout << "selected max gradient index " << indices[0] << " value " << grad[indices[0]] << '\n';
    // Unpool scatters selected values; discarded information cannot be recovered.
    std::array<double,16> sparse{};
    for(int i=0;i<4;++i) sparse[indices[i]]=maxima[i];
    std::cout << "unpool original[0] " << x[0] << " reconstructed[0] " << sparse[0] << '\n';
    // Adaptive output length 3 from input length 4: floor start, ceil end.
    std::cout << "adaptive intervals";
    for(int i=0;i<3;++i) std::cout << " [" << i*4/3 << ',' << ((i+1)*4+2)/3 << ')';
    std::cout << '\n';
    return indices[0]==5 && maxima[0]==6 ? 0 : 1;
}
