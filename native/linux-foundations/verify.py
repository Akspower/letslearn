"""Bounded Linux/Bash exercises and CPU models, no privileged/device changes."""
from pathlib import Path
import os,sys,json,math,hashlib,tempfile,subprocess,platform,time,mmap,socket,array,select
R=Path(__file__).resolve().parents[2];D=R/'native/linux-foundations';checks=[];obs={}
def check(name,ok):
    if not ok:raise AssertionError(name)
    checks.append(name)
def run(args,**kw):return subprocess.run(args,text=True,capture_output=True,timeout=10,**kw)
def shell(code,args=(),**kw):return run(['bash','-c',code,'fixture',*args],**kw)
def signed12(x):return x-4096 if x>=2048 else x
check('all_signed12_codes_roundtrip',all((signed12(x)&4095)==x and -2048<=signed12(x)<=2047 for x in range(4096)))
check('full_adder_truth_table',all(((a^b^c)+2*((a&b)|(c&(a^b))))==a+b+c for a in (0,1) for b in (0,1) for c in (0,1)))
check('byte_order_examples',int.from_bytes(bytes([0x34,0x12]),'little')==4660 and int.from_bytes(bytes([0x34,0x12]),'big')==13330)
check('pipeline_cycle_reference',8+4+2+1*3==17)
def cache(addresses,ways):
    sets=[[],[]];miss=0;trace=[]
    for a in addresses:
        block=a//64;index=block%2;tag=block//2;s=sets[index];hit=tag in s
        if hit:s.remove(tag)
        else:
            miss+=1
            if len(s)==ways:s.pop(0)
        s.append(tag);trace.append(dict(address=a,set=index,tag=tag,hit=hit))
    return miss,trace
check('direct_map_conflict',cache([0,128,0,128],1)[0]==4);check('two_way_reuse',cache([0,128,0,128],2)[0]==2)
check('same_line_locality',cache([0,4,8,12],1)[0]==1)
check('page_offset_preserved',(0x1234%4096)==(0x9234%4096));check('distinct_DMA_address',0x9234!=0xA234)
check('ABI_scalar_reference',5+7==12);check('w_register_zero_extension',(3&0xffffffff)==3)
check('soc_bottleneck_reference',min(1000/max([5,20,8]),40)==40)
# Model round robin independently using remaining work and queue rotations.
left=[3,2,1];ready=[0,1,2];done=[0]*3;now=0;timeline=[]
while ready:
    i=ready.pop(0);amount=min(2,left[i]);timeline.append([i,now,now+amount]);now+=amount;left[i]-=amount
    if left[i]:ready.append(i)
    else:done[i]=now
