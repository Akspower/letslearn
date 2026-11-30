const sampler_t nearest_edge=CLK_NORMALIZED_COORDS_FALSE|CLK_ADDRESS_CLAMP_TO_EDGE|CLK_FILTER_NEAREST;
__kernel void image_copy(read_only image2d_t src,__global uint4*out,uint width,uint height){
 int2 p=(int2)(get_global_id(0),get_global_id(1));
 if(p.x<(int)width&&p.y<(int)height)out[p.y*width+p.x]=read_imageui(src,nearest_edge,p);
}
