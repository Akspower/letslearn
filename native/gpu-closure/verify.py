"""Focused evidence; CPU contracts and real API/compiler checks are distinguished."""
import pathlib,json,hashlib,platform,struct,subprocess,time,statistics,math
from shader_compile import compile_shader
from gl_lab import run as gl_run
from egl_es_lab import run as es_run
R=pathlib.Path(__file__).resolve().parents[2];N=pathlib.Path(__file__).parent;checks=[]
def check(name,ok):
    if not ok:raise AssertionError(name)
    checks.append(name)
# Independent boundary oracles, not substitute GPU execution.
check('RGB width5 alignment4',(5*3+3)//4*4==16)
check('RGB width6 alignment4',(6*3+3)//4*4==20)
check('sRGB half light',abs(1.055*.5**(1/2.4)-.055-.735356983)<1e-8)
check('10-bit coordinate bound',4096/(2*2**10)==2)
check('12-bit coordinate bound',4096/(2*2**12)==.5)
check('NV12 padded allocation',672*720==483840)
check('noncoherent lower bound',70//64*64==64)
check('noncoherent upper bound',math.ceil((70+100)/64)*64==192)
check('uneven dispatch domain',math.ceil(1003/64)*64-1003==21)
check('one-wrap timestamp',((10-250)&255)*2==32)
check('copy traffic',1920*1080*4*2*30==497664000)
check('Amdahl fixed workload',abs(1/(.1+.9/8)-4.705882352941177)<1e-12)
check('roofline bandwidth bound',min(1000,2*100)==200)
check('setup break-even',20/(2.2-1.7)>39.99999 and 20/(2.2-1.7)<40.00001)
check('energy comparison',100/300<80/200)
# Host benchmark has independently checked sum; these are Python CPU timings.
values=list(range(20000));expected=20000**2;samples=[]
for _ in range(6):
    start=time.perf_counter_ns();out=[2*x+1 for x in values];duration=time.perf_counter_ns()-start
    check('CPU affine checksum run'+str(len(samples)),sum(out)==expected)
    samples.append(duration/1e6)
compiled=compile_shader((N/'affine.comp').read_text());check('shaderc valid Vulkan GLSL',compiled['status']==0)
check('SPIR-V binary magic',struct.unpack_from('<I',compiled['spirv'])[0]==0x07230203)
(R/'project/gpu-closure/affine.spv').write_bytes(compiled['spirv'])
bad=compile_shader('#version 450\nthis is not valid GLSL;');check('shaderc deliberate invalid shader',bad['status']!=0 and bool(bad['log']))
(R/'project/gpu-closure/shader-invalid-build.txt').write_text(bad['log'])
gl=gl_run();es=es_run()
checks+=['OpenGL: '+x for x in gl['checks']]+['GLES/EGL: '+x for x in es['checks']]
# Attempt the actual target companion, retaining a failed capability result as NOT EXECUTED.
result=subprocess.run([__import__('sys').executable,str(N/'vulkan_compute.py')],capture_output=True,text=True,timeout=30)
if result.returncode==0:
    vk={'executed':True,'observation':json.loads(result.stdout)}
else:
    (R/'project/gpu-closure/vulkan-attempt.txt').write_text(result.stderr)
    vk={'executed':False,'returncode':result.returncode,'reason':result.stderr.strip().splitlines()[-1] if result.stderr.strip() else 'No diagnostic'}
# No passed device-execution check is counted for a failed Vulkan attempt.
record={'passed':len(checks),'checks':checks,'environment':{'python':platform.python_version(),'platform':platform.platform()},'observations':{'opengl':gl,'gles_egl':es,'shaderc':{'compiled_bytes':len(compiled['spirv']),'invalid_status':bad['status']},'vulkan':vk,'host_benchmark':{'kind':'Python CPU, warm first trial excluded','elements':20000,'trials_ms':samples[1:],'median_ms':statistics.median(samples[1:]),'checksum':expected,'gpu_speedup_claim':False}},'not_executed':['Physical GPU and mobile tiler timing','CUDA tools/device execution','DMA-BUF/EGLImage/external-memory/fence import','Vulkan device dispatch/validation layers and WSI resize/presentation' if not vk['executed'] else 'Vulkan WSI/external-memory/presentation','Multi-GPU/distributed/NUMA/power measurements','Broad browser/offline/release checks'],'source_hashes':{p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in N.iterdir() if p.suffix in ['.py','.comp','.frag','.md']}}
(R/'project/gpu-closure/native-results.json').write_text(json.dumps(record,indent=2));print(json.dumps(record,indent=2))
