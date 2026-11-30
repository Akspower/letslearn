"""Actual CPU PyTorch checks with independent tiny numeric references. No dataset/model download."""
import copy, json, math, pathlib, hashlib, io
import torch
import torch.nn.functional as F
torch.set_num_threads(1); torch.manual_seed(9075); torch.use_deterministic_algorithms(True)
torch.set_default_dtype(torch.float64)
checks=[];metrics={}
def check(name,ok):
    if not bool(ok): raise AssertionError(name)
    checks.append(name)
def close(a,b):return torch.allclose(torch.as_tensor(a),torch.as_tensor(b),atol=1e-9,rtol=1e-7)
# VFY-07: independent hand convolution, border, shape, stride, derivative and invalid input.
x=torch.arange(1.,10.).reshape(1,1,3,3);k=torch.tensor([[[[1.,0.],[0.,-1.]]]])
check('conv hand oracle four values -4',close(F.conv2d(x,k),torch.full((1,1,2,2),-4.)))
check('conv stride2 shape/value',close(F.conv2d(x,k,stride=2),torch.tensor([[[[-4.]]]])))
check('conv zero padding top-left -1',F.conv2d(x,k,padding=1)[0,0,0,0]==-1)
check('noncontiguous transpose equals contiguous copy',close(F.conv2d(x.transpose(2,3),k),F.conv2d(x.transpose(2,3).contiguous(),k)))
check('max pool hand9',F.max_pool2d(x,3).item()==9)
check('average pool hand5',F.avg_pool2d(x,3).item()==5)
check('min pooling via negated max hand1',(-F.max_pool2d(-x,3)).item()==1)
check('float32 parity with explicit tolerance',torch.allclose(F.conv2d(x.float(),k.float()).double(),F.conv2d(x,k),atol=1e-6,rtol=1e-5))
z=torch.tensor([-1.,2.],requires_grad=True)
check('smooth composite gradcheck float64',torch.autograd.gradcheck(lambda a:torch.sigmoid(a).sum(),(z,)))
q=torch.tensor(0.,requires_grad=True);F.relu(q).backward();check('ReLU framework subgradient0 not differentiability proof',q.grad.item()==0)
check('NaN propagates and must fail finite gate',not torch.isfinite(F.conv2d(x*float('nan'),k)).all())
try:F.conv2d(x,k.to(torch.int64));bad=False
except RuntimeError:bad=True
check('dtype mismatch raises',bad)
check('float64 underflow observed as zero', (torch.tensor(1e-300)*torch.tensor(1e-300)).item()==0)
check('float64 overflow caught by finite gate',not torch.isfinite(torch.tensor(1e308)*torch.tensor(1e308)))
# VFY-08: hand activations/loss/update; state, zero-vs-none, freeze, accumulate, resume.
check('sigmoid0 hand0.5',torch.sigmoid(torch.tensor(0.)).item()==.5)
check('tanh0 hand0',torch.tanh(torch.tensor(0.)).item()==0)
s=torch.tensor(0.,requires_grad=True);torch.sigmoid(s).backward();check('sigmoid derivative0 hand0.25',s.grad.item()==.25)
t=torch.tensor(0.,requires_grad=True);torch.tanh(t).backward();check('tanh derivative0 hand1',t.grad.item()==1)
logit=torch.tensor(0.,requires_grad=True);loss=F.binary_cross_entropy_with_logits(logit,torch.tensor(1.));loss.backward()
check('BCE log2 and derivative minus0.5',abs(loss.item()-math.log(2))<1e-12 and logit.grad.item()==-.5)
p=torch.nn.Parameter(torch.tensor(2.));opt=torch.optim.SGD([p],lr=.1,momentum=.9);p.grad=torch.tensor(3.);opt.step()
check('SGD first step hand1.7',abs(p.item()-1.7)<1e-12)
p.grad=torch.tensor(0.);opt.step();check('zero gradient still momentum hand1.43',abs(p.item()-1.43)<1e-12)
old=p.item();p.grad=None;opt.step();check('None gradient skips SGD parameter',p.item()==old)
adam_p=torch.nn.Parameter(torch.tensor(2.));adam=torch.optim.Adam([adam_p],lr=.1,eps=1e-8);adam_p.grad=torch.tensor(3.);adam.step()
check('Adam bias corrected first step hand',abs(adam_p.item()-(2-.1*3/(3+1e-8)))<1e-12)
def grad(micro):
    w=torch.tensor(1.,requires_grad=True);xs=torch.tensor([1.,3.]);ys=torch.tensor([2.,6.])
    if micro:
        for a,b in zip(xs,ys):((w*a-b)**2/2).backward()
    else:((w*xs-ys)**2).mean().backward()
    return w.grad
