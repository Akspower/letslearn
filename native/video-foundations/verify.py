"""Build actual C++ GStreamer contracts and retain observed outputs/identities."""
import os,pathlib,subprocess,tempfile,json,hashlib,platform,shlex
R=pathlib.Path(__file__).resolve().parents[2];N=pathlib.Path(__file__).parent;P=R/'project/video-foundations'
compiler=os.environ.get('CXX','c++');sdk=os.environ.get('FIELDWORK_GST_SDK')
if sdk:
    root=pathlib.Path(sdk);flags=['-I'+str(root/'usr/include/gstreamer-1.0'),'-I'+str(root/'usr/include/glib-2.0'),'-I'+str(root/'usr/lib/x86_64-linux-gnu/glib-2.0/include'),'-l:libgstapp-1.0.so.0','-l:libgstreamer-1.0.so.0','-l:libgobject-2.0.so.0','-l:libglib-2.0.so.0']
else:flags=shlex.split(subprocess.check_output(['pkg-config','--cflags','--libs','gstreamer-1.0','gstreamer-app-1.0'],text=True))
with tempfile.TemporaryDirectory(prefix='fieldwork-gst-') as td:
    exe=pathlib.Path(td)/'contracts';cmd=[compiler,'-std=c++17','-O2','-Wall','-Wextra','-Werror','-pedantic',str(N/'contract_lab.cpp'),*flags,'-o',str(exe)]
    build=subprocess.run(cmd,capture_output=True,text=True,timeout=30);(P/'native-build.txt').write_text(build.stdout+build.stderr);build.check_returncode()
    run=subprocess.run([str(exe)],capture_output=True,text=True,timeout=20);(P/'native-stdout.txt').write_text(run.stdout);(P/'native-stderr.txt').write_text(run.stderr);run.check_returncode()
checks=[line[5:] for line in run.stdout.splitlines() if line.startswith('PASS ')]
assert len(checks)==55 and 'DONE native GStreamer contracts' in run.stdout
observations=[]
for line in run.stdout.splitlines():
    if line.startswith('OBS '):observations.append(line[4:])
    elif observations and not line.startswith(('PASS ','DONE ')) and line.strip():observations[-1]+=' '+line.strip()
media=subprocess.run(['ffprobe','-v','error','-count_frames','-select_streams','v:0','-show_entries','stream=codec_name,width,height,avg_frame_rate,nb_read_frames:format=duration','-of','json',str(P/'synthetic-ball.webm')],capture_output=True,text=True,timeout=15);media.check_returncode();probe=json.loads(media.stdout);stream=probe['streams'][0]
assert (stream['codec_name'],stream['width'],stream['height'])==('vp8',160,96);checks.append('media: actual VP8 160x96')
assert stream['avg_frame_rate']=='15/1' and abs(float(probe['format']['duration'])-2)<.01;checks.append('media: 15fps and two-second duration')
assert int(stream['nb_read_frames'])==30;checks.append('media: thirty decoded frames')
(P/'media-probe.json').write_text(json.dumps(probe,indent=2))
record={'passed':len(checks),'checks':checks,'native_api_checks':55,'media_checks':3,'observations':observations,'environment':{'compiler':subprocess.check_output([compiler,'--version'],text=True).splitlines()[0],'python':platform.python_version(),'platform':platform.platform(),'sdk_route':'isolated Debian headers with installed runtime libraries' if sdk else 'installed pkg-config SDK'},'compiler_flags':['-std=c++17','-O2','-Wall','-Wextra','-Werror','-pedantic'],'native_exit':run.returncode,'stderr_empty':not run.stderr.strip(),'media':probe,'media_sha256':hashlib.sha256((P/'synthetic-ball.webm').read_bytes()).hexdigest(),'not_executed':['Physical camera and capture/display latency','DMA-BUF/vendor allocator/GPU completion or hardware codec paths','Exhaustive leak/sanitizer and long-run stress testing','Broad browser/mobile/offline/release checks'],'source_hashes':{p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in N.iterdir() if p.is_file() and p.suffix in ['.cpp','.py','.md']}}
(P/'native-results.json').write_text(json.dumps(record,indent=2));print(json.dumps({'passed':record['passed'],'native_api_checks':55,'media_checks':3,'observations':observations,'stderr_empty':record['stderr_empty']},indent=2))
