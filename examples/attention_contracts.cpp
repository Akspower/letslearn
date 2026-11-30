#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){std::cout<<std::fixed<<std::setprecision(6);std::vector<double>v{1,2,3,4};for(int q=0;q<4;q++){double sum=0;for(int k=0;k<=q;k++)sum+=v[k];std::cout<<"query "<<q<<" output "<<sum/(q+1)<<'\n';}std::cout<<"global_pairs "<<16*16<<"\nwindow_pairs "<<4*4*4<<'\n';}
