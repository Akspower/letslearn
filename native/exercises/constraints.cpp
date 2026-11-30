#include <concepts>
#include <iostream>
#include <limits>
#include <optional>
#include <type_traits>
template<class T> concept Dimension=std::unsigned_integral<T> && !std::same_as<T,bool>;
template<Dimension T> constexpr std::optional<T> checked_area(T width,T height){
 if(height && width>std::numeric_limits<T>::max()/height)return std::nullopt;
 return width*height;
}
static_assert(checked_area(4u,3u)==12u);
static_assert(checked_area(0u,9u)==0u);
static_assert(!checked_area(std::numeric_limits<unsigned>::max(),2u));
#ifdef REJECT_SIGNED
constexpr auto invalid=checked_area(-1,3);
#endif
#ifdef REJECT_MIXED
constexpr auto invalid=checked_area(2u,3ul);
#endif
#ifdef REJECT_BOOL
constexpr auto invalid=checked_area(true,false);
#endif
int main(){std::cout<<"area 12; zero accepted; overflow rejected\n";}
