from pathlib import Path
import subprocess,tempfile,json
root=Path(__file__).resolve().parents[1]
fixtures=json.loads((root/'project/gpu-fixtures.json').read_text())
results=[]
with tempfile.TemporaryDirectory() as d:
 out=Path(d)/'program'
 for f in fixtures:
  c=subprocess.run(['g++','-std='+f['standard'],'-Wall','-Wextra','-pedantic','-Werror',str(root/'examples'/f['file']),'-o',str(out)],capture_output=True,text=True)
  assert c.returncode==0,c.stderr
  r=subprocess.run([str(out)],capture_output=True,text=True,timeout=3)
  assert r.returncode==0 and r.stdout==f['output'],(f['id'],r.stdout,r.stderr)
  results.append({'case':f['id'],'standard':f['standard'],'passed':True})
 for name,source in [
  ('const_pointee_write','int main(){int n=1;const int* p=&n;*p=2;}'),
  ('const_pointer_reseat','int main(){int a=1,b=2;int* const p=&a;p=&b;}'),
  ('matrix_is_not_int_double_pointer','int main(){int a[2][3]{};int** p=a;(void)p;}'),
  ('span_requires_cpp20','#include <span>\nint main(){int a[2]{};std::span<int> s(a);}')]:
  p=Path(d)/'invalid.cpp';p.write_text(source)
  c=subprocess.run(['g++','-std=c++17',str(p),'-o',str(out)],capture_output=True,text=True)
  assert c.returncode!=0,name
  results.append({'case':name,'expected':'compile rejection','passed':True})
 # Change the launch into a 3D volume and require complete, unique coverage.
 p=Path(d)/'volume.cpp'
 p.write_text((root/'examples/gpu_index_model.cpp').read_text().replace('depth = 1','depth = 3').replace('bz = 1','bz = 2'))
 subprocess.run(['g++','-std=c++20','-Wall','-Wextra','-pedantic','-Werror',str(p),'-o',str(out)],check=True,capture_output=True)
 r=subprocess.run([str(out)],capture_output=True,text=True,timeout=3)
 assert r.returncode==0 and r.stdout=='groups 4 3 2\nactive 273 padded 303\ncovered once true\n',r.stdout
 results.append({'case':'3D volume tail','passed':True})
(root/'project/gpu-native-results.json').write_text(json.dumps({'passed':len(results),'environment':'native CPU C++, not CUDA/OpenCL device execution','results':results},indent=2))
print('PASS',len(results),'native CPU checks; no GPU run claimed')
