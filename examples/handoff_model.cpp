// Deterministic dependency model, not GPU execution or measured timing.
#include <iostream>
struct Schedule { int upload_end, kernel_start, kernel_end, read_end; };
Schedule make_schedule(bool wait_for_upload) {
    const int upload_end = 3;
    const int kernel_start = wait_for_upload ? upload_end : 0;
    const int kernel_end = kernel_start + 4;
    return {upload_end, kernel_start, kernel_end, kernel_end + 2};
}
int main() {
    for (bool wait : {false, true}) {
        const auto s = make_schedule(wait);
        const bool ordered = s.kernel_start >= s.upload_end;
        std::cout << (wait ? "waited" : "missing") << " kernel " << s.kernel_start
                  << '-' << s.kernel_end << " result complete " << s.read_end
                  << " dependencies " << std::boolalpha << ordered << '\n';
    }
    const auto safe = make_schedule(true);
    for (int observed : {2, 3, 7, 9}) {
        std::cout << "at " << observed
                  << " host input reusable " << (observed >= safe.upload_end)
                  << " device input reusable " << (observed >= safe.kernel_end)
                  << " host output ready " << (observed >= safe.read_end) << '\n';
    }
}
