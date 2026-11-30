"""Run with Python 3 and a native C++ compiler on PATH; no invalid program executes."""
import json, pathlib, subprocess, tempfile
cases = {
 'ambiguous': 'void f(long); void f(double); int main(){f(1);}',
 'deleted_best': 'void f(int)=delete; void f(double); int main(){f(1);}',
 'return_type_only': 'int f(); double f(); int main(){}',
 'move_only_std_function': '#include <functional>\n#include <memory>\n#include <utility>\nint main(){auto p=std::make_unique<int>(1); std::function<int()> f=[p=std::move(p)](){return *p;};}',
}
results=[]
with tempfile.TemporaryDirectory() as directory:
 for standard in ('c++17','c++20'):
  for name,source in cases.items():
   path=pathlib.Path(directory)/(name+'.cpp');path.write_text(source)
   run=subprocess.run(['c++','-std='+standard,'-fsyntax-only',str(path)],capture_output=True,text=True)
   results.append({'case':name,'standard':standard,'rejected':run.returncode!=0,'diagnostic':run.stderr.replace(directory,'<temporary>')})
assert all(r['rejected'] for r in results), results
out=pathlib.Path(__file__).resolve().parents[2]/'project/functions-rejection-results.json'
out.write_text(json.dumps(results,indent=2)+'\n')
print('8/8 expected compile failures verified; no invalid programs executed.')
