#include <algorithm>
#include <array>
#include <cstdint>
#include <deque>
#include <iostream>
#include <limits>
#include <list>
#include <map>
#include <memory>
#include <stdexcept>
#include <string>
#include <type_traits>
#include <unordered_map>
#include <utility>
#include <vector>

void check(bool condition) {
    if (!condition) throw std::runtime_error("acceptance contract failed");
}

// A simulated resource makes acquisition/release counts deterministic.
struct Lease {
    static inline int live = 0;
    Lease() { ++live; }
    ~Lease() { --live; }
    Lease(const Lease&) = delete;
    Lease& operator=(const Lease&) = delete;
};
struct Frame {
    Lease resource;
    std::vector<int> pixels;
    explicit Frame(bool fail) {
        if (fail) throw std::runtime_error("injected acquisition failure");
        pixels.assign(4, 7);
    }
};
struct Config {
    std::vector<int> values{1, 2, 3};
    void replace(int fail_at) {
        std::vector<int> candidate;
        for (int i = 0; i < 4; ++i) {
            if (i == fail_at) throw std::runtime_error("injected stage failure");
            candidate.push_back(10 + i);
        }
        values.swap(candidate); // equal default allocators: non-throwing commit
    }
};
void failure_contracts() {
    bool construction_failed = false;
    try { Frame frame(true); }
    catch (const std::runtime_error&) { construction_failed = true; }
    check(construction_failed && Lease::live == 0);
    { Frame frame(false); check(Lease::live == 1 && frame.pixels.size() == 4); }
    check(Lease::live == 0);
    Config config;
    for (int stage = 0; stage < 4; ++stage) {
        bool caught = false;
        try { config.replace(stage); }
        catch (const std::runtime_error&) { caught = true; }
        check(caught && config.values == std::vector<int>({1, 2, 3}));
    }
    config.replace(-1);
    check(config.values == std::vector<int>({10, 11, 12, 13}));
}

void ownership_contracts() {
    int releases = 0;
    { auto deleter = [&releases](int* p) noexcept { ++releases; delete p; };
      std::unique_ptr<int, decltype(deleter)> first(new int(7), deleter);
      auto second = std::move(first);
      check(!first && *second == 7); }
    check(releases == 1);
    struct Owner { int id = 9; };
    auto owner = std::make_shared<Owner>();
    std::weak_ptr<Owner> weak = owner;
    std::shared_ptr<int> alias(owner, &owner->id);
    owner.reset();
    check(!weak.expired() && *alias == 9);
    alias.reset();
    check(weak.expired());
    struct Node { std::shared_ptr<Node> child; std::weak_ptr<Node> parent; };
    auto parent = std::make_shared<Node>();
    auto child = std::make_shared<Node>();
    parent->child = child; child->parent = parent;
    parent.reset();
    check(child->parent.expired());
}

void container_contracts() {
    std::vector<int> vector{1, 2}; vector.reserve(8);
    int* stable = &vector[0]; vector.push_back(3);
    check(stable == &vector[0] && *stable == 1);
    // Do not dereference an old iterator after a potentially invalidating operation.
    std::deque<int> deque{4, 5}; int& front = deque.front(); deque.push_back(6);
    check(front == 4);
    std::list<int> list{7, 8}; auto iterator = list.begin(); list.push_front(6);
    check(*iterator == 7);
    std::map<int, int> ordered{{2, 20}, {1, 10}}; auto item = ordered.find(2);
    ordered.emplace(3, 30); check(item->second == 20 && ordered.begin()->first == 1);
    std::unordered_map<int, int> hashed{{1, 10}};
    int* mapped = &hashed.at(1); hashed.rehash(100);
    check(*mapped == 10); // rehash invalidates iterators, not references to elements
    vector.erase(std::remove_if(vector.begin(), vector.end(), [](int x) {return x % 2 == 0;}), vector.end());
    check(vector == std::vector<int>({1, 3}));
}

template<class T> struct Category { static constexpr int value = 0; };
template<class T> struct Category<T*> { static constexpr int value = 1; };
template<class T> auto participates(T x) -> decltype(x.size(), int{}) { return 1; }
int participates(...) { return 0; }
namespace sensor {
struct Packet {};
int inspect(Packet) { return 7; }
}
template<class T> int via_adl(T value) { return inspect(value); }
void type_contracts() {
    const int n = 3;
    auto copy = n; auto& borrow = n;
    static_assert(std::is_same_v<decltype(copy), int>);
    static_assert(std::is_same_v<decltype(borrow), const int&>);
    static_assert(std::is_same_v<decltype((n)), const int&>);
    static_assert(Category<int*>::value == 1 && Category<int>::value == 0);
    check(participates(std::string("camera")) == 1 && participates(7) == 0);
    check(via_adl(sensor::Packet{}) == 7);
    std::vector<int> count(3, 7), elements{3, 7};
    check(count.size() == 3 && elements.size() == 2);
    auto owned = [p = std::make_unique<int>(42)] { return *p; };
    check(owned() == 42);
}

// Exhaustive differential testing of a complete 0/1-knapsack recurrence.
int subset_oracle(const std::vector<int>& weights, const std::vector<int>& values, int capacity) {
    int best = 0;
    for (unsigned mask = 0; mask < (1u << weights.size()); ++mask) {
        int weight = 0, value = 0;
        for (unsigned i = 0; i < weights.size(); ++i)
            if (mask & (1u << i)) { weight += weights[i]; value += values[i]; }
        if (weight <= capacity) best = std::max(best, value);
    }
    return best;
}
int memo_knapsack(const std::vector<int>& w, const std::vector<int>& v, int capacity) {
    std::vector<std::vector<int>> cache(w.size(), std::vector<int>(static_cast<std::size_t>(capacity + 1), -1));
    auto solve = [&](auto&& self, std::size_t i, int c) -> int {
        if (i == w.size()) return 0;
        int& result = cache[i][c];
        if (result >= 0) return result;
        result = self(self, i + 1, c);
        if (w[i] <= c) result = std::max(result, v[i] + self(self, i + 1, c - w[i]));
        return result;
    };
    return solve(solve, 0, capacity);
}
int knapsack(const std::vector<int>& weights, const std::vector<int>& values, int capacity) {
    std::vector<int> best(static_cast<std::size_t>(capacity + 1), 0);
    for (std::size_t i = 0; i < weights.size(); ++i)
        for (int c = capacity; c >= weights[i]; --c)
            best[c] = std::max(best[c], best[c - weights[i]] + values[i]);
    return best[capacity];
}
void algorithm_contracts() {
    for (int seed = 0; seed < 32; ++seed) {
        std::vector<int> w, v;
        for (int i = 0; i < 5; ++i) { w.push_back(1 + (seed + i) % 5); v.push_back((seed * 3 + i) % 11); }
        for (int capacity = 0; capacity < 8; ++capacity) {
            check(knapsack(w, v, capacity) == subset_oracle(w, v, capacity));
            check(memo_knapsack(w, v, capacity) == subset_oracle(w, v, capacity));
        }
    }
    check(knapsack({}, {}, 0) == 0);
    check(knapsack({2}, {3}, 4) == 3); // ascending update would illegally reuse the item
}
int main() {
    failure_contracts(); ownership_contracts(); container_contracts();
    type_contracts(); algorithm_contracts();
    std::cout << "PASS cleanup, strong guarantee, ownership, containers, deduction, ADL and 256 DP oracles\n";
}
