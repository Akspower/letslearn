#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

using Box=std::array<double,4>;
double iou(Box a,Box b){double x=std::max(0.,std::min(a[2],b[2])-std::max(a[0],b[0])),y=std::max(0.,std::min(a[3],b[3])-std::max(a[1],b[1]));return x*y/((a[2]-a[0])*(a[3]-a[1])+(b[2]-b[0])*(b[3]-b[1])-x*y);}
int main(){std::vector<Box>b{{0,0,10,10},{1,1,11,11},{0,0,10,10},{20,20,30,30}};std::vector<int>c{0,0,1,0};for(bool aware:{false,true}){std::vector<int>kept;std::cout<<(aware?"aware":"agnostic");for(int i=0;i<4;i++){bool ok=true;for(int j:kept)if((!aware||c[i]==c[j])&&iou(b[i],b[j])>.5)ok=false;if(ok){kept.push_back(i);std::cout<<' '<<i;}}std::cout<<'\n';}double costs[3][2]={{1,2},{1.1,100},{3,4}},best=1e9;for(int a=0;a<3;a++)for(int b2=0;b2<3;b2++)if(a!=b2)best=std::min(best,costs[a][0]+costs[b2][1]);std::cout<<std::fixed<<std::setprecision(6)<<"IoU "<<iou(b[0],b[1])<<"\nmatching "<<best<<'\n';}
