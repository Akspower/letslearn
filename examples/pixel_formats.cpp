#include <algorithm>
#include <array>
#include <cmath>
#include <cstddef>
#include <iostream>
#include <vector>

// Deliberately bounded, linear 8-bit NV12; not a tiled/DMA buffer API.
struct NV12View {
    const std::vector<unsigned char>& bytes;
    std::size_t width, height, y_pitch, uv_pitch, uv_base;
    bool valid() const {
        // Tiny educational bounds make the subsequent arithmetic bounded.
        if (!width || !height || width > 4096 || height > 4096 || width % 2 || height % 2)
            return false;
        if (y_pitch < width || uv_pitch < width || y_pitch > 8192 || uv_pitch > 8192)
            return false;
        if (uv_base < height * y_pitch || uv_base > bytes.size()) return false;
        return height / 2 * uv_pitch <= bytes.size() - uv_base;
    }
    bool sample(std::size_t x, std::size_t y, std::array<int,3>& out) const {
        if (!valid() || x >= width || y >= height) return false;
        const auto yi = y * y_pitch + x;
        const auto ci = uv_base + (y / 2) * uv_pitch + 2 * (x / 2);
        out = {bytes[yi], bytes[ci], bytes[ci+1]};
        return true;
    }
};
std::array<int,3> bt601_limited(int y, int u, int v) {
    const double yy = (y - 16) / 219.0, cb = (u - 128) / 224.0, cr = (v - 128) / 224.0;
    const double r = yy + 1.402 * cr, b = yy + 1.772 * cb;
    const double g = (yy - .299 * r - .114 * b) / .587;
    auto byte = [](double x) { return static_cast<int>(std::lround(std::clamp(x * 255, 0.0, 255.0))); };
    return {byte(r), byte(g), byte(b)};
}
int main() {
    constexpr std::size_t width=4, height=4, pitch=6, uv_base=pitch*height;
    std::vector<unsigned char> bytes(uv_base+pitch*(height/2), 238);
    for (std::size_t y=0; y<height; ++y)
        for (std::size_t x=0; x<width; ++x) bytes[y*pitch+x]=100;
    for (std::size_t y=0; y<height/2; ++y)
        for (std::size_t x=0; x<width; x+=2) {
            bytes[uv_base+y*pitch+x]=90; bytes[uv_base+y*pitch+x+1]=180;
        }
    NV12View frame{bytes,width,height,pitch,pitch,uv_base};
    std::array<int,3> a{},b{};
    if (!frame.sample(2,1,a) || !frame.sample(3,0,b)) return 1;
    const auto rgb=bt601_limited(a[0],a[1],a[2]);
    std::cout << "NV12 offsets " << 1*pitch+2 << ' ' << uv_base+2 << ' ' << uv_base+3 << '\n';
    std::cout << "YUV " << a[0] << ' ' << a[1] << ' ' << a[2] << '\n';
    std::cout << "RGB " << rgb[0] << ' ' << rgb[1] << ' ' << rgb[2] << '\n';
    std::cout << "shared chroma " << std::boolalpha << (a[1]==b[1] && a[2]==b[2]) << '\n';
    // UYVY pair = U,Y0,V,Y1. Both pixels share U/V; their luma differs.
    const std::array<int,4> uyvy{90,100,180,120};
    std::cout << "UYVY luma " << uyvy[1] << ' ' << uyvy[3] << '\n';
    auto invalid=frame; invalid.uv_base=bytes.size();
    std::cout << "bad plane rejected " << !invalid.valid() << '\n';
    std::cout << "bad coordinate rejected " << !frame.sample(4,0,a) << '\n';
    bool padding=true;
    for (std::size_t row=0; row<6; ++row) for(std::size_t i=4;i<pitch;++i) padding=padding && bytes[row*pitch+i]==238;
    std::cout << "padding unchanged " << padding << '\n';
    return frame.valid() && !invalid.valid() && padding ? 0 : 1;
}
