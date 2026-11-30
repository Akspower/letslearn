"""Reproducible CPU reference checks for AI-09–13. No board timing claims."""
import json, math, platform
from pathlib import Path
import torch
import torch.nn.functional as F
R=Path(__file__).resolve().parents[2]
torch.set_default_dtype(torch.float64);torch.set_num_threads(1)
checks=[];obs={}
def check(name,ok):
 ok=bool(ok);checks.append(dict(name=name,passed=ok))
 if not ok: raise AssertionError(name)
def close(name,a,b,atol=1e-7):check(name,torch.allclose(torch.as_tensor(a),torch.as_tensor(b),atol=atol,rtol=1e-6))
def fd(fn,x):
 ans=torch.zeros_like(x);h=1e-5
 for i in range(x.numel()):
  a=x.detach().clone();b=a.clone();a.flatten()[i]+=h;b.flatten()[i]-=h;ans.flatten()[i]=(fn(a)-fn(b))/(2*h)
 return ans
# Shared node u=xy, outputs u+x*x and u+y.
def graph(x):
 u=x[0]*x[1];return torch.stack([u+x[0]**2,u+x[1]])
x=torch.tensor([2.,3.],requires_grad=True);J=torch.func.jacrev(graph)(x)
close('AI-09 shared Jacobian',J,[[7.,2.],[3.,3.]])
_,jvp=torch.func.jvp(graph,(x,),(torch.tensor([1.,-1.]),));_,pull=torch.func.vjp(graph,x);vjp=pull(torch.tensor([2.,-1.]))[0]
close('AI-09 JVP',jvp,[5.,0.]);close('AI-09 VJP',vjp,[11.,1.]);close('AI-09 finite difference VJP',vjp,fd(lambda a:(graph(a)*torch.tensor([2.,-1.])).sum(),x))
a=torch.tensor(2.,requires_grad=True);b=a*3;b.retain_grad();(b*b).backward();close('AI-09 nonleaf retained gradient',b.grad,12.);check('AI-09 leaf contract',a.is_leaf and not b.is_leaf)
(a*a).backward();close('AI-09 accumulation',a.grad,40.);a.grad=None;(a*a).backward();close('AI-09 reset',a.grad,4.)
d=a.detach();check('AI-09 detach shared storage',d.data_ptr()==a.data_ptr() and not d.requires_grad)
with torch.no_grad(): q=a*5
check('AI-09 no-grad result',not q.requires_grad)
u=torch.tensor(3.,requires_grad=True);z=torch.autograd.grad(a*0,(a,u),allow_unused=True);check('AI-09 disconnected versus zero',z[0].item()==0 and z[1] is None)
obs['graph']=dict(input=[2,3],jacobian=J.tolist(),jvp=jvp.tolist(),vjp=vjp.tolist())
# Convolution and overlapping pool gradients.
x=torch.tensor([1.,2.,3.],requires_grad=True);k=torch.tensor([2.,-1.],requires_grad=True);up=torch.tensor([3.,5.])
def conv(a,b):return F.conv1d(a[None,None],b[None,None]).flatten()
y=conv(x,k);dx,dk=torch.autograd.grad((y*up).sum(),(x,k));close('AI-10 conv input',dx,[6.,7.,-5.]);close('AI-10 conv kernel',dk,[13.,21.]);close('AI-10 conv input FD',dx,fd(lambda a:(conv(a,k)*up).sum(),x));close('AI-10 conv kernel FD',dk,fd(lambda b:(conv(x,b)*up).sum(),k))
p=torch.tensor([1.,3.,2.],requires_grad=True);mg=torch.autograd.grad(F.max_pool1d(p[None,None],2,1).sum(),p)[0];ag=torch.autograd.grad(F.avg_pool1d(p[None,None],2,1).sum(),p)[0]
close('AI-10 overlapping max pool',mg,[0.,2.,0.]);close('AI-10 overlapping average pool',ag,[.5,1.,.5])
p=torch.tensor(-2.,requires_grad=True);close('AI-10 dead ReLU',torch.autograd.grad(F.relu(p),p)[0],0.)
p=torch.tensor(0.,requires_grad=True);v=p.sqrt();g=torch.autograd.grad(v,p)[0];check('AI-10 finite forward nonfinite derivative',torch.isfinite(v) and not torch.isfinite(g))
try:q.backward();disconnected=False
except RuntimeError:disconnected=True
check('AI-10 disconnected backward error',disconnected)
p=torch.nn.Parameter(torch.tensor([1.,1.]));p.grad=torch.tensor([3.,4.]);norm=torch.nn.utils.clip_grad_norm_([p],1.);close('AI-10 global norm',norm,5.);close('AI-10 clipped vector',p.grad,[.6,.8],1e-6)
p.grad=torch.tensor([float('inf'),1.])
try:torch.nn.utils.clip_grad_norm_([p],1.,error_if_nonfinite=True);bad=False
except RuntimeError:bad=True
check('AI-10 nonfinite clipping rejection',bad)
r=torch.tensor(2.,requires_grad=True);close('AI-10 residual addition',torch.autograd.grad(r+3*r,r)[0],4.)
obs['gradient_flow']=dict(conv_input=dx.tolist(),conv_kernel=dk.tolist(),max_pool=mg.tolist(),average_pool=ag.tolist(),half_slopes=[.5**i for i in range(11)],double_slopes=[2**i for i in range(11)])
# Curves and finite differences away from kinks.
funcs={'sigmoid':torch.sigmoid,'tanh':torch.tanh,'relu':F.relu,'leakyrelu':lambda x:F.leaky_relu(x,.1),'prelu':lambda x:F.prelu(x,torch.tensor(.2)),'elu':F.elu,'selu':F.selu,'gelu':F.gelu,'gelu_tanh':lambda x:F.gelu(x,approximate='tanh'),'silu':F.silu,'mish':F.mish,'softplus':F.softplus,'hardsigmoid':F.hardsigmoid,'hardswish':F.hardswish,'hardtanh':F.hardtanh}
curves={}
for name,fn in funcs.items():
 x=torch.linspace(-6,6,121,requires_grad=True);y=fn(x);g=torch.autograd.grad(y.sum(),x)[0];curves[name]=dict(x=x.tolist(),value=y.tolist(),gradient=g.tolist())
 for at in [-2.3,.7]:
  v=torch.tensor(at,requires_grad=True);close('AI-11 '+name+' FD '+str(at),torch.autograd.grad(fn(v),v)[0],fd(fn,v))
