"""CPU learning-workflow evidence. Fixed synthetic fixtures, no target-board claims."""
from pathlib import Path
import contextlib,copy,hashlib,io,json,math,random,tempfile
import numpy as np
import torch
from torch import nn
from torch.nn import functional as F
import sklearn
from sklearn.metrics import roc_auc_score,average_precision_score,confusion_matrix,brier_score_loss
from pycocotools.coco import COCO
from pycocotools.cocoeval import COCOeval
R=Path(__file__).resolve().parents[2];torch.set_num_threads(1);torch.manual_seed(41);random.seed(41)
checks=[]
def check(name,v):
 if isinstance(v,torch.Tensor):v=bool(v.all())
 checks.append(dict(name=name,passed=bool(v)));assert v,name
def near(name,a,b,tol=1e-7):check(name,torch.allclose(torch.as_tensor(a,dtype=torch.float64),torch.as_tensor(b,dtype=torch.float64),atol=tol,rtol=tol))
x=torch.linspace(-1,1,60).reshape(20,3);y=(x[:,0]>0).long()
def setup():
 model=nn.Sequential(nn.Linear(3,8),nn.ReLU(),nn.Dropout(.25),nn.Linear(8,2));opt=torch.optim.AdamW(model.parameters(),lr=.03);sched=torch.optim.lr_scheduler.StepLR(opt,step_size=3,gamma=.8);scaler=torch.amp.GradScaler('cpu',init_scale=128);g=torch.Generator().manual_seed(123)
 return model,opt,sched,scaler,g
model,opt,sched,scaler,g=setup();order=torch.randperm(len(x),generator=g);cursor=0;history=[]
def step(bundle,order,cursor):
 model,opt,sched,scaler,g=bundle
 if cursor>=len(order):order=torch.randperm(len(x),generator=g);cursor=0
 idx=order[cursor:cursor+4];cursor+=len(idx);model.train();opt.zero_grad(set_to_none=True)
 with torch.autocast('cpu',dtype=torch.bfloat16):loss=F.cross_entropy(model(x[idx]),y[idx])
 scaler.scale(loss).backward();scaler.unscale_(opt);torch.nn.utils.clip_grad_norm_(model.parameters(),1.0);scaler.step(opt);scaler.update();sched.step()
 return order,cursor,loss.item()
bundle=(model,opt,sched,scaler,g)
for _ in range(4):order,cursor,l=step(bundle,order,cursor);history.append(l)
checkpoint=dict(model=copy.deepcopy(model.state_dict()),optimizer=copy.deepcopy(opt.state_dict()),scheduler=copy.deepcopy(sched.state_dict()),scaler=copy.deepcopy(scaler.state_dict()),torch_rng=torch.get_rng_state(),sampler_rng=g.get_state(),order=order.clone(),cursor=cursor,updates=4)
with tempfile.TemporaryDirectory() as td:
 p=Path(td)/'checkpoint.pt';torch.save(checkpoint,p);saved=torch.load(p,weights_only=True)
check('AI-30 checkpoint payload keys',set(saved)==set(checkpoint))
for _ in range(4):order,cursor,l=step(bundle,order,cursor);history.append(l)
final=copy.deepcopy(model.state_dict());continued=history[4:]
def replay(restore_optimizer=True):
 m,o,sc,scale,gen=setup();m.load_state_dict(saved['model'])
 if restore_optimizer:o.load_state_dict(saved['optimizer'])
 sc.load_state_dict(saved['scheduler']);scale.load_state_dict(saved['scaler']);gen.set_state(saved['sampler_rng']);torch.set_rng_state(saved['torch_rng']);od=saved['order'].clone();cu=saved['cursor'];losses=[]
 for _ in range(4):od,cu,l=step((m,o,sc,scale,gen),od,cu);losses.append(l)
 return m,losses,od,cu,scale
