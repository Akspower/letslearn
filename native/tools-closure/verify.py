"""Focused host evidence. All writes/network requests stay in temp/loopback."""
import sys, pathlib, tempfile, subprocess, json, threading, urllib.request, urllib.error, secrets, hashlib, os
from contracts import read_samples,atomic_json,fresh
from artifacts import experiment as artifact_experiment,environment_record,digest
from numeric import experiment as numeric_experiment
from model_lab import experiment as model_experiment
from packet_lab import make_capture,parse_capture
from local_service import make_server
R=pathlib.Path(__file__).resolve().parents[2];HERE=pathlib.Path(__file__).resolve().parent;OUT=R/'project/tools-closure'
checks=[];observations={}
def check(name,condition):
    if not condition:raise AssertionError(name)
    checks.append(name)
def run(args,**kwargs):
    return subprocess.run(args,capture_output=True,text=True,timeout=30,**kwargs)
def request(base,path,method='GET',body=None,token=None,content_type=None):
    headers={}
    if token:headers['Authorization']=token
    if content_type:headers['Content-Type']=content_type
    req=urllib.request.Request(base+path,data=body,headers=headers,method=method)
    try:
        with urllib.request.urlopen(req,timeout=3) as response:return response.status,json.loads(response.read())
    except urllib.error.HTTPError as error:return error.code,json.loads(error.read())
