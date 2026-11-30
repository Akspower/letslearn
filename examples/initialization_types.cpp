#include <cassert>
#include <initializer_list>
#include <iostream>
#include <type_traits>
#include <vector>
int main(){
    int source=7;const int fixed=8;
    auto copy=fixed;auto& alias=source;decltype(auto) same=(source);
    static_assert(std::is_same_v<decltype(copy),int>);
    static_assert(std::is_same_v<decltype(alias),int&>);
    static_assert(std::is_same_v<decltype(same),int&>);
    same=9;assert(source==9);std::cout<<"source "<<source<<" copy "<<copy<<'\n';
    std::vector<int> count(3,7), values{3,7};
    std::cout<<"paren size "<<count.size()<<" brace size "<<values.size()<<'\n';
    auto one{1};auto list={1};
    static_assert(std::is_same_v<decltype(one),int>);
    static_assert(std::is_same_v<decltype(list),std::initializer_list<int>>);
    int zero{};assert(zero==0);std::cout<<"zero "<<zero<<'\n';
}
