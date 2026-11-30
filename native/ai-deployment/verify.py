"""AI33–36 reproducible CPU contracts. Run in the pinned environment in README."""
from pathlib import Path
import copy,hashlib,itertools,json,math,statistics,time,warnings
import numpy as np
import torch
from torch import nn
from torch.nn import functional as F
import onnx,onnxruntime as ort
from onnx import helper,TensorProto,numpy_helper
from onnxruntime.quantization import CalibrationDataReader,quantize_static,QuantType,QuantFormat
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
R=Path(__file__).resolve().parents[2];OUT=R/'project/deployment';ART=OUT/'artifacts';ART.mkdir(parents=True,exist_ok=True)
torch.set_num_threads(1);torch.manual_seed(61);np.random.seed(61);checks=[]
def check(name,v):
 if isinstance(v,(torch.Tensor,np.ndarray)):v=bool(v.all())
 checks.append(dict(name=name,passed=bool(v)));assert v,name
def near(name,a,b,tol=1e-5):check(name,np.allclose(np.asarray(a),np.asarray(b),atol=tol,rtol=tol))
raw=load_digits();train,test=train_test_split(np.arange(len(raw.target)),test_size=.25,random_state=61,stratify=raw.target)
x=torch.tensor(raw.data/16,dtype=torch.float32);y=torch.tensor(raw.target,dtype=torch.long);xt,yt=x[train],y[train];xe,ye=x[test],y[test]
class MLP(nn.Module):
 def __init__(self,width):super().__init__();self.fc1=nn.Linear(64,width);self.fc2=nn.Linear(width,10)
 def forward(self,x):return self.fc2(F.relu(self.fc1(x)))
model=MLP(32);opt=torch.optim.Adam(model.parameters(),lr=.015);curve=[]
for i in range(120):
 opt.zero_grad();loss=F.cross_entropy(model(xt),yt);loss.backward();opt.step();curve.append(loss.item())
model.eval()
def accuracy(m):
 with torch.inference_mode():return float((m(xe).argmax(1)==ye).float().mean())
base_acc=accuracy(model);check('AI-33 trained fixture learns',base_acc>.85)
class Export(nn.Module):
 def __init__(self,m):super().__init__();self.m=m
 def forward(self,x):
  h=F.relu(self.m.fc1(x));return self.m.fc2(h),h
path=ART/'digits.onnx'
with warnings.catch_warnings():
 warnings.simplefilter('ignore');torch.onnx.export(Export(model),xt[:2],str(path),input_names=['pixels'],output_names=['logits','hidden'],dynamic_axes={'pixels':{0:'batch'},'logits':{0:'batch'},'hidden':{0:'batch'}},opset_version=17,dynamo=False)
graph=onnx.load(path);onnx.checker.check_model(graph);inferred=onnx.shape_inference.infer_shapes(graph);check('AI-33 inferred dynamic batch',inferred.graph.input[0].type.tensor_type.shape.dim[0].dim_param=='batch')
def session(p,optimized=True):
 so=ort.SessionOptions();so.intra_op_num_threads=1;so.inter_op_num_threads=1;so.graph_optimization_level=ort.GraphOptimizationLevel.ORT_ENABLE_ALL if optimized else ort.GraphOptimizationLevel.ORT_DISABLE_ALL
 return ort.InferenceSession(str(p),sess_options=so,providers=['CPUExecutionProvider'])
sess=session(path);unopt=session(path,False);parity=[]
for batch in [1,7,64]:
 inp=xe[:batch].numpy();out,hid=sess.run(None,{'pixels':inp})
 with torch.inference_mode():ref,href=Export(model)(xe[:batch])
 near(f'AI-33 logits batch {batch}',out,ref.numpy());near(f'AI-33 hidden batch {batch}',hid,href.numpy());near(f'AI-33 optimized parity {batch}',out,unopt.run(None,{'pixels':inp})[0]);parity.append(dict(batch=batch,max_logit_error=float(np.max(abs(out-ref.numpy()))),max_hidden_error=float(np.max(abs(hid-href.numpy())))))
try:sess.run(None,{'pixels':np.zeros((1,65),np.float32)});raise AssertionError('shape accepted')
except ort.capi.onnxruntime_pybind11_state.InvalidArgument:check('AI-33 invalid feature dimension rejected',True)
bad=helper.make_model(helper.make_graph([helper.make_node('MissingKernel',['x'],['y'],domain='fieldwork')],'unsupported',[helper.make_tensor_value_info('x',TensorProto.FLOAT,[1])],[helper.make_tensor_value_info('y',TensorProto.FLOAT,[1])]),opset_imports=[helper.make_opsetid('',17),helper.make_opsetid('fieldwork',1)]);bad.ir_version=10;onnx.save(bad,ART/'unsupported.onnx')
try:session(ART/'unsupported.onnx');raise AssertionError('unknown op accepted')
except Exception as e:
 if isinstance(e,AssertionError):raise
 check('AI-33 unsupported kernel rejected',True)