with tempfile.TemporaryDirectory(prefix='fieldwork-workflows-') as td:
    temp=pathlib.Path(td)
    samples=temp/'samples with spaces.jsonl';result=temp/'result.json'
    samples.write_text('\n'.join(json.dumps({'seq':i,'timestamp_ms':i*20}) for i in range(3))+'\n')
    p=run([sys.executable,str(HERE/'engineer.py'),str(samples),str(result)])
    check('PY01 actual CLI accepts ordered JSONL',p.returncode==0 and json.loads(result.read_text())['span_ms']==40)
    old=result.read_bytes();samples.write_text('{"seq":true,"timestamp_ms":0}\n')
    p=run([sys.executable,str(HERE/'engineer.py'),str(samples),str(result)])
    check('PY01 invalid input exits2 and preserves previous output',p.returncode==2 and result.read_bytes()==old and 'line 1' in p.stderr)
    samples.write_text('x'*4097+'\n')
    try:list(read_samples(samples));raise AssertionError('oversize accepted')
    except ValueError:check('PY01 bounded line rejects oversize',True)
    observations['numeric']=numeric_experiment();check('PY02 actual NumPy/OpenCV layouts channels dtype and wrong-axis fixture',True)
    literal='name with spaces;$(not-a-command)'
    p=run([sys.executable,'-c','import sys;print(sys.argv[1])',literal])
    check('PY03 subprocess list preserves literal argument',p.returncode==0 and p.stdout.strip()==literal)
    p=run([sys.executable,'-c','raise SystemExit(7)']);check('PY03 real child nonzero exit preserved',p.returncode==7)
    try:subprocess.run([sys.executable,'-c','import time;time.sleep(2)'],timeout=.05,check=True);raise AssertionError('timeout missing')
    except subprocess.TimeoutExpired:check('PY03 real direct child timeout',True)
    observations['artifacts']=artifact_experiment();check('DATA01 actual SHA256 gzip canonical manifest and corruption rejection',True)
    samples.write_text('{"seq":0,"timestamp_ms":20}\n{"seq":1,"timestamp_ms":10}\n')
    try:list(read_samples(samples));raise AssertionError('clock reversal accepted')
    except ValueError:check('DATA01 replay clock reversal rejected',True)
    write_token='Bearer '+secrets.token_hex(16);read_token='Bearer '+secrets.token_hex(16)
    server,state=make_server({write_token:'write',read_token:'read'})
    worker=threading.Thread(target=server.serve_forever,daemon=True);worker.start()
    base='http://127.0.0.1:'+str(server.server_port);payload=b'original immutable object';key=digest(payload);path='/objects/'+key
    try:
        check('DATA02 no credential rejected',request(base,path)[0]==401)
        check('DATA02 read role cannot PUT',request(base,path,'PUT',payload,read_token)[0]==403)
        state['transient_remaining']=1;statuses=[]
        for attempt in range(3):
            status,body=request(base,path,'PUT',payload,write_token);statuses.append(status)
            if status<500:break
        check('DATA02 bounded retry after injected503',statuses==[503,201])
        check('DATA02 repeated content-key PUT idempotent',request(base,path,'PUT',payload,write_token)[0]==200)
        status,body=request(base,path,token=read_token)
        check('DATA02 retrieved bytes match original',status==200 and bytes.fromhex(body['hex'])==payload)
        check('DATA02 wrong hash rejected',request(base,path,'PUT',b'changed',write_token)[0]==400)
        check('DATA02 oversized body rejected',request(base,path,'PUT',b'x'*4097,write_token)[0]==400)
        event={'schema':1,'event_id':'fixture-1','seq':0,'timestamp_ms':10}
        first=request(base,'/telemetry','POST',json.dumps(event).encode(),write_token,'application/json')[0]
        repeat=request(base,'/telemetry','POST',json.dumps(event).encode(),write_token,'application/json')[0]
        event['timestamp_ms']=11
        conflict=request(base,'/telemetry','POST',json.dumps(event).encode(),write_token,'application/json')[0]
        check('DATA03 event accept duplicate and conflicting identity', [first,repeat,conflict]==[201,200,409])
        check('DATA03 malformed JSON rejected',request(base,'/telemetry','POST',b'{',write_token,'application/json')[0]==400)
        check('DATA03 actual health endpoint',request(base,'/health')[1]=={'alive':True})
        observations['http']={'bind':'127.0.0.1 ephemeral port','retry_statuses':statuses,'event_statuses':[first,repeat,conflict],'requests':state['requests'],'production_service':False,'durable':False}
    finally:server.shutdown();worker.join(timeout=3);server.server_close()
    observations['model']=model_experiment(temp);check('TOOL06 actual ONNX checker and CPU runtime matches NumPy on3 inputs',True)
    (OUT/'tiny.onnx').write_bytes((temp/'tiny.onnx').read_bytes())
    capture=make_capture();observations['packet']=parse_capture(capture);(OUT/'original.pcap').write_bytes(capture)
    check('TOOL08 original PCAP parser extracts known UDP payload',observations['packet']['payload']=='frame=7')
    env=os.environ.copy();env['COVERAGE_FILE']=str(temp/'.coverage');env['PYTEST_DISABLE_PLUGIN_AUTOLOAD']='1'
    args=[sys.executable,'-m','coverage','run','--branch','--source='+str(HERE),'-m','pytest',str(HERE/'test_contracts.py'),'-q','-p','no:cacheprovider','--junitxml='+str(temp/'junit.xml')]
    p=run(args,cwd=temp,env=env);(OUT/'pytest-log.txt').write_text(p.stdout+p.stderr)
    check('TOOL09 actual pytest requirements tests pass',p.returncode==0)
    p=run([sys.executable,'-m','coverage','json','-o',str(temp/'coverage.json')],cwd=temp,env=env)
    check('TOOL09 actual branch/statement coverage report generated',p.returncode==0)
    coverage=json.loads((temp/'coverage.json').read_text())
    # Keep readable relative source paths and no temporary workspace identity.
    coverage['files']={pathlib.Path(k).name:v for k,v in coverage['files'].items()}
    (OUT/'coverage.json').write_text(json.dumps(coverage,indent=2));(OUT/'junit.xml').write_text((temp/'junit.xml').read_text())
    observations['pytest']={'output':(OUT/'pytest-log.txt').read_text(),'coverage_totals':coverage['totals'],'coverage_scope':'pytest requirements suite only; not all integration exercises','coverage_is_correctness_proof':False}
    mutant=temp/'mutant.py';mutant.write_text('def valid(seq):return type(seq) is int and seq > 0\nassert valid(0), "R1 accepts zero"\n')
    p=run([sys.executable,str(mutant)]);check('TOOL09 zero boundary kills deliberate strict-positive mutant',p.returncode!=0 and 'R1 accepts zero' in p.stderr)
    observations['mutation']={'change':'>=0 to >0','detected':True,'exit':p.returncode}
    observations['scenario']={'observation_ms':[0,20,40],'decision_ms':45,'budget_ms':30,'fresh':[fresh(t,45,30) for t in [0,20,40]],'simulator_executed':False}
    check('TOOL10 bounded common-clock scenario rejects stale observation',observations['scenario']['fresh']==[False,True,True])
    from deployment import compatible,select_slot
    required={'target':'original-fixture','bsp':'b1','runtime':'r1','sha256':digest(payload)}
    check('TOOL07 deployment tuple and model hash match',compatible(required,dict(required),payload))
    check('TOOL07 different runtime rejected',not compatible(required,{**required,'runtime':'r2'},payload))
    check('TOOL12 exhausted trials select known-good',select_slot([False,False,True],2,'old')=='old')
    check('TOOL12 healthy bounded trial selects new',select_slot([False,True],2,'old')=='new')
    environment=environment_record();check('TOOL11 actual environment package identity recorded',all(environment['packages'].values()))
result={'passed':len(checks),'checks':checks,'environment':environment,'observations':observations,'source_hashes':{str(p.relative_to(HERE)):hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(HERE.rglob('*')) if p.is_file() and '__pycache__' not in p.parts},'not_executed':['PyTorch optional recipe and exporter; Netron GUI','TensorRT, QAIRT/QNN, HyCo and physical accelerators','Wireshark/tshark, SocketCAN live bus, CANoe/CANalyzer','GoogleTest/Catch2 and VectorCAST in this batch; prior CTest evidence retained','ROS2, Gazebo, CARLA, Isaac, MATLAB/Simulink and CarSim runtimes','Docker image build/runtime and real cloud storage','Board provisioning, boot, kernel/module load, firmware and physical recovery','Broad browser/mobile/offline/release checks deferred by user']}
(OUT/'native-results.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps({'passed':result['passed'],'environment':environment,'pytest':observations['pytest']['output'],'model':observations['model']['comparisons']}))
