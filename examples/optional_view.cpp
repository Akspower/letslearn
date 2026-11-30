#include <cassert>
#include <iostream>
#include <optional>
#include <string>
#include <string_view>
std::optional<unsigned> parse_byte(std::string_view s){
 if(s.empty())return std::nullopt;unsigned value=0;
 for(char c:s){if(c<'0'||c>'9')return std::nullopt;unsigned digit=unsigned(c-'0');if(value>(255-digit)/10)return std::nullopt;value=value*10+digit;}return value;
}
int main(){
 for(auto s:{"0","255","256","12x",""}){auto v=parse_byte(s);std::cout<<'['<<s<<"] ";if(v)std::cout<<*v;else std::cout<<"invalid";std::cout<<'\n';}
 std::string owner="camera";std::string_view view(owner.data(),3);owner[0]='C';std::cout<<view<<'\n';
 for(unsigned n=0;n<1000;++n){auto result=parse_byte(std::to_string(n));assert(result.has_value()==(n<=255));if(result)assert(*result==n);}
 assert(!parse_byte("-1"));assert(!parse_byte("999999999999999999999"));std::cout<<"checked 1000 numbers\n";
}
