#include <cmath>
#include <iomanip>
#include <iostream>
#include <string>
int main() {
    const std::string kind="cosine"; // constant, step, exponential, cosine
    const int count=20,warmup=3;
    const double peak=.2;
    if(warmup<0 || warmup>count-2 || peak<0 || peak>1) return 1;
    if(kind!="constant" && kind!="step" && kind!="exponential" && kind!="cosine") return 1;
    double w=4;
    std::cout << std::fixed << std::setprecision(6);
    for(int k=0;k<count;++k) {
        const int j=k>warmup?k-warmup:0;
        double rate=peak;
        if(k<warmup) rate=peak*(k+1)/warmup;
        else if(kind=="step") rate=peak*std::pow(.5,j/5);
        else if(kind=="exponential") rate=peak*std::pow(.9,j);
        else if(kind=="cosine") {
            const double progress=double(j)/(count-1-warmup);
            rate=.01*peak+.5*(peak-.01*peak)*(1+std::cos(std::acos(-1.0)*progress));
        }
        const double before=w;w-=rate*(w-1);
        std::cout << k << " rate " << rate << " before " << before << " after " << w << '\n';
    }
}
