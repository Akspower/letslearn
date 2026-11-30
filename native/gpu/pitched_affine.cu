// Native CUDA only. This file is not run by the browser workbench.
#include <cuda_runtime.h>
#include <cstddef>
#include <cstring>
#include <iostream>
#include <stdexcept>
#include <string>

void check(cudaError_t result, const char* call) {
    if (result != cudaSuccess)
        throw std::runtime_error(std::string(call) + ": " + cudaGetErrorString(result));
}
#define CUDA(call) check((call), #call)

struct Resources {
    unsigned char *host_in = nullptr, *host_out = nullptr;
    float *device_in = nullptr, *device_out = nullptr;
    cudaStream_t stream = nullptr;
    cudaEvent_t start = nullptr, done = nullptr;
    ~Resources() {
        // Retain host buffers until outstanding transfers have ended, including error paths.
        if (stream) cudaStreamSynchronize(stream);
        if (start) cudaEventDestroy(start);
        if (done) cudaEventDestroy(done);
        if (device_in) cudaFree(device_in);
        if (device_out) cudaFree(device_out);
        if (host_in) cudaFreeHost(host_in);
        if (host_out) cudaFreeHost(host_out);
        if (stream) cudaStreamDestroy(stream);
    }
};

__global__ void affine(const float* input, std::size_t input_pitch,
                       float* output, std::size_t output_pitch,
                       std::size_t width, std::size_t height) {
    const std::size_t x = std::size_t(blockIdx.x) * blockDim.x + threadIdx.x;
    const std::size_t y = std::size_t(blockIdx.y) * blockDim.y + threadIdx.y;
    if (x >= width || y >= height) return; // No later block barrier in this kernel.
    const auto* row_in = reinterpret_cast<const float*>(
        reinterpret_cast<const unsigned char*>(input) + y * input_pitch);
    auto* row_out = reinterpret_cast<float*>(
        reinterpret_cast<unsigned char*>(output) + y * output_pitch);
    row_out[x] = 2.0f * row_in[x] + 1.0f;
}

int main() {
    try {
        int count = 0;
        CUDA(cudaGetDeviceCount(&count));
        if (!count) { std::cerr << "No CUDA device available\n"; return 2; }
        CUDA(cudaSetDevice(0));
        cudaDeviceProp prop{};
        CUDA(cudaGetDeviceProperties(&prop, 0));
        std::cout << "device " << prop.name << " capability " << prop.major << '.' << prop.minor << '\n';
        constexpr std::size_t width = 37, height = 19, row_bytes = width * sizeof(float);
        const dim3 block(16, 8);
        if (prop.maxThreadsPerBlock < 128 || prop.maxThreadsDim[0] < 16 || prop.maxThreadsDim[1] < 8)
            throw std::runtime_error("Selected block exceeds device limits");
        const dim3 grid(unsigned(width / block.x + (width % block.x != 0)),
                        unsigned(height / block.y + (height % block.y != 0)));
        Resources r;
        std::size_t in_pitch = 0, out_pitch = 0;
        CUDA(cudaStreamCreateWithFlags(&r.stream, cudaStreamNonBlocking));
        CUDA(cudaMallocPitch(reinterpret_cast<void**>(&r.device_in), &in_pitch, row_bytes, height));
        CUDA(cudaMallocPitch(reinterpret_cast<void**>(&r.device_out), &out_pitch, row_bytes, height));
        CUDA(cudaMallocHost(reinterpret_cast<void**>(&r.host_in), row_bytes * height));
        CUDA(cudaMallocHost(reinterpret_cast<void**>(&r.host_out), out_pitch * height));
        for (std::size_t y = 0; y < height; ++y)
            for (std::size_t x = 0; x < width; ++x) {
                const float value = float(y * width + x);
                std::memcpy(r.host_in + y * row_bytes + x * sizeof(float), &value, sizeof(value));
            }
        CUDA(cudaEventCreate(&r.start));
        CUDA(cudaEventCreate(&r.done));
        CUDA(cudaMemcpy2DAsync(r.device_in, in_pitch, r.host_in, row_bytes,
                              row_bytes, height, cudaMemcpyHostToDevice, r.stream));
        // Initialize the complete allocated row, including padding, to a byte sentinel.
        CUDA(cudaMemset2DAsync(r.device_out, out_pitch, 0xCD, out_pitch, height, r.stream));
        CUDA(cudaEventRecord(r.start, r.stream));
        affine<<<grid, block, 0, r.stream>>>(r.device_in, in_pitch, r.device_out, out_pitch, width, height);
        CUDA(cudaGetLastError()); // Submission / launch errors.
        CUDA(cudaEventRecord(r.done, r.stream));
        CUDA(cudaMemcpy2DAsync(r.host_out, out_pitch, r.device_out, out_pitch,
                              out_pitch, height, cudaMemcpyDeviceToHost, r.stream));
        CUDA(cudaStreamSynchronize(r.stream)); // Includes execution and readback completion.
        std::size_t errors = 0, padding_errors = 0;
        for (std::size_t y = 0; y < height; ++y) {
            for (std::size_t x = 0; x < width; ++x) {
                float actual = 0;
                std::memcpy(&actual, r.host_out + y * out_pitch + x * sizeof(float), sizeof(actual));
                const float expected = 2.0f * float(y * width + x) + 1.0f;
                if (actual != expected) ++errors; // Small integer-valued floats are exact here.
            }
            for (std::size_t b = row_bytes; b < out_pitch; ++b)
                if (r.host_out[y * out_pitch + b] != 0xCD) ++padding_errors;
        }
        float kernel_ms = 0;
        CUDA(cudaEventElapsedTime(&kernel_ms, r.start, r.done));
        std::cout << "shape " << width << 'x' << height << " pitches(bytes) " << in_pitch << ' ' << out_pitch << '\n'
                  << "value errors " << errors << " padding errors " << padding_errors << '\n'
                  << "single-run kernel interval(ms) " << kernel_ms << " (not an end-to-end benchmark)\n";
        return (errors || padding_errors) ? 1 : 0;
    } catch (const std::exception& e) { std::cerr << e.what() << '\n'; return 2; }
}
