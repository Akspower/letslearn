#include <cassert>
#include <iostream>
#include <stdexcept>
struct Part {
    static int alive;
    const char* name;
    explicit Part(const char* n,bool fail=false):name(n){
        std::cout<<"start "<<name<<'\n';
        if(fail)throw std::runtime_error("part failure");
        ++alive;
    }
    ~Part(){--alive;std::cout<<"destroy "<<name<<'\n';}
};
int Part::alive=0;
struct Device {
    Part first;
    Part second;
    Device():first("first"),second("second",true){std::cout<<"device constructed\n";}
    ~Device(){std::cout<<"device destroyed\n";}
};
int main(){try {Device d;}catch(const std::runtime_error&){std::cout<<"caught\n";}assert(Part::alive==0);}
