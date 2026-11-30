from pathlib import Path
import subprocess,tempfile,json
root=Path(__file__).resolve().parents[1]
fixtures=[]
with tempfile.TemporaryDirectory() as d:
 for filename in ['optimizer_steps.cpp','regression_losses.cpp','learning_rate.cpp']:
  source=(root/'examples'/filename).read_text()
  for standard in ['c++17','c++20']:
   exe=Path(d)/'program'
   subprocess.run(['g++','-std='+standard,'-Wall','-Wextra','-Werror','-pedantic',str(root/'examples'/filename),'-o',str(exe)],check=True)
   output=subprocess.check_output([str(exe)],text=True)
   fixtures.append({'id':filename+'-'+standard,'file':filename,'standard':standard,'output':output})
  if filename=='optimizer_steps.cpp':
   for kind in ['sgd','momentum','nesterov','adagrad','rmsprop','adam','adamw']:
    src=Path(d)/'variant.cpp';src.write_text(source.replace('kind="adamw"','kind="'+kind+'"'))
    subprocess.run(['g++','-std=c++17','-Wall','-Wextra','-Werror','-pedantic',str(src),'-o',str(exe)],check=True)
    output=subprocess.check_output([str(exe)],text=True)
    reference=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('./assets/optimization-engine.js').trajectory({kind:process.argv[1],steps:5,decay:.2}).rows))",kind],cwd=root,text=True))
    for line,row in zip(output.splitlines(),reference,strict=True):
     fields=line.split()
     for key,pos in [('before',2),('g',4),('m',6),('v',8),('decayUpdate',10),('after',12)]:
      assert abs(float(fields[pos])-row[key])<1e-6,(kind,key,line,row)
(root/'project/optimization-fixtures.json').write_text(json.dumps(fixtures,indent=2)+'\n')
print('PASS 6 native standard runs and 7 optimizer trajectories (35 updates, 210 compared values)')
