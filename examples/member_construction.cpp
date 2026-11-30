#include <iostream>
struct Part {
    const char* name;
    explicit Part(const char* n):name(n){std::cout<<"construct "<<name<<'\n';}
    ~Part(){std::cout<<"destroy "<<name<<'\n';}
};
struct Device {
    Part input;
    Part output;
    const int width;
    explicit Device(int w):input("input"),output("output"),width(w){std::cout<<"body width "<<width<<'\n';}
    Device():Device(640){std::cout<<"delegating body\n";}
    ~Device(){std::cout<<"device body\n";}
};
int main(){Device device;}
