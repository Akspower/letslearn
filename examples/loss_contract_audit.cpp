#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){double ce=(1*std::log(2.)+3*std::log(2.))/4,focal=.25*.25*std::log(2.),dice=1-(1.6+1e-6)/(2+1e-6);std::cout<<std::fixed<<std::setprecision(6)<<"weighted_ce "<<ce<<" sample_mean "<<2*std::log(2.)<<"\nfocal "<<focal<<"\nsoft_dice "<<dice<<"\ndisjoint_giou_loss "<<4./3<<"\nangular_target_logit "<<16*std::cos(.7)<<'\n';return std::abs(ce-std::log(2.))<1e-12?0:1;}