p=torch.tensor(.2,requires_grad=True);close('AI-11 learned PReLU slope',torch.autograd.grad(F.prelu(torch.tensor(-2.),p),p)[0],-2.)
close('AI-11 SELU constants',F.selu(torch.tensor(-1.)),1.0507009873554805*1.6732632423543772*math.expm1(-1))
x=torch.tensor([.4,-.3,1.2]);s=torch.softmax(x,0);close('AI-11 coupled softmax Jacobian',torch.func.jacrev(lambda z:torch.softmax(z,0))(x),torch.diag(s)-s[:,None]*s[None,:])
x=torch.tensor([1000.,-1000.]);check('AI-11 log-softmax underflow safety',torch.isfinite(F.log_softmax(x,0)).all() and not torch.isfinite(torch.log(torch.softmax(x,0))).all())
obs['activations']=curves
# Loss contracts.
logits=torch.zeros((2,2));target=torch.tensor([0,1]);weights=torch.tensor([1.,3.]);ce=F.cross_entropy(logits,target,weight=weights)
close('AI-12 weighted CE denominator',ce,math.log(2));close('AI-12 smoothed CE zero logits',F.cross_entropy(logits,target,label_smoothing=.2),math.log(2))
close('AI-12 extreme logits BCE',F.binary_cross_entropy_with_logits(torch.tensor([1000.,-1000.]),torch.tensor([1.,0.])),0.)
close('AI-12 positive weight',F.binary_cross_entropy_with_logits(torch.tensor(0.),torch.tensor(1.),pos_weight=torch.tensor(3.)),3*math.log(2))
close('AI-12 Huber scale',F.huber_loss(torch.tensor(3.),torch.tensor(0.),delta=2),4.);close('AI-12 SmoothL1 scale',F.smooth_l1_loss(torch.tensor(3.),torch.tensor(0.),beta=2),2.)
def focal(x):return .25*(1-torch.sigmoid(x))**2*F.softplus(-x)
def dice(p):return 1-(2*p[0]+1e-6)/(p.sum()+1+1e-6)
close('AI-12 focal value',focal(torch.tensor(0.)),math.log(2)/16);close('AI-12 Dice value',dice(torch.tensor([.8,.2])),1-(1.6+1e-6)/(2+1e-6))
close('AI-12 empty Dice convention',1-torch.tensor(1e-6)/(torch.tensor(0.)+1e-6),0.)
for name,fn,x in [('focal',focal,torch.tensor(.7)),('Dice',dice,torch.tensor([.7,.2])),('MSE',lambda x:x*x,torch.tensor(.7)),('MAE',torch.abs,torch.tensor(.7)),('Huber',lambda x:F.huber_loss(x,torch.zeros_like(x)),torch.tensor(.7))]:
 x.requires_grad_();close('AI-12 '+name+' gradient',torch.autograd.grad(fn(x),x)[0],fd(fn,x))
