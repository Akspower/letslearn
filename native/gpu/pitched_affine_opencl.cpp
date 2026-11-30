// Native OpenCL 1.2 host API + OpenCL C 1.2 kernel. No browser execution.
#define CL_TARGET_OPENCL_VERSION 120
#include <CL/cl.h>
#include <array>
#include <cstddef>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

void check(cl_int result, const char* call) {
    if (result != CL_SUCCESS) throw std::runtime_error(std::string(call) + ": OpenCL error " + std::to_string(result));
}
#define CL(call) check((call), #call)
struct Resources {
    cl_context context = nullptr;
    cl_command_queue queue = nullptr;
    cl_program program = nullptr;
    cl_kernel kernel = nullptr;
    cl_mem input = nullptr, output = nullptr;
    std::array<cl_event, 4> events{};
    // Owned here so nonblocking transfer sources survive cleanup on error paths.
    std::vector<cl_float> host_input, initial_output, host_output;
    ~Resources() {
        if (queue) clFinish(queue);
        for (auto e : events) if (e) clReleaseEvent(e);
        if (kernel) clReleaseKernel(kernel);
        if (program) clReleaseProgram(program);
        if (input) clReleaseMemObject(input);
        if (output) clReleaseMemObject(output);
        if (queue) clReleaseCommandQueue(queue);
        if (context) clReleaseContext(context);
    }
};
const char* source = R"CLC(
__kernel void affine(__global const float* input, __global float* output,
                     uint width, uint height, uint pitch_elements) {
    const size_t x = get_global_id(0) - get_global_offset(0);
    const size_t y = get_global_id(1) - get_global_offset(1);
    if (x >= width || y >= height) return;
    output[y * pitch_elements + x] = 2.0f * input[y * pitch_elements + x] + 1.0f;
}
)CLC";
int main() {
    try {
        cl_uint platform_count = 0;
        CL(clGetPlatformIDs(0, nullptr, &platform_count));
        if (!platform_count) throw std::runtime_error("No OpenCL platform available");
        std::vector<cl_platform_id> platforms(platform_count);
        CL(clGetPlatformIDs(platform_count, platforms.data(), nullptr));
        cl_device_id device = nullptr;
        cl_platform_id platform = nullptr;
        // Explicitly allow a CPU implementation; print the actual selected device.
        for (auto candidate : platforms) {
            cl_uint n = 0;
            const cl_int result = clGetDeviceIDs(candidate, CL_DEVICE_TYPE_ALL, 0, nullptr, &n);
            if (result == CL_DEVICE_NOT_FOUND) continue;
            CL(result);
            if (!n) continue;
            std::vector<cl_device_id> devices(n);
            CL(clGetDeviceIDs(candidate, CL_DEVICE_TYPE_ALL, n, devices.data(), nullptr));
            for (auto d : devices) {
                cl_bool available = CL_FALSE, compiler = CL_FALSE;
                CL(clGetDeviceInfo(d, CL_DEVICE_AVAILABLE, sizeof available, &available, nullptr));
                CL(clGetDeviceInfo(d, CL_DEVICE_COMPILER_AVAILABLE, sizeof compiler, &compiler, nullptr));
                if (available && compiler) { device = d; platform = candidate; break; }
            }
            if (device) break;
        }
        if (!device) throw std::runtime_error("No available device with a source compiler");
        std::size_t name_size = 0;
        CL(clGetDeviceInfo(device, CL_DEVICE_NAME, 0, nullptr, &name_size));
        std::vector<char> name(name_size);
        CL(clGetDeviceInfo(device, CL_DEVICE_NAME, name.size(), name.data(), nullptr));
        cl_device_type type = 0;
        CL(clGetDeviceInfo(device, CL_DEVICE_TYPE, sizeof type, &type, nullptr));
        std::cout << "device " << name.data() << " type bits " << type << '\n';
        Resources r;
        const cl_context_properties props[]{CL_CONTEXT_PLATFORM, reinterpret_cast<cl_context_properties>(platform), 0};
        cl_int result = CL_SUCCESS;
        r.context = clCreateContext(props, 1, &device, nullptr, nullptr, &result); CL(result);
        r.queue = clCreateCommandQueue(r.context, device, CL_QUEUE_PROFILING_ENABLE, &result); CL(result);
        r.program = clCreateProgramWithSource(r.context, 1, &source, nullptr, &result); CL(result);
        result = clBuildProgram(r.program, 1, &device, "-cl-std=CL1.2", nullptr, nullptr);
        if (result != CL_SUCCESS) {
            std::size_t bytes = 0;
            CL(clGetProgramBuildInfo(r.program, device, CL_PROGRAM_BUILD_LOG, 0, nullptr, &bytes));
            std::vector<char> log(bytes + 1, 0);
            CL(clGetProgramBuildInfo(r.program, device, CL_PROGRAM_BUILD_LOG, bytes, log.data(), nullptr));
            std::cerr << log.data() << '\n'; CL(result);
        }
        r.kernel = clCreateKernel(r.program, "affine", &result); CL(result);
        constexpr cl_uint width = 37, height = 19, pitch = 40;
        constexpr cl_float sentinel = -9999.0f;
        const std::size_t elements = std::size_t(pitch) * height, bytes = elements * sizeof(cl_float);
        r.host_input.assign(elements, sentinel); r.initial_output.assign(elements, sentinel);
        r.host_output.resize(elements);
        for (cl_uint y = 0; y < height; ++y)
            for (cl_uint x = 0; x < width; ++x) r.host_input[y * pitch + x] = cl_float(y * width + x);
        r.input = clCreateBuffer(r.context, CL_MEM_READ_ONLY, bytes, nullptr, &result); CL(result);
        r.output = clCreateBuffer(r.context, CL_MEM_WRITE_ONLY, bytes, nullptr, &result); CL(result);
        CL(clSetKernelArg(r.kernel, 0, sizeof r.input, &r.input));
        CL(clSetKernelArg(r.kernel, 1, sizeof r.output, &r.output));
        CL(clSetKernelArg(r.kernel, 2, sizeof width, &width));
        CL(clSetKernelArg(r.kernel, 3, sizeof height, &height));
        CL(clSetKernelArg(r.kernel, 4, sizeof pitch, &pitch));
        cl_uint dims = 0;
        CL(clGetDeviceInfo(device, CL_DEVICE_MAX_WORK_ITEM_DIMENSIONS, sizeof dims, &dims, nullptr));
        if (dims < 2) throw std::runtime_error("A 2D NDRange is unavailable");
        std::vector<std::size_t> per_dim(dims);
        CL(clGetDeviceInfo(device, CL_DEVICE_MAX_WORK_ITEM_SIZES, dims * sizeof(std::size_t), per_dim.data(), nullptr));
        std::size_t max_group = 0, kernel_group = 0;
        CL(clGetDeviceInfo(device, CL_DEVICE_MAX_WORK_GROUP_SIZE, sizeof max_group, &max_group, nullptr));
        CL(clGetKernelWorkGroupInfo(r.kernel, device, CL_KERNEL_WORK_GROUP_SIZE, sizeof kernel_group, &kernel_group, nullptr));
        std::array<std::size_t, 2> local{8, 4};
        if (per_dim[0] < 8 || per_dim[1] < 4 || max_group < 32 || kernel_group < 32) local = {1, 1};
        const auto round_up = [](std::size_t n, std::size_t k) { return (n / k + (n % k != 0)) * k; };
        const std::size_t global[]{round_up(width, local[0]), round_up(height, local[1])};
        const std::size_t offset[]{5, 3}; // Test nonzero origin; kernel subtracts it.
        CL(clEnqueueWriteBuffer(r.queue, r.input, CL_FALSE, 0, bytes, r.host_input.data(), 0, nullptr, &r.events[0]));
        CL(clEnqueueWriteBuffer(r.queue, r.output, CL_FALSE, 0, bytes, r.initial_output.data(), 0, nullptr, &r.events[1]));
        CL(clEnqueueNDRangeKernel(r.queue, r.kernel, 2, offset, global, local.data(), 2, r.events.data(), &r.events[2]));
        CL(clEnqueueReadBuffer(r.queue, r.output, CL_FALSE, 0, bytes, r.host_output.data(), 1, &r.events[2], &r.events[3]));
        CL(clFlush(r.queue));
        CL(clWaitForEvents(1, &r.events[3]));
        std::size_t errors = 0, padding_errors = 0;
        for (cl_uint y = 0; y < height; ++y) for (cl_uint x = 0; x < pitch; ++x) {
            const auto i = y * pitch + x;
            if (x < width) { if (r.host_output[i] != 2.0f * r.host_input[i] + 1.0f) ++errors; }
            else if (r.host_output[i] != sentinel) ++padding_errors;
        }
        cl_ulong start = 0, end = 0;
        CL(clGetEventProfilingInfo(r.events[2], CL_PROFILING_COMMAND_START, sizeof start, &start, nullptr));
        CL(clGetEventProfilingInfo(r.events[2], CL_PROFILING_COMMAND_END, sizeof end, &end, nullptr));
        std::cout << "shape " << width << 'x' << height << " pitch(elements) " << pitch
                  << " local " << local[0] << 'x' << local[1] << '\n'
                  << "value errors " << errors << " padding errors " << padding_errors << '\n'
                  << "single-run kernel interval(ns) " << end-start << " (not an end-to-end benchmark)\n";
        return (errors || padding_errors) ? 1 : 0;
    } catch (const std::exception& e) { std::cerr << e.what() << '\n'; return 2; }
}
