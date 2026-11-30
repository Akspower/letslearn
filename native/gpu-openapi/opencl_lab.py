"""Actual OpenCL1.2-baseline work, selecting and recording an implementation.
A PoCL CPU run is actual OpenCL, not evidence of GPU performance.
"""
from pathlib import Path
import hashlib,time,json
import numpy as np
import pyopencl as cl
HERE=Path(__file__).resolve().parent

def experiment(output):
 platforms=cl.get_platforms()
 devices=[d for p in platforms for d in p.get_devices()]
 if not devices:raise RuntimeError('No OpenCL devices; install a supported ICD')
 # Deterministic first enumerated device; record it rather than claim a GPU.
 device=devices[0];ctx=cl.Context([device]);props=cl.command_queue_properties.PROFILING_ENABLE
 q=cl.CommandQueue(ctx,device,properties=props);q2=cl.CommandQueue(ctx,device,properties=props)
 info={'platform':device.platform.name,'device':device.name,'device_type':('CPU' if device.type==cl.device_type.CPU else 'GPU' if device.type==cl.device_type.GPU else str(device.type)),'device_version':device.version,'driver':device.driver_version,'opencl_c':device.opencl_c_version,'max_group':device.max_work_group_size,'local_memory':device.local_mem_size,'image_support':bool(device.image_support),'queue_properties':int(device.queue_properties),'pyopencl':cl.VERSION_TEXT}
 checks=[]
 def check(name,ok):
  if not ok:raise AssertionError(name)
  checks.append(name)
 bad=cl.Program(ctx,'__kernel void broken(__global float*x){ x[get_global_id(0)] = ; }')
 try:bad.build(options=['-cl-std=CL1.2']);raise AssertionError('bad kernel unexpectedly built')
 except cl.RuntimeError:
  diagnostic=bad.get_build_info(device,cl.program_build_info.LOG)
  check('actual invalid OpenCL source rejected with build log',bool(diagnostic.strip()))
 (output/'opencl-invalid-build.txt').write_text(diagnostic)
 source=(HERE/'kernels.cl').read_text();options=['-cl-std=CL1.2'];program=cl.Program(ctx,source).build(options=options)
 (output/'opencl-valid-build.txt').write_text(program.get_build_info(device,cl.program_build_info.LOG))
 n=1003;local=64;global_size=((n+local-1)//local*local,)
 kernels={name:cl.Kernel(program,name) for name in ['affine','stencil_simple','stencil_tiled','reduce64']}
 check('local64 supported by device and each kernel',device.max_work_group_size>=local and device.max_work_item_sizes[0]>=local and all(k.get_work_group_info(cl.kernel_work_group_info.WORK_GROUP_SIZE,device)>=local for k in kernels.values()))
 x=np.arange(n,dtype=np.float32)%17-8;expected=2*x+1;result=np.empty_like(x);mf=cl.mem_flags
 xb=cl.Buffer(ctx,mf.READ_ONLY,x.nbytes);yb=cl.Buffer(ctx,mf.READ_WRITE,x.nbytes)
 start_host=time.perf_counter_ns();write=cl.enqueue_copy(q,xb,x,is_blocking=False);q.flush()
 kernel=kernels['affine'](q2,global_size,(local,),xb,yb,np.uint32(n),wait_for=[write])
 read=cl.enqueue_copy(q2,result,yb,is_blocking=False,wait_for=[kernel]);read.wait();host_ns=time.perf_counter_ns()-start_host
 check('actual cross-queue uneven affine output',np.array_equal(result,expected))
 def times(e):
  e.wait();v={key:int(getattr(e.profile,key)) for key in ['queued','submit','start','end']}
  check('event ordered '+str(len(checks)),v['queued']<=v['submit']<=v['start']<=v['end']);return v
 timings={name:times(e) for name,e in [('write',write),('kernel',kernel),('read',read)]}
 check('cross-queue producer completes before dependent kernel',timings['kernel']['start']>=timings['write']['end'])
 check('read waits for kernel',timings['read']['start']>=timings['kernel']['end'])
 # Explicit map→host edit→unmap→kernel ownership transition.
 mapped_buffer=cl.Buffer(ctx,mf.READ_WRITE|mf.ALLOC_HOST_PTR,x.nbytes)
 mapped,map_event=cl.enqueue_map_buffer(q,mapped_buffer,cl.map_flags.WRITE,0,(n,),np.float32,is_blocking=False)
 map_event.wait();mapped[:]=x+3
 unmap=mapped.base.release(q);del mapped
 k=kernels['affine'](q,global_size,(local,),mapped_buffer,yb,np.uint32(n),wait_for=[unmap]);cl.enqueue_copy(q,result,yb,wait_for=[k]).wait()
 check('mapped edit/unmap dependency output',np.array_equal(result,2*(x+3)+1))
 copy_buffer=cl.Buffer(ctx,mf.READ_ONLY|mf.COPY_HOST_PTR,hostbuf=x)
 shadow=x.copy();x.fill(99)
 k=kernels['affine'](q,global_size,(local,),copy_buffer,yb,np.uint32(n));cl.enqueue_copy(q,result,yb,wait_for=[k]).wait()
 check('COPY_HOST_PTR retains initialization not later host mutation',np.array_equal(result,2*shadow+1));x=shadow
 reference=x.copy();reference[1:]+=x[:-1];reference[:-1]+=x[1:]
 stencil_times={}
 for name in ['stencil_simple','stencil_tiled']:
  args=[copy_buffer,yb,np.uint32(n)]+([cl.LocalMemory((local+2)*4)] if name=='stencil_tiled' else [])
  e=kernels[name](q,global_size,(local,),*args);cl.enqueue_copy(q,result,yb,wait_for=[e]).wait()
  check(name+' matches independent zero-border oracle',np.array_equal(result,reference));stencil_times[name]=times(e)
 partial=np.empty(global_size[0]//local,dtype=np.float32);pb=cl.Buffer(ctx,mf.WRITE_ONLY,partial.nbytes)
 e=kernels['reduce64'](q,global_size,(local,),copy_buffer,pb,np.uint32(n),cl.LocalMemory(local*4));cl.enqueue_copy(q,partial,pb,wait_for=[e]).wait()
 check('actual local reduction partial sum matches CPU',float(partial.astype(np.float64).sum())==float(x.astype(np.float64).sum()))
 binary=program.binaries[0];reload=cl.Program(ctx,[device],[binary]).build(options=options)
 e=cl.Kernel(reload,'affine')(q,global_size,(local,),copy_buffer,yb,np.uint32(n));cl.enqueue_copy(q,result,yb,wait_for=[e]).wait()
 check('same-device binary reload output',np.array_equal(result,expected))
 ooo=False
 if device.queue_properties & cl.command_queue_properties.OUT_OF_ORDER_EXEC_MODE_ENABLE:
  oq=cl.CommandQueue(ctx,device,properties=props|cl.command_queue_properties.OUT_OF_ORDER_EXEC_MODE_ENABLE)
  e=cl.Kernel(program,'affine')(oq,global_size,(local,),copy_buffer,yb,np.uint32(n));r=cl.enqueue_copy(oq,result,yb,is_blocking=False,wait_for=[e]);r.wait()
  check('supported out-of-order queue explicit edge output',np.array_equal(result,expected));oq.finish();ooo=True
 image_result='unsupported/not executed'
 if device.image_support:
  fmt=cl.ImageFormat(cl.channel_order.RGBA,cl.channel_type.UNSIGNED_INT8)
  supported=cl.get_supported_image_formats(ctx,mf.READ_ONLY,cl.mem_object_type.IMAGE2D)
  if any(f.channel_order==fmt.channel_order and f.channel_data_type==fmt.channel_data_type for f in supported):
   pixels=np.arange(3*5*4,dtype=np.uint8).reshape(3,5,4)
   image=cl.Image(ctx,mf.READ_ONLY|mf.COPY_HOST_PTR,fmt,shape=(5,3),hostbuf=pixels)
   out=np.empty((3,5,4),dtype=np.uint32);ob=cl.Buffer(ctx,mf.WRITE_ONLY,out.nbytes)
   ip=cl.Program(ctx,(HERE/'image.cl').read_text()).build(options=options)
   e=cl.Kernel(ip,'image_copy')(q,(8,4),(4,2),image,ob,np.uint32(5),np.uint32(3));cl.enqueue_copy(q,out,ob,wait_for=[e]).wait()
   check('supported image/sampler copies original channels',np.array_equal(out,pixels.astype(np.uint32)));image_result='executed RGBA unsigned integer nearest sampling'
 q.finish();q2.finish()
 return {'checks':checks,'device':info,'source_sha256':hashlib.sha256(source.encode()).hexdigest(),'build_options':options,'event_times_ns':timings,'host_pipeline_ns':host_ns,'stencil_event_times_ns':stencil_times,'binary_cache':{'bytes':len(binary),'sha256':hashlib.sha256(binary).hexdigest(),'same_environment_only':True},'out_of_order_executed':ooo,'image':image_result,'physical_zero_copy_measured':False,'performance_ranking_claimed':False}
