"""Evidence for the deployment and operational lessons. Run on a host, not in the browser C++ editor."""
from pathlib import Path
import ctypes as ct, ctypes.util as util, hashlib, json, math, os, platform, random, statistics, subprocess, sys, tempfile, time
from collections import deque
R=Path(__file__).resolve().parents[2]; O=R/'project/testing-closure';O.mkdir(exist_ok=True)
data={};checks=[]
def check(topic,name,ok):
    if not ok: raise AssertionError(f'{topic}: {name}')
    checks.append([topic,name])
def nearest(vals,p): return sorted(vals)[math.ceil(p*len(vals))-1]
def evaluation():
    # Drive IDs are independent collection groups; clips/frames within one are correlated.
    manifest=[('day-A','train','day',1,.9),('night-A','train','night',0,.3),('day-B','val','day',1,.8),('day-B','val','day',0,.6),('night-B','val','night',1,.45),('night-B','val','night',0,.2),('tunnel-C','test','tunnel',1,.35),('tunnel-C','test','tunnel',0,.55)]
    def leaks(m):return {d for d,*_ in m if len({s for drive,s,*_ in m if drive==d})>1}
    check(10,'scene disjoint',not leaks(manifest));check(10,'injected shared drive caught',leaks(manifest+[('day-A','val','day',1,.9)])=={'day-A'})
    def cm(rows,t):return [sum(int(y==actual and (s>=t)==pred) for _,_,_,y,s in rows) for actual,pred in [(1,True),(0,True),(1,False),(0,False)]]
    val=[r for r in manifest if r[1]=='val'];test=[r for r in manifest if r[1]=='test'];check(10,'validation TP FP FN TN',cm(val,.5)==[1,1,1,1]);check(10,'night miss visible',cm([r for r in val if r[2]=='night'],.5)==[0,0,1,1]);check(10,'frozen threshold on shifted test',cm(test,.5)==[0,1,1,0])
    data['evaluation']={'manifest':manifest,'validation_sweep':{str(t):cm(val,t) for t in [.4,.5,.7]},'brier':sum((r[4]-r[3])**2 for r in val)/len(val),'note':'Synthetic shift, unitless scores; descriptive counts only.'}
def deployment():
    import numpy as np, onnx, onnxruntime as ort
    from onnx import helper as h, TensorProto as T
    def vi(n):return h.make_tensor_value_info(n,T.FLOAT,['N',1])
    g=h.make_graph([h.make_node('Sub',['pixel','offset'],['center']),h.make_node('Mul',['center','scale'],['score'])],'preprocess',[vi('pixel')],[vi('center'),vi('score')],[h.make_tensor('offset',T.FLOAT,[1],[128]),h.make_tensor('scale',T.FLOAT,[1],[.125])])
    m=h.make_model(g,opset_imports=[h.make_opsetid('',13)]);m.ir_version=8;onnx.checker.check_model(m);raw=m.SerializeToString()
    sess=ort.InferenceSession(raw,providers=['CPUExecutionProvider']);logs=[]
    for pixels in [[128],[120,127,128,129,140]]:
        x=np.array(pixels,dtype=np.float32).reshape(-1,1);z,y=sess.run(None,{'pixel':x});ref=[(p-128)/8 for p in pixels]
        check(11,'dynamic shape '+str(len(x)),y.shape==x.shape);check(11,'center and score '+str(len(x)),z.flatten().tolist()==[p-128 for p in pixels] and y.flatten().tolist()==ref)
        q=np.clip(np.rint(y/.5),-128,127).astype(np.int8).astype(np.float32)*.5
        logs.append({'pixels':pixels,'score':ref,'dequantized':q.flatten().tolist(),'threshold_flips':int(((y>=.1)!=(q>=.1)).sum())})
    check(11,'threshold flip despite bounded error',logs[-1]['threshold_flips']==1)
    wrong=sess.run(None,{'pixel':x/255});check(11,'double normalization first difference at center',not np.allclose(wrong[0],x-128))
    data['onnx']={'onnx':onnx.__version__,'runtime':ort.__version__,'providers':sess.get_providers(),'sha256':hashlib.sha256(raw).hexdigest(),'runs':logs,'boundary':'Real CPU graph, explicit NumPy quantization reference, not a quantized execution provider.'}
