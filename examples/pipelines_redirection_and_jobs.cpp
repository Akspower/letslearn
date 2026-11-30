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

int main(){std::string out="terminal",err="terminal";err=out;out="file";std::cout<<"2>&1 >out stdout="<<out<<" stderr="<<err<<'\n';out="file";err=out;std::cout<<">out 2>&1 stdout="<<out<<" stderr="<<err<<'\n';std::vector<int>s{1,0};int status=0;for(int x:s){if(x)status=x;}std::cout<<"default_status "<<s.back()<<" pipefail_status "<<status<<'\n';}
