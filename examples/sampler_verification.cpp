#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){double expected=10.*9/(90+10*9);std::vector<std::vector<int>> seq{{1,2},{3,4,5,6,7},{8,9,10}};
 std::array<std::array<int,5>,3> padded{};std::array<std::array<bool,5>,3> valid{};
 for(std::size_t i=0;i<seq.size();++i)for(std::size_t j=0;j<seq[i].size();++j){padded[i][j]=seq[i][j];valid[i][j]=true;}
 int sum=0,count=0;for(int i=0;i<3;++i)for(int j=0;j<5;++j)if(valid[i][j]){sum+=padded[i][j];++count;}
 std::cout<<std::fixed<<std::setprecision(6)<<"minority_expected "<<expected<<"\nvalid "<<count<<" allocated 15\nmasked_mean "<<double(sum)/count<<" padded_mean "<<double(sum)/15<<'\n';return expected==.5&&count==10&&sum==55?0:1;
}
