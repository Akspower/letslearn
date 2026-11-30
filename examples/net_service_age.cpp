// Input: service scenario 0..4 and maximum capture age in milliseconds (0..150).
#include <iostream>

int main() {
    int mode = 0, ttl = 60;
    if ((std::cin >> std::ws).peek() != std::char_traits<char>::eof() && !(std::cin >> mode >> ttl)) return 1;
    if (mode < 0 || mode > 4 || ttl < 0 || ttl > 150) return 1;
    const bool offer_seen = mode != 1, writer_reliable = mode != 2;
    if (!offer_seen) {std::cout << "service offer absent; inspect discovery\n";return 0;}
    std::cout << "service offer observed\n";
    if (!writer_reliable) {std::cout << "DDS reliability incompatible; no delivery\n";return 0;}
    const int capture = 40, receive = mode == 3 ? 125 : 72;
    std::cout << "DDS sample delivered at " << receive << " ms\n";
    if (mode == 4) {std::cout << "clock relationship unknown; age indeterminate\n";return 0;}
    const int age = receive-capture;
    // This exact common-clock fixture imposes no synchronization uncertainty.
    std::cout << "capture age " << age << " ms; " << (age<=ttl?"accept":"stale") << '\n';
}

