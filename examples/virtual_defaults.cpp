#include <iostream>
struct Base {
    virtual void sample(int count = 1) const { std::cout << "Base " << count << '\n'; }
    virtual ~Base() = default;
};
struct Derived : Base {
    void sample(int count = 2) const override { std::cout << "Derived " << count << '\n'; }
};
int main() {
    Derived d;
    const Base& b = d;
    b.sample();
    d.sample();
    b.sample(7);
}
