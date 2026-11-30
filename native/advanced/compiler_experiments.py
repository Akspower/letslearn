from pathlib import Path
import tempfile,subprocess,json
results=[]
with tempfile.TemporaryDirectory() as d:
 p=Path(d); src=p/'kernel.cpp';src.write_text('#include <iostream>\nextern "C" unsigned sum(const unsigned* p,unsigned n){unsigned s=0;for(unsigned i=0;i<n;++i)s+=p[i];return s;}\nint main(){unsigned a[1000];for(unsigned i=0;i<1000;++i)a[i]=i;std::cout<<sum(a,1000)<<"\\n";}\n')
 def run(args):
  r=subprocess.run(args,check=True,capture_output=True,text=True,timeout=90);results.append({'command':args,'stdout':r.stdout,'stderr':r.stderr});return r.stdout
 run(['c++','--version']);run(['c++','-dumpmachine'])
 for args in [['-E','-o',str(p/'preprocessed.cpp')],['-O2','-S','-o',str(p/'kernel.s')],['-O2','-c','-o',str(p/'kernel.o')]]:run(['c++',str(src)]+args)
 run(['nm',str(p/'kernel.o')])
 for flags in [['-O2'],['-O2','-flto'],['-O2','-fprofile-generate='+str(p/'profiles')],['-O2','-fprofile-use='+str(p/'profiles'),'-Werror=missing-profile']]:
  run(['c++',str(src),'-o',str(p/'app')]+flags);assert run([str(p/'app')])=='499500\n'
 run(['c++',str(src),'-O3','-fopt-info-vec-all='+str(p/'vector.txt'),'-c','-o',str(p/'vector.o')]);results.append({'vectorization_report':(p/'vector.txt').read_text()})
Path(__file__).resolve().parents[2].joinpath('project/compiler-experiment-results.json').write_text(json.dumps(results,indent=2));print('PASS preprocessing, assembly, symbols, LTO, PGO and vectorization report; no speed claim')
