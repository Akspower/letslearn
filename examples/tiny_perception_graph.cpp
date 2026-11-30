#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){int h=31,w=39,channels[3]={4,8,16},cin=3,params=0,cells=0,elements=0;for(int i=0;i<3;++i){params+=channels[i]*(cin*9+1);cin=channels[i];h=(h+1)/2;w=(w+1)/2;cells+=h*w;elements+=channels[i]*h*w;std::cout<<"stage "<<i+1<<" C "<<channels[i]<<" H "<<h<<" W "<<w<<'\n';params+=4*(channels[i]+1);}params+=3*5+4*5+2*5;std::cout<<"parameters "<<params<<"\nlocations "<<cells<<" class_values "<<3*cells<<" distance_values "<<4*cells<<"\ntap_float64_bytes "<<8*elements<<'\n';return params==1745&&cells==420?0:1;}
