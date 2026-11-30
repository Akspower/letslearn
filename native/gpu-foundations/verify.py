from pathlib import Path
import hashlib,json,math,platform,shutil,struct,subprocess
import models as m
R=Path(__file__).resolve().parents[2];HERE=Path(__file__).resolve().parent;checks=[];observations={}
def check(name,ok):
    if not ok:raise AssertionError(name)
    checks.append(name)
check('residency minimum resource limits',m.residency(256,64,16384)==(4,32,.5))
check('register reduction alone does not remove shared limit',m.residency(256,32,16384)==(4,32,.5))
check('both reduced resources permit full model residency',m.residency(256,32,8192)==(8,64,1))
for shape,block in [((1003,),(256,)),((5,3),(4,2)),((5,3,2),(4,2,1)),((1,1),(8,8))]:
    grid,hits,launched=m.coverage(shape,block)
    check('uneven exactly-once coverage '+str(shape),len(hits)==math.prod(shape) and set(hits.values())=={1})
observations['indexing']={'shape':[5,3],'block':[4,2],'grid':[2,2],'launched':32,'active':15}
width,height,pitch=5,3,32;storage=bytearray([0xAA]*(height*pitch));packed=[]
for y in range(height):
 for x in range(width):struct.pack_into('f',storage,y*pitch+x*4,float(y*10+x));packed.append(float(y*10+x))
recovered=[struct.unpack_from('f',storage,y*pitch+x*4)[0] for y in range(height) for x in range(width)]
check('pitched active pixels roundtrip',recovered==packed)
check('row padding remains untouched',all(storage[y*pitch+width*4:(y+1)*pitch]==bytes([0xAA])*(pitch-width*4) for y in range(height)))
check('packed-copy interpretation rejected by oracle',[struct.unpack_from('f',storage,i*4)[0] for i in range(width*height)]!=packed)
observations['memory']={'active_bytes':60,'allocation_bytes':96,'last_active_extent':84,'coherency_tested':False}
check('aligned contiguous warp32-byte sector model',m.sectors(1)==4)
check('misaligned contiguous warp model',m.sectors(1,4)==5)
check('strided warp sector model',m.sectors(32)==32)
check('tile bank padding model',m.banks(32)==32 and m.banks(33)==1)
for size in [1,7,37,256]:
 values=list(range(1,size+1))
 check('reduction independent sum '+str(size),m.reduction(values)==sum(values))
 check('scan independent prefix '+str(size),m.scan(values)==[sum(values[:i+1]) for i in range(size)])
 check('stencil zero-border reference '+str(size),m.stencil(values)==[sum(values[max(0,i-1):min(size,i+2)]) for i in range(size)])
check('missing reduction combine caught',m.reduction(list(range(1,9)),True)==16 and m.reduction(list(range(1,9)),True)!=36)
check('in-place scan hazard caught',m.scan([1,2,3,4],True)!=[1,3,6,10])
rows=m.timeline(3,7,2);check('ideal three-engine makespan',rows[-1]['d'][1]==26)
check('every modeled frame dependency ordered',all(r['k'][0]>=r['h'][1] and r['d'][0]>=r['k'][1] for r in rows))
observations['timeline']={'kind':'ideal analytical, not GPU trace','rows':rows,'serial_ms':36}
check('roofline bandwidth-bound units',m.roofline(.25,200,10000)==50)
check('roofline compute ceiling',m.roofline(100,200,10000)==10000)
# Actual scalar-versus-NumPy computation is a correctness comparison, not cuBLAS.
import numpy as np
x=np.array([i%17-8 for i in range(1003)],dtype=np.float32);y=np.array([i%5 for i in range(1003)],dtype=np.float32)
reference=np.array([2*float(a)+float(b) for a,b in zip(x,y)],dtype=np.float32)
vectorized=2*x+y;check('host SAXPY scalar oracle equals NumPy',np.array_equal(reference,vectorized))
observations['saxpy']={'elements':1003,'max_abs':float(np.max(np.abs(reference-vectorized))),'backend':'CPU NumPy, not CUDA/cuBLAS','numpy':np.__version__}
observations['precision']={'half_large_plus_small':float(np.float16(np.float16(2048)+np.float16(1))),'float32_large_plus_small':float(np.float32(2048)+np.float32(1))}
check('FP16 rounding fixture distinguishes precision',observations['precision']['half_large_plus_small']==2048 and observations['precision']['float32_large_plus_small']==2049)
for fn,args in [(m.residency,(0,64,16384)),(m.coverage,((0,),(32,))),(m.timeline,(0,7,2)),(m.roofline,(float('nan'),200,10000))]:
 try:fn(*args);raise AssertionError('invalid accepted')
 except ValueError:check('invalid model inputs '+fn.__name__,True)
result={'passed':len(checks),'checks':checks,'observations':observations,'environment':{'python':platform.python_version(),'platform':platform.platform(),'nvcc':shutil.which('nvcc'),'nvidia_smi':shutil.which('nvidia-smi'),'nvidia_device_nodes':[str(p) for p in Path('/dev').glob('nvidia*')]},'source_hashes':{str(p.relative_to(HERE)):hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(HERE.rglob('*')) if p.is_file() and '__pycache__' not in p.parts},'not_executed':['CUDA source compilation/linking and CTest on device','CUDA kernels, pitched/pinned/device allocations, cuBLAS and graph runtime','Actual stream timeline, GPU event times and end-to-end target measurements','Mapped/managed memory, Tegra coherency and camera DMA-BUF interoperability','GPU Compute Sanitizer/profilers and deliberate GPU fault injection','Broad browser/offline/release checks deferred']}
(R/'project/gpu-foundations/native-results.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps({'passed':result['passed'],'environment':result['environment']}))
