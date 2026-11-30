from pathlib import Path
import json,subprocess,tempfile
root=Path(__file__).resolve().parent
# Ill-formed examples are compiled, never executed. Check rejection, not diagnostic wording.
negative={
 'narrowing': 'int main(){int x{2.5};return x;}',
 'ambiguous_overload': 'void f(long){} void f(double){} int main(){f(1);}',
 'explicit_conversion': 'struct X{explicit X(int){}}; int main(){X x=1;}',
 'copy_unique': '#include <memory>\nint main(){auto a=std::make_unique<int>(1);auto b=a;}',
 'missing_typename': 'template<class T> void f(){T::value_type* p; (void)p;} struct X{using value_type=int;};int main(){f<X>();}',
 'partial_function_specialization': 'template<class T> void f(T){} template<class T> void f<T*>(T*){} int main(){}',
 'immediate_runtime': 'consteval int f(int x){return x;} int main(int argc,char**){return f(argc);}',
 'concept_rejection': '#include <concepts>\ntemplate<std::integral T> T f(T x){return x;} int main(){return f(1.5);}',
 'ambiguous_base': 'struct B{};struct L:B{};struct R:B{};struct D:L,R{};int main(){D d;B* b=&d;(void)b;}'
}
results=[]
with tempfile.TemporaryDirectory() as temp:
 p=Path(temp)
 for standard in ['c++17','c++20']:
  for mode in ['debug','release']:
   flags=['-O1','-g','-fsanitize=undefined','-fno-sanitize-recover=all'] if mode=='debug' else ['-O2','-DNDEBUG']
   cmd=['c++','-std='+standard,'-Wall','-Wextra','-Werror','-pedantic',*flags,str(root/'contracts.cpp'),'-o',str(p/'test')]
   subprocess.run(cmd,check=True,capture_output=True,text=True,timeout=60)
   r=subprocess.run([str(p/'test')],check=True,capture_output=True,text=True,timeout=15)
   assert r.stdout=='PASS cleanup, strong guarantee, ownership, containers, deduction, ADL and 256 DP oracles\n'
   results.append(dict(case='contracts',standard=standard,mode=mode,passed=True,stdout=r.stdout,command=cmd))
 mutant = (root/'contracts.cpp').read_text().replace('for (int c = capacity; c >= weights[i]; --c)', 'for (int c = weights[i]; c <= capacity; ++c)')
 (p/'mutant.cpp').write_text(mutant)
 subprocess.run(['c++','-std=c++17','-O2','-DNDEBUG',str(p/'mutant.cpp'),'-o',str(p/'mutant')],check=True,capture_output=True,text=True,timeout=60)
 mutation=subprocess.run([str(p/'mutant')],capture_output=True,text=True,timeout=15)
 assert mutation.returncode!=0, 'DP regression did not detect unintended item reuse'
 results.append(dict(case='ascending-DP-mutation',expected='regression failure',passed=True,diagnostic=mutation.stderr))
 for name,source in negative.items():
  file=p/(name+'.cpp');file.write_text(source)
  cmd=['c++','-std=c++20','-pedantic-errors','-fsyntax-only',str(file)]
  r=subprocess.run(cmd,capture_output=True,text=True,timeout=20);assert r.returncode!=0,name
  results.append(dict(case=name,expected='compile rejection',passed=True,command=cmd,diagnostic=r.stderr))
(root.parents[1]/'project/cpp-acceptance-results.json').write_text(json.dumps(results,indent=2))
print('PASS',len(results),'acceptance cases: four positive builds, one detected mutation, nine expected rejections')
