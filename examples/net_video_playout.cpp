// Standard input: target capture-to-display delay (10..100 ms), omit final fragment (0/1).
#include <algorithm>
#include <array>
#include <cstdint>
#include <iostream>

int main() {
    int delay = 50, omit = 0;
    if ((std::cin >> std::ws).peek() != std::char_traits<char>::eof() &&
        !(std::cin >> delay >> omit)) return 1;
    if (delay < 10 || delay > 100 || (omit != 0 && omit != 1)) return 1;
    constexpr std::uint32_t anchor = 0xfffff000u;  // sender report maps this to t=0
    const std::array<std::array<int,2>,3> arrivals{{{{12,20}},{{75,98}},{{113,108}}}};
    int shown = 0;
    for (std::uint32_t i = 0; i < arrivals.size(); ++i) {
        const std::uint32_t stamp = anchor + i * 3600u;
        const int capture = static_cast<int>((stamp - anchor) / 90u);
        std::cout << "frame " << i << " capture " << capture << " ms: ";
        if (i == 2 && omit) { std::cout << "missing packet\n"; continue; }
        const int ready = std::max(arrivals[i][0], arrivals[i][1]) + 5;
        const int deadline = capture + delay;
        std::cout << "ready " << ready << ", deadline " << deadline;
        if (ready <= deadline) { ++shown; std::cout << ", display age " << delay; }
        else std::cout << ", late";
        std::cout << '\n';
    }
    std::cout << "displayed " << shown << "/3\n";
}

