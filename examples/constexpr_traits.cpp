#include <cassert>
#include <iostream>
#include <type_traits>
constexpr unsigned square(unsigned n){return n*n;}
template<class T> constexpr bool integer_value(T value){
    if constexpr(std::is_integral_v<T>) return value==0;
    else return false;
}
#if __cplusplus >= 202002L
consteval unsigned fixed_width(){return 4;}
static_assert(fixed_width()==4);
#endif
int main(){
    static_assert(square(7)==49);
    static_assert(integer_value(0));
    static_assert(!integer_value("camera"));
    unsigned n=3;unsigned runtime=square(n);assert(runtime==9);
    std::cout<<"constant "<<square(7)<<" runtime "<<runtime<<'\n';
    std::cout<<"zero "<<integer_value(0)<<" text "<<integer_value("camera")<<'\n';
}
