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

int main(){enum Stage{compute,vertex};enum Access{shaderRead,vertexRead};
 auto covers=[](Stage s,Access a){return s==vertex&&a==vertexRead;};
 std::cout<<"wrong consumer scopes="<<covers(compute,shaderRead)<<"\n";
 std::cout<<"vertex consumer scopes="<<covers(vertex,vertexRead)<<"\n";
 for(bool transfer:{false,true})std::cout<<"cross-family ownership valid="<<transfer<<"\n";}
