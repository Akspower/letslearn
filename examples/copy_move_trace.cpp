#include <iostream>
#include <utility>
struct Ticket {
    int value;
    explicit Ticket(int v) : value(v) { std::cout << "construct " << value << '\n'; }
    Ticket(const Ticket& other) : value(other.value) { std::cout << "copy " << value << '\n'; }
    Ticket(Ticket&& other) noexcept : value(std::exchange(other.value, -1)) {
        std::cout << "move " << value << '\n';
    }
    Ticket& operator=(const Ticket& other) {
        value = other.value; std::cout << "copy assign " << value << '\n'; return *this;
    }
    Ticket& operator=(Ticket&& other) noexcept {
        if (this != &other) value = std::exchange(other.value, -1);
        std::cout << "move assign " << value << '\n'; return *this;
    }
    ~Ticket() { std::cout << "destroy " << value << '\n'; }
};
int main() {
    Ticket a{7};
    Ticket b = a;
    Ticket c = std::move(a);
    std::cout << "state " << a.value << ' ' << b.value << ' ' << c.value << '\n';
    b = c;
    c = std::move(b);
    const Ticket fixed{9};
    Ticket d = std::move(fixed); // const Ticket&& cannot bind to Ticket&&.
    std::cout << "const source " << fixed.value << " target " << d.value << '\n';
}
