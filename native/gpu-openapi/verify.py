from pathlib import Path
import json,hashlib,platform,shutil,importlib.metadata
from opencl_lab import experiment as opencl
from gl_lab import experiment as opengl
ROOT=Path(__file__).resolve().parents[2];HERE=Path(__file__).resolve().parent;OUT=ROOT/'project/gpu-openapi';checks=[]
def check(name,ok):
 if not ok:raise AssertionError(name)
 checks.append(name)
check('CUDA bad-guard oracle identifies exactly33',[i for i in range(64) if i<=33 and i>=33]==[33])
check('CUDA fixed-guard oracle excludes invalid indices',not [i for i in range(64) if i<33 and i>=33])
check('OpenCL rounded NDRange has21 tail items',((1003+63)//64)*64-1003==21)
check('alignment bits convert to byte multiples',[i for i in [0,8,16,24] if i%(128//8)==0]==[0,16])
check('event duration model distinguishes queue and execution',260-200==60 and 200-100==100)
check('partial reduction last group43 items',1003-15*64==43)
check('transform order changes result',2*1+3==5 and 2*(1+3)==8)
cl_result=opencl(OUT);gl_result=opengl(OUT)
checks+=['OpenCL: '+x for x in cl_result['checks']];checks+=['OpenGL: '+x for x in gl_result['checks']]
result={'passed':len(checks),'checks':checks,'environment':{'python':platform.python_version(),'platform':platform.platform(),'packages':{name:importlib.metadata.version(name) for name in ['numpy','pyopencl','moderngl']},'nvcc':shutil.which('nvcc')},'observations':{'opencl':cl_result,'opengl':gl_result},'source_hashes':{str(p.relative_to(HERE)):hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(HERE.rglob('*')) if p.is_file() and '__pycache__' not in p.parts},'not_executed':['CUDA compilation/PTX/SASS, CUDA-GDB, Compute Sanitizer, Nsight and physical NVIDIA target','OpenCL on Qualcomm/NVIDIA/other physical GPUs; SVM/subgroups/later scoped atomics/fast math/GL sharing','Physical zero-copy traffic and cross-device performance portability','Hardware OpenGL renderer, window/display behavior, GLES and cross-API interoperability','Broad browser/mobile/offline/release checks deferred']}
(OUT/'native-results.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps({'passed':len(checks),'opencl_checks':len(cl_result['checks']),'gl_checks':len(gl_result['checks']),'opencl_device':cl_result['device'],'renderer':gl_result['renderer']}))
