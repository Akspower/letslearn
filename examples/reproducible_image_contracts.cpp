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

struct Slots { char good='A',trial='B'; int tries=0; bool confirmed=false;
 char boot(){if(confirmed)return trial;return tries++<2?trial:good;}
 void health(bool ok){if(ok){confirmed=true;good=trial;}}
};
int main(){Slots s;for(int i=0;i<3;++i){char slot=s.boot();s.health(false);std::cout<<"boot "<<i+1<<" slot "<<slot<<'\n';}Slots t;std::cout<<"trial "<<t.boot()<<'\n';t.health(true);std::cout<<"confirmed "<<t.boot()<<'\n';}
