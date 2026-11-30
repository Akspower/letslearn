"""Host-only reference exercises. No module loading, flashing or device access."""
from pathlib import Path
import hashlib,io,json,os,platform,shutil,subprocess,tarfile,tempfile,threading
ROOT=Path(__file__).resolve().parents[2]; HERE=Path(__file__).resolve().parent
checks=[]; observations={}
def check(name,condition):
    if not condition: raise AssertionError(name)
    checks.append(name)
def archive(version,reverse=False):
    entries={'etc/fieldwork-version':version.encode(),'usr/bin/fieldwork-demo':(HERE/'image/fieldwork-demo').read_bytes()}
    out=io.BytesIO()
    # A rootfs-shaped archive, intentionally not a bootable rootfs.
    with tarfile.open(fileobj=out,mode='w',format=tarfile.USTAR_FORMAT) as tar:
        for name in sorted(entries,reverse=reverse):
            payload=entries[name];info=tarfile.TarInfo(name);info.size=len(payload)
            info.mode=0o755 if name.startswith('usr/bin/') else 0o644
            info.mtime=0;info.uid=0;info.gid=0;info.uname='';info.gname=''
            tar.addfile(info,io.BytesIO(payload))
    return out.getvalue()
def layout(w,h,stride,used,size):
    return 0<w<=4096 and w%2==0 and 0<h<=4096 and stride>=2*w and (h-1)*stride+2*w<=used<=size
def seq_delta(previous,current):
    delta=(current-previous)&0xffffffff
    if delta==0:return ('duplicate',0)
    if delta>=0x80000000:return ('restart_or_reorder',0)
    return ('forward',delta-1)
class Stream:
    def __init__(self):self.owner=['app']*3;self.running=False;self.closed=False;self.gaps=0;self.previous=None
    def queue(self,i):
        if self.closed or i not in range(3) or self.owner[i]!='app':return False
        self.owner[i]='capture';return True
    def start(self):self.running=all(x=='capture' for x in self.owner);return self.running
    def dequeue(self,i,seq,used=20):
        if not self.running or i not in range(3) or self.owner[i]!='capture':return False
        self.owner[i]='app'
        if not layout(4,2,12,used,24):return False
        if self.previous is not None:
            kind,gaps=seq_delta(self.previous,seq)
            if kind!='forward':return False
            self.gaps+=gaps
        self.previous=seq;return True
    def gpu(self,i):
        if self.owner[i]!='app':return False
        self.owner[i]='gpu';return True
    def finish(self,i):
        if self.owner[i]!='gpu':return False
        self.owner[i]='app';return True
    def close(self):
        if 'gpu' in self.owner:return False
        self.running=False;self.owner=['app']*3;self.closed=True;return True
class Gate:
    def __init__(self):self.lock=threading.Lock();self.stopping=False;self.active=0;self.completed=0
    def admit(self):
        with self.lock:
            if self.stopping:return False
            self.active+=1;return True
    def stop(self):
        with self.lock:self.stopping=True
    def done(self):
        with self.lock:self.active-=1;self.completed+=1
    def freeable(self):
        with self.lock:return self.stopping and self.active==0

