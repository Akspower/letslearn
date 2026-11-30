#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <set>
#include <string>
#include <vector>

int main() {
    const std::array<double,3> x{0,1,2},y{0,2,4}; const double query=1.8;
    double mx=0,my=0; for(int i=0;i<3;++i){mx+=x[i]/3;my+=y[i]/3;}
    double cov=0,var=0;int nearest=0;
    for(int i=0;i<3;++i){cov+=(x[i]-mx)*(y[i]-my);var+=(x[i]-mx)*(x[i]-mx);if(std::abs(x[i]-query)<std::abs(x[nearest]-query))nearest=i;}
    if(var==0) return 2;
    const double slope=cov/var, intercept=my-slope*mx;
    std::cout<<std::fixed<<std::setprecision(6)<<"slope "<<slope<<"\nintercept "<<intercept<<"\nlinear "<<slope*query+intercept<<"\n1NN "<<y[nearest]<<'\n';
    return 0;
}
