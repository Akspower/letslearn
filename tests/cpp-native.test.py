from pathlib import Path
import subprocess,tempfile,json
root=Path(__file__).resolve().parents[1]
fixtures=json.loads((root/'project/cpp-fixtures.json').read_text())
results=[]
with tempfile.TemporaryDirectory() as d:
 out=Path(d)/'example'
 for standard in ('c++17','c++20'):
  for fixture in fixtures:
   c=subprocess.run(['g++','-std='+standard,'-Wall','-Wextra','-pedantic','-Werror',str(root/'examples'/fixture['file']),'-o',str(out)],capture_output=True,text=True)
   assert c.returncode==0,c.stderr
   run=subprocess.run([str(out)],capture_output=True,text=True,timeout=3)
   assert run.returncode==0 and run.stdout==fixture['output'],(fixture['id'],run.stdout)
   results.append({'case':fixture['id'],'standard':standard,'passed':True})
 for name,source in [
  ('wrong_override','struct B{virtual void f() const{}};struct D:B{void f() override{}};int main(){}'),
  ('abstract_object','struct B{virtual void f()=0;};int main(){B b;}'),
  ('missing_pure_destructor','struct B{virtual ~B()=0;};struct D:B{};int main(){D d;}')]:
  f=Path(d)/'bad.cpp';f.write_text(source)
  run=subprocess.run(['g++','-std=c++17',str(f),'-o',str(out)],capture_output=True,text=True)
  assert run.returncode!=0,name
  results.append({'case':name,'expected':'rejected','passed':True})
 # Linkage check: declaration in one TU, definition in another.
 a=Path(d)/'a.cpp';b=Path(d)/'b.cpp'
 a.write_text('#include <iostream>\nextern int frame_count;int main(){std::cout<<++frame_count;}')
 b.write_text('int frame_count=7;')
 subprocess.run(['g++','-std=c++17',str(a),str(b),'-o',str(out)],check=True,capture_output=True)
 assert subprocess.run([str(out)],capture_output=True,text=True).stdout=='8'
 results.append({'case':'external_linkage_two_translation_units','passed':True})
(root/'project/cpp-native-results.json').write_text(json.dumps({'passed':len(results),'results':results},indent=2))
print('PASS',len(results),'native C++ checks')
