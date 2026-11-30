#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

bool convert(const std::array<double,4>& v,double W,double H,std::array<double,4>& out){
 if(!std::isfinite(W)||!std::isfinite(H)||W<=0||H<=0)return false;
 for(double a:v)if(!std::isfinite(a))return false;
 if(v[2]<=0||v[3]<=0||v[2]>1||v[3]>1)return false;
 out={(v[0]-v[2]/2)*W,(v[1]-v[3]/2)*H,(v[0]+v[2]/2)*W,(v[1]+v[3]/2)*H};return out[0]>=0&&out[1]>=0&&out[2]<=W&&out[3]<=H;
}
int main(){std::array<double,4> b{},unused{};bool valid=convert({.5,.5,.5,.5},8,4,b);
 std::cout<<"xyxy";for(double x:b)std::cout<<' '<<x;std::cout<<'\n';
 bool negative=convert({.5,.5,-.5,.5},8,4,unused),outside=convert({1,.5,.5,.5},8,4,unused);
 struct Record{std::string hash,split;};std::vector<Record> rows{{"same","train"},{"same","validation"},{"different","validation"}};
 int leaks=0;for(std::size_t i=0;i<rows.size();++i)for(std::size_t j=0;j<i;++j)if(rows[i].hash==rows[j].hash&&rows[i].split!=rows[j].split)++leaks;
 for(auto& r:rows)if(r.hash=="same")r.split="train";
 std::cout<<"invalid_rejected "<<(!negative&&!outside)<<" duplicate_pairs "<<leaks<<" repaired "<<(rows[0].split==rows[1].split)<<'\n';
 return valid&&b==std::array<double,4>{2,1,6,3}&&!negative&&!outside&&leaks==1?0:1;
}
