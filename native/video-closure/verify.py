"""Compile/load a real GStreamer plugin and run software streaming contracts."""
import os,pathlib,subprocess,tempfile,json,hashlib,platform,shlex,re
R=pathlib.Path(__file__).resolve().parents[2];N=pathlib.Path(__file__).parent;P=R/'project/video-closure';(P/'dot').mkdir(exist_ok=True)
compiler=os.environ.get('CXX','c++');sdk=os.environ.get('FIELDWORK_GST_SDK')
if sdk:
 r=pathlib.Path(sdk);flags=['-I'+str(r/'usr/include/gstreamer-1.0'),'-I'+str(r/'usr/include/glib-2.0'),'-I'+str(r/'usr/lib/x86_64-linux-gnu/glib-2.0/include')]+['-l:lib'+x+'-1.0.so.0' for x in ['gstapp','gstvideo','gstbase','gstallocators','gstreamer']]+['-l:libgobject-2.0.so.0','-l:libglib-2.0.so.0'];inspect=str(r/'usr/bin/gst-inspect-1.0')
else:
 flags=shlex.split(subprocess.check_output(['pkg-config','--cflags','--libs','gstreamer-1.0','gstreamer-app-1.0','gstreamer-video-1.0','gstreamer-base-1.0','gstreamer-allocators-1.0'],text=True));inspect='gst-inspect-1.0'
with tempfile.TemporaryDirectory(prefix='fieldwork-gst-closure-') as td:
 td=pathlib.Path(td);plugin=td/'libgstfieldworkbias.so';exe=td/'stream_lab';logs=[]
 for source,extra,out in [('fieldwork_bias.cpp',['-shared','-fPIC'],plugin),('stream_lab.cpp',[],exe)]:
  cmd=[compiler,'-std=c++17','-O2','-Wall','-Wextra','-Werror','-pedantic',*extra,str(N/source),*flags,'-o',str(out)];build=subprocess.run(cmd,capture_output=True,text=True,timeout=30);logs.append(source+'\n'+build.stdout+build.stderr);build.check_returncode()
 (P/'native-build.txt').write_text('\n'.join(logs))
 env=dict(os.environ,GST_DEBUG_DUMP_DOT_DIR=str(P/'dot'))
 try:
  run=subprocess.run([str(exe),str(plugin)],capture_output=True,text=True,timeout=20,env=env)
 except subprocess.TimeoutExpired as e:
  (P/'native-stdout.txt').write_text((e.stdout or b'').decode() if isinstance(e.stdout,bytes) else (e.stdout or ''))
  (P/'native-stderr.txt').write_text((e.stderr or b'').decode() if isinstance(e.stderr,bytes) else (e.stderr or ''))
  raise
 (P/'native-stdout.txt').write_text(run.stdout);(P/'native-stderr.txt').write_text(run.stderr);run.check_returncode()
 if os.environ.get('FIELDWORK_GST_TRACE')=='1':
  traceenv=dict(os.environ,GST_TRACERS='latency;leaks',GST_DEBUG='GST_TRACER:7',GST_DEBUG_NO_COLOR='1',GST_DEBUG_FILE=str(P/'tracer.log'))
  launch=str(pathlib.Path(inspect).with_name('gst-launch-1.0')) if sdk else 'gst-launch-1.0'
  try:
   traced=subprocess.run([launch,'-q','videotestsrc','num-buffers=3','!','identity','!','fakesink','sync=false'],capture_output=True,text=True,timeout=15,env=traceenv)
   (P/'tracer-stderr.txt').write_text(traced.stderr)
   attempt={'attempted':True,'completed':traced.returncode==0,'exit':traced.returncode,'scope':'separate minimal synthetic pipeline; inspect trace before making any latency/leak claim'}
  except subprocess.TimeoutExpired:
   attempt={'attempted':True,'completed':False,'limit_seconds':15,'reason':'Timed out before minimal traced pipeline completed','scope':'latency and leaks enabled together; no leak-free or tracer-latency result claimed'}
  (P/'tracer-attempt.json').write_text(json.dumps(attempt,indent=2))
 inspected=subprocess.run([inspect,str(plugin)],capture_output=True,text=True,timeout=15);(P/'plugin-inspection.txt').write_text(inspected.stdout+inspected.stderr);inspected.check_returncode()
checks=[x[5:] for x in run.stdout.splitlines() if x.startswith('PASS ')];assert len(checks)==35
assert 'fieldworkbias' in inspected.stdout;checks.append('tool: gst-inspect reads compiled custom plugin')
dots=sorted((P/'dot').glob('*.dot'));assert len(dots)>=2 and all('digraph' in p.read_text() for p in dots);checks.append('tool: actual bridge and plugin DOT graphs')
attempt=json.loads((P/'tracer-attempt.json').read_text()) if (P/'tracer-attempt.json').exists() else {'attempted':False,'completed':False}
observations=[line[4:] for line in run.stdout.splitlines() if line.startswith('OBS ')]
record={'passed':len(checks),'checks':checks,'native_api_checks':35,'tool_checks':2,'native_exit':run.returncode,'observations':observations,'environment':{'compiler':subprocess.check_output([compiler,'--version'],text=True).splitlines()[0],'python':platform.python_version(),'platform':platform.platform()},'source_hashes':{p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in N.iterdir() if p.is_file() and p.suffix in ['.cpp','.hpp','.py','.md']},'tracer':attempt,'dot_files':[p.name for p in dots],'not_executed':['Completed latency/leak tracer run (instrumented attempt timed out)','Physical camera/GPU/hardware codecs/DMA-BUF import or vendor surfaces','OpenCV adapter build/execution','Real UDP network/RTSP session and uncontrolled network impairment','Hot-swapping arbitrary production branches under load','Broad browser/offline/release and long-run stress checks']}
(P/'native-results.json').write_text(json.dumps(record,indent=2));print(json.dumps({'passed':record['passed'],'native_api_checks':35,'tool_checks':2,'observations':observations,'tracer':record['tracer']},indent=2))
