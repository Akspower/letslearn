// Standard input: session scenario (0 resumed, 1 clean, 2 clean with retained snapshot), TTL ms.
#include <iostream>
#include <set>
#include <vector>

struct Message { int seq, captured, received; bool snapshot; };

int main() {
    int mode = 0, ttl = 100;
    if ((std::cin >> std::ws).peek() != std::char_traits<char>::eof() &&
        !(std::cin >> mode >> ttl)) return 1;
    if (mode < 0 || mode > 2 || ttl < 0 || ttl > 300) return 1;
    std::vector<Message> deliveries{{40,0,10,false},{41,40,50,false},{41,40,80,false}};
    if (mode == 0) deliveries.push_back({42,100,260,false});
    if (mode == 2) deliveries.push_back({41,40,245,true});
    deliveries.push_back({43,240,270,false});
    std::set<int> seen;  // one source and boot epoch for this bounded replay
    int emitted = 0;
    for (const auto& m : deliveries) {
        const int age = m.received - m.captured;  // clocks already aligned in fixture
        std::cout << m.seq << ' ';
        if (m.snapshot) std::cout << (age > ttl ? "stale snapshot" : "state snapshot");
        else if (!seen.insert(m.seq).second) std::cout << "duplicate";
        else if (age > ttl) std::cout << "stale";
        else { ++emitted; std::cout << "new event"; }
        std::cout << " age " << age << " ms\n";
    }
    std::cout << "events " << emitted << '\n';
}