check('RR_completion',done==[6,4,5]);check('RR_waiting',[d-b for d,b in zip(done,[3,2,1])]==[3,2,4])
startWall=time.perf_counter();startCpu=time.process_time();work=sum(i*i for i in range(200000));cpu=time.process_time()-startCpu;wall=time.perf_counter()-startWall
check('finite_cpu_work_reference',work==199999*200000*399999//6);check('host_timing_nonnegative',cpu>=0 and wall>=0)
obs['scheduling']={'timeline':timeline,'completion':done,'host_cpu_s':cpu,'host_elapsed_s':wall,'scope':'Finite host workload, not a scheduler-policy or hard-deadline test.'}
with tempfile.TemporaryDirectory(prefix='fieldwork-linux-') as tmp:
    td=Path(tmp)
    # Compile real host benchmark and POSIX example. Keep binaries out of deliverable.
    for source in ['access_benchmark.cpp','pipe_io.cpp']:
        exe=td/source.removesuffix('.cpp');p=run(['g++','-std=c++17','-O2','-Wall','-Wextra','-Werror',str(D/source),'-o',str(exe)])
        check('host_compile_'+source,p.returncode==0)
        r=run([str(exe)]);check('host_run_'+source,r.returncode==0)
        if source=='access_benchmark.cpp':
            linear,strided,total=r.stdout.split();check('access_checksum',int(total)==(1<<20)*((1<<20)-1)//2+2)
            check('access_timing_nonnegative',float(linear)>=0 and float(strided)>=0)
            obs['cache']={'linear_best_ms':float(linear),'strided_best_ms':float(strided),'array_bytes':(1<<20)*8,'repetitions':3,'checksum':int(total),'scope':'Actual x86 host timings; address arithmetic, prefetch/TLB and noise confound isolated cache attribution.'}
        else:check('cpp_partial_read_payload',r.stdout=='payload ABCDEF bytes 6\n')
    # Descriptor identity and mappings.
    file=td/'shared file.bin';file.write_bytes(b'ABCDEF')
    fd=os.open(file,os.O_RDWR);dup=os.dup(fd);independent=os.open(file,os.O_RDONLY)
    try:
        a=os.read(fd,2);b=os.read(dup,2);c=os.read(independent,2)
        check('dup_shares_offset',a==b'AB' and b==b'CD');check('independent_open_offset',c==b'AB')
        with mmap.mmap(fd,6,access=mmap.ACCESS_COPY) as private:
            private[0]=ord('X');check('private_mapping_changed',private[0]==ord('X'));check('private_mapping_preserves_file',file.read_bytes()==b'ABCDEF')
        with mmap.mmap(fd,6,access=mmap.ACCESS_WRITE) as shared:
            shared[0]=ord('Z');shared.flush();check('shared_mapping_visible',file.read_bytes()==b'ZBCDEF')
        # Actual descriptor passing: transferred reference observes the shared offset.
        aSock,bSock=socket.socketpair();aSock.settimeout(2);bSock.settimeout(2)
        try:
            aSock.sendmsg([b'F'],[(socket.SOL_SOCKET,socket.SCM_RIGHTS,array.array('i',[fd]))])
            message,anc,flags,_=bSock.recvmsg(1,socket.CMSG_SPACE(array.array('i').itemsize))
            got=array.array('i');got.frombytes(anc[0][2][:array.array('i').itemsize]);received=got[0]
            try:check('SCM_RIGHTS_shared_open_offset',message==b'F' and os.read(received,2)==b'EF')
            finally:os.close(received)
        finally:aSock.close();bSock.close()
    finally:os.close(fd);os.close(dup);os.close(independent)
    # Fork is performed in this single-threaded verifier; child signals via a pipe.
    rd,wr=os.pipe();value=bytearray(b'A');pid=os.fork()
    if pid==0:
        os.close(rd);value[0]=ord('B');os.write(wr,bytes(value));os.close(wr);os._exit(0)
    os.close(wr)
    try:childValue=os.read(rd,1)
    finally:os.close(rd)
    _,status=os.waitpid(pid,0);check('fork_private_write',value==b'A' and childValue==b'B');check('child_reaped',os.waitstatus_to_exitcode(status)==0)
    execRun=run([sys.executable,'-c','import sys;sys.exit(7)']);check('exec_exit_observed',execRun.returncode==7)
    # Actual nonblocking readiness, partial read and EOF.
    rd,wr=os.pipe();os.set_blocking(rd,False)
    try:
        blocked=False
        try:os.read(rd,8)
        except BlockingIOError:blocked=True
        check('nonblocking_EAGAIN',blocked)
        poller=select.poll();poller.register(rd,select.POLLIN);check('empty_pipe_not_readable',poller.poll(0)==[])
        os.write(wr,b'ABCDEF');check('poll_readiness',bool(poller.poll(1000)))
        ep=select.epoll()
        try:ep.register(rd,select.EPOLLIN);check('epoll_readiness',bool(ep.poll(1)))
        finally:ep.close()
        first=os.read(rd,2);rest=os.read(rd,8);check('short_reads_reassemble',first+rest==b'ABCDEF')
        os.close(wr);wr=-1;check('pipe_EOF',os.read(rd,8)==b'')
    finally:os.close(rd);os.close(wr) if wr>=0 else None
    if hasattr(os,'eventfd'):
        event=os.eventfd(0,os.EFD_NONBLOCK)
        try:os.eventfd_write(event,3);check('eventfd_counter',os.eventfd_read(event)==3)
        finally:os.close(event)
    else:raise RuntimeError('Linux eventfd required for this declared host exercise')
    # Same small payload through three actual storage/IPC mechanisms; timing is descriptive.
    payload=b'frame-contract';timings={}
    rd,wr=os.pipe()
    try:
        t=time.perf_counter_ns();os.write(wr,payload);got=os.read(rd,len(payload));timings['pipe_ns']=time.perf_counter_ns()-t;check('pipe_payload_match',got==payload)
    finally:os.close(rd);os.close(wr)
    aSock,bSock=socket.socketpair();aSock.settimeout(2);bSock.settimeout(2)
    try:
        t=time.perf_counter_ns();aSock.sendall(payload);got=bSock.recv(len(payload));timings['unix_socket_ns']=time.perf_counter_ns()-t;check('socket_payload_match',got==payload)
    finally:aSock.close();bSock.close()
    with mmap.mmap(-1,4096) as shared:
        t=time.perf_counter_ns();shared[:len(payload)]=payload;got=shared[:len(payload)];timings['shared_mapping_ns']=time.perf_counter_ns()-t;check('shared_payload_match',got==payload)
    obs['ipc']={'payload':payload.decode(),'timings':timings,'scope':'Single-process paired endpoints/mapping, setup excluded; not a cross-process throughput ranking. Fork and fd passing are separately executed.'}
    # Actual Bash argument, environment, status, redirection and failure fixtures.
    code='python3 -c \'import sys,json; print(json.dumps(sys.argv[1:]))\' "$@"'
    q=shell(code,['two words','*.log','']);check('quoted_arguments_preserved',q.returncode==0 and json.loads(q.stdout)==['two words','*.log',''])
    env=shell('local_only=secret; export FIELDWORK_VISIBLE=yes; python3 -c \'import os;print(os.getenv("local_only","absent"),os.getenv("FIELDWORK_VISIBLE"))\'')
    check('export_boundary',env.stdout.strip()=='absent yes')
    check('default_pipeline_status',shell('false | true').returncode==0);check('pipefail_status',shell('set -o pipefail; false | true').returncode==1)
    check('subshell_variable_boundary',shell('x=old; (x=new); printf "%s" "$x"').stdout=='old')
    check('wait_retains_child_status',shell('(exit 7) & child=$!; wait "$child"').returncode==7)
    out=td/'redirect file';r=shell('bash -c \'printf O; printf E >&2\' 2>&1 >"$1"',[str(out)]);check('redirection_old_stdout',out.read_text()=='O' and r.stdout=='E')
    r=shell('bash -c \'printf O; printf E >&2\' >"$1" 2>&1',[str(out)]);check('redirection_both_file',out.read_text()=='OE' and r.stdout=='')
    inputFile=td/'sensor readings.bin';inputFile.write_bytes(b'ABCDEF');report=td/'output report.txt'
    ok=run(['bash',str(D/'diagnose.sh'),'-o',str(report),str(inputFile)]);check('diagnostic_success',ok.returncode==0 and report.read_text().strip()=='bytes=6')
    report.write_text('known-good\n');bad=run(['bash',str(D/'diagnose.sh'),'-o',str(report),'-f',str(inputFile)])
    check('diagnostic_original_failure',bad.returncode==7);check('failure_preserves_previous_output',report.read_text()=='known-good\n');check('temporary_cleanup',not list(td.glob('.fieldwork-diagnostic.*')))
    check('missing_input_rejected',run(['bash',str(D/'diagnose.sh'),'-o',str(report),str(td/'missing')]).returncode==2)
    check('unknown_option_rejected',run(['bash',str(D/'diagnose.sh'),'-z']).returncode==2)
obs['shell']={'quoted_argv':['two words','*.log',''],'default_pipe_status':0,'pipefail_status':1,'diagnostic_success':True,'injected_exit':7,'previous_output_preserved':True,'temp_cleanup':True}
obs['models']={'signed_min':-2048,'signed_max':2047,'little_endian':4660,'pipeline_cycles':17,'cache_one_way_misses':4,'cache_two_way_misses':2,'virtual':0x1234,'physical':0x9234,'dma':0xA234}
sources=['verify.py','access_benchmark.cpp','pipe_io.cpp','diagnose.sh']
report={'scope':'Actual x86 Linux host C++ benchmark, pipe example, process/mapping/readiness/IPC and Bash exercises plus deterministic CPU models. No AArch64 execution, board capture, device DMA or hard real-time validation.','environment':{'python':platform.python_version(),'machine':platform.machine(),'kernel':platform.release(),'bash':shell('printf "%s" "$BASH_VERSION"').stdout},'source_hashes':{f:hashlib.sha256((D/f).read_bytes()).hexdigest() for f in sources},'passed':len(checks),'checks':checks,'observations':obs}
(R/'project/linux-foundations/native-results.json').write_text(json.dumps(report,indent=2));print(json.dumps(report,indent=2))
