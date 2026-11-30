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
#include <memory>
#include <stdexcept>
#include <utility>
#include <deque>
#include <cstdint>
#include <sstream>

bool valid(int age,int skew){return age>=0&&age<=100&&skew>=0&&skew<=5;}
int main(){for(int a:{99,100,101})for(int s:{4,5,6})std::cout<<"age="<<a<<" skew="<<s<<" accept="<<valid(a,s)<<'\n';
 std::array<int,4> t{{900,901,903,905}};int permutations=0;
 do{auto mm=std::minmax_element(t.begin(),t.end());if(valid(1000-*mm.first,*mm.second-*mm.first))++permutations;}while(std::next_permutation(t.begin(),t.end()));
 std::cout<<"accepted permutations="<<permutations<<'\n';
}
