#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <optional>
#include <numeric>
#include <string>
#include <vector>

int main(){
    std::array<int,6> truth{0,0,1,1,2,2},pred{0,1,1,1,0,2};
    std::array<std::array<int,3>,3> c{};for(int i=0;i<6;++i)++c[truth[i]][pred[i]];
    double sum=0;int present=0;std::cout<<std::fixed<<std::setprecision(3);
    for(int k=0;k<3;++k){int row=0,col=0;for(int j=0;j<3;++j){row+=c[k][j];col+=c[j][k];}
        int u=row+col-c[k][k];if(u){double v=double(c[k][k])/u;sum+=v;++present;std::cout<<"class "<<k<<" IoU "<<v<<'\n';}}
    if(present)std::cout<<"mIoU "<<sum/present<<'\n';
    double odds=std::log(.7/.3)+std::log(.3/.7);
    std::cout<<"occupancy "<<1/(1+std::exp(-odds))<<'\n';
    std::cout<<"PQ_given_matches "<<(.8+.6)/(2+.5+.5)<<'\n';
}
