"""Reproducible CPU experiments for AI-14–17; no target-device performance claims."""
import copy,hashlib,json,math,platform
from pathlib import Path
import torch
from torch import nn
import torch.nn.functional as F
R=Path(__file__).resolve().parents[2];torch.set_default_dtype(torch.float64);torch.set_num_threads(1);checks=[];obs={}
def check(name,ok):
 checks.append(dict(name=name,passed=bool(ok)))
 if not ok:raise AssertionError(name)
def close(name,a,b,atol=1e-9,rtol=1e-7):check(name,torch.allclose(torch.as_tensor(a),torch.as_tensor(b),atol=atol,rtol=rtol))
def setup(kind):
 p=nn.Parameter(torch.tensor(1.));q=nn.Parameter(torch.tensor(2.));o=torch.optim.SGD([{'params':[p],'lr':.1},{'params':[q],'lr':.01}],momentum=.9)
 factories={'step':lambda:torch.optim.lr_scheduler.StepLR(o,3,.5),'exponential':lambda:torch.optim.lr_scheduler.ExponentialLR(o,.9),'cosine':lambda:torch.optim.lr_scheduler.CosineAnnealingLR(o,12),'warmup':lambda:torch.optim.lr_scheduler.LambdaLR(o,lambda i:min(1.,(i+1)/3)),'plateau':lambda:torch.optim.lr_scheduler.ReduceLROnPlateau(o,mode='min',factor=.5,patience=1,threshold=0.,threshold_mode='abs'),'onecycle':lambda:torch.optim.lr_scheduler.OneCycleLR(o,max_lr=[.1,.01],total_steps=12,pct_start=.25,div_factor=10,final_div_factor=100),'restarts':lambda:torch.optim.lr_scheduler.CosineAnnealingWarmRestarts(o,4)}
 return p,q,o,factories[kind]()
metrics=[1.,.9,.9,.91,.88,.88,.89,.9,.85,.85,.86,.87]
def advance(kind,p,q,o,s,i):
 rates=[g['lr'] for g in o.param_groups];momentum=[g['momentum'] for g in o.param_groups];p.grad=torch.tensor(.2+.01*i);q.grad=torch.tensor(-.1);o.step();s.step(metrics[i]) if kind=='plateau' else s.step();return dict(update=i+1,rates=rates,momentum=momentum,parameters=[p.item(),q.item()])
