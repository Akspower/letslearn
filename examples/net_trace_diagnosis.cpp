// Input: controlled trace 0..4. Positive observations are independent at three capture points.
#include <iostream>
#include <set>
#include <vector>
using Sequences=std::set<int>;
struct Trace { Sequences nic, app; int socket_drops, capture_drops, port, max_age; };

int main() {
    int mode=0;
    if ((std::cin>>std::ws).peek()!=std::char_traits<char>::eof() && !(std::cin>>mode)) return 1;
    const Sequences sent{100,101,102,103,104,105}, gap{100,101,104,105};
    const std::vector<Trace> cases{{sent,gap,2,0,5004,12},{gap,gap,0,0,5004,12},
        {gap,sent,0,2,5004,12},{sent,sent,0,0,5004,85},{sent,{},0,0,5005,0}};
    if(mode<0 || mode>=static_cast<int>(cases.size())) return 1;
    const auto& t=cases[mode];
    std::cout<<"sent/NIC capture/app "<<sent.size()<<'/'<<t.nic.size()<<'/'<<t.app.size()<<'\n';
    if(t.port!=5004) std::cout<<"compare UDP destination with bound socket\n";
    else if(t.capture_drops && t.app==sent) std::cout<<"capture observer missed packets\n";
    else if(t.nic==sent && t.socket_drops && t.app!=sent) std::cout<<"inspect receive queue overflow\n";
    else if(t.nic==t.app && t.nic!=sent) std::cout<<"gap between observation points; narrow the path\n";
    else if(t.max_age>40) std::cout<<"all delivered; investigate age and buffering\n";
}

