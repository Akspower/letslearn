// Original CUDA12-compatible teaching companion. Requires actual CUDA toolkit/device.
#include "kernels.cuh"
#include <cublas_v2.h>
#include <algorithm>
#include <chrono>
#include <cmath>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>
static void ck(cudaError_t e){if(e!=cudaSuccess)throw std::runtime_error(cudaGetErrorString(e));}
static void bk(cublasStatus_t e){if(e!=CUBLAS_STATUS_SUCCESS)throw std::runtime_error("cuBLAS status "+std::to_string(int(e)));}
struct Device {float* p=nullptr;explicit Device(std::size_t bytes){ck(cudaMalloc(reinterpret_cast<void**>(&p),bytes));}~Device(){if(p)cudaFree(p);}Device(const Device&)=delete;};
struct Host {float* p=nullptr;explicit Host(std::size_t bytes){ck(cudaMallocHost(reinterpret_cast<void**>(&p),bytes));}~Host(){if(p)cudaFreeHost(p);}Host(const Host&)=delete;};
struct Stream {cudaStream_t s{};Stream(){ck(cudaStreamCreateWithFlags(&s,cudaStreamNonBlocking));}~Stream(){if(s)cudaStreamDestroy(s);}Stream(const Stream&)=delete;};
struct Event {cudaEvent_t e{};Event(){ck(cudaEventCreate(&e));}~Event(){if(e)cudaEventDestroy(e);}Event(const Event&)=delete;};
struct Blas {cublasHandle_t h{};Blas(){bk(cublasCreate(&h));}~Blas(){if(h)cublasDestroy(h);}Blas(const Blas&)=delete;};
struct Pitched {float* p=nullptr;std::size_t pitch=0;Pitched(int w,int h){ck(cudaMallocPitch(reinterpret_cast<void**>(&p),&pitch,std::size_t(w)*sizeof(float),h));}~Pitched(){if(p)cudaFree(p);}Pitched(const Pitched&)=delete;};
struct Graph {cudaGraph_t g{};cudaGraphExec_t exec{};~Graph(){if(exec)cudaGraphExecDestroy(exec);if(g)cudaGraphDestroy(g);}};
void expect(float actual,float expected){if(!std::isfinite(actual)||std::abs(actual-expected)>1e-5f+1e-5f*std::abs(expected))throw std::runtime_error("output mismatch");}
double median(std::vector<double> v){std::sort(v.begin(),v.end());return v[v.size()/2];}
int main(){try{
    int count=0;ck(cudaGetDeviceCount(&count));if(count<1)throw std::runtime_error("No CUDA device");
    ck(cudaSetDevice(0));cudaDeviceProp props{};ck(cudaGetDeviceProperties(&props,0));int runtime=0,driver=0;ck(cudaRuntimeGetVersion(&runtime));ck(cudaDriverGetVersion(&driver));
    std::cout<<"device="<<props.name<<" compute="<<props.major<<'.'<<props.minor<<" SMs="<<props.multiProcessorCount<<" warp="<<props.warpSize<<" runtime="<<runtime<<" driver="<<driver<<'\n';
    std::cout<<"max_threads_SM="<<props.maxThreadsPerMultiProcessor<<" registers_SM="<<props.regsPerMultiprocessor<<" shared_SM="<<props.sharedMemPerMultiprocessor<<" async_engines="<<props.asyncEngineCount<<" integrated="<<props.integrated<<'\n';
    constexpr int n=1003;constexpr std::size_t bytes=n*sizeof(float);float alpha=2.f;
    Host hx(bytes),hy(bytes),hout(bytes);for(int i=0;i<n;i++){hx.p[i]=float(i%17)-8.f;hy.p[i]=float(i%5);}
    Device x(bytes),y(bytes);Stream stream,consumer;Event start,stop,produced;Blas blas;bk(cublasSetStream(blas.h,stream.s));
    ck(cudaMemcpyAsync(x.p,hx.p,bytes,cudaMemcpyHostToDevice,stream.s));ck(cudaMemcpyAsync(y.p,hy.p,bytes,cudaMemcpyHostToDevice,stream.s));
    saxpy_kernel<<<(n+255)/256,256,0,stream.s>>>(x.p,y.p,alpha,n);ck(cudaGetLastError());
    // An explicit cross-stream producer→consumer dependency before D2H.
    ck(cudaEventRecord(produced.e,stream.s));ck(cudaStreamWaitEvent(consumer.s,produced.e,0));
    ck(cudaMemcpyAsync(hout.p,y.p,bytes,cudaMemcpyDeviceToHost,consumer.s));ck(cudaStreamSynchronize(consumer.s));
    for(int i=0;i<n;i++)expect(hout.p[i],alpha*hx.p[i]+hy.p[i]);
    std::cout<<"uneven_saxpy_and_event_dependency=pass\n";
    Pitched image(5,3);image_kernel<<<dim3(2,2),dim3(4,2),0,stream.s>>>(image.p,image.pitch,5,3);ck(cudaGetLastError());
    ck(cudaMemcpy2DAsync(hout.p,5*sizeof(float),image.p,image.pitch,5*sizeof(float),3,cudaMemcpyDeviceToHost,stream.s));ck(cudaStreamSynchronize(stream.s));
    for(int j=0;j<3;j++)for(int i=0;i<5;i++)expect(hout.p[j*5+i],float(10*j+i));
    std::cout<<"pitched_image=pass pitch_bytes="<<image.pitch<<'\n';
    volume_kernel<<<dim3(2,2,2),dim3(4,2,1),0,stream.s>>>(y.p,5,3,2);ck(cudaGetLastError());
    ck(cudaMemcpyAsync(hout.p,y.p,30*sizeof(float),cudaMemcpyDeviceToHost,stream.s));ck(cudaStreamSynchronize(stream.s));
    for(int z=0;z<2;z++)for(int j=0;j<3;j++)for(int i=0;i<5;i++)expect(hout.p[(z*3+j)*5+i],float(100*z+10*j+i));
    std::cout<<"uneven_volume=pass\n";
    constexpr int small=37;for(int i=0;i<small;i++)hx.p[i]=float(i+1);
    ck(cudaMemcpyAsync(x.p,hx.p,small*sizeof(float),cudaMemcpyHostToDevice,stream.s));
    reduce_block<<<1,256,0,stream.s>>>(x.p,y.p,small);ck(cudaGetLastError());ck(cudaMemcpyAsync(hout.p,y.p,sizeof(float),cudaMemcpyDeviceToHost,stream.s));ck(cudaStreamSynchronize(stream.s));expect(hout.p[0],small*(small+1)/2.f);
    scan_block<<<1,256,0,stream.s>>>(x.p,y.p,small);ck(cudaGetLastError());ck(cudaMemcpyAsync(hout.p,y.p,small*sizeof(float),cudaMemcpyDeviceToHost,stream.s));ck(cudaStreamSynchronize(stream.s));
    for(int i=0;i<small;i++)expect(hout.p[i],(i+1)*(i+2)/2.f);
    stencil_kernel<<<1,256,0,stream.s>>>(x.p,y.p,small);ck(cudaGetLastError());ck(cudaMemcpyAsync(hout.p,y.p,small*sizeof(float),cudaMemcpyDeviceToHost,stream.s));ck(cudaStreamSynchronize(stream.s));
    for(int i=0;i<small;i++)expect(hout.p[i],hx.p[i]+(i?hx.p[i-1]:0.f)+(i+1<small?hx.p[i+1]:0.f));
    std::cout<<"reduction_scan_stencil=pass\n";
    // Restore identical SAXPY inputs. Reset y before each trial, outside timing.
    for(int i=0;i<n;i++)hx.p[i]=float(i%17)-8.f;
    ck(cudaMemcpyAsync(x.p,hx.p,bytes,cudaMemcpyHostToDevice,stream.s));
    for(int library=0;library<2;library++){
        std::vector<double> deviceTimes,hostTimes;
        for(int trial=-3;trial<11;trial++){
            ck(cudaMemcpyAsync(y.p,hy.p,bytes,cudaMemcpyHostToDevice,stream.s));ck(cudaStreamSynchronize(stream.s));
            const auto h0=std::chrono::steady_clock::now();ck(cudaEventRecord(start.e,stream.s));
            if(library)bk(cublasSaxpy(blas.h,n,&alpha,x.p,1,y.p,1));else {saxpy_kernel<<<(n+255)/256,256,0,stream.s>>>(x.p,y.p,alpha,n);ck(cudaGetLastError());}
            ck(cudaEventRecord(stop.e,stream.s));ck(cudaEventSynchronize(stop.e));const auto h1=std::chrono::steady_clock::now();
            float ms=0;ck(cudaEventElapsedTime(&ms,start.e,stop.e));
            ck(cudaMemcpyAsync(hout.p,y.p,bytes,cudaMemcpyDeviceToHost,stream.s));ck(cudaStreamSynchronize(stream.s));
            for(int i=0;i<n;i++)expect(hout.p[i],alpha*hx.p[i]+hy.p[i]);
            if(trial>=0){deviceTimes.push_back(ms);hostTimes.push_back(std::chrono::duration<double,std::milli>(h1-h0).count());}
        }
        std::cout<<(library?"cublas":"custom")<<" median_device_ms="<<median(deviceTimes)<<" median_host_completion_ms="<<median(hostTimes)<<" warmups=3 trials=11 transfers_excluded=1\n";
    }
    // Capture only the kernel; pointers remain valid throughout graph use.
    Graph graph;ck(cudaStreamBeginCapture(stream.s,cudaStreamCaptureModeGlobal));
    saxpy_kernel<<<(n+255)/256,256,0,stream.s>>>(x.p,y.p,alpha,n);ck(cudaGetLastError());ck(cudaStreamEndCapture(stream.s,&graph.g));
    ck(cudaGraphInstantiate(&graph.exec,graph.g,nullptr,nullptr,0));
    std::vector<double> graphDevice,graphHost;
    for(int replay=-3;replay<11;replay++){
        ck(cudaMemcpyAsync(y.p,hy.p,bytes,cudaMemcpyHostToDevice,stream.s));ck(cudaStreamSynchronize(stream.s));
        auto h0=std::chrono::steady_clock::now();ck(cudaEventRecord(start.e,stream.s));ck(cudaGraphLaunch(graph.exec,stream.s));ck(cudaEventRecord(stop.e,stream.s));ck(cudaEventSynchronize(stop.e));auto h1=std::chrono::steady_clock::now();
        float ms=0;ck(cudaEventElapsedTime(&ms,start.e,stop.e));
        ck(cudaMemcpyAsync(hout.p,y.p,bytes,cudaMemcpyDeviceToHost,stream.s));ck(cudaStreamSynchronize(stream.s));for(int i=0;i<n;i++)expect(hout.p[i],alpha*hx.p[i]+hy.p[i]);
        if(replay>=0){graphDevice.push_back(ms);graphHost.push_back(std::chrono::duration<double,std::milli>(h1-h0).count());}
    }
    std::cout<<"graph_replay=pass median_device_ms="<<median(graphDevice)<<" median_host_completion_ms="<<median(graphHost)<<" construction_excluded=1\n";
    std::cout<<"saxpy_payload_H2D_bytes="<<2*bytes<<" D2H_bytes="<<bytes<<" modeled_device_bytes="<<3*bytes<<" flops="<<2*n<<'\n';
    ck(cudaStreamSynchronize(stream.s));ck(cudaStreamSynchronize(consumer.s));return 0;
}catch(const std::exception& e){std::cerr<<e.what()<<'\n';return 1;}}