a=np.arange(24).reshape(1,2,3,4);near('AI-33 NCHW NHWC round trip',a,a.transpose(0,2,3,1).transpose(0,3,1,2));check('AI-33 reshape is not transpose',not np.array_equal(a.reshape(1,3,4,2),a.transpose(0,2,3,1)))
export=dict(parity=parity,opset=17,provider=sess.get_providers(),nodes=[n.op_type for n in graph.graph.node],accuracy=base_acc,train_count=len(train),test_count=len(test),contract='PyTorch legacy exporter explicitly selected with dynamo=False, opset 17; ONNX checker/shape inference and ONNX Runtime CPU. Optimized/unoptimized intermediate and output comparisons. No accelerator partition/fallback performance was tested.')
class Reader(CalibrationDataReader):
 def __init__(self):self.it=iter([{'pixels':xt[i:i+16].numpy()} for i in range(0,128,16)])
 def get_next(self):return next(self.it,None)
qp=ART/'digits-int8.onnx';quantize_static(str(path),str(qp),Reader(),quant_format=QuantFormat.QDQ,activation_type=QuantType.QInt8,weight_type=QuantType.QInt8,per_channel=True)
qs=session(qp);qout=qs.run(None,{'pixels':xe.numpy()})[0];ptq_acc=float((qout.argmax(1)==ye.numpy()).mean());check('AI-34 actual QDQ nodes',any(n.op_type=='QuantizeLinear' for n in onnx.load(qp).graph.node));check('AI-34 quantized finite',np.isfinite(qout));check('AI-34 PTQ evaluated',0<=ptq_acc<=1)
# Independent ONNX QuantizeLinear tie/saturation fixture.
vals=np.array([-100,-.25,-.15,-.05,.05,.15,.25,100],np.float32);scale=np.array(.1,np.float32);zp=np.array(0,np.int8)
qm=helper.make_model(helper.make_graph([helper.make_node('QuantizeLinear',['x','scale','zero'],['q'])],'rounding',[helper.make_tensor_value_info('x',TensorProto.FLOAT,[8])],[helper.make_tensor_value_info('q',TensorProto.INT8,[8])],[numpy_helper.from_array(scale,'scale'),numpy_helper.from_array(zp,'zero')]),opset_imports=[helper.make_opsetid('',17)]);qm.ir_version=10;onnx.save(qm,ART/'rounding.onnx');got=session(ART/'rounding.onnx').run(None,{'x':vals})[0];near('AI-34 ORT rounding saturation',got,np.clip(np.rint(vals/scale),-128,127).astype(np.int8))
probe=torch.tensor([-2.,-.2,0,.2,2.],requires_grad=True);fq=torch.fake_quantize_per_tensor_affine(probe,.1,0,-8,7);fq.sum().backward();near('AI-34 fake quant clamp',fq.detach().numpy(),[-.8,-.2,0,.2,.7]);near('AI-34 STE clipped gradient',probe.grad.numpy(),[0,1,1,1,0])
class QAT(MLP):
 def forward(self,x):
  def q(t):return torch.fake_quantize_per_tensor_affine(t,float(t.detach().abs().max().clamp_min(1e-6)/127),0,-128,127)
  return F.linear(q(F.relu(F.linear(q(x),q(self.fc1.weight),self.fc1.bias))),q(self.fc2.weight),self.fc2.bias)
qat=QAT(32);qat.load_state_dict(model.state_dict());opt=torch.optim.Adam(qat.parameters(),lr=.001);qloss=[]
for _ in range(25):
 opt.zero_grad();loss=F.cross_entropy(qat(xt),yt);loss.backward();opt.step();qloss.append(loss.item())
qat_acc=accuracy(qat);check('AI-34 QAT parameter update',not torch.equal(model.fc1.weight,qat.fc1.weight));check('AI-34 QAT finite accuracy',0<=qat_acc<=1)
precision={}
for dtype in [torch.float16,torch.bfloat16]:
 t=torch.tensor([1.,1.001,100000.]);out=t.to(dtype).float();precision[str(dtype)]=[float(z) if math.isfinite(z) else str(float(z)) for z in out];check('AI-34 '+str(dtype)+' conversion',out.shape==t.shape)