def ious(a,b):
 if not torch.isfinite(a).all() or not torch.isfinite(b).all() or (a[2:]<=a[:2]).any() or (b[2:]<=b[:2]).any():raise ValueError('invalid box')
 wh=(torch.minimum(a[2:],b[2:])-torch.maximum(a[:2],b[:2])).clamp_min(0);inter=wh.prod();area=lambda z:(z[2:]-z[:2]).prod();union=area(a)+area(b)-inter;iou=inter/union
 enc=torch.maximum(a[2:],b[2:])-torch.minimum(a[:2],b[:2]);giou=iou-(enc.prod()-union)/enc.prod();rho=(((a[:2]+a[2:])-(b[:2]+b[2:]))/2).square().sum();diou=iou-rho/enc.square().sum()
 aw,ah=a[2:]-a[:2];bw,bh=b[2:]-b[:2];v=4/math.pi**2*(torch.atan(bw/bh)-torch.atan(aw/ah))**2;alpha=v/(1-iou+v+1e-12);return [1-iou,1-giou,1-diou,1-diou+alpha*v]
a=torch.tensor([.2,.1,1.4,1.5],requires_grad=True);b=torch.tensor([0.,0.,1.,1.])
for i,name in enumerate(['IoU','GIoU','DIoU','CIoU']):close('AI-12 '+name+' gradient',torch.autograd.grad(ious(a,b)[i],a)[0],fd(lambda z:ious(z,b)[i],a),1e-6)
close('AI-12 disjoint GIoU',ious(torch.tensor([0.,0.,1.,1.]),torch.tensor([2.,0.,3.,1.]))[1],4/3)
for badbox in [[0.,0.,0.,1.],[1.,0.,0.,1.],[0.,0.,float('nan'),1.]]:
 try:ious(torch.tensor(badbox),b);bad=False
 except ValueError:bad=True
 check('AI-12 invalid box '+str(badbox),bad)