resumed,losses,od,cu,scal=replay();check('AI-30 exact loss replay',continued==losses)
for key in final:check('AI-30 exact parameter '+key,torch.equal(final[key],resumed.state_dict()[key]))
check('AI-30 sampler cursor replay',torch.equal(order,od) and cursor==cu);check('AI-30 scaler replay',scaler.state_dict()==scal.state_dict())
bad,badloss,_,_,_=replay(False);check('AI-30 omitted optimizer diverges',any(not torch.equal(final[k],bad.state_dict()[k]) for k in final))
# Unequal-microbatch mean gradients must be normalized by the total sample count.
a=nn.Linear(3,2);b=copy.deepcopy(a);xx=x[:5];yy=y[:5];F.cross_entropy(a(xx),yy).backward()
for idx in [slice(0,2),slice(2,5)]: (F.cross_entropy(b(xx[idx]),yy[idx],reduction='sum')/5).backward()
for i,(p,q) in enumerate(zip(a.parameters(),b.parameters())):near(f'AI-30 unequal accumulation {i}',p.grad,q.grad)
# Explicit nonfinite gradient skips a scaler-managed optimizer update.
p=nn.Parameter(torch.tensor(1.));o=torch.optim.SGD([p],lr=.1);sc=torch.amp.GradScaler('cpu',init_scale=8);sc.scale(p*torch.tensor(float('inf'))).backward();sc.step(o);sc.update();check('AI-30 nonfinite update skipped',p.item()==1 and sc.get_scale()==4)
bn=nn.BatchNorm1d(3);bn.requires_grad_(False);before=bn.running_mean.clone();bn.train();bn(x);check('AI-30 freeze does not freeze buffers',not torch.equal(before,bn.running_mean));before=bn.running_mean.clone();bn.eval();bn(x);check('AI-30 eval freezes running stats',torch.equal(before,bn.running_mean))
# Distributed arithmetic illustration; no distributed process execution is claimed.
near('AI-30 weighted worker means',(.5*2+2*3)/5,1.4);check('AI-30 equal worker mean can differ',(.5+2)/2!=1.4)
training=dict(losses=history,resume_losses=losses,missing_optimizer_losses=badloss,checkpoint_keys=sorted(saved),updates=8,exact_resume=True,contract='Actual CPU bfloat16 autocast, AdamW, StepLR, dropout, GradScaler, torch RNG and sampler replay. Four updates then four resumed updates. Exact only for this fixed environment; no CUDA/DDP execution.')
# Reference classification and COCO bounding-box evaluation.
truth=np.array([0,0,1,1]);score=np.array([.1,.4,.35,.8]);pred=score>=.5
near('AI-31 ROC reference',roc_auc_score(truth,score),.75);near('AI-31 average precision reference',average_precision_score(truth,score),5/6);near('AI-31 Brier reference',brier_score_loss(truth,score),.158125);check('AI-31 confusion matrix',confusion_matrix(truth,pred).tolist()==[[2,0],[1,1]])
bins=[];ece=0
for lo,hi in [(0,.5),(.5,1.00001)]:
 m=(score>=lo)&(score<hi);confidence=float(score[m].mean());frequency=float(truth[m].mean());ece+=m.sum()/len(score)*abs(confidence-frequency);bins.append(dict(count=int(m.sum()),confidence=confidence,frequency=frequency))
near('AI-31 two-bin ECE oracle',ece,.0875)
# Held-out calibration split: optimize temperature only. Evaluation is separate.
gen=torch.Generator().manual_seed(44);z=torch.randn(200,generator=gen);labels=torch.bernoulli(z.sigmoid(),generator=gen);raw=3*z
logt=nn.Parameter(torch.tensor(0.));optimizer=torch.optim.LBFGS([logt],max_iter=40,line_search_fn='strong_wolfe')
def objective():
 optimizer.zero_grad();loss=F.binary_cross_entropy_with_logits(raw[:100]/logt.exp(),labels[:100]);loss.backward();return loss
