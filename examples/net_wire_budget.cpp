// Standard input: application bytes and number of same-size packets already queued.
#include <algorithm>
#include <iomanip>
#include <iostream>

int main() {
    int payload = 1200, ahead = 2;
    if ((std::cin >> std::ws).peek() != std::char_traits<char>::eof() &&
        !(std::cin >> payload >> ahead)) return 1;
    if (payload < 1 || payload > 1500 || ahead < 0 || ahead > 8) return 1;
    const int ip_bytes = 20 + 8 + payload;   // IPv4 without options, plus UDP
    std::cout << "IP bytes " << ip_bytes << '\n';
    if (ip_bytes > 1500) {
        std::cout << "exceeds MTU with DF set\n";
        return 0;
    }
    const int frame = std::max(64, 14 + ip_bytes + 4);
    const int slot = 8 + frame + 12;        // preamble/SFD and idle gap, in byte-times
    const double us_per_byte = 8.0 / 100;   // 100 Mbit/s = 100 bits per microsecond
    const double last_fcs_us = (ahead * slot + slot - 12) * us_per_byte + 500;
    std::cout << std::fixed << std::setprecision(2)
              << "MAC frame " << frame << " B, slot " << slot << " byte-times\n"
              << "slot " << slot * us_per_byte << " us\n"
              << "payload goodput " << 100.0 * payload / slot << " Mbit/s\n"
              << "last FCS arrives " << last_fcs_us << " us\n"
              << "10 ms RTT BDP " << 100000000 * 0.010 / 8 << " B\n";
}

