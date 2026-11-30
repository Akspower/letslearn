#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){std::vector<int>nchw(24);std::iota(nchw.begin(),nchw.end(),0);std::vector<int>nhwc(24),back(24);for(int c=0;c<2;c++)for(int h=0;h<3;h++)for(int w=0;w<4;w++){nhwc[(h*4+w)*2+c]=nchw[(c*3+h)*4+w];back[(c*3+h)*4+w]=nhwc[(h*4+w)*2+c];}std::cout<<"roundtrip "<<(back==nchw)<<"\nreshape_equal "<<(nhwc==nchw)<<"\nNHWC_pixel0 "<<nhwc[0]<<' '<<nhwc[1]<<'\n';}
