// Recorded logic levels. Cases 0..2 UART, 3..4 SPI, 5..7 I2C, 8 GPIO.
#include <array>
#include <iomanip>
#include <iostream>

void print_hex(unsigned value) {
    std::cout << "0x" << std::uppercase << std::hex << std::setw(2)
              << std::setfill('0') << value << std::dec;
}

int main() {
    int trace = 0;
    if ((std::cin >> std::ws).peek() != std::char_traits<char>::eof() &&
        !(std::cin >> trace)) return 1;
    if (trace < 0 || trace > 8) return 1;
    if (trace <= 2) {
        // Start, eight LSB-first data bits for 'S', even parity, stop.
        std::array<int,11> samples{0,1,1,0,0,1,0,1,0,0,1};
        if (trace == 1) samples[9] = 1;
        if (trace == 2) samples[10] = 0;
        unsigned byte = 0;
        int parity = samples[9];
        for (int i = 0; i < 8; ++i) {
            byte |= static_cast<unsigned>(samples[1+i]) << i;
            parity ^= samples[1+i];
        }
        std::cout << "UART "; print_hex(byte);
        std::cout << ", parity " << (parity == 0 ? "ok" : "error")
                  << ", stop " << (samples[10] ? "ok" : "error") << '\n';
    } else if (trace <= 4) {
        const std::array<int,8> rising{1,0,1,0,0,1,1,0};
        const std::array<int,8> after_falling{0,1,0,0,1,1,0,0};
        unsigned byte = 0;
        for (int bit : (trace == 3 ? rising : after_falling)) byte = (byte << 1) | bit;
        std::cout << "SPI "; print_hex(byte); std::cout << '\n';
    } else if (trace <= 7) {
        const std::array<int,9> high_samples{1,0,0,1,0,0,0,0,trace == 6 ? 1 : 0};
        unsigned address_byte = 0;
        for (int i = 0; i < 8; ++i) address_byte = (address_byte << 1) | high_samples[i];
        std::cout << "I2C address "; print_hex(address_byte >> 1);
        std::cout << ((address_byte & 1) ? " read " : " write ")
                  << (high_samples[8] ? "NACK" : "ACK")
                  << ", extra SCL low " << (trace == 7 ? 5 : 0) << " us\n";
    } else {
        const std::array<int,5> levels{0,1,1,0,1};
        int rising = 0;
        for (std::size_t i = 1; i < levels.size(); ++i)
            if (!levels[i-1] && levels[i]) ++rising;
        std::cout << "GPIO rising edges " << rising << ", final level " << levels.back() << '\n';
    }
}

