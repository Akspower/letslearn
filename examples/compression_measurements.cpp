#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){int dense=64*32,rank8=64*8+8*32;std::cout<<"dense_weights "<<dense<<"\nrank8_weights "<<rank8<<"\ndense_FP32_bytes "<<dense*4<<"\nzeroed_dense_FP32_bytes "<<dense*4<<'\n';std::vector<double>samples{2,1,4,3,5};std::sort(samples.begin(),samples.end());std::cout<<"median_ms "<<samples[2]<<'\n';}
