#include <iostream>
#include <memory>
#include <utility>

struct Frame {
    int id;
    explicit Frame(int number) : id(number) {
        std::cout << "acquire frame " << id << '\n';
    }
    ~Frame() { std::cout << "release frame " << id << '\n'; }
};

void inspect(const Frame& frame) { // borrow; no ownership transfer
    std::cout << "inspect frame " << frame.id << '\n';
}

void consume(std::unique_ptr<Frame> item) { // take ownership
    std::cout << "consume frame " << item->id << '\n';
} // item's destructor releases the Frame

int main() {
    auto frame = std::make_unique<Frame>(7);
    inspect(*frame);
    consume(std::move(frame));
    std::cout << std::boolalpha << "source empty: " << !frame << '\n';
}
