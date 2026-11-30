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

int main(){for(int policy=0;policy<3;++policy){std::deque<int> q;int rejected=0,evicted=0;for(int id=0;id<6;++id){if(q.size()==3){if(policy==0)break;if(policy==1){++rejected;continue;}q.pop_front();++evicted;}q.push_back(id);}std::cout<<"policy="<<policy<<" queue:";for(int id:q)std::cout<<' '<<id;std::cout<<" rejected="<<rejected<<" evicted="<<evicted<<"\n";}}
