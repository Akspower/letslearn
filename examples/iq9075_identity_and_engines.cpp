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

struct Identity{std::string soc,carrier,bsp,runtime;};
bool complete(const Identity& x){return !x.soc.empty()&&!x.carrier.empty()&&!x.bsp.empty()&&!x.runtime.empty();}
int main(){Identity x{"IQ-9075","","",""};std::cout<<"ready="<<complete(x)<<'\n';
 x.carrier="observed-revision";x.bsp="recorded-release";x.runtime="matched-runtime";
 std::cout<<"fields complete="<<complete(x)<<" (values still require evidence)\n";}