records={}
for kind in ['step','exponential','cosine','warmup','plateau','onecycle','restarts']:
 p,q,o,s=setup(kind);rows=[advance(kind,p,q,o,s,i) for i in range(12)];records[kind]=rows
 check('AI-14 '+kind+' finite rates',all(math.isfinite(v) and v>=0 for r in rows for v in r['rates']));close('AI-14 '+kind+' group ratio',[r['rates'][0] for r in rows],[10*r['rates'][1] for r in rows])
 for i,r in enumerate(rows):
  formula={'step':.1*.5**(i//3),'exponential':.1*.9**i,'cosine':.05*(1+math.cos(math.pi*i/12)),'warmup':.1*min(1.,(i+1)/3),'restarts':.05*(1+math.cos(math.pi*(i%4)/4))}
  if kind in formula:close('AI-14 '+kind+' formula '+str(i),r['rates'][0],formula[kind])
 p,q,o,s=setup(kind)
 for i in range(5):advance(kind,p,q,o,s,i)
 saved=(p.detach().clone(),q.detach().clone(),copy.deepcopy(o.state_dict()),copy.deepcopy(s.state_dict()));a,b,oo,ss=setup(kind)
 with torch.no_grad():a.copy_(saved[0]);b.copy_(saved[1])
 ss.load_state_dict(saved[3]);oo.load_state_dict(saved[2]);resumed=[advance(kind,a,b,oo,ss,i) for i in range(5,12)]
 for key in ['parameters','rates','momentum']:close('AI-14 '+kind+' resume '+key,[r[key] for r in resumed],[r[key] for r in rows[5:]],0,0)
close('AI-14 plateau patience',[r['rates'][0] for r in records['plateau'][:5]],[.1,.1,.1,.1,.05]);close('AI-14 OneCycle first',records['onecycle'][0]['rates'][0],.01);close('AI-14 OneCycle peak',records['onecycle'][2]['rates'][0],.1);close('AI-14 OneCycle last',records['onecycle'][-1]['rates'][0],.0001)
m=nn.Linear(1,1,bias=False);swa=torch.optim.swa_utils.AveragedModel(m);ema=torch.optim.swa_utils.AveragedModel(m,avg_fn=torch.optim.swa_utils.get_ema_avg_fn(.8));averages=[]
for value in [1.,3.,5.]:
 with torch.no_grad():m.weight.fill_(value)
 swa.update_parameters(m);ema.update_parameters(m);averages.append(dict(weight=value,swa=swa.module.weight.item(),ema=ema.module.weight.item()))
close('AI-14 SWA mean',averages[-1]['swa'],3.);close('AI-14 EMA first-copy convention',averages[-1]['ema'],2.12)
obs['schedules']=dict(rows=records,validation_metrics=metrics,averages=averages,contract='12 updates; rates recorded before optimizer.step, scheduler afterward; plateau uses validation metric. SGD momentum .9, except OneCycle controls momentum. Two parameter groups.')
def depth_run(kind,seed):
 torch.manual_seed(seed);x=torch.randn(128,64,requires_grad=True);acts=[x];weights=[];rows=[]
 for depth in range(6):
  w=torch.empty(64,64);fn={'zero':lambda:nn.init.zeros_(w),'small':lambda:nn.init.normal_(w,std=.01),'large':lambda:nn.init.normal_(w,std=.5),'xavier':lambda:nn.init.xavier_normal_(w),'he':lambda:nn.init.kaiming_normal_(w,nonlinearity='relu'),'orthogonal':lambda:nn.init.orthogonal_(w,gain=math.sqrt(2))};fn[kind]();w.requires_grad_();weights.append(w);z=F.linear(acts[-1],w);a=F.relu(z);a.retain_grad();acts.append(a)
  rows.append(dict(layer=depth+1,weight_variance=w.var(unbiased=False).item(),pre_mean=z.mean().item(),pre_variance=z.var(unbiased=False).item(),post_mean=a.mean().item(),post_variance=a.var(unbiased=False).item(),post_second_moment=a.square().mean().item(),zero_fraction=(a==0).double().mean().item()))
 acts[-1].sum().backward()
 for i,r in enumerate(rows):r.update(activation_gradient_rms=acts[i+1].grad.square().mean().sqrt().item(),weight_gradient_rms=weights[i].grad.square().mean().sqrt().item())
 return dict(seed=seed,rows=rows,input_gradient_rms=x.grad.square().mean().sqrt().item())
init={k:[depth_run(k,s) for s in [11,29,47]] for k in ['zero','small','xavier','he','orthogonal','large']}
for k,runs in init.items():
 check('AI-15 '+k+' finite statistics',all(math.isfinite(v) for run in runs for row in run['rows'] for v in row.values()));close('AI-15 '+k+' seed replay',[r['post_second_moment'] for r in runs[0]['rows']],[r['post_second_moment'] for r in depth_run(k,11)['rows']],0,0)
check('AI-15 zero signal and gradient',all(r['input_gradient_rms']==0 and r['rows'][-1]['post_second_moment']==0 for r in init['zero']));check('AI-15 small collapses',all(init['small'][i]['rows'][-1]['post_second_moment']<init['he'][i]['rows'][-1]['post_second_moment']*1e-6 for i in range(3)));check('AI-15 large amplifies',all(init['large'][i]['rows'][-1]['post_second_moment']>init['he'][i]['rows'][-1]['post_second_moment']*1e3 for i in range(3)))
w=torch.full((2,3),.1,requires_grad=True);F.relu(w@torch.tensor([1.,2.,3.])).sum().backward();close('AI-15 symmetric units gradient',w.grad[0],w.grad[1])
for name,fn,var in [('xavier',lambda w:nn.init.xavier_uniform_(w),1/128),('he',lambda w:nn.init.kaiming_uniform_(w,nonlinearity='relu'),2/128)]:
 torch.manual_seed(71);w=torch.empty(128,128);fn(w);check('AI-15 '+name+' weight variance',abs(w.var(unbiased=False).item()/var-1)<.04)
obs['initialization']=dict(runs=init,width=64,batch=128,depth=6,seeds=[11,29,47],contract='Six bias-free 64x64 linear/ReLU layers, standard-normal input, sum-of-final-activations backward probe. Variance differs from second moment. No universal convergence guarantee.')
x=torch.arange(32.).reshape(2,4,2,2)/4;eps=1e-5;gamma=torch.tensor([1.,2.,3.,4.]);beta=torch.tensor([.5,-.5,1.,-1.]);mean=x.mean((0,2,3));var=x.var((0,2,3),unbiased=False);bn=nn.BatchNorm2d(4,eps=eps,momentum=.1)
with torch.no_grad():bn.weight.copy_(gamma);bn.bias.copy_(beta)
y=bn(x);manual=(x-mean[None,:,None,None])/torch.sqrt(var[None,:,None,None]+eps)*gamma[None,:,None,None]+beta[None,:,None,None];close('AI-16 BN train axes',y,manual);close('AI-16 running mean',bn.running_mean,.1*mean);close('AI-16 running unbiased variance',bn.running_var,.9+.1*x.var((0,2,3),unbiased=True));bn.eval();ye=bn(x);close('AI-16 eval saved statistics',ye,(x-bn.running_mean[None,:,None,None])/torch.sqrt(bn.running_var[None,:,None,None]+eps)*gamma[None,:,None,None]+beta[None,:,None,None]);check('AI-16 train differs eval',not torch.allclose(y,ye))
spatial={}
for groups in [1,2,4]:
 out=nn.GroupNorm(groups,4,eps=eps,affine=False)(x);v=x.reshape(2,groups,-1);expected=((v-v.mean(-1,keepdim=True))/torch.sqrt(v.var(-1,unbiased=False,keepdim=True)+eps)).reshape_as(x);close('AI-16 GN manual '+str(groups),out,expected);spatial['group'+str(groups)]=out.tolist()
check('AI-16 wrong LN axis',not torch.allclose(F.layer_norm(x,(2,),eps=eps),F.layer_norm(x,(4,2,2),eps=eps)));close('AI-16 GN1 LN endpoint',nn.GroupNorm(1,4,eps=eps,affine=False)(x),F.layer_norm(x,(4,2,2),eps=eps));close('AI-16 GNC IN endpoint',nn.GroupNorm(4,4,eps=eps,affine=False)(x),nn.InstanceNorm2d(4,eps=eps,affine=False,track_running_stats=False)(x));rms=nn.RMSNorm((2,2),eps=eps,elementwise_affine=False)(x);close('AI-16 RMS axes',rms,x/torch.sqrt(x.square().mean((-2,-1),keepdim=True)+eps));check('AI-16 RMS nonzero mean',rms.mean().abs()>.1)
nostats=nn.BatchNorm2d(4,eps=eps,affine=False,track_running_stats=False).eval();close('AI-16 eval without running stats',nostats(x),(x-mean[None,:,None,None])/torch.sqrt(var[None,:,None,None]+eps))
try:nn.BatchNorm2d(4)(torch.ones(1,4,1,1));bad=False
except ValueError:bad=True
check('AI-16 one statistical value rejected',bad);close('AI-16 constant group finite',nn.GroupNorm(2,4,affine=False)(torch.ones_like(x)),torch.zeros_like(x))
torch.manual_seed(3);conv=nn.Conv2d(4,4,1,bias=True);a=bn.weight/torch.sqrt(bn.running_var+eps);wf=conv.weight*a[:,None,None,None];bf=(conv.bias-bn.running_mean)*a+bn.bias;close('AI-16 Conv-BN eval folding',bn(conv(x)),F.conv2d(x,wf,bf));check('AI-16 train folding invalid',not torch.allclose(bn.train()(conv(x)),F.conv2d(x,wf,bf)))
frozen=nn.BatchNorm2d(4).requires_grad_(False);before=frozen.running_mean.clone();frozen(x);check('AI-16 frozen params mutable buffers',not torch.equal(before,frozen.running_mean))
obs['normalization']=dict(shape=list(x.shape),input=x.tolist(),mean=mean.tolist(),biased_variance=var.tolist(),running_mean=(.1*mean).tolist(),running_variance=(.9+.1*x.var((0,2,3),unbiased=True)).tolist(),gamma=gamma.tolist(),beta=beta.tolist(),epsilon=eps,batch_train=y.tolist(),batch_eval=ye.tolist(),**spatial,rms=rms.tolist(),contract='Input arange(32)/4; NCHW [2,4,2,2]; BN training biased variance, running unbiased variance, momentum .1; other comparisons affine-disabled; RMS normalizes H,W.')
g=torch.Generator().manual_seed(2027);xt=torch.linspace(-1,1,24)[:,None];yt=torch.sin(3*xt)+.2*torch.randn(24,1,generator=g);xv=torch.linspace(-.98,.98,64)[:,None];yv=torch.sin(3*xv)+.2*torch.randn(64,1,generator=g);xe=torch.linspace(-.99,.99,80)[:,None];ytest=torch.sin(3*xe)+.2*torch.randn(80,1,generator=g)
class Model(nn.Module):
 def __init__(self,width=64,drop=0):
  super().__init__();self.net=nn.Sequential(nn.Linear(1,width),nn.Tanh(),nn.Dropout(drop),nn.Linear(width,width),nn.Tanh(),nn.Dropout(drop),nn.Linear(width,1))
 def forward(self,x):return self.net(x)
def fit(kind,seed):
 torch.manual_seed(seed);model=Model(4 if kind=='small' else 64,.15 if kind=='dropout' else 0);opt=torch.optim.Adam(model.parameters(),lr=.01,weight_decay=.01 if kind=='l2' else 0);rows=[];best=float('inf');best_state=None;best_epoch=0;bad=0;stop=None
 for epoch in range(1001):
  model.eval()
  with torch.no_grad():tr=F.mse_loss(model(xt),yt).item();va=F.mse_loss(model(xv),yv).item()
  if va<best-1e-6:best=va;best_epoch=epoch;best_state=copy.deepcopy(model.state_dict());bad=0
  else:bad+=1
  if stop is None and bad>=80:stop=epoch;early_state=copy.deepcopy(best_state);early_best=best_epoch
  if epoch%20==0:rows.append(dict(epoch=epoch,train_mse=tr,validation_mse=va))
  if epoch==1000:break
  model.train();opt.zero_grad();F.mse_loss(model(xt),yt).backward();opt.step()
 if stop is None:stop=1000;early_state=copy.deepcopy(best_state);early_best=best_epoch
 model.eval()
 with torch.no_grad():final_test=F.mse_loss(model(xe),ytest).item()
 model.load_state_dict(early_state);model.eval()
 with torch.no_grad():early_test=F.mse_loss(model(xe),ytest).item();early_val=F.mse_loss(model(xv),yv).item()
 return dict(seed=seed,curve=rows,early_stop_epoch=stop,early_best_epoch=early_best,early_validation_mse=early_val,final_test_mse=final_test,early_test_mse=early_test)
regular={k:[fit(k,s) for s in [7,19,31]] for k in ['plain','l2','dropout','small']}
for k,runs in regular.items():
 for r in runs:check('AI-17 '+k+' finite seed '+str(r['seed']),all(math.isfinite(v) for row in r['curve'] for v in row.values()));check('AI-17 '+k+' early policy '+str(r['seed']),r['early_best_epoch']<=r['early_stop_epoch']<=1000)
check('AI-17 plain learns training',all(r['curve'][-1]['train_mse']<.1*r['curve'][0]['train_mse'] for r in regular['plain']));check('AI-17 observed generalization gap',all(r['curve'][-1]['validation_mse']>r['curve'][-1]['train_mse'] for r in regular['plain']))
torch.manual_seed(99);d=F.dropout(torch.ones(10000),p=.25,training=True);check('AI-17 dropout values',set(d.tolist())<={0.,4/3});check('AI-17 dropout empirical expectation',abs(d.mean().item()-1)<.03);close('AI-17 dropout eval',F.dropout(torch.tensor([1.,2.]),p=.25,training=False),[1.,2.]);w=torch.tensor([2.,-3.],requires_grad=True);close('AI-17 L1 gradient',torch.autograd.grad(.1*w.abs().sum(),w)[0],[.1,-.1]);close('AI-17 half L2 gradient',torch.autograd.grad(.05*w.square().sum(),w)[0],[.2,-.3]);close('AI-17 drop-path mask',torch.ones(2,2)+torch.tensor([[2.,4.],[6.,8.]])*torch.tensor([[1.],[0.]])/.5,[[5.,9.],[1.,1.]])
model=Model(4);backbone=model.net[:5];head=model.net[5:];backbone.requires_grad_(False);before=[p.clone() for p in backbone.parameters()];opt=torch.optim.SGD(head.parameters(),lr=.1);opt.zero_grad();F.mse_loss(model(xt),yt).backward();opt.step();check('AI-17 frozen backbone unchanged',all(torch.equal(a,b) for a,b in zip(before,backbone.parameters())));check('AI-17 frozen backbone gradients',all(p.grad is None for p in backbone.parameters()))
obs['regularization']=dict(runs=regular,train_count=24,validation_count=64,test_count=80,epochs=1000,seeds=[7,19,31],noise_std=.2,contract='Fixed noisy sin(3x) regression, same data/initialization per seed across width64 variants. Adam .01; coupled L2 .01 or dropout .15; small width4. Eval-mode curves every20 epochs. Early patience80, min_delta1e-6; candidate frozen at first stop, continued trajectory diagnostic only. Final test never used in selection. No universal method ranking.')
report=dict(source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),environment=dict(python=platform.python_version(),torch=torch.__version__,dtype='float64',device='CPU'),passed=len(checks),checks=checks,observations=obs);(R/'project/stability/native-results.json').write_text(json.dumps(report,indent=2,allow_nan=False));print(json.dumps(dict(passed=len(checks),environment=report['environment'])))
