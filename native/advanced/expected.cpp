#include <expected>
#include <iostream>
#include <string>
std::expected<unsigned,std::string> dimension(int n){if(n<0)return std::unexpected(std::string("negative dimension"));return static_cast<unsigned>(n);}
int main(){auto good=dimension(4),bad=dimension(-1);if(!good||*good!=4||bad||bad.error()!="negative dimension")return 1;std::cout<<*good<<" / "<<bad.error()<<'\n';}
