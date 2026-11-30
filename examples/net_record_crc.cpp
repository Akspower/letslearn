// One complete record per buffer. Input case 0..5 changes the received bytes.
#include <cstdint>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>
using Bytes = std::vector<std::uint8_t>;

std::uint8_t crc8(const Bytes& bytes, std::size_t count) {
    std::uint8_t crc = 0;
    for (std::size_t i = 0; i < count; ++i) {
        crc ^= bytes[i];
        for (int bit = 0; bit < 8; ++bit)
            crc = static_cast<std::uint8_t>((crc << 1) ^ ((crc & 0x80) ? 0x07 : 0));
    }
    return crc;
}

std::string inspect(const Bytes& bytes) {
    if (bytes.size() < 3) return "short header";
    if (bytes[0] != 1) return "unsupported version";
    const unsigned length = (static_cast<unsigned>(bytes[1]) << 8) | bytes[2];
    if (length > 8) return "length exceeds 8";
    if (bytes.size() < 4u + length) return "truncated record";
    if (bytes.size() > 4u + length) return "trailing bytes";
    if (crc8(bytes, bytes.size() - 1) != bytes.back()) return "CRC mismatch";
    return "accepted";
}

int main() {
    int scenario = 0;
    if ((std::cin >> std::ws).peek() != std::char_traits<char>::eof() &&
        !(std::cin >> scenario)) return 1;
    Bytes bytes{1, 0, 3, 'C', 'A', 'M'};
    bytes.push_back(crc8(bytes, bytes.size()));
    switch (scenario) {
        case 0: break;
        case 1: bytes[4] ^= 1; break;
        case 2: bytes.pop_back(); break;
        case 3: bytes[0] = 2; break;
        case 4: bytes[1] = 3; bytes[2] = 0; break;
        case 5: bytes.push_back(0); break;
        default: return 1;
    }
    std::cout << "wire";
    for (auto byte : bytes)
        std::cout << ' ' << std::hex << std::uppercase << std::setw(2)
                  << std::setfill('0') << static_cast<unsigned>(byte);
    std::cout << '\n' << inspect(bytes) << '\n';
}

