#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){std::vector<int>a{1,1,0},b{1,0,1};int overlap=0,total=0;for(int i=0;i<3;i++){overlap+=a[i]&&b[i];total+=a[i]+b[i];}double pred[]{2,4,99},truth[]{1,5,0},sum=0;int count=0;for(int i=0;i<3;i++)if(truth[i]>0){sum+=std::abs(pred[i]-truth[i]);count++;}std::cout<<std::fixed<<std::setprecision(6)<<"Dice "<<(total?2.*overlap/total:1.)<<"\nvalid_MAE "<<sum/count<<"\ndown "<<(7+1)/2<<' '<<(9+1)/2<<"\nresize_target 7 9\n";}
