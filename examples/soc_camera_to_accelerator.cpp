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

int main(){
    std::array<double,3> service{5,20,8};double sum=std::accumulate(service.begin(),service.end(),0.0);
    double compute=1000/ *std::max_element(service.begin(),service.end());double memory=40;
    std::cout<<"serial_work_ms "<<sum<<" stage_limit_groups_s "<<compute<<'\n';
    std::cout<<"combined_ideal_ceiling "<<std::min(compute,memory)<<'\n';
}
