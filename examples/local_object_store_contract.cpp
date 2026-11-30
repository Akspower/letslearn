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

int main(){int attempts=3,wait=100,total=0;for(int i=1;i<attempts;i++){total+=wait;wait*=2;}std::cout<<"wait_ms="<<total<<" maximum_model_ms="<<total+attempts*200<<'\n';}
