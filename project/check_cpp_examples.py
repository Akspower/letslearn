from pathlib import Path
import json,subprocess,tempfile,concurrent.futures
root=Path(__file__).resolve().parents[1]
subprocess.run(['node',str(root/'project/export_cpp_inventory.cjs')],check=True)
lessons=json.loads((root/'project/cpp-reviewed-inventory.json').read_text());files=set()
for l in lessons:
 files.add(l['file']);files.update(s['file'] for s in l.get('scenarios',[]))
cases={}
for p in sorted((root/'project').glob('*-fixtures.json')):
 for f in json.loads(p.read_text()):
  if f.get('file') in files:cases[(f['file'],f.get('standard','c++17'))]=f
for std in ['c++17','c++20']:
 cases[('frame_ownership.cpp',std)]={'file':'frame_ownership.cpp','standard':std,'output':'acquire frame 7\ninspect frame 7\nconsume frame 7\nrelease frame 7\nsource empty: true\n'}
def check(item):
 (file,std),case=item
 with tempfile.TemporaryDirectory() as d:
  cmd=['c++','-std='+std,'-Wall','-Wextra','-pedantic',str(root/'examples'/file),'-o',d+'/test'];r=subprocess.run(cmd,capture_output=True,text=True,timeout=60)
  if r.returncode:return dict(file=file,standard=std,passed=False,diagnostics=r.stderr)
  v=subprocess.run([d+'/test'],capture_output=True,text=True,timeout=15)
  return dict(file=file,standard=std,passed=v.returncode==0 and v.stdout in case.get('outputs',[case.get('output')]),stdout=v.stdout,diagnostics=r.stderr)
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:results=list(ex.map(check,cases.items()))
uncovered=sorted(files-{k[0] for k in cases});bad=[r for r in results if not r['passed']]
(root/'project/all-cpp-native-review.json').write_text(json.dumps(dict(cases=results,source_files=sorted(files),uncovered=uncovered),indent=2))
print(len(results),'checks;',len(files),'sources;',len(bad),'failures;',len(uncovered),'uncovered')
assert not bad and not uncovered,json.dumps(bad)
