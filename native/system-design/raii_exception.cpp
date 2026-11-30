// Native-only: the bundled browser compiler disables C++ exception handling.
#include <iostream>
#include <stdexcept>
struct Lease {
    int& count;
    explicit Lease(int& n):count(n){++count;}
    ~Lease(){--count;}
    Lease(const Lease&)=delete;
    Lease& operator=(const Lease&)=delete;
};
int main(){
    int active=0;
    try {
        Lease lease(active);
        std::cout<<"during "<<active<<'\n';
        throw std::runtime_error("injected");
    } catch(const std::runtime_error&) {
        std::cout<<"after_exception "<<active<<'\n';
    }
    return active==0?0:1;
}