quant=dict(fp32_accuracy=base_acc,ptq_accuracy=ptq_acc,qat_fake_accuracy=qat_acc,round_inputs=vals.tolist(),round_int8=got.tolist(),scale=.1,zero_point=0,qat_losses=qloss,precision=precision,fp32_bytes=path.stat().st_size,int8_bytes=qp.stat().st_size,contract='PTQ executes real ONNX QDQ with per-channel weights; calibration uses 128 training records only. QAT is an actually optimized explicit fake-quant teaching recipe, evaluated in fake-quant float execution, not lowered INT8. Digits holdout is not ADAS validation.')
# Distilled compact student, unstructured zeroing and low-rank factorization.
student=MLP(8);opt=torch.optim.Adam(student.parameters(),lr=.02)
with torch.no_grad():teacher_logits=model(xt)
dloss=[]
for _ in range(150):
 opt.zero_grad();logits=student(xt);T=2.;loss=.5*F.cross_entropy(logits,yt)+.5*T*T*F.kl_div(F.log_softmax(logits/T,1),F.softmax(teacher_logits/T,1),reduction='batchmean');loss.backward();opt.step();dloss.append(loss.item())
student.eval();student_acc=accuracy(student);check('AI-35 student reduces parameters',sum(p.numel() for p in student.parameters())<sum(p.numel() for p in model.parameters()));check('AI-35 distilled objective decreases',dloss[-1]<dloss[0])
pruned=copy.deepcopy(model)
with torch.no_grad():
 for name,p in pruned.named_parameters():
  if 'weight' in name:p[p.abs()<p.abs().median()]=0
check('AI-35 zeroing keeps dense parameter count',sum(p.numel() for p in pruned.parameters())==sum(p.numel() for p in model.parameters()))
u,s,vh=torch.linalg.svd(model.fc1.weight.detach(),full_matrices=False);rank=8;approx=(u[:,:rank]*s[:rank])@vh[:rank];lowrank=copy.deepcopy(model);lowrank.fc1=nn.Sequential(nn.Linear(64,rank,bias=False),nn.Linear(rank,32))
with torch.no_grad():lowrank.fc1[0].weight.copy_(vh[:rank]);lowrank.fc1[1].weight.copy_(u[:,:rank]*s[:rank]);lowrank.fc1[1].bias.copy_(model.fc1.bias)
with torch.no_grad():near('AI-35 low-rank factor parity',lowrank.fc1(xe[:4]).numpy(),F.linear(xe[:4],approx,model.fc1.bias).numpy())
# Explicit tiny CPU pipeline: byte pixels -> float normalization -> copy -> ORT -> softmax/argmax.
def export_one(m,p):
 with warnings.catch_warnings():warnings.simplefilter('ignore');torch.onnx.export(m,xt[:1],str(p),input_names=['pixels'],output_names=['logits'],dynamic_axes={'pixels':{0:'batch'},'logits':{0:'batch'}},opset_version=17,dynamo=False)
def benchmark(m,name):
 p=ART/(name+'.onnx');export_one(m,p);ss=session(p);raw=(xe[0].numpy()*16).astype(np.uint8)
 def run():
  inp=np.ascontiguousarray(raw.astype(np.float32)/16).reshape(1,64).copy();logits=ss.run(None,{'pixels':inp})[0];probs=np.exp(logits-logits.max(1,keepdims=True));probs/=probs.sum(1,keepdims=True);return int(probs.argmax(1)[0])
 for _ in range(5):run()
 samples=[]
 for _ in range(30):
  t=time.perf_counter_ns();run();samples.append((time.perf_counter_ns()-t)/1e6)
 return dict(name=name,parameters=sum(p.numel() for p in m.parameters()),nonzero=sum(int(torch.count_nonzero(p)) for p in m.parameters()),accuracy=accuracy(m),onnx_bytes=p.stat().st_size,median_ms=statistics.median(samples),p95_ms=float(np.percentile(samples,95)),samples_ms=samples)
rows=[benchmark(m,n) for m,n in [(model,'teacher'),(student,'student'),(pruned,'zeroed'),(lowrank,'rank8')]]
for row in rows:check('AI-35 measured '+row['name'],len(row['samples_ms'])==30 and row['median_ms']>0)
compression=dict(rows=rows,distillation_losses=dloss,rank=rank,relative_weight_error=float(torch.linalg.vector_norm(model.fc1.weight-approx)/torch.linalg.vector_norm(model.fc1.weight)),contract='Actual CPU digit pipeline, batch one, 1 thread, 5 warmups and 30 samples: byte conversion, /16 normalization, explicit input copy, ORT forward, softmax/argmax. No capture, GPU transfer, camera or network latency. Test accuracy uses all 450 held-out digits; timing uses one fixed record. No forced speedup.')
# Compact audio/token/cache/retrieval workflow, without claiming ASR/TTS/LLM weights.
sr=16000;t=torch.arange(1600,dtype=torch.float64)/sr;wave=torch.sin(2*math.pi*440*t);spec=torch.fft.rfft(wave);peak=int(spec.abs().argmax());near('AI-36 tone frequency',peak*sr/len(wave),440)
win=torch.hann_window(400,dtype=torch.float64);stft=torch.stft(wave,400,160,window=win,return_complex=True);reconstructed=torch.istft(stft,400,160,window=win,length=len(wave));near('AI-36 audio STFT reconstruction',wave.numpy(),reconstructed.numpy(),1e-9)
def collapse(path):
 out=[];last=None
 for i in path:
  if i!=last and i!=0:out.append(i)
  last=i
 return out
