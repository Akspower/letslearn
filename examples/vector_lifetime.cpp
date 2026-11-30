#include <cassert>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> detections;
    detections.reserve(4);
    assert(detections.empty() && detections.capacity() >= 4);
    std::cout << "reserved, size " << detections.size() << '\n';
    detections.push_back(10);
    int* first = &detections[0];
    detections.push_back(20);
    assert(first == &detections[0]);
    std::cout << "stable first " << *first << '\n';
    auto old_capacity = detections.capacity();
    detections.reserve(old_capacity + 1);
    // first is invalid now: do not dereference or compare it.
    first = nullptr;
    std::cout << "reacquired " << detections[0] << '\n';
    detections.resize(4, 7);
    for (int value : detections) std::cout << value << ' ';
    std::cout << '\n';
    detections.erase(detections.begin());
    // Indices shift too: index zero now identifies a different detection.
    std::cout << "after erase " << detections[0] << '\n';
    auto capacity_before_clear = detections.capacity();
    detections.clear();
    assert(detections.capacity() == capacity_before_clear);
    std::cout << "cleared size " << detections.size() << '\n';
}