check('AI-12 all-ignored mean is NaN',torch.isnan(F.cross_entropy(logits,torch.tensor([-100,-100]))))
check('AI-12 double softmax changes objective',not torch.allclose(F.cross_entropy(torch.tensor([[3.,0.]]),torch.tensor([0])),F.cross_entropy(torch.softmax(torch.tensor([[3.,0.]]),1),torch.tensor([0]))))
close('AI-12 contrastive similar label1',torch.tensor(.5)**2,.25);close('AI-12 contrastive different label0',torch.relu(torch.tensor(1.-.5))**2,.25)
a=torch.tensor([0.,0.],requires_grad=True);p=torch.tensor([1.,0.]);n=torch.tensor([.5,0.]);trip=torch.relu((a-p).square().sum()-(a-n).square().sum()+.2);close('AI-12 squared triplet active',trip,.95);close('AI-12 squared triplet gradient',torch.autograd.grad(trip,a)[0],[-1.,0.])
close('AI-12 Euclidean triplet inactive',F.triplet_margin_loss(torch.tensor([[0.,0.]]),torch.tensor([[.1,0.]]),torch.tensor([[3.,0.]]),margin=1.),0.)
close('AI-12 angular identity',math.cos(.4)*math.cos(.3)-math.sin(.4)*math.sin(.3),math.cos(.7))
obs['losses']=dict(weighted_ce=ce.item(),focal=focal(torch.tensor(0.)).item(),dice=dice(torch.tensor([.8,.2])).item(),angular_logit=16*math.cos(.7),ciou_convention='Differentiates alpha; epsilon 1e-12 in alpha denominator. Rejects invalid boxes.')
# Independent recurrences against actual optimizer state.
grads=[[.3,-.7],[-.2,.5],[.4,.1]];trajectories={}
constructors={'sgd':lambda p:torch.optim.SGD([p],lr=.1),'momentum':lambda p:torch.optim.SGD([p],lr=.1,momentum=.9),'nesterov':lambda p:torch.optim.SGD([p],lr=.1,momentum=.9,nesterov=True),'adagrad':lambda p:torch.optim.Adagrad([p],lr=.1,eps=1e-10),'rmsprop':lambda p:torch.optim.RMSprop([p],lr=.1,alpha=.99,eps=1e-8),'adam':lambda p:torch.optim.Adam([p],lr=.1),'adamw':lambda p:torch.optim.AdamW([p],lr=.1,weight_decay=.1)}
import copy
for name,ctor in constructors.items():
 p=torch.nn.Parameter(torch.tensor([1.,-2.]));opt=ctor(p);manual=[1.,-2.];m=[0.,0.];v=[0.,0.];traj=[]
 for step,g in enumerate(grads,1):
  p.grad=torch.tensor(g);opt.step();traj.append(p.detach().tolist())
  for j in range(2):
   if name=='sgd':update=g[j]
   elif name in ['momentum','nesterov']:
    m[j]=.9*m[j]+g[j];update=m[j] if name=='momentum' else g[j]+.9*m[j]
   elif name=='adagrad':v[j]+=g[j]**2;update=g[j]/(math.sqrt(v[j])+1e-10)
   elif name=='rmsprop':v[j]=.99*v[j]+.01*g[j]**2;update=g[j]/(math.sqrt(v[j])+1e-8)
   else:
    m[j]=.9*m[j]+.1*g[j];v[j]=.999*v[j]+.001*g[j]**2;update=(m[j]/(1-.9**step))/(math.sqrt(v[j]/(1-.999**step))+1e-8)
    if name=='adamw':manual[j]*=.99
   manual[j]-=.1*update
  close('AI-13 '+name+' update '+str(step),p.detach(),manual)
  if name in ['adam','adamw']:close('AI-13 '+name+' moment '+str(step),opt.state[p]['exp_avg'],m)
 trajectories[name]=traj
p=torch.nn.Parameter(torch.tensor([1.,-2.]));o=torch.optim.Adam([p],lr=.1);p.grad=torch.tensor(grads[0]);o.step();saved=copy.deepcopy(o.state_dict());q=torch.nn.Parameter(p.detach().clone());rest=torch.optim.Adam([q],lr=.1);rest.load_state_dict(saved);freshp=torch.nn.Parameter(p.detach().clone());fresh=torch.optim.Adam([freshp],lr=.1)
for v,opt in [(p,o),(q,rest),(freshp,fresh)]:v.grad=torch.tensor(grads[1]);opt.step()
close('AI-13 state restore parity',p.detach(),q.detach());check('AI-13 weights only changes path',not torch.allclose(p,freshp))
p=torch.nn.Parameter(torch.tensor([4.,-3.]));opt=torch.optim.LBFGS([p],lr=1.,max_iter=20,tolerance_grad=1e-10);calls=[0]
def closure():
 calls[0]+=1;opt.zero_grad();l=((p-torch.tensor([1.,2.]))**2).sum();l.backward();return l
opt.step(closure);close('AI-13 LBFGS solution',p.detach(),[1.,2.]);check('AI-13 LBFGS repeated closure',calls[0]>1)
obs['optimizers']=dict(initial=[1.,-2.],gradients=grads,trajectories=trajectories,lbfgs_calls=calls[0])
report=dict(environment=dict(python=platform.python_version(),torch=torch.__version__,device='CPU',dtype='float64'),passed=len(checks),checks=checks,observations=obs)
(R/'project/mechanics').mkdir(exist_ok=True);(R/'project/mechanics/native-results.json').write_text(json.dumps(report,indent=2,allow_nan=False));print(json.dumps(dict(passed=len(checks),environment=report['environment'])))
