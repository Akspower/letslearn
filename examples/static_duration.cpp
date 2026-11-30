#include <iostream>
void visit() {
    int automatic_count = 0;
    static int persistent_count = 0;
    std::cout << ++automatic_count << ' ' << ++persistent_count << '\n';
}
int main() { visit(); visit(); visit(); }
