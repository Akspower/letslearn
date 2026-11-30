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

struct Link{bool power=false,clock=false,resetReleased=false,configured=false,streaming=false;
    bool start(){if(!(power&&clock&&resetReleased&&configured))return false;streaming=true;return true;}};
int main(){Link s;std::cout<<"premature_start "<<s.start()<<'\n';s.power=s.clock=s.resetReleased=s.configured=true;std::cout<<"ready_start "<<s.start()<<'\n';
    double pixels=4.*1920*1080*30;
    std::cout<<std::fixed<<std::setprecision(3)<<"active_payload_Gbps "<<pixels*12/1e9<<'\n';
    std::cout<<"write_16bit_MB_s "<<pixels*2/1e6<<" one_read_write_MB_s "<<pixels*4/1e6<<'\n';
    std::cout<<"illustrative_20percent_Gbps "<<pixels*12*1.2/1e9<<'\n';
}
