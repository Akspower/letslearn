#include <iostream>
int main() {
    int i = 0;
    int values[]{i++, i++}; // Braced initializer clauses are evaluated in order.
    std::cout << "list " << values[0] << ' ' << values[1] << " i " << i << '\n';
    const bool tested = false && (++i > 0); // Built-in && short-circuits.
    std::cout << "short circuit " << std::boolalpha << tested << " i " << i << '\n';
    const int combined = (++i, i * 10); // Built-in comma sequences left before right.
    std::cout << "comma " << combined << " i " << i << '\n';
    int index = 0;
    int slots[]{9, 9, 9};
    slots[index] = index++; // C++17+: right operand sequenced before left.
    std::cout << "assignment " << slots[0] << ' ' << slots[1] << ' ' << slots[2]
              << " index " << index << '\n';
}
