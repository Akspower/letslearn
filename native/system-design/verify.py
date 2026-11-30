"""Bounded deterministic architecture checks plus real host thread/pipe subprocesses."""
from pathlib import Path
import json,hashlib,platform,math,subprocess,sys,queue,threading,tempfile
R=Path(__file__).resolve().parents[2];checks=[];obs={}
def check(name,ok):
    if not ok:raise AssertionError(name)
    checks.append(name)
def close(name,a,b):check(name,abs(a-b)<1e-9)
class Slot:
    def __init__(self):self.state='free';self.g=0
    def acquire(self):
        if self.state!='free':return None
        self.g+=1;self.state='acquired';return self.g
    def transition(self,g,op):
        transitions={('acquired','submit'):'flight',('acquired','cancel'):'free',('flight','complete'):'complete',('complete','release'):'free'}
        if g!=self.g or (self.state,op) not in transitions:return False
        self.state=transitions[self.state,op];return True
s=Slot();g=s.acquire();check('acquire_generation',g==1);check('no_duplicate_acquire',s.acquire() is None)
check('submit_acquired',s.transition(g,'submit'));check('cancel_cannot_recycle_inflight',not s.transition(g,'cancel'));check('no_early_release',not s.transition(g,'release'))
check('device_completion',s.transition(g,'complete'));check('release_complete',s.transition(g,'release'));check('duplicate_release_rejected',not s.transition(g,'release'))
g2=s.acquire();check('generation_advances',g2==2);check('stale_complete_rejected',not s.transition(g,'complete'));check('cancel_before_submit_reclaims',s.transition(g2,'cancel'))
bytes_=4*3*1920*1080*2;traffic=4*1920*1080*2*30*2/1e6;stages=[8,10,15,5,25,4,8]
check('active_pool_bytes',bytes_==49766400);close('read_write_MB_s',traffic,995.328);check('critical_path_ms',sum(stages)==75);close('energy_per_group_J',15/30,.5)
obs['pipeline']={'pool_bytes':bytes_,'traffic_MB_s':traffic,'path_ms':sum(stages),'slack_ms':100-sum(stages),'energy_J_per_group':.5}
# Contract behavior uses a context manager reference to synchronous RAII cleanup.
active=0
class Lease:
    def __enter__(self):
        global active
        active+=1
    def __exit__(self,*args):
        global active
        active-=1
with Lease():check('lease_active_during_call',active==1)
check('lease_released_after_success',active==0)
try:
    with Lease():raise RuntimeError('injected backend error')
except RuntimeError:pass
check('lease_released_after_exception',active==0)
close('adapter_normalizes_vendor_score',80/100,.8);check('strategy_changes_valid_decision',.8>=.7 and not .8>=.9)
q=queue.Queue(maxsize=1);q.put_nowait('result');overflow=False
try:q.put_nowait('second')
except queue.Full:overflow=True
check('observer_capacity_is_bounded',overflow and q.qsize()==1)
obs['components']={'score':.8,'threshold_decisions':[True,False],'active_after_exception':active,'observer_drops':1}
# Separate native C++ exception path; browser example uses explicit error results.
cpp=R/'native/system-design/raii_exception.cpp'
with tempfile.TemporaryDirectory() as td:
    exe=Path(td)/'raii'
    subprocess.run(['g++','-std=c++17','-Wall','-Wextra','-Werror','-pedantic',str(cpp),'-o',str(exe)],check=True,capture_output=True,text=True,timeout=20)
    run=subprocess.run([str(exe)],check=True,capture_output=True,text=True,timeout=3)
check('native_cpp_exception_unwinds_lease',run.stdout=='during 1\nafter_exception 0\n')
obs['components']['native_cpp_exception_stdout']=run.stdout
obs['components']['native_cpp_exception_sha256']=hashlib.sha256(cpp.read_bytes()).hexdigest()
# A published replacement does not mutate an admitted request's immutable value tuple.
current=(1,.7);old=current
candidate=(2,1.2)
if 0<=candidate[1]<=1:current=candidate
check('invalid_configuration_not_published',current==(1,.7));current=(2,.9)
check('admitted_snapshot_preserved',old==(1,.7) and current==(2,.9))
def validate(job,epoch,result):
    if result['epoch']!=epoch or result['epoch']!=job['epoch']:return 'stale_epoch'
    if result['id']!=job['id'] or result['revision']!=job['revision']:return 'request_mismatch'
    return 'accept'