before=objective().item();optimizer.step(objective);temperature=logt.exp().item();after=objective().item();check('AI-31 held-out calibration fit',after<=before and temperature>0)
test_before=F.binary_cross_entropy_with_logits(raw[100:],labels[100:]).item();test_after=F.binary_cross_entropy_with_logits(raw[100:]/temperature,labels[100:]).item();check('AI-31 calibration test finite',math.isfinite(test_after))
dataset=dict(info={},images=[dict(id=1,width=30,height=30),dict(id=2,width=30,height=30)],categories=[dict(id=1,name='car'),dict(id=2,name='absent')],annotations=[dict(id=1,image_id=1,category_id=1,bbox=[0,0,10,10],area=100,iscrowd=0),dict(id=2,image_id=2,category_id=1,bbox=[0,0,10,10],area=100,iscrowd=0)])
dets=[dict(image_id=1,category_id=1,bbox=[0,0,10,10],score=.9),dict(image_id=1,category_id=1,bbox=[0,0,10,10],score=.8),dict(image_id=2,category_id=1,bbox=[0,0,10,10],score=.7)]
with contextlib.redirect_stdout(io.StringIO()):
 coco=COCO();coco.dataset=dataset;coco.createIndex();result=coco.loadRes(dets);ev=COCOeval(coco,result,'bbox');ev.evaluate();ev.accumulate();ev.summarize()
ap=float(ev.stats[0]);near('AI-31 COCO 101-point AP',ap,(51+50*2/3)/101);check('AI-31 absent category excluded',np.all(ev.eval['precision'][:,:,1,:,:]==-1))
# Constant positive metric is not automatically well estimated: sessions are resampling units.
sessions=np.array([.2,.6,.8,1.]);rng=np.random.default_rng(46);draw=sessions[rng.integers(0,4,(2000,4))].mean(1);ci=np.quantile(draw,[.025,.975]).tolist();check('AI-31 group-bootstrap finite bounds',0<=ci[0]<=ci[1]<=1)
# One truth ID across 3 correctly localized frames; predicted IDs 7,8,8.
idtp=2;idfp=1;idfn=1;idf1=2*idtp/(2*idtp+idfp+idfn);mota=1-1/3;near('AI-31 IDF1 global identity oracle',idf1,2/3);near('AI-31 MOTA one switch',mota,2/3)
metrics=dict(roc_auc=.75,average_precision=5/6,brier=.158125,ece=ece,bins=bins,confusion=[[2,0],[1,1]],coco_ap=ap,coco_ap50=float(ev.stats[1]),absent_category_policy='COCO precision -1 entries are excluded, not counted as zero.',temperature=temperature,calibration_nll_before=before,calibration_nll_after=after,test_nll_before=test_before,test_nll_after=test_after,session_means=sessions.tolist(),group_bootstrap_ci=ci,idf1=idf1,mota=mota,contract='scikit-learn '+sklearn.__version__+' and pycocotools 2.0.10. Synthetic fixed examples. COCO bbox defaults including 101 recall points; distinct empty-class and matching policies. Four-session bootstrap is a teaching fixture, not an accuracy guarantee.')
# Actual small trained self-supervised and consistency experiments.
torch.manual_seed(51);base=torch.randn(16,4);v1=base+.03*torch.randn_like(base);v2=base+.03*torch.randn_like(base);encoder=nn.Sequential(nn.Linear(4,12),nn.Tanh(),nn.Linear(12,8));opt=torch.optim.Adam(encoder.parameters(),lr=.02)
def contrast():
 a=F.normalize(encoder(v1),dim=1);b=F.normalize(encoder(v2),dim=1);logits=a@b.T/.2;return (F.cross_entropy(logits,torch.arange(16))+F.cross_entropy(logits.T,torch.arange(16)))/2
curve=[]
for it in range(81):
 loss=contrast();curve.append(loss.item())
 if it<80:opt.zero_grad();loss.backward();opt.step()
