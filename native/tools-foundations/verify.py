"""Focused real host experiments plus explicit synthetic bench models.
Requires GCC/binutils, CMake/Ninja, NumPy, OpenCV and FFmpeg (or imageio-ffmpeg).
Dependencies are installed by the operator; this runner never installs them.
"""
from pathlib import Path
import ast
import cProfile
import hashlib
import io
import json
import os
import platform
import pstats
import shutil
import statistics
import subprocess
import tarfile
import tempfile
from models import energy, uart_wave, decode_uart, preflight, rms_per_point, affected, controller, age

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / 'project/tools-foundations'
checks, commands, observations = [], [], {}


def check(name, value):
    if not value:
        raise AssertionError(name)
    checks.append(name)


def rejects(name, fn):
    try:
        fn()
    except ValueError:
        checks.append(name)
    else:
        raise AssertionError(name)


def run(args, *, cwd=None, env=None, allowed=(0,), input=None):
    result = subprocess.run([str(x) for x in args], cwd=cwd, env=env,
                            input=input, capture_output=True, timeout=60)
    record = {'command': [str(x) for x in args], 'returncode': result.returncode,
              'stdout': result.stdout.decode(errors='replace'), 'stderr': result.stderr.decode(errors='replace')}
    commands.append(record)
    if result.returncode not in allowed:
        raise RuntimeError(json.dumps(record, indent=2))
    return result


check('left-constant power integral uses unequal intervals', abs(energy([(0,5,1),(.1,4,2),(.3,5,1)])-2.1)<1e-12)
rejects('reject nonmonotonic measurement time', lambda: energy([(1,5,1),(.5,5,1)]))
rejects('reject nonfinite electrical value', lambda: energy([(0,float('nan'),1)]))
for byte in (0,1,0x55,0x80,0xa5,0xff):
    check('UART byte '+hex(byte), decode_uart(uart_wave(byte)) == byte)
check('UART exhaustive 256-byte ideal roundtrip', all(decode_uart(uart_wave(b)) == b for b in range(256)))
rejects('UART bad stop rejected', lambda: decode_uart(uart_wave(0xa5,bad_stop=True)))
rejects('UART missing start rejected', lambda: decode_uart([1]*100))
rejects('UART truncated capture rejected', lambda: decode_uart(uart_wave(0xa5)[:100]))
rejects('UART nonbinary sample rejected', lambda: decode_uart([1,0,2]))
check('recovery preflight requires all four facts', preflight(True,True,True,True))
for i in range(4):
    flags=[True]*4;flags[i]=False
    check('preflight missing field '+str(i), not preflight(*flags))
check('RMS convention is per 2D point', abs(rms_per_point([(.3,.4),(0,1)])-(.625**.5))<1e-12)
rejects('empty residual set rejected', lambda: rms_per_point([]))
check('transitive build dependencies', affected('A',{'A':['B','C'],'B':['E']}) == ['A','B','C','E'])
check('dependency cycle terminates', affected('A',{'A':['B'],'B':['A']}) == ['A','B'])
check('unrelated target stays local', affected('D',{'A':['B','C']}) == ['D'])
check('controller clamps both directions', [controller(v) for v in (-3,.25,4)] == [-1,.5,1])
rejects('controller rejects missing numeric input', lambda: controller(float('nan')))
check('timestamp ledger includes queue and transport', age(100,140,145,160) == {'queue':40,'compute':5,'transport':15,'total':60})
rejects('clock ordering rejected', lambda: age(100,90,110,120))

cmake = os.environ.get('FIELDWORK_CMAKE') or shutil.which('cmake')
ninja = os.environ.get('FIELDWORK_NINJA') or shutil.which('ninja')
if not cmake or not ninja:
    raise RuntimeError('Install CMake/Ninja or set FIELDWORK_CMAKE and FIELDWORK_NINJA; no build evidence can be claimed without them')
cmake=Path(cmake).resolve()
ctest=cmake.with_name('ctest')
cpack=cmake.with_name('cpack')
tool_versions = {'cmake': run([cmake,'--version']).stdout.decode().splitlines()[0],
                 'ninja': run([ninja,'--version']).stdout.decode().strip(),
                 'g++': run(['g++','--version']).stdout.decode().splitlines()[0]}
