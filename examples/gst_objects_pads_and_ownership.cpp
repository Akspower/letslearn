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

int main(){int parent_refs=1,lookup_refs=0,pad_refs=0;bool request_active=false;
 ++lookup_refs;++pad_refs;request_active=true;
 std::cout<<"parent="<<parent_refs<<" lookup="<<lookup_refs<<" pad="<<pad_refs<<" request="<<request_active<<"\n";
 request_active=false;--pad_refs;--lookup_refs;
 std::cout<<"after application cleanup child_alive="<<(parent_refs+lookup_refs>0)<<"\n";
 --parent_refs;std::cout<<"after NULL and parent release child_alive="<<(parent_refs+lookup_refs>0)<<"\n";}
