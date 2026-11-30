// Optional target specimen. Requires a supported CUDA compiler, GPU and runtime.
// Pass any argument to enable the deliberate one-past-end write.
#include <cuda_runtime.h>
#include <cstdio>
__global__ void fill(int* out,int n,bool defective) {
  const int i=blockIdx.x*blockDim.x+threadIdx.x;
  if(defective ? i<=n : i<n)out[i]=i;
}
int main(int argc,char**) {
  int* out=nullptr;constexpr int n=255;
  cudaError_t result=cudaMalloc(&out,n*sizeof(int));
  if(result!=cudaSuccess){std::fprintf(stderr,"%s\n",cudaGetErrorString(result));return 1;}
  fill<<<1,256>>>(out,n,argc>1);
  result=cudaGetLastError();
  if(result==cudaSuccess)result=cudaDeviceSynchronize();
  const auto cleanup=cudaFree(out);
  if(result==cudaSuccess)result=cleanup;
  if(result!=cudaSuccess){std::fprintf(stderr,"%s\n",cudaGetErrorString(result));return 1;}
  return 0;
}