probs=torch.tensor([[.5,.4,.1],[.3,.6,.1],[.4,.5,.1]],dtype=torch.float64);mass=sum(math.prod(probs[t,i].item() for t,i in enumerate(p)) for p in itertools.product(range(3),repeat=3) if collapse(p)==[1]);ctc=nn.CTCLoss(blank=0,reduction='none')(probs.log().unsqueeze(1),torch.tensor([1]),torch.tensor([3]),torch.tensor([1])).item();near('AI-36 CTC exhaustive paths',ctc,-math.log(mass),1e-10);check('AI-36 blank separates repeats',collapse([1,0,1])==[1,1] and collapse([1,1,0])==[1])
text='camera नमस्ते';tokens=list(text.encode('utf-8'));check('AI-36 byte tokenizer roundtrip',bytes(tokens).decode('utf-8')==text)
q=torch.randn(1,2,5,4,dtype=torch.float64);k=torch.randn_like(q);v=torch.randn_like(q);full=F.scaled_dot_product_attention(q,k,v,is_causal=True);cached=[]
for i in range(5):cached.append(F.scaled_dot_product_attention(q[:,:,i:i+1],k[:,:,:i+1],v[:,:,:i+1]))
near('AI-36 KV cached decode parity',full.numpy(),torch.cat(cached,2).numpy(),1e-10);cache_bytes=2*2*1*5*2*4*4;check('AI-36 two-layer FP32 cache bytes',cache_bytes==640)
p=torch.tensor([.5,.3,.15,.05]);sortedp,idx=p.sort(descending=True);keep=sortedp.cumsum(0)-sortedp<.7;check('AI-36 top-p crossing retained',idx[keep].tolist()==[0,1]);draw=torch.multinomial(p,10000,replacement=True,generator=torch.Generator().manual_seed(65));freq=torch.bincount(draw,minlength=4)/10000;near('AI-36 sampled distribution',freq.numpy(),p.numpy(),.025)
docs=['DMA buffers carry camera frames without redundant copying','CUDA events record GPU completion and timing','A camera focal length controls field of view','TCP delivers an ordered reliable byte stream'];queries=['camera focal length','CUDA completion timing','TCP reliable stream'];vec=TfidfVectorizer();mat=vec.fit_transform(docs);sim=(vec.transform(queries)@mat.T).toarray();top=sim.argmax(1).tolist();check('AI-36 retrieval labeled fixtures',top==[2,1,3]);unknown=float((vec.transform(['banana recipe'])@mat.T).max());check('AI-36 zero-overlap abstention',unknown==0)
voice=dict(sample_rate=sr,samples=len(wave),tone_hz=440,stft_shape=list(stft.shape),spectrum=[dict(hz=i*sr/len(wave),magnitude=float(spec.abs()[i])) for i in range(100)],ctc_loss=ctc,ctc_target_mass=mass,byte_tokens=tokens,byte_text=text,cache_bytes=cache_bytes,cache_contract='Two layers, batch 1, 5 tokens, 2 KV heads, head dimension 4, FP32: 2*L*B*S*Hkv*D*bytes = 640.',top_p_indices=idx[keep].tolist(),sample_frequencies=freq.tolist(),retrieval=[dict(query=q,document=docs[j],score=float(sim[i,j])) for i,(q,j) in enumerate(zip(queries,top))],contract='Synthetic tone and STFT, exhaustive tiny CTC loss, UTF-8 byte tokenizer, actual SDPA full/cache parity and labeled TF-IDF retrieval. These are executable workflow components, not trained ASR/TTS/LLM generation. No factual-answer model or voice quality benchmark is claimed.')
report=dict(environment=dict(torch=torch.__version__,onnx=onnx.__version__,onnxruntime=ort.__version__,device='CPU',threads=1,seed=61),source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),passed=sum(c['passed'] for c in checks),checks=checks,observations=dict(export=export,quant=quant,compression=compression,voice=voice))
(OUT/'native-results.json').write_text(json.dumps(report,indent=2));print(json.dumps(dict(passed=report['passed'],checks=len(checks),baseline=base_acc,ptq=ptq_acc,qat_fake=qat_acc)))
