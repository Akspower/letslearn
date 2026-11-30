// Input: clock method (0 two anchors, 1 fixed offset, 2 arrival) and tolerance in microseconds.
#include <array>
#include <cmath>
#include <iostream>
struct Pair { long long a, b_local, arrival_a, arrival_b; };

int main() {
    int mode=0, tolerance=350;
    if ((std::cin>>std::ws).peek()!=std::char_traits<char>::eof() && !(std::cin>>mode>>tolerance)) return 1;
    if(mode<0 || mode>2 || tolerance<0 || tolerance>5000) return 1;
    const std::array<Pair,2> samples{{{1000000,1005400,1012000,1006000},
                                      {20000000,20007300,20010000,20010300}}};
    const double reference_interval=1000000.0, b_interval=1000100.0;
    int admitted=0;
    for(const auto& s:samples) {
        long long skew=0;
        if(mode==0) skew=std::llround((s.b_local-5000)*reference_interval/b_interval)-s.a;
        else if(mode==1) skew=s.b_local-5000-s.a;
        else skew=s.arrival_b-s.arrival_a;
        const bool pass=std::abs(skew)<=tolerance;
        admitted+=pass;
        std::cout<<"signed skew "<<skew<<" us; "<<(pass?"pair":"outside")<<'\n';
    }
    std::cout<<"admitted "<<admitted<<"/2\n";
}

