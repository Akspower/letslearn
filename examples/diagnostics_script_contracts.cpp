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

int main(){std::vector<int> statuses{0,7,0};bool publish=std::all_of(statuses.begin(),statuses.end(),[](int s){return s==0;});std::cout<<"publish "<<publish<<" exit_status "<<(publish?0:1)<<'\n';int attempts=0;for(int result:{1,1,0}){++attempts;if(result==0)break;}std::cout<<"bounded_attempts "<<attempts<<'\n';}
