from pathlib import Path
import subprocess,tempfile,json,shutil
root=Path(__file__).resolve().parent
results={'compiler':subprocess.check_output(['c++','--version'],text=True).splitlines()[0]}
with tempfile.TemporaryDirectory() as d:
 def run(args):return subprocess.run(args,check=True,capture_output=True,text=True).stdout
 run(['gcc','-std=c11','-c',str(root/'client.c'),'-o',d+'/client.o'])
 run(['c++','-std=c++17','-fPIC','-c',str(root/'score.cpp'),'-o',d+'/score.o'])
 results['symbols']=run(['nm','-g',d+'/score.o'])
 run(['ar','rcs',d+'/libscore.a',d+'/score.o']);run(['c++',d+'/client.o',d+'/libscore.a','-o',d+'/static']);run([d+'/static'])
 run(['c++','-shared',d+'/score.o','-o',d+'/libscore.so'])
 run(['c++',d+'/client.o','-L'+d,'-lscore','-Wl,-rpath,'+d,'-o',d+'/shared']);run([d+'/shared'])
 results['elf_header']=run(['readelf','-h',d+'/shared']);results['static_and_shared_passed']=True
 results['cmake_available']=bool(shutil.which('cmake'))
 if results['cmake_available']:
  results['cmake_version']=run(['cmake','--version']).splitlines()[0]
  results['cmake_runs']=[]
  for mode in ['Debug','Release']:
   build=d+'/'+mode; prefix=d+'/install-'+mode; relocated=d+'/moved-'+mode
   logs=[]
   for command in [['cmake','-S',str(root),'-B',build,'-DCMAKE_BUILD_TYPE='+mode,'-DCMAKE_INSTALL_PREFIX='+prefix],['cmake','--build',build],['ctest','--test-dir',build,'--output-on-failure'],['cmake','--install',build]]:
    logs.append({'command':command,'stdout':run(command)})
   shutil.move(prefix,relocated);shutil.rmtree(build)
   consumer=d+'/consumer-'+mode
   for command in [['cmake','-S',str(root/'consumer'),'-B',consumer,'-DCMAKE_BUILD_TYPE='+mode,'-DCMAKE_PREFIX_PATH='+relocated],['cmake','--build',consumer],['ctest','--test-dir',consumer,'--output-on-failure']]:
    logs.append({'command':command,'stdout':run(command)})
   results['cmake_runs'].append({'mode':mode,'relocated_consumer_passed':True,'logs':logs})
  results['cmake_test_passed']=True
(root.parents[1]/'project/toolchain-gap-results.json').write_text(json.dumps(results,indent=2))
print('C client linked and ran with C++ static/shared libraries; symbol and ELF evidence captured. CMake available:',results['cmake_available'])
