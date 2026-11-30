#include "parser.hpp"
#include <iostream>
#include <random>
#include <stdexcept>
// Deterministic randomized harness, NOT a coverage-guided libFuzzer campaign.
bool old_bug(const std::vector<std::uint8_t>& b){return b.size()>=3&&b[0]==0xA5&&b[1]<=16;}
int main(){std::mt19937 rng(9075);std::size_t accepted=0;
 for(int i=0;i<10000;++i){std::vector<std::uint8_t>b(rng()%40);for(auto& v:b)v=static_cast<std::uint8_t>(rng());auto p=parse_packet(b);if(p){++accepted;if(encode_packet(*p)!=b)throw std::runtime_error("roundtrip");}}
 for(std::size_t n=0;n<=16;++n){std::vector<std::uint8_t>p(n,7);auto b=encode_packet(p);if(parse_packet(b)!=p)throw std::runtime_error("valid");for(std::size_t cut=0;cut<b.size();++cut)if(parse_packet({b.begin(),b.begin()+static_cast<std::ptrdiff_t>(cut)}))throw std::runtime_error("truncation");b.back()^=1;if(parse_packet(b))throw std::runtime_error("checksum");}
 // Delta-reduce a found legacy false accept by deleting bytes while discrepancy persists.
 std::vector<std::uint8_t> failure{0xA5,2,1,2,0,9,9};
 for(std::size_t i=0;i<failure.size();){auto trial=failure;trial.erase(trial.begin()+static_cast<std::ptrdiff_t>(i));if(old_bug(trial)&&!parse_packet(trial)){failure=trial;i=0;}else ++i;}
 if(failure!=std::vector<std::uint8_t>{0xA5,9,9})throw std::runtime_error("minimized regression changed");
 if(!parse_packet(encode_packet({1,2})))throw std::runtime_error("valid packet after malformed");
 std::cout<<"PASS 10000 seeded random packets; accepted="<<accepted<<"\nPASS 17 lengths and every truncated prefix\nPASS checksum faults\nPASS minimized legacy false accept: A5 09 09\nPASS recovery with next valid packet\n";
}
