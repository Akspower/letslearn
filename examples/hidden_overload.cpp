#include <iostream>
struct Base {
    void set(int) const { std::cout << "Base int\n"; }
};
struct Hidden : Base {
    void set(double) const { std::cout << "Hidden double\n"; }
};
struct Exposed : Base {
    using Base::set;
    void set(double) const { std::cout << "Exposed double\n"; }
};
int main() {
    Hidden h;
    h.set(3);
    Exposed e;
    e.set(3);
    e.set(3.5);
}
