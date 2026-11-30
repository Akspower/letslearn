#include <cassert>
#include <iostream>
#include <optional>
struct Config {int width,height;};
std::optional<Config> validate(int width,int height){
    if(width<=0||height<=0||width>4096||height>4096)return std::nullopt;
    return Config{width,height};
}
bool update(Config& current,int width,int height){
    auto candidate=validate(width,height);
    if(!candidate)return false;
    current=*candidate;return true; // Commit is nonthrowing for these ints.
}
int main(){Config c{640,480};
    std::cout<<"invalid accepted "<<update(c,0,720)<<" width "<<c.width<<'\n';
    std::cout<<"valid accepted "<<update(c,1280,720)<<" width "<<c.width<<'\n';
    for(int w:{-1,0,1,4096,4097})for(int h:{-1,0,1,4096,4097}){Config x{640,480};bool ok=update(x,w,h);bool expected=w>0&&h>0&&w<=4096&&h<=4096;assert(ok==expected);assert(x.width==(ok?w:640)&&x.height==(ok?h:480));}
    std::cout<<"checked 25 updates\n";
}
