#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){std::cout<<std::fixed<<std::setprecision(6);double t[]{0,.1,.2,1.2,1.3},x[]{0,1,1,0,1},state=0;for(int i=0;i<5;i++){bool reset=i==0||t[i]-t[i-1]>.5;if(reset)state=x[i];else{double a=1-std::exp(-(t[i]-t[i-1])/.2);state=(1-a)*state+a*x[i];}std::cout<<t[i]<<' '<<state<<' '<<reset<<'\n';}std::cout<<"causal";for(int t2=0;t2<8;t2++){int sum=0;for(int j=0;j<3;j++){int at=t2-4+2*j;if(at>=0)sum+=at*(j+1);}std::cout<<' '<<sum;}std::cout<<'\n';}
