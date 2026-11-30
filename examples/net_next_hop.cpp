// Cases: 0 routed, 1 wrong /24, 2 VLAN mismatch, 3 no default route, 4 local peer.
#include <cstdint>
#include <iostream>
#include <string>

std::uint32_t address(unsigned last) { return 0xc0000200u | last; }
std::string show(unsigned last) { return "192.0.2." + std::to_string(last); }

int main() {
    int scenario = 0;
    if ((std::cin >> std::ws).peek() != std::char_traits<char>::eof() &&
        !(std::cin >> scenario)) return 1;
    if (scenario < 0 || scenario > 4) return 1;
    const int prefix = scenario == 1 ? 24 : 25;
    const unsigned dest = scenario == 4 ? 42 : 200;
    const std::uint32_t mask = 0xffffffffu << (32 - prefix);
    const bool local = (address(10) & mask) == (address(dest) & mask);
    std::cout << "IPv4 destination " << show(dest) << " source prefix /" << prefix << '\n';
    if (!local && scenario == 3) {
        std::cout << "no matching route; no ARP sent\n";
        return 0;
    }
    const unsigned next = local ? dest : 1;
    std::cout << "ARP target " << show(next) << '\n';
    if (scenario == 1 || scenario == 2) {
        std::cout << (scenario == 1 ? "no reply on camera LAN\n" : "no reply on VLAN 30\n");
        return 0;
    }
    std::cout << "reply from " << (local ? "peer" : "gateway") << '\n'
              << "UDP frame for " << show(dest) << '\n';
}