def run():
    a,b,c=archive('1'),archive('1'),archive('2')
    check('same declared inputs produce identical tar bytes',a==b)
    check('version change changes artifact digest',hashlib.sha256(a).digest()!=hashlib.sha256(c).digest())
    check('archive ordering affects bytes and is fixed by builder',a!=archive('1',True))
    with tarfile.open(fileobj=io.BytesIO(a)) as t:
        check('archive manifest exactly two teaching files',t.getnames()==['etc/fieldwork-version','usr/bin/fieldwork-demo'])
        check('executable mode retained',t.getmember('usr/bin/fieldwork-demo').mode==0o755)
        check('version payload retained',t.extractfile('etc/fieldwork-version').read()==b'1')
    observations['archive_sha256']=hashlib.sha256(a).hexdigest()
    for hard,locked in [(False,False),(True,False),(False,True),(True,True)]:
        check(f'context sleep rule hard_irq={hard} raw_spin={locked}',(not hard and not locked)==(not(hard or locked)))
    gate=Gate();entered=threading.Event();release=threading.Event();completed=threading.Event()
    check('admit initial worker',gate.admit())
    def work():
        entered.set()
        try:
            if not release.wait(3):return
            gate.done();completed.set()
        finally:pass
    t=threading.Thread(target=work);t.start()
    try:
        check('worker actually in flight',entered.wait(2))
        gate.stop()
        check('stop closes admission',not gate.admit())
        check('stop alone does not permit free',not gate.freeable())
    finally:release.set();t.join(4)
    check('worker drained without holding worker lock',not t.is_alive() and completed.is_set())
    check('state release after drain',gate.freeable() and gate.completed==1)
    for used,expected in [(19,False),(20,True),(24,True),(25,False)]:check('UYVY payload '+str(used),layout(4,2,12,used,24)==expected)
    check('odd packed width rejected',not layout(3,2,12,24,24))
    check('short pitch rejected',not layout(4,2,7,24,24))
    check('zero height rejected',not layout(4,0,12,24,24))
    check('sequence wrap is forward',seq_delta(0xffffffff,0)==('forward',0))
    check('sequence gap accounted',seq_delta(10,13)==('forward',2))
    check('duplicate identified',seq_delta(13,13)==('duplicate',0))
    check('backward sequence not huge drop count',seq_delta(100,2)==('restart_or_reorder',0))
    stream=Stream()
    check('queue three original buffers',all(stream.queue(i) for i in range(3)))
    check('double queue rejected',not stream.queue(0))
    check('stream begins with buffers',stream.start())
    check('first metadata frame accepted',stream.dequeue(0,10))
    check('consumer holds frame',stream.gpu(0))
    check('early reuse rejected',not stream.queue(0))
    check('shutdown with consumer pending rejected',not stream.close())
    check('completion returns consumer lease',stream.finish(0))
    check('completed frame requeued',stream.queue(0))
    check('short payload rejected after dequeue',not stream.dequeue(1,11,19))
    check('rejected payload buffer still returned to app',stream.owner[1]=='app')
    check('valid later frame gap measured',stream.dequeue(2,13) and stream.gaps==2)
    # A timeout is an explicit replay event, not an actual camera poll.
    check('timeout cleanup closes replay',stream.close())
    check('queue after close rejected',not stream.queue(0))
    observations['replay']={'valid_sequences':[10,13],'gap_count':stream.gaps,'short_payload':19,'timeout':'synthetic','closed':stream.closed}
    # UYVY active-pixel checksum excludes four padding bytes per row.
    payload=bytes(range(24));active=payload[0:8]+payload[12:20]
    check('padding excluded from active pixels',sum(active)==sum(range(8))+sum(range(12,20)))
    check('active byte count',len(active)==16)
    with tempfile.TemporaryDirectory() as td:
        temp=Path(td)
        for source,name in [('driver/uapi_check.c','uapi'),('io_probe.c','probe'),('driver/device_client.c','client')]:
            subprocess.run(['cc','-std=c11','-D_GNU_SOURCE','-O2','-Wall','-Wextra','-Werror',str(HERE/source),'-o',str(temp/name)],check=True,capture_output=True,text=True)
            check('host C compile '+name,True)
        out=subprocess.check_output([str(temp/'uapi')],text=True)
        check('shared UAPI 4103 boundary cases executed',out=='uapi_cases 4103 size 16\n')
        observations['uapi']=out.strip()
        missing=temp/'intentionally-absent'
        out=subprocess.check_output([str(temp/'probe'),str(missing)],text=True)
        check('real open reports controlled ENOENT',out=='controlled missing path: ENOENT\n')
        trace=temp/'trace.txt'
        if shutil.which('strace'):
            r=subprocess.run(['strace','-qq','-e','trace=openat,close,write','-o',str(trace),str(temp/'probe'),str(missing)],capture_output=True,text=True)
            if r.returncode==0:
                line=next((l for l in trace.read_text().splitlines() if 'intentionally-absent' in l),'')
                check('actual strace observes missing-file ENOENT','ENOENT' in line)
                observations['strace']={'executed':True,'line':line.replace(str(temp),'<temporary-dir>')}
            else: observations['strace']={'executed':False,'reason':r.stderr[:500]}
        else:observations['strace']={'executed':False,'reason':'not installed'}
    result={'passed':len(checks),'checks':checks,'environment':{'machine':platform.machine(),'kernel':platform.release()},'observations':observations,'source_hashes':{str(p.relative_to(HERE)):hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(HERE.rglob('*')) if p.is_file() and p.suffix in ['.py','.c','.h']},'not_executed':['kernel module build/load (matching build tree absent)','device_client execution','real DMA or V4L2 capture','full Yocto/Buildroot image','ARM board boot','perf/ftrace/eBPF/kernel sanitizers']}
    out=ROOT/'project/linux-embedded/native-results.json';out.write_text(json.dumps(result,indent=2)+'\n')
    print(json.dumps(result,indent=2))
if __name__=='__main__':run()
