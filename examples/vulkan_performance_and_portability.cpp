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

int main(){for(int n:{10,40,100})std::cout<<std::fixed<<std::setprecision(1)<<"frames="<<n<<" baseline_ms="<<2.2*n<<" candidate_ms="<<20+1.7*n<<"\n";
 std::vector<double> samples{2.4,2.0,2.1,8.0,2.2};std::sort(samples.begin(),samples.end());
 std::cout<<"illustrative median_ms="<<samples[samples.size()/2]<<" max_ms="<<samples.back()<<"\n";}
