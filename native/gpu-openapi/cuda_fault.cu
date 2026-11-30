// Target-only fault specimen. Run only on an authorized CUDA test device.
#include <cuda_runtime.h>
#include <cstdio>
#include <cstdlib>
static void ck(cudaError_t e){if(e!=cudaSuccess){std::fprintf(stderr,"%s\n",cudaGetErrorString(e));std::exit(1);}}
__global__ void fill(float* p,int n,bool bad){int i=int(blockIdx.x*blockDim.x+threadIdx.x);if(bad?i<=n:i<n)p[i]=float(i);}
int main(int argc,char**){constexpr int n=33;float* p=nullptr;ck(cudaMalloc(reinterpret_cast<void**>(&p),n*sizeof(float)));
 fill<<<1,64>>>(p,n,argc>1);ck(cudaGetLastError());ck(cudaDeviceSynchronize());float host[n];ck(cudaMemcpy(host,p,sizeof(host),cudaMemcpyDeviceToHost));
 for(int i=0;i<n;i++)if(host[i]!=float(i))return 2;ck(cudaFree(p));std::puts("checked33 values; sanitizer required to diagnose the bad path");}
