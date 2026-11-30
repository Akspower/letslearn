// Offline read-only diagnostic exchange. Input case 0..5.
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using Bytes = std::vector<unsigned>;

int main() {
    int scenario = 0;
    if ((std::cin >> std::ws).peek() != std::char_traits<char>::eof() && !(std::cin >> scenario)) return 1;
    if (scenario < 0 || scenario > 5) return 1;
    int deadline = 50;
    const bool pending = scenario == 1 || scenario == 5;
    if (pending) {
        const Bytes reply{0x7f, 0x22, 0x78};
        if (reply == Bytes{0x7f,0x22,0x78}) {
            deadline = 30 + 100;
            std::cout << "pending at 30 ms; deadline " << deadline << " ms\n";
        }
    }
    if (scenario == 2) {
        std::cout << "negative 7F 22 31: request out of range\n"; return 0;
    }
    const int first_reply = scenario == 3 ? 51 : scenario == 5 ? 131 : pending ? 95 : 20;
    if (first_reply > deadline) { std::cout << "timeout at " << deadline << " ms\n"; return 0; }
    const Bytes first{0x10,0x0b,0x62,0xf1,0xa0,'S','E','N'};
    const Bytes consecutive{scenario == 4 ? 0x22u : 0x21u,'S','O','R','-','7'};
    const unsigned declared = ((first[0]&15u)<<8)|first[1];
    if ((first[0]>>4)!=1 || declared>32 || (consecutive[0]>>4)!=2) return 2;
    std::cout << "first frame " << declared << " bytes; flow control CTS\n";
    if ((consecutive[0]&15u)!=1) {std::cout << "sequence error; discard assembly\n";return 0;}
    Bytes body(first.begin()+2,first.end());
    body.insert(body.end(),consecutive.begin()+1,consecutive.end());
    if (body.size()!=declared || !std::equal(body.begin(),body.begin()+3,Bytes{0x62,0xf1,0xa0}.begin())) return 2;
    std::cout << "positive 62 F1 A0: " << std::string(body.begin()+3,body.end()) << '\n';
}

