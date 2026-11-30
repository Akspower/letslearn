"""Bounded host checks; expected defect exits are evidence, never successful application runs."""
import pathlib, subprocess, tempfile, json, hashlib, os, shlex, shutil
R=pathlib.Path(__file__).resolve().parents[2];N=R/'native/testing-foundations';O=R/'project/testing-foundations';O.mkdir(parents=True,exist_ok=True)
records=[];checks=[];limits=[]
def run(args,expect=0,env=None,cwd=None):
    try:
        p=subprocess.run(list(map(str,args)),capture_output=True,text=True,timeout=25,env=env,cwd=cwd)
        record={'command':list(map(str,args)),'exit':p.returncode,'stdout':p.stdout,'stderr':p.stderr}
    except subprocess.TimeoutExpired as e:record={'command':list(map(str,args)),'exit':None,'stdout':str(e.stdout or ''),'stderr':str(e.stderr or ''),'timeout':25}
    if env is not None:record['diagnostic_environment']={k:env[k] for k in ['ASAN_OPTIONS'] if k in env}
    records.append(record)
    if expect is not None and record['exit']!=expect:raise RuntimeError(json.dumps(record))
    return record
def check(name,ok):
    if not ok:raise AssertionError(name)
    checks.append(name)
try:
 with tempfile.TemporaryDirectory(prefix='fieldwork-vfy-') as td:
    td=pathlib.Path(td)
    flags=['g++','-std=c++17','-O0','-g','-Wall','-Wextra','-Werror','-pedantic']
    run(flags+[N/'contract_tests.cpp','-o',td/'contracts']);r=run([td/'contracts']);checks.extend(x[5:] for x in r['stdout'].splitlines() if x.startswith('PASS '))
    sdk=pathlib.Path(os.environ.get('FIELDWORK_GST_SDK','/tmp/fieldwork-gst-sdk'))
    if shutil.which('pkg-config') and subprocess.run(['pkg-config','--exists','gstreamer-app-1.0','gstreamer-video-1.0']).returncode==0:
        gst=shlex.split(subprocess.check_output(['pkg-config','--cflags','--libs','gstreamer-app-1.0','gstreamer-video-1.0'],text=True))
    else:gst=['-I'+str(sdk/'usr/include/gstreamer-1.0'),'-I'+str(sdk/'usr/include/glib-2.0'),'-I'+str(sdk/'usr/lib/x86_64-linux-gnu/glib-2.0/include'),'-l:libgstapp-1.0.so.0','-l:libgstvideo-1.0.so.0','-l:libgstreamer-1.0.so.0','-l:libgobject-2.0.so.0','-l:libglib-2.0.so.0']
    run(flags+[N/'gst_adapter_test.cpp',*gst,'-o',td/'gst']);r=run([td/'gst']);checks.extend(x[5:] for x in r['stdout'].splitlines() if x.startswith('PASS '))
    r=run(flags+['-Wconversion','-c',N/'warning.cpp','-o',td/'warning.o'],None);check('compiler warning policy rejects lossy conversion',r['exit']!=0 and 'conversion' in r['stderr'])
    r=run(['gcc','-O0','-fanalyzer','-c',N/'analyzer.c','-o',td/'analyzer.o']);check('GCC C analyzer diagnoses use after free','use-after-free' in r['stderr'])
    for case,flag,signature in [(1,'address','heap-use-after-free'),(2,'undefined','signed integer overflow'),(3,'leak','detected memory leaks'),(4,'thread','data race')]:
        exe=td/f'defect{case}';run(['g++','-std=c++17','-O0','-g','-pthread',f'-DCASE={case}',f'-fsanitize={flag}','-fno-omit-frame-pointer','-fno-sanitize-recover=all',N/'defects.cpp','-o',exe])
        r=run([exe],None)
        if r['exit'] not in (0,None) and signature in r['stderr']:checks.append(f'{flag} diagnostic observed: {signature}')
        else:limits.append({'tool':flag,'reason':'expected diagnostic not observed; runtime output retained','exit':r['exit'],'stderr':r['stderr'][:2000]})
    run(['g++','-std=c++17','-O0','-g','-pthread','-fsanitize=address,undefined','-fno-sanitize-recover=all',N/'defects.cpp','-o',td/'fixed']);r=run([td/'fixed'],None)
    if r['exit']==0 and r['stdout']=='7 2147483648 20000\n':checks.append('corrected ownership wide arithmetic atomic counter under ASan UBSan')
    else:limits.append({'tool':'corrected ASan UBSan','reason':'runtime did not complete cleanly','exit':r['exit'],'stderr':r['stderr'][:2000]})
    env=dict(os.environ,ASAN_OPTIONS='detect_leaks=0');r=run([td/'fixed'],None,env=env)
    check('corrected ASan UBSan with leak detection explicitly disabled',r['exit']==0 and r['stdout']=='7 2147483648 20000\n')
    # Actual gcov output, mutation weak-survival and strong-kill are separate checks.
    run(flags+['--coverage','-fcondition-coverage',N/'coverage.cpp','-o',td/'coverage']);run([td/'coverage','strong']);r=run(['gcov','-b','-c','-g',td/'coverage.gcno'],cwd=td)
    (O/'gcov-summary.txt').write_text(r['stdout']+r['stderr']);(O/'coverage.cpp.gcov').write_text((td/'coverage.cpp.gcov').read_text())
    check('gcov branch and condition report generated','Branches executed:' in r['stdout'] and 'Condition outcomes covered:' in r['stdout'])
    run(flags+['-DMUTANT=1',N/'coverage.cpp','-o',td/'mutant']);run([td/'mutant']);checks.append('boundary mutant survives weak suite');r=run([td/'mutant','strong'],None);check('boundary mutant killed by age100 requirement',r['exit']==3)
    run(flags+['-fsanitize=undefined','-fno-sanitize-recover=all',N/'fuzz.cpp','-o',td/'fuzz']);r=run([td/'fuzz']);checks.extend(x[5:] for x in r['stdout'].splitlines() if x.startswith('PASS '))
 result={'passed':len(checks),'checks':checks,'limitations':limits,'compiler':subprocess.check_output(['g++','--version'],text=True).splitlines()[0],'source_hashes':{p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in N.iterdir() if p.suffix in ['.cpp','.hpp','.c','.py']},'scope':'Host C++/GStreamer software input, GCC diagnostics, bounded sanitizer attempts, gcov, one manual mutant and seeded random fuzzing; no board/camera/certification claim'}
 (O/'native-results.json').write_text(json.dumps(result,indent=2));print(json.dumps(result,indent=2))
finally:(O/'native-commands.json').write_text(json.dumps(records,indent=2))
