from pathlib import Path
import json,subprocess,tempfile
r=Path(__file__).resolve().parents[1]
fixtures=json.loads((r/'project/move-fixtures.json').read_text())
rejects=json.loads((r/'project/move-rejections.json').read_text())
results=[]
with tempfile.TemporaryDirectory() as folder:
 p=Path(folder)/'case.cpp';out=Path(folder)/'case'
 def run(source,expected,standard='c++17',flags=(),label='case',allow_sequence_warning=False):
  p.write_text(source)
  options=['-Wall','-Wextra','-pedantic','-Werror']
  # GCC keeps this conservative warning for some expressions whose sequencing was defined in C++17.
  if allow_sequence_warning:options.append('-Wno-error=sequence-point')
  c=subprocess.run(['g++','-std='+standard,*options,*flags,str(p),'-o',str(out)],capture_output=True,text=True)
  assert c.returncode==0,(label,c.stderr)
  actual=subprocess.run([str(out)],capture_output=True,text=True,timeout=3)
  allowed=expected if isinstance(expected,list) else [expected]
  assert actual.returncode==0 and actual.stdout in allowed,(label,actual.stdout,allowed)
  results.append({'case':label,'standard':standard,'passed':True,'observed_stdout':actual.stdout,'compiler_warnings':c.stderr})
 for std in ['c++17','c++20']:
  for f in fixtures:run((r/'examples'/f['file']).read_text(),f.get('outputs',f['output']),std,label=f['id'],allow_sequence_warning=f['id'] in ['argument_order','sequencing_defined'])
 for name,source,phase in rejects:
  p.write_text(source)
  c=subprocess.run(['g++','-std=c++17',str(p),'-o',str(out)],capture_output=True,text=True)
  assert c.returncode!=0,name
  results.append({'case':name,'passed':True,'expected':'compile rejection'})
 run((r/'examples/elision_required.cpp').read_text(),fixtures[4]['output'],flags=['-fno-elide-constructors'],label='required direct construction with optional elision disabled')
 nrvo='#include <iostream>\nstruct T{T(){std::cout<<"construct\\n";}T(const T&){std::cout<<"copy\\n";}T(T&&)noexcept{std::cout<<"move\\n";}};T make(){T t;return t;}int main(){[[maybe_unused]]T t=make();}'
 run(nrvo,['construct\n','construct\nmove\n'],label='optional NRVO allowed set')
 run(nrvo,'construct\nmove\n',flags=['-fno-elide-constructors'],label='optional NRVO disabled')
 move=next(f for f in fixtures if f['id']=='copy_move_trace')
 run((r/'examples/copy_move_trace.cpp').read_text().replace('const Ticket fixed{9}','Ticket fixed{9}'),move['output'].replace('copy 9\nconst source 9','move 9\nconst source -1').replace('destroy 9\ndestroy 9','destroy 9\ndestroy -1'),label='mutable source enables move')
 noex=next(f for f in fixtures if f['id']=='move_if_noexcept')
 run((r/'examples/move_if_noexcept.cpp').read_text().replace('noexcept(false)','noexcept'),noex['output'].replace('nothrow false true','nothrow true true').replace('Risky copy','Risky move'),label='noexcept contract changes helper selection')
(r/'project/move-native-results.json').write_text(json.dumps({'passed':len(results),'results':results},indent=2))
print('PASS',len(results),'native checks; observed permitted orders and warnings retained')
