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

bool original(int a){return a>=0&&a<=100;}bool mutant(int a){return a>=0&&a<100;}
int main(){int weak_kills=0,strong_kills=0;for(int a:{-1,99,101})weak_kills+=original(a)!=mutant(a);
 for(int a:{-1,99,100,101})strong_kills+=original(a)!=mutant(a);
 std::cout<<"weak distinguishing cases="<<weak_kills<<"\nwith equality="<<strong_kills<<'\n';
 for(auto row:std::vector<std::array<bool,3>>{{true,true,true},{false,true,true},{true,false,true},{true,true,false}})
 std::cout<<row[0]<<row[1]<<row[2]<<" -> "<<(row[0]&&row[1]&&row[2])<<'\n';
}
