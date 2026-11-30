#include <algorithm>
#include <cassert>
#include <cstddef>
#include <iostream>
#include <vector>
std::size_t first_at_least(const std::vector<int>& a, int key) {
    std::size_t lo = 0, hi = a.size();
    while (lo < hi) {
        const auto mid = lo + (hi - lo) / 2;
        if (a[mid] < key) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
int main() {
    const std::vector<int> timestamps{10,20,20,40,70};
    for (int key : {5,20,21,80}) {
        const auto i = first_at_least(timestamps,key);
        std::cout << key << " -> " << i;
        if (i < timestamps.size()) std::cout << " value " << timestamps[i];
        else std::cout << " end";
        std::cout << '\n';
    }
    // Enumerate every nondecreasing array of length 0..6 over {0,1,2}.
    std::size_t cases = 0;
    for (std::size_t n = 0; n <= 6; ++n) {
        std::size_t combinations = 1;
        for (std::size_t i = 0; i < n; ++i) combinations *= 3;
        for (std::size_t mask = 0; mask < combinations; ++mask) {
            auto digits = mask;
            std::vector<int> a(n);
            for (auto& x : a) { x = static_cast<int>(digits % 3); digits /= 3; }
            if (!std::is_sorted(a.begin(),a.end())) continue;
            for (int key = -1; key <= 3; ++key) {
                std::size_t reference = 0;
                while (reference < a.size() && a[reference] < key) ++reference;
                assert(first_at_least(a,key) == reference);
                assert(first_at_least(a,key) == static_cast<std::size_t>(
                    std::lower_bound(a.begin(),a.end(),key)-a.begin()));
                ++cases;
            }
        }
    }
    std::cout << "checked " << cases << " cases\n";
}
