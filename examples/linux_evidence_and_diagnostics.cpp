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

std::string tool(const std::string& symptom){
 if(symptom=="missing path")return "strace: inspect open result and errno";
 if(symptom=="cpu busy")return "perf: sample on-CPU work";
 if(symptom=="wake delay")return "scheduler tracepoints: wake to run";
 if(symptom=="kernel invalid access")return "KASAN: configured debug kernel";
 return "state hypothesis and measurement point";
}
int main(){for(const auto& s:{"missing path","cpu busy","wake delay","kernel invalid access","unknown"})std::cout<<tool(s)<<'\n';}
