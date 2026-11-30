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

struct Preflight{bool identity,recovery,backup,artifact;};
bool ready(Preflight p){return p.identity&&p.recovery&&p.backup&&p.artifact;}
int main(){std::cout<<"console available does not imply debug access\n";
 std::cout<<"missing recovery: "<<ready({true,false,true,true})<<'\n';
 std::cout<<"all preflight fields: "<<ready({true,true,true,true})<<" (still follow target procedure)\n";}