check('scaled microbatch accumulation equals full mean',close(grad(True),grad(False)))
frozen=torch.nn.Parameter(torch.tensor(2.));freezeopt=torch.optim.SGD([frozen],lr=.1);frozen.grad=torch.tensor(4.);frozen.requires_grad_(False);frozen.grad=None;freezeopt.step();check('freeze clears stale gradient',frozen.item()==2)
savedp=p.detach().clone();savedopt=copy.deepcopy(opt.state_dict());p.grad=torch.tensor(1.);opt.step()
r=torch.nn.Parameter(savedp);resume=torch.optim.SGD([r],lr=.1,momentum=.9);resume.load_state_dict(savedopt);r.grad=torch.tensor(1.);resume.step();check('optimizer state resumes same next update',close(p,r))
# VFY-09: deterministic tiny affine regression; corruption contrast + gradients/activations + replay.
xs=torch.tensor([[-2.],[-1.],[0.],[1.],[2.]]);ys=2*xs+1
def train(y,detach=False):
    m=torch.nn.Linear(1,1);torch.nn.init.zeros_(m.weight);torch.nn.init.zeros_(m.bias);o=torch.optim.SGD(m.parameters(),lr=.1,momentum=.2)
    hist=[]
    for _ in range(120):
        o.zero_grad(set_to_none=True);out=m(xs);l=F.mse_loss(out,y)
        if not detach:l.backward();o.step()
        hist.append(l.item())
    return m,o,hist
m,o,h=train(ys);metrics['overfit_initial']=h[0];metrics['overfit_final']=h[-1]
check('one batch overfits known affine mapping',h[-1]<1e-12)
check('gradients exist and are finite',all(p.grad is not None and torch.isfinite(p.grad).all() for p in m.parameters()))
check('predictions hand values finite',torch.isfinite(m(xs)).all() and close(m(xs),ys))
_,_,broken=train(ys,True);check('detached training fault caught by loss floor',broken[-1]>1)
shuffled=ys[torch.tensor([2,4,0,3,1])];_,_,sh=train(shuffled);metrics['shuffled_final']=sh[-1]
check('affine capacity cannot fit selected shuffled labels',sh[-1]>1)
bn=torch.nn.BatchNorm1d(1);bn.train();before=bn.running_mean.clone();bn(xs+3);check('BatchNorm train updates running state',not torch.equal(before,bn.running_mean))
bn.eval();before=bn.running_mean.clone();bn(xs+3);check('BatchNorm eval preserves running state',torch.equal(before,bn.running_mean))
drop=torch.nn.Dropout(.5);drop.eval();check('Dropout eval identity',torch.equal(drop(xs),xs))
checkpoint={'model':copy.deepcopy(m.state_dict()),'optimizer':copy.deepcopy(o.state_dict()),'rng':torch.get_rng_state()}
stream=io.BytesIO();torch.save(checkpoint,stream);stream.seek(0);checkpoint=torch.load(stream,weights_only=True)
def step(mm,oo):oo.zero_grad(set_to_none=True);F.mse_loss(mm(xs),ys+.1).backward();oo.step()
step(m,o);mr=torch.nn.Linear(1,1);orr=torch.optim.SGD(mr.parameters(),lr=.1,momentum=.2);mr.load_state_dict(checkpoint['model']);orr.load_state_dict(checkpoint['optimizer']);torch.set_rng_state(checkpoint['rng']);step(mr,orr)
check('model plus optimizer checkpoint next-step equality',all(torch.equal(a,b) for a,b in zip(m.parameters(),mr.parameters())))
result={'framework':torch.__version__,'device':'CPU','dtype':'float64 unless specified','seed':9075,'passed':len(checks),'checks':checks,'metrics':metrics,'limitations':['No GPU/backend parity','Tiny affine label-shuffle result is capacity-specific; a large net can memorize shuffled labels','No accuracy/generalization evidence on camera data'],'source_sha256':hashlib.sha256(pathlib.Path(__file__).read_bytes()).hexdigest()}
out=pathlib.Path(__file__).resolve().parents[2]/'project/testing-foundations/ai-results.json';out.parent.mkdir(parents=True,exist_ok=True);out.write_text(json.dumps(result,indent=2));print(json.dumps(result,indent=2))
