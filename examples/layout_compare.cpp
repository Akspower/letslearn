#include <cassert>
#include <cstddef>
#include <iostream>
#include <vector>
struct Point {int x,y,z;};
long long sum_aos(const std::vector<Point>& p){long long sum=0;for(const auto& v:p)sum+=v.x;return sum;}
long long sum_soa(const std::vector<int>& x){long long sum=0;for(int v:x)sum+=v;return sum;}
int main(){
    std::vector<Point> points{{1,10,100},{2,20,200},{3,30,300}};
    std::vector<int> x;for(auto p:points)x.push_back(p.x);
    std::cout<<"AoS "<<sum_aos(points)<<" SoA "<<sum_soa(x)<<'\n';
    for(std::size_t n=0;n<=256;++n){std::vector<Point> a;std::vector<int> b;
        for(std::size_t i=0;i<n;++i){int value=int(i%17)-8;a.push_back({value,1,2});b.push_back(value);}
        assert(sum_aos(a)==sum_soa(b));}
    std::cout<<"checked 257 sizes\n";
}