with tempfile.TemporaryDirectory(prefix='fieldwork-tools-') as td:
    temp=Path(td);build=temp/'build';prefix=temp/'install';source=HERE/'build-lab'
    run([cmake,'-S',source,'-B',build,'-G','Ninja',f'-DCMAKE_MAKE_PROGRAM={ninja}',
         '-DCMAKE_BUILD_TYPE=Debug','-DCMAKE_EXPORT_COMPILE_COMMANDS=ON'])
    run([cmake,'--build',build,'--parallel','2'])
    test=run([ctest,'--test-dir',build,'--output-on-failure'])
    check('real CTest reports all three cases passed', '100% tests passed' in test.stdout.decode() and '0 tests failed out of 3' in test.stdout.decode())
    run([cmake,'--install',build,'--prefix',prefix])
    check('installed CLI executes expected result', run([prefix/'bin/frame_budget','12']).stdout == b'required=21 allocation=24\n')
    for arg in ('8','0','-1','12junk'):
        check('CLI rejects '+arg, run([prefix/'bin/frame_budget',arg],allowed=(2,)).returncode==2)
    run([cpack,'--config',build/'CPackConfig.cmake','-B',temp/'package'])
    archives=list((temp/'package').glob('*.tar.gz'))
    check('CPack produces one TGZ artifact', len(archives)==1)
    with tarfile.open(archives[0]) as archive:
        names=archive.getnames()
        check('package contains executable and public header', any(n.endswith('/bin/frame_budget') for n in names) and any(n.endswith('/include/metrics.hpp') for n in names))
    consumer=temp/'consumer';consumer.mkdir()
    (consumer/'CMakeLists.txt').write_text('cmake_minimum_required(VERSION 3.20)\nproject(Consumer LANGUAGES CXX)\nfind_package(FieldworkMetrics 1 CONFIG REQUIRED)\nadd_executable(consumer main.cpp)\ntarget_link_libraries(consumer PRIVATE Fieldwork::metrics)\n')
    (consumer/'main.cpp').write_text('#include <metrics.hpp>\nint main(){auto e=fieldwork::rgb_extent(3,2,12);return (!e||e->required!=21);}\n')
    run([cmake,'-S',consumer,'-B',temp/'consumer-build','-G','Ninja',f'-DCMAKE_MAKE_PROGRAM={ninja}',f'-DCMAKE_PREFIX_PATH={prefix}'])
    run([cmake,'--build',temp/'consumer-build','--parallel','2'])
    check('installed exported target works in a separate consumer', run([temp/'consumer-build/consumer']).returncode==0)
    cross=run([cmake,'-S',source,'-B',temp/'cross','-DCMAKE_TOOLCHAIN_FILE='+str(source/'cmake/aarch64-example.cmake')],allowed=(1,))
    check('cross template rejects an unspecified SDK', 'Set FIELDWORK_SDK' in cross.stderr.decode())
    observations['build']={'ctest':test.stdout.decode(),'package_entries':names,'separate_consumer':'executed','cross':'missing SDK rejected, not cross-built'}

    binary=temp/'symbol-probe'
    run(['g++','-std=c++17','-g','-O0','-fno-pie','-no-pie',HERE/'symbol_probe.cpp','-o',binary])
    check('symbol probe executes', run([binary]).stdout==b'22\n')
    elf=run(['readelf','-h',binary]).stdout.decode()
    check('actual host binary is ELF', 'ELF64' in elf)
    symbols=run(['nm','-n',binary]).stdout.decode()
    address=next(line.split()[0] for line in symbols.splitlines() if line.endswith(' fieldwork_marker'))
    location=run(['addr2line','-f','-e',binary,address]).stdout.decode()
    check('symbol address resolves to its real source', 'fieldwork_marker' in location and 'symbol_probe.cpp:' in location and '??' not in location)
    disassembly=run(['objdump','-d','--disassemble=fieldwork_marker',binary]).stdout.decode()
    check('objdump locates the chosen function', '<fieldwork_marker>:' in disassembly)
    observations['elf']={'header':elf,'address':address,'source':location,'disassembly':disassembly}
    bad=temp/'bad-bounds'
    run(['g++','-std=c++17','-g','-O1','-fno-omit-frame-pointer','-fno-pie','-no-pie','-fsanitize=address',HERE/'bad_bounds.cpp','-o',bad])
    env=dict(os.environ,ASAN_OPTIONS='detect_leaks=0:halt_on_error=1')
    failure=run([bad,'4'],env=env,allowed=(1,))
    check('ASan diagnoses deliberate heap one-past-end access', 'heap-buffer-overflow' in failure.stderr.decode())
    check('ASan permits valid last index in same specimen', run([bad,'3'],env=env).stdout==b'40\n')
    observations['asan']={'diagnostic':failure.stderr.decode(),'invalid_exit':failure.returncode,'leak_check':'disabled, not claimed'}
    # Static analysis is run on the fixed implementation, not mislabeled as cppcheck.
    analysis=run(['g++','-std=c++17','-fanalyzer','-Wall','-Wextra','-I'+str(source/'include'),'-c',source/'src/metrics.cpp','-o',temp/'metrics.o'])
    observations['static_analysis']={'tool':'GCC -fanalyzer','stderr':analysis.stderr.decode(),'returncode':analysis.returncode}
    check('fixed accessor and extent compile under GCC analyzer', analysis.returncode==0)

    profile=temp/'profile-workload'
    run(['g++','-std=c++17','-O2','-g',HERE/'profile_workload.cpp','-o',profile])
    output=run([profile]).stdout.decode()
    rows=[tuple(float(v) for v in line.split(',')) for line in output.splitlines()]
    check('five actual equivalent-workload timings recorded', len(rows)==5 and all(a>0 and b>0 for a,b,_ in rows))
    check('all profiling repetitions have the same checksum', len({c for _,_,c in rows})==1)
    observations['profile']={'csv':output,'naive_median_ms':statistics.median(r[0] for r in rows),'sliding_median_ms':statistics.median(r[1] for r in rows),'scope':'actual host wall timings, no perf/GPU counter capture; scheduling/order can affect results'}
    def analyze_signals():
        return [decode_uart(uart_wave(i)) for i in range(256)]
    profiler=cProfile.Profile();profiler.enable();decoded=analyze_signals();profiler.disable()
    report=io.StringIO();pstats.Stats(profiler,stream=report).sort_stats('cumulative').print_stats(12)
    check('actual cProfile workload retains UART oracle', decoded==list(range(256)))
    observations['cprofile']=report.getvalue()

    import numpy as np
    import cv2
    ffmpeg=os.environ.get('FIELDWORK_FFMPEG') or shutil.which('ffmpeg')
    if not ffmpeg:
        import imageio_ffmpeg
        ffmpeg=imageio_ffmpeg.get_ffmpeg_exe()
    tool_versions.update(numpy=np.__version__,opencv=cv2.__version__,ffmpeg=run([ffmpeg,'-version']).stdout.decode().splitlines()[0])
    # Original RGB data: 8 frames, 8x6 pixels. Each channel differs deliberately.
    frames=np.empty((8,6,8,3),dtype=np.uint8)
    yy,xx=np.indices((6,8))
    for i in range(8):
        frames[i,:,:,0]=(xx*17+i)%256;frames[i,:,:,1]=(yy*23+i*3)%256;frames[i,:,:,2]=(xx+yy+i*7)%256
    bgr=cv2.cvtColor(frames[0],cv2.COLOR_RGB2BGR)
    check('OpenCV BGR conversion reverses red/blue explicitly', np.array_equal(bgr[:,:,0],frames[0,:,:,2]) and np.array_equal(bgr[:,:,2],frames[0,:,:,0]))
    check('OpenCV roundtrip preserves fixture pixels', np.array_equal(cv2.cvtColor(bgr,cv2.COLOR_BGR2RGB),frames[0]))
    raw=temp/'input.rgb';raw.write_bytes(frames.tobytes());video=temp/'fixture.mkv'
    run([ffmpeg,'-hide_banner','-loglevel','error','-f','rawvideo','-pixel_format','rgb24','-video_size','8x6','-framerate','10','-i',raw,'-frames:v','8','-c:v','ffv1','-pix_fmt','bgr0',video])
    decoded_path=temp/'decoded.rgb'
    run([ffmpeg,'-hide_banner','-loglevel','error','-i',video,'-f','rawvideo','-pix_fmt','rgb24',decoded_path])
    check('FFmpeg FFV1 encode/decode is byte-identical for original RGB fixture', decoded_path.read_bytes()==raw.read_bytes())
    metadata=run([ffmpeg,'-hide_banner','-i',video,'-vf','showinfo','-f','null','-']).stderr.decode()
    check('real decoded-frame timestamps are present', 'pts_time:0.7' in metadata and 's:8x6' in metadata)
    ffprobe=shutil.which('ffprobe')
    probe=None
    if ffprobe:
        probe=json.loads(run([ffprobe,'-v','error','-select_streams','v:0','-count_frames','-show_entries','stream=codec_name,width,height,nb_read_frames','-of','json',video]).stdout)
        stream=probe['streams'][0]
        check('ffprobe independently identifies FFV1 dimensions and decoded frame count', stream['codec_name']=='ffv1' and stream['width']==8 and stream['height']==6 and int(stream['nb_read_frames'])==8)
        tool_versions['ffprobe']=run([ffprobe,'-version']).stdout.decode().splitlines()[0]
    observations['video']={'frames':8,'shape':[6,8,3],'codec':'FFV1','container':'Matroska','rgb_sha256':hashlib.sha256(raw.read_bytes()).hexdigest(),'roundtrip':'byte-identical','ffmpeg_showinfo':metadata,'camera_capture':False,'ffprobe_executed':bool(ffprobe),'ffprobe':probe}

for p in HERE.rglob('*.py'):
    ast.parse(p.read_text());checks.append('Python syntax '+str(p.relative_to(HERE)))
source_hashes={str(p.relative_to(HERE)):hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(HERE.rglob('*')) if p.is_file() and '__pycache__' not in p.parts}
result=dict(passed=len(checks),checks=checks,source_hashes=source_hashes,environment={'machine':platform.machine(),'python':platform.python_version(),'tools':tool_versions},observations=observations,
    not_executed=['physical DMM/power/scope/logic/camera/DAQ/robot measurements','JTAG/SWD/OpenOCD, firmware flash or recovery','AArch64 cross-build or board execution','GDB/LLDB/core-file debug, cppcheck/clang-tidy or Valgrind','perf/ftrace/LTTng/eBPF capture','CUDA/Nsight/RenderDoc/Vulkan validation execution','V4L2 device/compliance and GStreamer runtime/tracers']+([] if observations['video']['ffprobe_executed'] else ['ffprobe']),
    commands=commands)
(OUT/'native-results.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps({'passed':len(checks),'versions':tool_versions,'profile':observations['profile'],'video':{k:v for k,v in observations['video'].items() if k!='ffmpeg_showinfo'}},indent=2))
