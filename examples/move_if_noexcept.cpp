#include <iostream>
#include <type_traits>
#include <utility>
struct Risky {
    Risky() = default;
    Risky(const Risky&) { std::cout << "Risky copy\n"; }
    Risky(Risky&&) noexcept(false) { std::cout << "Risky move\n"; }
};
struct Safe {
    Safe() = default;
    Safe(const Safe&) { std::cout << "Safe copy\n"; }
    Safe(Safe&&) noexcept { std::cout << "Safe move\n"; }
};
int main() {
    Risky risky; Safe safe;
    std::cout << std::boolalpha;
    std::cout << "nothrow " << std::is_nothrow_move_constructible_v<Risky>
              << ' ' << std::is_nothrow_move_constructible_v<Safe> << '\n';
    [[maybe_unused]] Risky a(std::move_if_noexcept(risky));
    [[maybe_unused]] Safe b(std::move_if_noexcept(safe));
    [[maybe_unused]] Risky c(std::move(risky));
    // noexcept(false) permits throwing; this constructor actually does not throw.
}
