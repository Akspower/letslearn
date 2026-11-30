#include <algorithm>
#include <array>
#include <cmath>
#include <deque>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>

int main() {
    // Held-out validation observations: score, label. Order: two day then two night.
    const std::array<double,4> p{.8,.6,.45,.2}; const int y[]{1,0,1,0};
    for(double t : {.4,.5,.7}) {
        int tp=0,fp=0,fn=0,tn=0;
        for(std::size_t i=0;i<p.size();++i) {
            if(p[i]>=t) (y[i]?tp:fp)++; else (y[i]?fn:tn)++;
        }
        std::cout<<"t="<<t<<" TP FP FN TN: "<<tp<<" "<<fp<<" "<<fn<<" "<<tn<<"\n";
    }
    double sum=0; for(int i=0;i<4;++i)sum+=(p[i]-y[i])*(p[i]-y[i]);
    std::cout<<"Brier mean squared error="<<sum/4<<"\n";
}
