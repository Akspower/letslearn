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

int main(){enum Result{failure,success,async,no_preroll};
 auto action=[](Result r){switch(r){case failure:return "inspect bus error";case success:return "state reached";case async:return "bounded wait or bus";case no_preroll:return "live: continue PLAYING path";}return "invalid";};
 for(Result r:{async,no_preroll,failure})std::cout<<action(r)<<"\n";
 bool eos=true,resources_open=true;if(eos)std::cout<<"EOS resources_open="<<resources_open<<"\n";
 resources_open=false;std::cout<<"after NULL resources_open="<<resources_open<<"\n";}
