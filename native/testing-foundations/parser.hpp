#pragma once
#include <cstdint>
#include <optional>
#include <vector>
// Toy telemetry wire format: 0xA5, one-byte payload length <=16, payload, XOR.
inline std::optional<std::vector<std::uint8_t>> parse_packet(const std::vector<std::uint8_t>& b){
 if(b.size()<3||b.size()>19||b[0]!=0xA5||b[1]>16||b.size()!=static_cast<std::size_t>(b[1])+3)return {};
 std::uint8_t sum=0;for(std::size_t i=0;i+1<b.size();++i)sum^=b[i];
 if(sum!=b.back())return {};
 return std::vector<std::uint8_t>(b.begin()+2,b.end()-1);
}
inline std::vector<std::uint8_t> encode_packet(const std::vector<std::uint8_t>& p){
 if(p.size()>16)return {};
 std::vector<std::uint8_t>b{0xA5,static_cast<std::uint8_t>(p.size())};
 b.insert(b.end(),p.begin(),p.end());std::uint8_t sum=0;for(auto c:b)sum^=c;b.push_back(sum);return b;
}
