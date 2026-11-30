from pathlib import Path
import subprocess,tempfile,json
root=Path(__file__).resolve().parent
results=[]
def run(args,**kw):return subprocess.run(args,text=True,capture_output=True,timeout=30,**kw)
with tempfile.TemporaryDirectory() as d:
 for name,standards,expected in [
 ('bounded_queue',['c++17','c++20'],'queue: 20 drains; close/full/empty/zero contracts passed\n'),
 ('snapshot',['c++17','c++20'],'old frame stays alive until last reader releases; new frame 2\n'),
 ('constraints',['c++20'],'area 12; zero accepted; overflow rejected\n')]:
  for std in standards:
   run(['c++','-std='+std,'-Wall','-Wextra','-Werror','-pedantic','-pthread','-fsanitize=undefined','-fno-sanitize-recover=all',str(root/(name+'.cpp')),'-o',d+'/test'],check=True)
   r=run([d+'/test'],check=True);assert r.stdout==expected
   results.append({'file':name+'.cpp','standard':std,'passed':True,'stdout':r.stdout,'stderr':r.stderr})
 for macro in ['REJECT_SIGNED','REJECT_MIXED','REJECT_BOOL']:
  r=run(['c++','-std=c++20','-D'+macro,'-fsyntax-only',str(root/'constraints.cpp')]);assert r.returncode!=0 and 'checked_area' in r.stderr
  results.append({'negative_case':macro,'rejected':True,'diagnostic':r.stderr})
(root.parents[1]/'project/deeper-exercise-results.json').write_text(json.dumps(results,indent=2))
print('5 native runs and 3 expected compile failures passed; UBSan clean.')
