#include <iostream>
struct Sensor {
    virtual const char* kind() const { return "Sensor"; }
    const char* port() const { return "generic"; }
    virtual ~Sensor() = default;
};
struct Camera : Sensor {
    const char* kind() const override { return "Camera"; }
    const char* port() const { return "CSI"; }
};
void by_value(Sensor s) { std::cout << "value " << s.kind() << '\n'; }
void by_reference(const Sensor& s) { std::cout << "reference " << s.kind() << '\n'; }
int main() {
    Camera camera;
    Sensor* p = &camera;
    Sensor& ref = camera;
    std::cout << "object " << camera.kind() << '\n';
    std::cout << "pointer " << p->kind() << '\n';
    std::cout << "reference " << ref.kind() << '\n';
    std::cout << "nonvirtual " << p->port() << '\n';
    std::cout << "qualified " << camera.Sensor::kind() << '\n';
    by_value(camera);
    by_reference(camera);
}
