#include <cassert>
#include <cstdint>
#include <iostream>
int signed12(std::uint16_t word){
    const unsigned raw=word&0x0fffu;
    return (raw&0x0800u)?static_cast<int>(raw)-4096:static_cast<int>(raw);
}
int main(){
    const std::uint8_t low=0x9c, high=0x0f;
    const auto word=static_cast<std::uint16_t>(unsigned(low)|(unsigned(high)<<8));
    std::cout<<"raw "<<(word&0xfffu)<<" signed "<<signed12(word)<<'\n';
    for(int value=-2048;value<=2047;++value){
        unsigned encoded=value<0?unsigned(value+4096):unsigned(value);
        assert(signed12(static_cast<std::uint16_t>(encoded))==value);
        assert(signed12(static_cast<std::uint16_t>(encoded|0xf000u))==value);
    }
    std::cout<<"checked 4096 signed fields\n";
}
