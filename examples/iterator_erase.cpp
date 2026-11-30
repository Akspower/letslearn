#include <algorithm>
#include <cassert>
#include <iostream>
#include <vector>
std::vector<int> filter(std::vector<int> v){
    auto new_end=std::remove_if(v.begin(),v.end(),[](int x){return x<0;});
    v.erase(new_end,v.end());return v;
}
int main(){
    std::vector<int> v{3,-1,0,-2,5};
    auto end=std::remove_if(v.begin(),v.end(),[](int x){return x<0;});
    std::cout<<"size before erase "<<v.size()<<" retained "<<(end-v.begin())<<'\n';
    v.erase(end,v.end());for(int x:v)std::cout<<x<<' ';std::cout<<'\n';
    unsigned checked=0;
    for(unsigned n=0;n<=6;++n){unsigned total=1;for(unsigned i=0;i<n;++i)total*=3;
        for(unsigned mask=0;mask<total;++mask){auto digits=mask;std::vector<int> input,expected;
            for(unsigned i=0;i<n;++i){int x=int(digits%3)-1;digits/=3;input.push_back(x);if(x>=0)expected.push_back(x);}
            assert(filter(input)==expected);++checked;}}
    std::cout<<"checked "<<checked<<" filters\n";
}
