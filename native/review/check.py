from pathlib import Path
import subprocess,tempfile,json
root=Path(__file__).resolve().parents[2];results=[]
with tempfile.TemporaryDirectory() as d:
 for std in ['c++17','c++20']:
  exe=str(Path(d)/'regression')
  subprocess.run(['c++','-std='+std,'-fsanitize=undefined','-fno-sanitize-recover=all',str(root/'examples/review_regression.cpp'),'-o',exe],check=True)
  subprocess.run([exe],check=True,capture_output=True)
  results.append({'standard':std,'regression_ubsan_passed':True})
  source=Path(d)/'ambiguous.cpp';source.write_text('struct B{};struct L:B{};struct R:B{};struct D:L,R{};int main(){D d;B* p=&d;(void)p;}')
  bad=subprocess.run(['c++','-std='+std,'-fsyntax-only',str(source)],capture_output=True,text=True)
  assert bad.returncode!=0
  results[-1]['ambiguous_base_rejected']=True
(root/'project/gapfix-native-results.json').write_text(json.dumps(results,indent=2))
print('UBSan regression and ambiguous-base rejection passed in both modes.')
