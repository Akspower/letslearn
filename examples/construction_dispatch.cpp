#include <iostream>
#include <memory>
struct Member {
    Member() { std::cout << "member ctor\n"; }
    ~Member() { std::cout << "member dtor\n"; }
};
struct Base {
    Base() { std::cout << "Base ctor: "; identify(); }
    virtual void identify() const { std::cout << "Base\n"; }
    virtual ~Base() { std::cout << "Base dtor: "; identify(); }
};
struct Derived : Base {
    Member member;
    Derived() { std::cout << "Derived ctor: "; identify(); }
    void identify() const override { std::cout << "Derived\n"; }
    ~Derived() override { std::cout << "Derived dtor: "; identify(); }
};
int main() {
    std::unique_ptr<Base> p = std::make_unique<Derived>();
    std::cout << "body: "; p->identify();
    p.reset();
}