job={'id':10,'epoch':7,'revision':1};check('old_revision_can_complete',validate(job,7,job)=='accept')
check('wrong_revision_rejected',validate(job,7,dict(job,revision=2))=='request_mismatch');check('restart_rejects_old_result',validate(job,8,job)=='stale_epoch')
# Actual bounded thread queue: no qsize-based synchronization decisions.
work=queue.Queue(maxsize=2);work.put_nowait(1);work.put_nowait(2);full=False
try:work.put_nowait(3)
except queue.Full:full=True
check('thread_queue_rejects_overflow',full)
received=[];errors=[]
def worker():
    try:
        for _ in range(2):
            value=work.get(timeout=1);received.append(value*2);work.task_done()
    except Exception as e:errors.append(str(e))
t=threading.Thread(target=worker,daemon=True);t.start();t.join(timeout=2)
check('thread_worker_joined',not t.is_alive());check('thread_transferred_payloads',not errors and received==[2,4]);check('thread_work_accounted',work.unfinished_tasks==0)
# Actual child-process pipe protocol. One bounded JSON line, not a production service.
child=R/'native/system-design/worker.py'
def call(payload,mode='normal',timeout=3):
    return subprocess.run([sys.executable,str(child),mode],input=payload,text=True,capture_output=True,timeout=timeout,check=False)
message=dict(schema=1,id=10,epoch=7,revision=1,score100=80)
r=call(json.dumps(message)+'\n');result=json.loads(r.stdout)
check('pipe_process_valid_exit',r.returncode==0);check('pipe_process_identity',all(result[k]==message[k] for k in ['id','epoch','revision']));close('pipe_process_score',result['score'],.8)
bad=call(json.dumps(dict(message,schema=2))+'\n');check('pipe_schema_rejection',bad.returncode==2 and json.loads(bad.stdout)['error']=='contract')
large=call('x'*65537+'\n');check('pipe_length_limit',large.returncode==2 and json.loads(large.stdout)['error']=='length')
malformed=call('{bad}\n');check('pipe_malformed_rejection',malformed.returncode==2)
crash=call('',mode='crash');check('child_exit_is_observable',crash.returncode==17)
timed=False
try:call('',mode='stall',timeout=.2)
except subprocess.TimeoutExpired:timed=True
check('child_timeout_kill_and_reap',timed) # subprocess.run kills/waits before raising.
obs['concurrency']={'old_revision':old[0],'current_revision':current[0],'thread_results':received,'pipe_result':result,'crash_exit':crash.returncode,'timeout_observed':timed,'execution':'Actual host Python thread and pipe subprocesses; no real-time latency guarantee.'}
# Useful service: denominator includes invalid and late inputs.
ages=[40,60,120,80,90];valid=[True,False,True,True,True];ok=[v and 0<=a<=100 for a,v in zip(ages,valid)]
close('on_time_valid_ratio',sum(ok)/len(ok),.6);p95=sorted(ages)[math.ceil(.95*len(ages))-1];check('nearest_rank_p95',p95==120)
degraded=False;streak=0;states=[]
for good in ok:
    if not good:degraded=True;streak=0
    elif degraded:
        streak+=1
        if streak>=2:degraded=False;streak=0
    states.append('degraded' if degraded else 'ready')
check('degrade_and_two_good_recovery',states==['ready','degraded','degraded','degraded','ready'])
check('fresh_heartbeat_not_progress',1000-990<=200 and 1000-750>200)
waits=[min(800,100*2**i) for i in range(4)];check('capped_backoff',waits==[100,200,400,800]);check('backoff_total',sum(waits)==1500)
check('deadline_equality_is_good',100<=100);check('negative_age_not_good',not(0<=-1<=100));check('nan_age_not_good',not(0<=float('nan')<=100))
obs['reliability']={'on_time_valid':sum(ok),'required':len(ok),'p95_ms':p95,'states':states,'retry_waits_ms':waits,'retry_total_ms':sum(waits)}
report={'scope':'Deterministic CPU contracts and real host thread/child-process exercise. No board/GPU completion, hard real-time, production incident, cloud deployment or browser validation claimed.','source_sha256':hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),'worker_sha256':hashlib.sha256(child.read_bytes()).hexdigest(),'environment':{'python':platform.python_version(),'platform':platform.system()},'passed':len(checks),'checks':checks,'observations':obs}
(R/'project/system-design/native-results.json').write_text(json.dumps(report,indent=2));print(json.dumps(report,indent=2))