check('AI-32 contrastive training reduces objective',curve[-1]<curve[0]);check('AI-32 embedding noncollapse fixture',encoder(base).std(0).mean()>.05)
# Masked linear reconstruction on correlated inputs; train and test are distinct.
torch.manual_seed(53);t=torch.linspace(-1,1,100);data=torch.stack([t,2*t+.01*torch.randn(100),-t],1);net=nn.Linear(2,1);opt=torch.optim.Adam(net.parameters(),lr=.05);masked=[]
for it in range(101):
 out=net(data[:80,:2]).squeeze(1);loss=F.mse_loss(out,data[:80,2]);masked.append(loss.item())
 if it<100:opt.zero_grad();loss.backward();opt.step()
test_mse=F.mse_loss(net(data[80:,:2]).squeeze(1),data[80:,2]).item();check('AI-32 masked objective reduces',masked[-1]<masked[0]);check('AI-32 masked held-out finite',math.isfinite(test_mse))
# Pseudo labels from a deliberately biased teacher reveal confident errors.
p=torch.tensor([.95,.55,.10,.99]);gt=torch.tensor([1,0,0,0]);pseudo=(p>=.5).long();accepted=torch.maximum(p,1-p)>=.9;correct=(pseudo[accepted]==gt[accepted]).float().mean().item();check('AI-32 confident error retained',accepted.tolist()==[True,False,True,True] and correct<1)
student=nn.Linear(1,2);opt=torch.optim.SGD(student.parameters(),lr=.2);features=torch.tensor([[-1.],[-.5],[.5],[1.]]);target=pseudo[accepted];cons=[]
for it in range(61):
 weak=student(features).softmax(-1).detach();strong=student(features+.05).log_softmax(-1);loss=F.cross_entropy(student(features[accepted]),target)+.2*F.kl_div(strong,weak,reduction='batchmean');cons.append(loss.item())
 if it<60:opt.zero_grad();loss.backward();opt.step()
check('AI-32 consistency training objective decreases',cons[-1]<cons[0]);check('AI-32 teacher accuracy known only from audit',correct==float(torch.tensor(2/3,dtype=torch.float32)))
# Active query uncertainty and diversity: one candidate per session under a budget.
candidates=[dict(id=0,p=.51,session='a'),dict(id=1,p=.52,session='a'),dict(id=2,p=.55,session='b'),dict(id=3,p=.99,session='c')];chosen=[];seen=set()
for c in sorted(candidates,key=lambda c:abs(c['p']-.5)):
 if c['session'] not in seen:chosen.append(c['id']);seen.add(c['session'])
 if len(chosen)==2:break
check('AI-32 active query diversity budget',chosen==[0,2])
# Terminal transition must not bootstrap.
q=1.;r=2.;gamma=.9;nxt=3.;alpha=.1;normal=q+alpha*(r+gamma*nxt-q);terminal=q+alpha*(r-q);near('AI-32 nonterminal Q update',normal,1.37);near('AI-32 terminal Q update',terminal,1.1)
learning=dict(contrastive=curve,masked=masked,masked_test_mse=test_mse,consistency=cons,pseudo_probabilities=p.tolist(),pseudo_labels=pseudo.tolist(),accepted=accepted.tolist(),audited_precision=correct,active_selected=chosen,q_nonterminal=normal,q_terminal=terminal,contract='Synthetic fixed data. Real CPU optimizer steps for contrastive, masked reconstruction and pseudo-label consistency objectives. No full SimCLR/MAE/FixMatch reproduction or ADAS accuracy claim. Active selection and Q-learning are explicitly bounded arithmetic exercises.')
report=dict(environment=dict(torch=torch.__version__,sklearn=sklearn.__version__,device='CPU',threads=1),source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),passed=sum(c['passed'] for c in checks),checks=checks,observations=dict(training=training,metrics=metrics,learning=learning))
(R/'project/training/native-results.json').write_text(json.dumps(report,indent=2));print(json.dumps(dict(passed=report['passed'],checks=len(checks))))
