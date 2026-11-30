from pathlib import Path
import subprocess,tempfile,json,platform,statistics
p=Path(__file__).resolve().parent
with tempfile.TemporaryDirectory() as d:
 command=['c++','-std=c++17','-O2','-Wall','-Wextra','-Werror','-pedantic','-pthread',str(p/'workload.cpp'),'-o',d+'/workload'];subprocess.run(command,check=True,capture_output=True,text=True,timeout=60)
 data=json.loads(subprocess.check_output([d+'/workload'],text=True,timeout=30));assert data['heap_allocations']==100 and data['arena_upstream_allocations']==0 and data['resource_checksum']==20275200 and data['layout_checksum']==16384
 data.update(host=platform.platform(),compiler=subprocess.check_output(['c++','--version'],text=True).splitlines()[0],command=command,shared_median_ns=statistics.median(data['shared_ns']),local_median_ns=statistics.median(data['local_ns']),limitations='Includes thread startup/join. Compiler may collapse local loops. Not an isolated false-sharing measurement, layout timing, real-time guarantee or board result.')
 (p.parents[1]/'project/workload-evidence.json').write_text(json.dumps(data,indent=2));print('PASS counter totals, allocation counts and AoS/SoA checksums')
