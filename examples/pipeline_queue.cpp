#include <algorithm>
#include <cmath>
#include <deque>
#include <iomanip>
#include <iostream>
#include <limits>
#include <vector>

struct Frame { int id; double capture, start, end; };
int main() {
    const int count = 180, capacity = 3;
    const double fps = 30.0, service_ms = 45.0, display_ms = 8.0;
    const bool drop_oldest = true; // false: drop newest incoming frame
    const double infinity = std::numeric_limits<double>::infinity();
    int next = 0, dropped = 0;
    bool busy = false;
    double finish = infinity;
    Frame active{};
    std::deque<Frame> queue;
    std::vector<double> ages;
    while (next < count || busy || !queue.empty()) {
        const double arrival = next < count ? next * 1000.0 / fps : infinity;
        if (finish <= arrival) { // completion wins at equal timestamps
            ages.push_back(finish + display_ms - active.capture);
            busy = false;
            const double now = finish;
            finish = infinity;
            if (!queue.empty()) {
                active = queue.front(); queue.pop_front();
                active.start = now; busy = true; finish = now + service_ms;
            }
        } else {
            Frame frame{next++, arrival, 0, 0};
            if (!busy) {
                active = frame; active.start = arrival;
                busy = true; finish = arrival + service_ms;
            } else if (static_cast<int>(queue.size()) < capacity) {
                queue.push_back(frame);
            } else {
                ++dropped;
                if (drop_oldest) { queue.pop_front(); queue.push_back(frame); }
            }
        }
    }
    std::sort(ages.begin(), ages.end());
    const auto p95_index = static_cast<std::size_t>(std::ceil(.95 * ages.size())) - 1;
    std::cout << "completed: " << ages.size() << "\ndropped: " << dropped
              << std::fixed << std::setprecision(2)
              << "\np95 frame age: " << ages[p95_index] << " ms\n";
}
