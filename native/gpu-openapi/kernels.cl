// OpenCL C1.2 baseline. Scalars passed with explicit uint/float host widths.
__kernel void affine(__global const float *x,__global float *y,uint n){
 size_t i=get_global_id(0);if(i<n)y[i]=2.0f*x[i]+1.0f;
}
__kernel void stencil_simple(__global const float*x,__global float*y,uint n){
 size_t i=get_global_id(0);if(i<n)y[i]=x[i]+(i?x[i-1]:0.f)+(i+1<n?x[i+1]:0.f);
}
__kernel void stencil_tiled(__global const float*x,__global float*y,uint n,__local float*tile){
 size_t i=get_global_id(0),t=get_local_id(0),b=get_local_size(0),start=get_group_id(0)*b;
 tile[t+1]=i<n?x[i]:0.f;
 if(t==0)tile[0]=start?x[start-1]:0.f;
 if(t==b-1)tile[b+1]=start+b<n?x[start+b]:0.f;
 barrier(CLK_LOCAL_MEM_FENCE);
 if(i<n)y[i]=tile[t]+tile[t+1]+tile[t+2];
}
// Local size must be64; host allocates64 floats of local memory.
__kernel void reduce64(__global const float*x,__global float*partial,uint n,__local float*tile){
 size_t i=get_global_id(0),t=get_local_id(0);tile[t]=i<n?x[i]:0.f;barrier(CLK_LOCAL_MEM_FENCE);
 for(uint stride=32;stride>0;stride/=2){if(t<stride)tile[t]+=tile[t+stride];barrier(CLK_LOCAL_MEM_FENCE);}
 if(t==0)partial[get_group_id(0)]=tile[0];
}
