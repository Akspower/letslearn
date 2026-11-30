#include <iostream>
#include <memory>
struct Frame {
    int id;
    explicit Frame(int n) : id(n) { std::cout << "+ frame " << id << '\n'; }
    ~Frame() { std::cout << "- frame " << id << '\n'; }
};
int main() {
    std::unique_ptr<Frame> owner;
    {
        Frame local{1};
        owner = std::make_unique<Frame>(2);
        const Frame& borrowed = *owner;
        std::cout << "borrow " << borrowed.id << '\n';
    }
    std::cout << "still owned " << owner->id << '\n';
    owner.reset();
    std::cout << "owner empty " << std::boolalpha << !owner << '\n';
}
