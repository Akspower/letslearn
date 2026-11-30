from pathlib import Path
import subprocess,tempfile,json
root=Path(__file__).resolve().parent
cases=[('advanced_contracts.cpp','c++20','SPSC: 500000 ordered transfers; full, empty and wrap checked\nstop-aware wait; paired-lock invariant 2000 -2000\npool: 100 results drained; exception and closed rejection checked\ncoroutine: sum 6; exhausted, exception, move and early destruction checked\n'),('expected.cpp','c++23','4 / negative dimension\n')]
cases.append(('spatial_index.cpp','c++17','KD tree: 600 oracle comparisons; tie and duplicate passed\n'))
results=[]
with tempfile.TemporaryDirectory() as d:
 for file,std,expected in cases:
  command=['c++','-std='+std,'-O1','-g','-Wall','-Wextra','-Werror','-pedantic','-pthread','-fsanitize=undefined','-fno-sanitize-recover=all',str(root/file),'-o',d+'/test']
  subprocess.run(command,check=True,capture_output=True,text=True,timeout=60)
  r=subprocess.run([d+'/test'],check=True,capture_output=True,text=True,timeout=30);assert r.stdout==expected
  results.append({'file':file,'standard':std,'passed':True,'stdout':r.stdout,'stderr':r.stderr,'command':command});print('PASS',file)
(root.parents[1]/'project/advanced-native-results.json').write_text(json.dumps(results,indent=2))