def graphics():
    import moderngl as gl,struct
    c=gl.create_standalone_context(require=430,backend='egl')
    shader=c.compute_shader("""#version 430
    layout(local_size_x=8)in;layout(std430,binding=0)buffer A{uint a[];};uniform uint n;
    void main(){uint i=gl_GlobalInvocationID.x;if(i<n)a[i]=2u*a[i]+1u;}""")
    try:
        for n in [1,8,9,17]:
            b=c.buffer(struct.pack('<'+'I'*(n+1),*range(n),0xdeadbeef));b.bind_to_storage_buffer(0);shader['n'].value=n
            shader.run(group_x=(n+7)//8);c.memory_barrier(gl.SHADER_STORAGE_BARRIER_BIT);shader.run(group_x=(n+7)//8);c.memory_barrier(gl.BUFFER_UPDATE_BARRIER_BIT)
            vals=struct.unpack('<'+'I'*(n+1),b.read());check(12,'two-pass CPU oracle + sentinel '+str(n),vals==tuple(4*i+3 for i in range(n))+(0xdeadbeef,));b.release()
        t=c.texture((3,2),3,bytes([255,0,0]*3+[0,255,0]*3),alignment=1);v=t.read(alignment=4);check(12,'odd RGB rows with padding',len(v)==24 and v[:9]==bytes([255,0,0]*3) and v[12:21]==bytes([0,255,0]*3));t.release()
        check(12,'API diagnostic queried',c.error=='GL_NO_ERROR');data['gl']={'renderer':c.info['GL_RENDERER'],'version':c.info['GL_VERSION'],'local_size':8}
    finally:shader.release();c.release()
def media():
    # Real GStreamer appsrc/appsink via runtime C ABI, bounded pulls. Feed synthetic frames only.
    gst=ct.CDLL(util.find_library('gstreamer-1.0'));app=ct.CDLL(util.find_library('gstapp-1.0'));P=ct.c_void_p;Z=ct.c_size_t;I=ct.c_int;U=ct.c_uint64;S=ct.c_char_p
    def f(lib,name,ret,args):
        fn=getattr(lib,name);fn.restype=ret;fn.argtypes=args;return fn
    init=f(gst,'gst_init',None,[P,P]);init(None,None)
    parse=f(gst,'gst_parse_launch',P,[S,P]);state=f(gst,'gst_element_set_state',I,[P,I]);byname=f(gst,'gst_bin_get_by_name',P,[P,S]);release=f(gst,'gst_object_unref',None,[P]);bufnew=f(gst,'gst_buffer_new_allocate',P,[P,Z,P]);fill=f(gst,'gst_buffer_fill',Z,[P,Z,P,Z]);push=f(app,'gst_app_src_push_buffer',I,[P,P]);pull=f(app,'gst_app_sink_try_pull_sample',P,[P,U]);get=f(gst,'gst_sample_get_buffer',P,[P]);size=f(gst,'gst_buffer_get_size',Z,[P]);extract=f(gst,'gst_buffer_extract',Z,[P,Z,P,Z]);unref=f(gst,'gst_sample_unref',None,[P]);end=f(app,'gst_app_src_end_of_stream',I,[P]);iseos=f(app,'gst_app_sink_is_eos',I,[P])
    events=[];fixture=[(0,0,bytes([9,9,9,250]*2)),(1,33,bytes([0,0,0,250]*2)),(3,25,b'bad'),(4,132,bytes([9,9,9,250]*2))]
    for epoch in range(2):
        pipe=parse(b'appsrc name=src caps=video/x-raw,format=GRAY8,width=3,height=2,framerate=30/1 ! appsink name=sink sync=false',None);assert pipe
        src=byname(pipe,b'src');sink=byname(pipe,b'sink');assert state(pipe,4)!=0
        try:
            prev=None
            for seq,pts,b in fixture:
                buf=bufnew(None,len(b),None);assert fill(buf,0,b,len(b))==len(b);assert push(src,buf)==0;sample=pull(sink,2_000_000_000);assert sample
                try:
                    got=get(sample);length=size(got);out=ct.create_string_buffer(length);assert extract(got,0,out,length)==length;v=out.raw
                finally:unref(sample)
                flags=[] if prev is None else (['gap'] if seq!=prev[0]+1 else [])+(['timestamp regression'] if pts<prev[1] else [])
                flags+=['short plane'] if len(v)!=8 else (['black pixels'] if not any(v[:3]+v[4:7]) else []);events.append([epoch,seq,pts,flags]);prev=(seq,pts)
            check(13,'injected faults and subsequent valid frame epoch '+str(epoch),[e[-1] for e in events[-4:]]==[[],['black pixels'],['gap','timestamp regression','short plane'],[]])
            assert end(src)==0;check(13,'drained EOS epoch '+str(epoch),not pull(sink,1_000_000_000) and bool(iseos(sink)))
        finally:state(pipe,1);release(src);release(sink);release(pipe)
    data['media']={'events':events,'boundary':'Actual payloads/size/EOS and fresh pipeline after teardown. Sequence/timestamps are labeled replay sidecar fields, not measured GstBuffer timestamps or a physical disconnect.'}
def timing():
    payload=bytearray((x%251 for x in range(65536)));out=bytearray(len(payload));samples=[]
    for i in range(550):
        t=time.perf_counter_ns();out[:]=payload;v=time.perf_counter_ns()-t
        if i>=50:samples.append(v)
    check(14,'payload equality and monotonic timing',out==payload and len(samples)==500 and min(samples)>=0)
    check(14,'nearest-rank independent toy oracle',nearest([1]*95+[10]*4+[99],.95)==1 and nearest([1]*95+[10]*4+[99],.99)==10)
    data['timing']={'operation':'64 KiB bytearray copy into reused destination; same warm buffers','warmup':50,'clock':'perf_counter_ns wall, includes Python/timer overhead','raw_ns':samples,'p50_p95_p99_ns':[nearest(samples,p) for p in [.5,.95,.99]]}
def resilience():
    rows=[]
    for epoch in range(16):
        q=deque();peak=drops=served=0
        for tick in range(150):
            if len(q)==4:q.popleft();drops+=1
            q.append(tick);peak=max(peak,len(q))
            if tick%2==0 and not 40<=tick<60:q.popleft();served+=1
        drained=len(q);q.clear();assert drops+served+drained==150 and peak==4 and not q
        rows.append([epoch,peak,drops,served,drained])
    check(15,'sixteen bounded overload stall drain cycles',all(row[1:]==rows[0][1:] for row in rows))
    data['resilience']={'columns':['epoch','peak','drop_oldest','served','drained'],'rows':rows,'boundary':'Deterministic queue service ticks, not measured sensor throughput, RSS, thermals or soak hours.'}
def simulation():
    # Closed-loop simulation of stream health; loss suppresses new observations.
    def replay(times,deadline):
        last=None;return [(tick,(last:=tick if tick in times else last) is not None and tick-last<=deadline) for tick in range(8)]
    normal=replay({0,1,2,3,4,5,6,7},2);fault=replay({0,1,5,6,7},2)
    check(16,'fault deadline and recovery trace',[t for t,ok in fault if not ok]==[4]);check(16,'same seed/sequence replay',fault==replay({0,1,5,6,7},2) and all(v for _,v in normal))
    data['simulation']={'unit':'logical ticks','fault_trace':fault,'contract':'host software monitor; scheduled arrivals and clock simulated; no ECU/pins/vehicle'}
def safety():
    rows=[(stale,monitor,stale and not monitor) for stale in [False,True] for monitor in [False,True]]
    check(17,'toy fault tree needs stale AND unavailable monitor',[r[:2] for r in rows if r[2]]==[(True,False)])
    data['safety']={'rows':rows,'counterexample':'Healthy measured frame, glare obscures target; a fresh timestamp does not guarantee perception adequacy.','independent_review':'proposed, not performed','certification':False}
def statistics_lab():
    pairs=[(17,16),(24,22),(20,19),(30,28),(18,19),(25,23)];d=[a-b for a,b in pairs];rng=random.Random(9075);dist=[statistics.mean(rng.choices(d,k=len(d))) for _ in range(4000)]
    check(18,'paired effect and CI sign convention',sum(d)==7 and nearest(dist,.025)<=statistics.mean(d)<=nearest(dist,.975));data['statistics']={'unit':'ms per drive','synthetic_pairs':pairs,'mean_A_minus_B':statistics.mean(d),'percentile_95_interval':[nearest(dist,.025),nearest(dist,.975)],'replicates':4000,'seed':9075}
if __name__=='__main__':
    for fun in [evaluation,deployment,graphics,media,timing,resilience,simulation,safety,statistics_lab]:fun()
    (O/'host-results.json').write_text(json.dumps({'python':platform.python_version(),'source_sha256':hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),'checks':checks,'observations':data},indent=2));print(len(checks),'host checks passed')

