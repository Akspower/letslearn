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

std::string stage(const std::string& s){
 if(s.find("U-Boot")!=std::string::npos)return "loader";
 if(s.find("Starting kernel")!=std::string::npos)return "handoff";
 if(s.find("Booting Linux")!=std::string::npos)return "kernel";
 if(s.find("PID1 ready")!=std::string::npos)return "userspace";
 return "unknown";
}
int main(){for(const auto& s:{"U-Boot replay","Starting kernel replay","Booting Linux replay","PID1 ready replay","camera timeout"})std::cout<<stage(s)<<'\n';}
