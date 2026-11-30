#include <iostream>
#include <memory>
struct Processor {
    Processor() { std::cout << "Processor ctor\n"; }
    virtual void run() const = 0;
    virtual ~Processor() = 0;
};
Processor::~Processor() { std::cout << "Processor dtor\n"; }
struct Detector final : Processor {
    Detector() { std::cout << "Detector ctor\n"; }
    void run() const override { std::cout << "detect\n"; }
    ~Detector() override { std::cout << "Detector dtor\n"; }
};
int main() {
    std::unique_ptr<Processor> p = std::make_unique<Detector>();
    p->run();
}
