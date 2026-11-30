#include <iostream>
void show(int left, int right) { std::cout << left << ' ' << right << '\n'; }
int main() {
    int i = 0;
    show(i++, i++);
    // C++17/20: parameter initializations are indeterminately sequenced.
    // Both 0 1 and 1 0 are permitted. Do not infer a universal order from one run.
    std::cout << "after " << i << '\n';
}
