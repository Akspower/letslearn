#include <iostream>
struct Token {
    explicit Token(int n) { std::cout << "construct " << n << '\n'; }
    Token(const Token&) = delete;
    Token(Token&&) = delete;
    ~Token() { std::cout << "destroy\n"; }
};
Token make() { return Token{7}; }
int main() {
    Token item = make(); // C++17/20 same-type prvalue initializes the result directly.
    std::cout << "ready\n";
}
