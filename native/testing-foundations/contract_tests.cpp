#include "contracts.hpp"
#include <iostream>
#include <random>
#include <stdexcept>
using namespace fieldwork;
int checks=0;
void check(bool ok,const char* name){if(!ok)throw std::runtime_error(name);++checks;std::cout<<"PASS "<<name<<'\n';}
int main(){
  const std::vector<Stamp> base{{0,900,1},{1,901,1},{2,903,1},{3,905,1}};
  check(assess(base,1000)==Decision::accept,"R-SYNC exact age100 skew5 accepted");
  auto f=base; f[0].ms=899; check(assess(f,1000)==Decision::age,"R-AGE age101 rejected");
  f=base; for(auto& x:f)++x.ms; check(assess(f,1000)==Decision::accept,"R-AGE age99 accepted");
  f=base; f[3].ms=906; check(assess(f,1000)==Decision::skew,"R-SYNC skew6 rejected");
  f=base; f[3].ms=904; check(assess(f,1000)==Decision::accept,"R-SYNC skew4 accepted");
  f=base; f.pop_back();check(assess(f,1000)==Decision::count,"R-ID missing camera");
  f=base; f.push_back(f[0]);check(assess(f,1000)==Decision::count,"R-ID extra camera");
  f=base;f[3].camera=0;check(assess(f,1000)==Decision::identity,"R-ID duplicate");
  f=base;f[3].camera=-1;check(assess(f,1000)==Decision::identity,"R-ID negative");
  f=base;f[3].camera=4;check(assess(f,1000)==Decision::identity,"R-ID out of range");
  f=base;f[3].clock=2;check(assess(f,1000)==Decision::clock,"R-CLOCK mixed domain");
  f=base;f[3].ms=1001;check(assess(f,1000)==Decision::future,"R-TIME future timestamp");
  f=base;f[0].ms=-1;check(assess(f,1000)==Decision::future,"R-TIME negative timestamp");
  check(assess(base,-1)==Decision::future,"R-TIME negative now");
  f=base;f[3].clock=2;f[0].ms=899;check(assess(f,1000)==Decision::clock,"precedence clock before age");
  // Independent Boolean oracle; fixed seed is logged, no expectation copied from assess.
  std::mt19937 rng(9075);bool oracle=true,permutation=true,shift=true;
  for(int i=0;i<500;++i){ f=base;std::int64_t lo=1000,hi=0;bool fresh=true;
    for(auto& x:f){x.ms=880+static_cast<int>(rng()%121);lo=std::min(lo,x.ms);hi=std::max(hi,x.ms);fresh=fresh&&x.ms>=900;}
    const bool expected=fresh&&hi<=1000&&hi-lo<=5;
    const auto got=assess(f,1000);oracle=oracle&&((got==Decision::accept)==expected);
    std::shuffle(f.begin(),f.end(),rng);permutation=permutation&&(assess(f,1000)==got);
    for(auto& x:f){x.ms+=7000;}shift=shift&&(assess(f,8000)==got);
  }
  check(oracle,"500 seeded oracle cases seed9075");check(permutation,"500 permutation cases");check(shift,"500 common-clock translation cases");
  Image padded{3,2,4,{10,20,30,255,40,50,60,255}};
  check(mean(padded)==35.0,"R-PIX padding excluded hand oracle35");
  check(!mean({0,2,1,{0,0}}),"R-PIX zero width rejected");
  check(!mean({3,2,2,{0,0,0,0}}),"R-PIX short stride rejected");
  check(!mean({3,2,4,{0,0,0}}),"R-PIX truncated storage rejected");
  FakeSource fake({Image{2,1,2,{0,0}},std::nullopt,Image{2,1,2,{255,255}}});
  check(bright(fake)==false,"component dark fake");check(!bright(fake),"component missing is not dark");
  check(bright(fake)==true,"component recover white fake");check(!bright(fake),"component exhausted fake");
  FakeSource equal({Image{1,1,1,{128}}});check(bright(equal)==true,"R-MODEL inclusive128 boundary");
  std::cout<<"SUMMARY "<<checks<<" checks; no physical camera or neural model\n";
}
