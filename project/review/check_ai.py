"""Compile/run every integrated AI example and compare independent numeric oracles."""
import concurrent.futures,json,math,pathlib,subprocess,tempfile
R=pathlib.Path(__file__).resolve().parents[2]
raw=subprocess.check_output(['node','-e',"const {load}=require('./project/review/load.cjs');console.log(JSON.stringify(load().STUDIO_DATA.lessons.filter(l=>l.subject==='ai')));"],cwd=R,text=True)
lessons=json.loads(raw)
def check(l):
 with tempfile.TemporaryDirectory(prefix='fieldwork-ai-') as td:
  source=pathlib.Path(td)/'main.cpp';exe=pathlib.Path(td)/'example';source.write_text(l['code'])
  cmd=['g++','-std=c++17','-O0','-Wall','-Wextra','-pedantic',str(source),'-o',str(exe)]
  built=subprocess.run(cmd,capture_output=True,text=True,timeout=40)
  result={'id':l['id'],'topic':l['topic'],'file':l['file'],'compiler':'g++ -std=c++17 -O0 -Wall -Wextra -pedantic','compile_exit':built.returncode,'diagnostics':built.stderr}
  if not built.returncode:
   run=subprocess.run([str(exe)],capture_output=True,text=True,timeout=5);result.update(exit=run.returncode,stdout=run.stdout,stderr=run.stderr)
  return result
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool: results=list(pool.map(check,lessons))
# Independent expectations rather than copying the program's output to an assertion.
oracles={
'probability-learning':{'posterior':.9*.01/(.9*.01+.1*.99),'likelihood':.128,'entropy':math.log(2),'cross_entropy':-.5*math.log(.8)-.5*math.log(.2),'KL':math.log(1.25)},
'dataset-integrity':{'leaked groups before':2,'after':0},
'sampling-batches':{'minority probability':.5,'useful tokens':10,'padded slots':15,'utilization':2/3},
'classical-baselines':{'slope':2,'intercept':0,'linear':3.6,'1NN':4},
'gradient-debugging':{'y':3,'dx':4.5,'dw':6,'finite dx':4.5,'finite dw':6,'clipped joint norm':1},
'network-anatomy':{'tap bytes':458752,'head values':9408},
'cnn-families':{'dense parameters':4608,'separable parameters':656,'dense MACs':4718592,'separable MACs':671744,'MAC ratio':4608/656},
'learning-without-labels':{'accepted':2,'Q target':4.7,'Q updated':1.37},
'voice-generative':{'top-p count':2,'KV bytes':4096},
'letterbox-alignment':{'roundtrip error':0},
}
# Unroll the recurrence independently as a second-order recurrence in w.
wprev,w=0,.2
for _ in range(1,8):wprev,w=w,1.8*w-.9*wprev+.2
oracles['training-resume']={'full':w,'resumed':w,'sample mean':3,'mean of batch means':2.5}
for result in results:
 checks=[]
 for label,expected in oracles.get(result['id'],{}).items():
  lines=[s for s in result.get('stdout','').splitlines() if s.startswith(label+' ')]
  actual=float(lines[0][len(label)+1:]) if lines else None
  checks.append({'label':label,'expected':expected,'actual':actual,'pass':actual is not None and abs(actual-expected)<=1e-6})
 result['numeric_checks']=checks;result['pass']=result.get('exit')==0 and all(c['pass'] for c in checks)
report={'contract':'Host C++17 execution. No board, accelerator, ONNX or framework execution is implied. Numeric oracles are separate from example self-checks.','examples':len(results),'passed':sum(r['pass'] for r in results),'numeric_checks':sum(len(r['numeric_checks']) for r in results),'results':results}
(R/'project/review/ai-native-results.json').write_text(json.dumps(report,indent=2))
print(json.dumps({k:v for k,v in report.items() if k!='results'}))
for r in results:
 if not r['pass']: print(json.dumps(r))
raise SystemExit(0 if report['passed']==report['examples'] else 1)
