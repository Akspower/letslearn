#include <array>
#include <cstddef>
#include <iostream>
#include <vector>
#if __cplusplus >= 202002L
#include <span>
#endif

template<std::size_t N>
void show_extent(const int (&)[N]) {
    std::cout << "array extent " << N << '\n';
}
// int values[] in a parameter is adjusted to int*. Carry a count explicitly.
int sum(const int* values, std::size_t count) {
    int result = 0;
    for (std::size_t i = 0; i < count; ++i) result += values[i];
    return result;
}
int main() {
    int samples[]{10, 20, 30};
    int* pointer = samples;             // array-to-pointer conversion
    int& alias = samples[0];            // alias; no second int
    alias = 11;                        // changes samples[0]
    pointer = &samples[1];              // reseats the pointer, not the alias
    std::cout << "alias " << alias << " pointer " << *pointer << '\n';
    const int* read_only = samples;     // can reseat; cannot write through it
    int* const fixed = samples;        // cannot reseat; can write through it
    fixed[2] = 31;
    const int* const fixed_read = samples;
    std::cout << "const views " << *read_only << ' ' << *fixed_read << '\n';
    show_extent(samples);              // reference preserves array extent
    std::cout << "sum " << sum(samples, 3) << '\n';
    std::cout << "distance " << (samples + 3) - samples << '\n';
    // samples+3 is one-past. Never dereference it.
#if __cplusplus >= 202002L
    std::span<const int> view(samples);
    const auto tail = view.subspan(1);  // existing objects, no copy
    std::cout << "span tail " << tail.size() << ' ' << tail[0] << '\n';
#else
    std::cout << "span needs C++20\n";
#endif

    // Small, fixed dimensions keep size arithmetic bounded in this example.
    constexpr std::size_t width = 5, height = 3, channels = 3;
    constexpr std::size_t padding = 3, row_bytes = width * channels;
    constexpr std::size_t pitch = row_bytes + padding;
    std::vector<unsigned char> pixels(height * pitch, 238); // sentinel padding
    for (std::size_t y = 0; y < height; ++y)
        for (std::size_t x = 0; x < width; ++x)
            for (std::size_t c = 0; c < channels; ++c)
                pixels[y * pitch + x * channels + c] =
                    static_cast<unsigned char>(y * 50 + x * 5 + c);
    constexpr std::size_t x = 2, y = 1, channel = 1;
    static_assert(x < width && y < height && channel < channels);
    const std::size_t correct = y * pitch + x * channels + channel;
    const std::size_t wrong = (y * width + x) * channels + channel;
    std::cout << "pitch " << pitch << " allocation " << pixels.size() << '\n';
    std::cout << "correct byte " << correct << " value " << +pixels[correct] << '\n';
    std::cout << "packed byte " << wrong << " value " << +pixels[wrong] << '\n';
    bool padding_ok = true;
    for (std::size_t row = 0; row < height; ++row)
        for (std::size_t i = row_bytes; i < pitch; ++i)
            padding_ok = padding_ok && pixels[row * pitch + i] == 238;
    std::cout << "padding intact " << std::boolalpha << padding_ok << '\n';
    return padding_ok && pixels[correct] == 61 ? 0 : 1;
}
