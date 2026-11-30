#include <iostream>
#include <type_traits>
#include <utility>
void sink(int&){std::cout<<"mutable lvalue\n";}
void sink(const int&){std::cout<<"const lvalue\n";}
void sink(int&&){std::cout<<"rvalue\n";}
template<class T> void relay(T&& value){sink(std::forward<T>(value));}
template<class T> void by_value(T){static_assert(std::is_same_v<T,int>);}
template<class T,std::size_t N> constexpr std::size_t extent(T(&)[N]){return N;}
int main(){int x=3;const int y=4;by_value(y);relay(x);relay(y);relay(5);int a[3]{};static_assert(extent(a)==3);std::cout<<"extent "<<extent(a)<<'\n';}
