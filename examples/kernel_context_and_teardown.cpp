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

bool can_free(bool stopping,int active){return stopping&&active==0;}
bool can_sleep(bool hard_irq,bool raw_spin){return !hard_irq&&!raw_spin;}
int main(){for(int active:{1,0})std::cout<<"stopping active "<<active<<" free "<<can_free(true,active)<<'\n';std::cout<<"task sleep "<<can_sleep(false,false)<<" irq sleep "<<can_sleep(true,false)<<" raw_spin sleep "<<can_sleep(false,true)<<'\n';}
