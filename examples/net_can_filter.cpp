// Input: acceptance filter (0 speed, 1 temperature, 2 both) and frames/s (10..600).
#include <array>
#include <iomanip>
#include <iostream>
#include <sstream>
#include <string>

int main() {
    int filter = 0, rate = 100;
    if ((std::cin >> std::ws).peek() != std::char_traits<char>::eof() && !(std::cin >> filter >> rate)) return 1;
    if (filter < 0 || filter > 2 || rate < 10 || rate > 600) return 1;
    const unsigned speed_id = 0x120, temp_id = 0x128;
    int first = 10;
    while (first >= 0 && ((speed_id ^ temp_id) & (1u << first)) == 0) --first;
    std::cout << "0x120 wins at ID bit " << first << " (LSB is 0)\n";
    const std::array<std::string,2> lines{"120#3412", "128#50"};
    const unsigned wanted = filter == 1 ? temp_id : speed_id;
    const unsigned mask = filter == 2 ? 0u : 0x7ffu;
    for (const auto& line : lines) {
        const auto split = line.find('#');
        unsigned id = 0;
        std::istringstream(line.substr(0,split)) >> std::hex >> id;
        if ((id & mask) != (wanted & mask)) continue;
        const std::string data = line.substr(split+1);
        auto byte = [&](std::size_t index) {
            unsigned value = 0;
            std::istringstream(data.substr(index*2,2)) >> std::hex >> value;
            return value;
        };
        if (id == speed_id && data.size() == 4) {
            const unsigned raw = byte(0) | (byte(1) << 8);
            std::cout << std::fixed << std::setprecision(2) << "speed " << 0.01*raw << " km/h\n";
        } else if (id == temp_id && data.size() == 2) {
            std::cout << "temperature " << static_cast<int>(byte(0))-40 << " C\n";
        }
    }
    // Assumed occupied bits per frame, including stuffing allowance and intermission.
    std::cout << std::fixed << std::setprecision(2)
              << "budget " << 100.0*130*rate/500000 << "% of 500 kbit/s\n";
}

