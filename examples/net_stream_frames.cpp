// Standard input: bytes per read (1..7), remove final byte (0 or 1).
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

class Decoder {
    std::size_t needed_ = 0;
    std::string body_;
public:
    bool byte(unsigned char value) {
        if (needed_ == 0) {
            if (value == 0 || value > 8) return false;
            needed_ = value;
            return true;
        }
        body_.push_back(static_cast<char>(value));
        if (body_.size() == needed_) {
            std::cout << "record " << body_ << '\n';
            needed_ = 0;
            body_.clear();
        }
        return true;
    }
    bool at_boundary() const { return needed_ == 0; }
};

int main() {
    int read_size = 2, cut = 0;
    if ((std::cin >> std::ws).peek() != std::char_traits<char>::eof() &&
        !(std::cin >> read_size >> cut)) return 1;
    if (read_size < 1 || read_size > 7 || (cut != 0 && cut != 1)) return 1;
    std::vector<unsigned char> stream{3, 'C', 'A', 'M', 2, 'O', 'K'};
    if (cut) stream.pop_back();
    Decoder parser;
    int reads = 0;
    for (std::size_t p = 0; p < stream.size(); p += read_size) {
        ++reads;
        const auto end = std::min(stream.size(), p + read_size);
        for (auto i = p; i < end; ++i) if (!parser.byte(stream[i])) return 2;
    }
    std::cout << "reads " << reads << "\nEOF "
              << (parser.at_boundary() ? "on boundary" : "inside record") << '\n';
}

