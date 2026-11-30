#include <iostream>
#include <type_traits>
template<class T>struct IsPointer:std::false_type{};
template<class T>struct IsPointer<T*>:std::true_type{};
struct Source{using value_type=int;template<class T>T read()const{return T{7};}};
template<class S>typename S::value_type extract(const S& s){return s.template read<typename S::value_type>();}
template<class T,std::enable_if_t<std::is_integral_v<T>,int> =0>int kind(T){return 1;}
template<class T,std::enable_if_t<!std::is_integral_v<T>,int> =0>int kind(T){return 2;}
consteval unsigned capacity(unsigned n){return n+1;}
constexpr unsigned square(unsigned n){return n*n;}
int main(){static_assert(IsPointer<int*>::value&&!IsPointer<int>::value);constexpr auto n=capacity(3);static_assert(n==4);auto twice=[]<class T>(T v){return v+v;};std::cout<<"dependent "<<extract(Source{})<<" sfinae "<<kind(2)<<' '<<kind(2.5)<<'\n';std::cout<<"capacity "<<n<<" square "<<square(5)<<" generic "<<twice(3)<<'\n';}
