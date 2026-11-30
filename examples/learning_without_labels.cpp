#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <set>
#include <string>
#include <vector>

int main(){
    const std::array<double,3> probabilities{0.95,0.55,0.10};const double threshold=0.9;int accepted=0;
    for(double p:probabilities)if(std::max(p,1-p)+1e-12>=threshold){++accepted;std::cout<<"pseudo label "<<(p>=0.5)<<'\n';}
    const bool terminal=false;const double q=1,reward=2,gamma=0.9,next=3,alpha=0.1;
    const double target=reward+(terminal?0:gamma*next),updated=q+alpha*(target-q);
    std::cout<<std::fixed<<std::setprecision(6)<<"accepted "<<accepted<<"\nQ target "<<target<<"\nQ updated "<<updated<<'\n';
    return 0;
}
