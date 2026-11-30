// Input: a synthetic frame-interval observation, case 0..6.
#include <array>
#include <iostream>
struct Counters { int trigger, starts, lock, vc0, vc1, crc, dequeued, skew_us; };

int main() {
    int mode = 0;
    if ((std::cin >> std::ws).peek() != std::char_traits<char>::eof() && !(std::cin >> mode)) return 1;
    const std::array<Counters,7> samples{{
        {30,30,1,30,0,0,30,40}, {30,0,1,0,0,0,0,0}, {30,30,0,0,0,0,0,0},
        {30,30,1,0,30,0,0,40}, {30,30,1,30,0,3,27,40}, {30,30,1,30,0,0,20,40},
        {30,30,1,30,0,0,30,1900}}};
    if (mode<0 || mode>=static_cast<int>(samples.size())) return 1;
    auto s=samples[mode];
    std::cout << "trigger/start " << s.trigger << "/" << s.starts << " lock " << s.lock
              << " VC0/VC1 " << s.vc0 << "/" << s.vc1 << " CRC " << s.crc
              << " dequeued " << s.dequeued << '\n';
    const char* finding = "frames delivered within skew budget";
    if (s.starts < s.trigger) finding="check sensor streaming and trigger acceptance";
    else if (!s.lock) finding="inspect SerDes lock interval";
    else if (!s.vc0 && s.vc1) finding="check VC routing to the receiver";
    else if (s.crc) finding="inspect CSI payload integrity";
    else if (s.dequeued<s.vc0) finding="inspect host buffers and dequeue timing";
    else if (s.skew_us>500) finding="compare trigger-to-exposure timestamps";
    std::cout << finding << '\n';
}

