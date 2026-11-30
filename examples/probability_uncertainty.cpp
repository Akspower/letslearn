#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

double variance(const std::vector<double>& v){double m=std::accumulate(v.begin(),v.end(),0.)/v.size(),s=0;for(double x:v)s+=(x-m)*(x-m);return s/v.size();}
double ce(const std::array<double,2>& p,const std::array<double,2>& q){double s=0;for(int i=0;i<2;++i){if(p[i]==0)continue;if(q[i]==0)return std::numeric_limits<double>::infinity();s-=p[i]*std::log(q[i]);}return s;}
int main(){std::array<double,4> f{0,0,2,2};std::vector<double> rows,groups;
 for(double a:f)for(double b:f)for(double c:f)for(double d:f)rows.push_back((a+b+c+d)/4);
 for(double a:{0.,2.})for(double b:{0.,2.})groups.push_back((a+b)/2);
 double products=0;for(int x=1;x<=3;++x)products+=(x-2)*(2*x-4);
 std::cout<<std::fixed<<std::setprecision(6)<<"population_cov "<<products/3<<" sample_cov "<<products/2<<"\nrow_variance "<<variance(rows)<<" session_variance "<<variance(groups)<<"\nzero_mass_ce "<<ce({1,0},{1,0})<<" unsupported_is_infinite "<<std::isinf(ce({.5,.5},{1,0}))<<'\n';
 return variance(rows)==.25&&variance(groups)==.5&&std::isinf(ce({.5,.5},{1,0}))?0:1;
}
