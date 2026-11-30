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

enum class Owner { capture, cpu, gpu };
int main(){Owner o=Owner::capture;bool fence=false;o=Owner::cpu;std::cout<<"dequeue cpu "<<(o==Owner::cpu)<<'\n';o=Owner::gpu;std::cout<<"early requeue "<<(o!=Owner::gpu||fence)<<'\n';fence=true;if(fence)o=Owner::cpu;std::cout<<"completed requeue "<<(o==Owner::cpu)<<'\n';std::cout<<"program_segments 2 unmap_original_entries 3\n";}
