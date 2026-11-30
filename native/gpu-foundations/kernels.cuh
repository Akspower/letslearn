#pragma once
#include <cuda_runtime.h>
// All kernels below use explicit bounds. Block-specific contracts are stated.
__global__ void saxpy_kernel(const float* x,float* y,float a,std::size_t n){
    for(std::size_t i=std::size_t(blockIdx.x)*blockDim.x+threadIdx.x;i<n;i+=std::size_t(blockDim.x)*gridDim.x)y[i]=a*x[i]+y[i];
}
__global__ void image_kernel(float* image,std::size_t pitch,int width,int height){
    int x=int(blockIdx.x*blockDim.x+threadIdx.x),y=int(blockIdx.y*blockDim.y+threadIdx.y);
    if(x<width&&y<height){auto row=reinterpret_cast<float*>(reinterpret_cast<char*>(image)+std::size_t(y)*pitch);row[x]=float(10*y+x);}
}
__global__ void volume_kernel(float* out,int width,int height,int depth){
    int x=int(blockIdx.x*blockDim.x+threadIdx.x),y=int(blockIdx.y*blockDim.y+threadIdx.y),z=int(blockIdx.z*blockDim.z+threadIdx.z);
    if(x<width&&y<height&&z<depth)out[(std::size_t(z)*height+y)*width+x]=float(100*z+10*y+x);
}
// Exactly one block of256 threads; n <=256. Every thread reaches each barrier.
__global__ void reduce_block(const float* input,float* output,int n){
    __shared__ float tile[256];unsigned t=threadIdx.x;
    tile[t]=t<unsigned(n)?input[t]:0.f;__syncthreads();
    for(unsigned stride=128;stride>0;stride/=2){if(t<stride)tile[t]+=tile[t+stride];__syncthreads();}
    if(t==0)*output=tile[0];
}
// Inclusive scan; exactly256 threads, n<=256; double buffering avoids read/write races.
__global__ void scan_block(const float* input,float* output,int n){
    __shared__ float tile[2][256];unsigned t=threadIdx.x;int read=0;
    tile[0][t]=t<unsigned(n)?input[t]:0.f;__syncthreads();
    for(unsigned offset=1;offset<256;offset*=2){
        int write=1-read;tile[write][t]=tile[read][t]+(t>=offset?tile[read][t-offset]:0.f);
        __syncthreads();read=write;
    }
    if(t<unsigned(n))output[t]=tile[read][t];
}
__global__ void stencil_kernel(const float* input,float* output,int n){
    int i=int(blockIdx.x*blockDim.x+threadIdx.x);
    if(i<n)output[i]=input[i]+(i>0?input[i-1]:0.f)+(i+1<n?input[i+1]:0.f);
}
