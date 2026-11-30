#include <iostream>
#include <type_traits>
#include <utility>
struct Frame { int id; };
void inspect(Frame&) { std::cout << "mutable lvalue\n"; }
void inspect(const Frame&) { std::cout << "const view\n"; }
void inspect(Frame&&) { std::cout << "rvalue overload\n"; }
int main() {
    Frame frame{7};
    const Frame fixed{8};
    Frame&& named = Frame{9}; // Direct local binding extends this temporary.
    static_assert(std::is_same_v<decltype(frame), Frame>);
    static_assert(std::is_same_v<decltype((frame)), Frame&>);
    static_assert(std::is_same_v<decltype((std::move(frame))), Frame&&>);
    static_assert(std::is_same_v<decltype((Frame{1})), Frame>);
    static_assert(std::is_same_v<decltype(named), Frame&&>);
    static_assert(std::is_same_v<decltype((named)), Frame&>);
    std::cout << "frame: "; inspect(frame);
    std::cout << "fixed: "; inspect(fixed);
    std::cout << "temporary: "; inspect(Frame{10});
    std::cout << "move(frame): "; inspect(std::move(frame));
    std::cout << "named Frame&&: "; inspect(named);
    std::cout << "move(named): "; inspect(std::move(named));
    std::cout << "move(fixed): "; inspect(std::move(fixed));
    // inspect only prints a label. It does not move a resource from anything.
    std::cout << "ids unchanged " << frame.id << ' ' << fixed.id << ' ' << named.id << '\n';
}
