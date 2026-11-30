"""Reproducible, bounded AI-20–24 CPU experiments; no pretrained models."""
import torch, math, json, pathlib, hashlib, platform
from torch import nn
from torch.nn import functional as F
R=pathlib.Path(__file__).resolve().parents[2];torch.set_default_dtype(torch.float64);torch.set_num_threads(1);torch.manual_seed(23)
checks=[];obs={}
def check(name,condition):
 assert bool(condition),name
 checks.append(dict(name=name,passed=True))
def close(name,a,b):
 a=torch.as_tensor(a);b=torch.as_tensor(b,dtype=a.dtype);check(name,torch.allclose(a,b,atol=1e-10,rtol=1e-10))
def reject(name,fn):
 try:fn()
 except (ValueError,RuntimeError):check(name,True);return
 raise AssertionError(name)
def rec(a):return a.detach().tolist()
def bilinear(x,h,w,align):
 ih,iw=x.shape;out=torch.empty(h,w)
 for y in range(h):
  for j in range(w):
   sy=(y*(ih-1)/(h-1) if h>1 else 0) if align else (y+.5)*ih/h-.5
   sx=(j*(iw-1)/(w-1) if w>1 else 0) if align else (j+.5)*iw/w-.5
   sy=max(0,min(ih-1,sy));sx=max(0,min(iw-1,sx));a=int(sy);b=int(sx);c=min(a+1,ih-1);d=min(b+1,iw-1);dy=sy-a;dx=sx-b
   out[y,j]=(1-dy)*((1-dx)*x[a,b]+dx*x[a,d])+dy*((1-dx)*x[c,b]+dx*x[c,d])
 return out
x=torch.tensor([[0.,1.,0.],[1.,0.,1.]])[None,None];rs={}
for h,w in [(1,1),(3,5),(5,7),(2,4)]:
 for align in [False,True]:close(f'AI-20 bilinear {h,w,align}',F.interpolate(x,size=(h,w),mode='bilinear',align_corners=align)[0,0],bilinear(x[0,0],h,w,align))
for kind in ['nearest','nearest-exact','bilinear','bicubic','area']:
 kw={'align_corners':False} if kind in ['bilinear','bicubic'] else {};y=F.interpolate(x,size=(5,7),mode=kind,**kw);rs[kind]=rec(y[0,0]);check('AI-20 finite '+kind,torch.isfinite(y).all())
 if kind.startswith('nearest'):
  for iy in range(5):
   offset=.5 if kind=='nearest-exact' else 0
   close(f'AI-20 nearest rule {kind} {iy}',y[0,0,iy],x[0,0,min(1,int((iy+offset)*2/5)),[min(2,int((j+offset)*3/7)) for j in range(7)]])
close('AI-20 area integer average',F.interpolate(torch.arange(16.).reshape(1,1,4,4),size=(2,2),mode='area'),torch.tensor([[[[2.5,4.5],[10.5,12.5]]]]))
close('AI-20 area adaptive convention',F.interpolate(x,size=(3,4),mode='area'),F.adaptive_avg_pool2d(x,(3,4)))
check('AI-20 bicubic overshoot',min(map(min,rs['bicubic']))<0 or max(map(max,rs['bicubic']))>1)
checker=((torch.arange(16)[:,None]+torch.arange(16)[None,:])%2).double()[None,None]
raw=F.interpolate(checker,size=(5,5),mode='bilinear',align_corners=False);aa=F.interpolate(checker,size=(5,5),mode='bilinear',align_corners=False,antialias=True)
check('AI-20 antialias gray error',((aa-.5)**2).mean()<((raw-.5)**2).mean());n=torch.arange(16.);close('AI-20 alias pair',torch.cos(2*math.pi*.25*n),torch.cos(2*math.pi*.75*n))
t=F.conv_transpose2d(torch.ones(1,1,3,3),torch.ones(1,1,3,3),stride=2);m=torch.zeros(7,7)
for i in range(3):
 for j in range(3):m[2*i:2*i+3,2*j:2*j+3]+=1
close('AI-20 transposed scatter',t[0,0],m);check('AI-20 uneven overlap',len(torch.unique(t[0,0,1:-1,1:-1]))>1)
for k,s,p,op in [(3,2,1,0),(3,2,1,1),(4,2,1,0),(2,3,0,2)]:
 a=F.conv_transpose2d(torch.ones(1,1,3,4),torch.ones(1,1,k,k),stride=s,padding=p,output_padding=op);check(f'AI-20 transpose shape {k,s,p,op}',list(a.shape[-2:])==[2*s-2*p+k+op,3*s-2*p+k+op])
pix=torch.arange(16.).reshape(1,4,2,2);sh=F.pixel_shuffle(pix,2)
for c in range(4):
 for y in range(2):close(f'AI-20 shuffle {c,y}',sh[0,0,2*y+c//2,c%2::2],pix[0,c,y])
close('AI-20 shuffle inverse',F.pixel_unshuffle(sh,2),pix);reject('AI-20 incompatible channels',lambda:F.pixel_shuffle(torch.ones(1,3,2,2),2))
a=F.conv2d(F.interpolate(torch.ones(1,1,3,3),scale_factor=2,mode='nearest'),torch.ones(1,1,3,3),padding=1);close('AI-20 resize convolution interior',a[0,0,1:-1,1:-1],torch.full((4,4),9.))
obs['resizing']=dict(input=rec(x[0,0]),outputs=rs,align_true=rec(F.interpolate(x,size=(5,7),mode='bilinear',align_corners=True)[0,0]),checker_raw=rec(raw[0,0]),checker_aa=rec(aa[0,0]),transpose=rec(t[0,0]),shuffle=rec(sh[0,0]))
class Blocks(nn.Module):
 def __init__(self):
  super().__init__();self.reduce=nn.Conv2d(4,2,1);self.mid=nn.Conv2d(2,2,3,padding=1);self.expand=nn.Conv2d(2,4,1);self.se1=nn.Linear(4,2);self.se2=nn.Linear(2,4);self.spatial=nn.Conv2d(2,1,3,padding=1);self.part=nn.Conv2d(2,2,3,padding=1);self.mix=nn.Conv2d(4,4,1)
 def forward(self,x,kind):
  f=self.expand(F.relu(self.mid(F.relu(self.reduce(x)))))
  if kind=='plain':return f
  if kind=='residual':return x+f
  if kind=='concat':return torch.cat((x,f),1)
  if kind=='se':return x*torch.sigmoid(self.se2(F.relu(self.se1(x.mean((2,3))))))[:,:,None,None]
  if kind=='spatial':return x*torch.sigmoid(self.spatial(torch.cat((x.mean(1,keepdim=True),x.amax(1,keepdim=True)),1)))
  if kind=='csp':
   a,b=x.chunk(2,1);return self.mix(torch.cat((a,F.relu(self.part(b))),1))
  if kind=='inception':return torch.cat((self.reduce(x),self.mid(self.reduce(x))),1)
  if kind=='sppf':
   a=F.max_pool2d(x,5,1,2);b=F.max_pool2d(a,5,1,2);c=F.max_pool2d(b,5,1,2);return torch.cat((x,a,b,c),1)
  raise ValueError(kind)
b=Blocks();inp=torch.linspace(-1,1,4*7*9).reshape(1,4,7,9);br={}
for kind in ['plain','residual','concat','se','spatial','csp','inception','sppf']:
 a=inp.clone().requires_grad_();y=b(a,kind);gx,=torch.autograd.grad(y.square().mean(),a)
 check('AI-21 shape '+kind,list(y.shape)==[1,16 if kind=='sppf' else 8 if kind=='concat' else 4,7,9]);check('AI-21 finite gradient '+kind,torch.isfinite(gx).all())
 br[kind]=dict(shape=list(y.shape),mean=y.mean().item(),rms=y.square().mean().sqrt().item(),input_grad_rms=gx.square().mean().sqrt().item(),channel0=rec(y[0,0]))
close('AI-21 residual difference',b(inp,'residual')-b(inp,'plain'),inp)
a=inp.clone().requires_grad_();f=b(a,'plain');gf,=torch.autograd.grad(f.sum(),a,retain_graph=True);gr,=torch.autograd.grad((a+f).sum(),a);close('AI-21 residual derivative',gr-gf,torch.ones_like(a))
for i,k in enumerate([5,9,13]):close('AI-21 serial max '+str(k),b(inp,'sppf').chunk(4,1)[i+1],F.max_pool2d(inp,k,1,k//2))
for h,w in [(1,1),(5,7),(8,10)]:
 for kind in ['se','spatial','csp','sppf']:check(f'AI-21 odd shape {kind} {h,w}',b(torch.ones(1,4,h,w),kind).shape[-2:]==(h,w))
reject('AI-21 channel mismatch',lambda:torch.ones(1,4,7,9)+torch.ones(1,3,7,9));obs['blocks']=br
class TinyPerception(nn.Module):
 def __init__(self):
  super().__init__();self.stages=nn.ModuleList([nn.Conv2d(3,4,3,2,1),nn.Conv2d(4,8,3,2,1),nn.Conv2d(8,16,3,2,1)]);self.lateral=nn.ModuleList([nn.Conv2d(c,4,1) for c in [4,8,16]]);self.cls=nn.Conv2d(4,3,1);self.box=nn.Conv2d(4,4,1);self.seg=nn.Conv2d(4,2,1)
 def forward(self,x):
  f=[];a=x
  for layer in self.stages:a=F.relu(layer(a));f.append(a)
  lat=[m(a) for m,a in zip(self.lateral,f)];p=[None,None,lat[2]]
  for i in [1,0]:p[i]=lat[i]+F.interpolate(p[i+1],size=lat[i].shape[-2:],mode='nearest')
  return f,p,[self.cls(a) for a in p],[F.softplus(self.box(a)) for a in p],F.interpolate(self.seg(p[0]),size=x.shape[-2:],mode='bilinear',align_corners=False)
net=TinyPerception();graphs=[]
for h,w in [(32,40),(31,39),(17,21),(1,1)]:
 a=torch.randn(1,3,h,w,requires_grad=True);f,p,cls,box,seg=net(a);H,W=h,w
 for i in range(3):
  H=(H+1)//2;W=(W+1)//2;check(f'AI-22 stage {h,w,i}',list(f[i].shape)==[1,[4,8,16][i],H,W]);check(f'AI-22 heads {h,w,i}',list(cls[i].shape)==[1,3,H,W] and list(box[i].shape)==[1,4,H,W]);check(f'AI-22 distances {h,w,i}',box[i].min()>0)
 check(f'AI-22 segmentation {h,w}',list(seg.shape)==[1,2,h,w]);loss=sum(t.square().mean() for t in cls+box)+seg.square().mean();net.zero_grad();loss.backward();check(f'AI-22 shared gradient {h,w}',all(m.weight.grad is not None and torch.isfinite(m.weight.grad).all() for m in net.stages))
 nodes=[('input',[],list(a.shape))];last='input'
 for i,t in enumerate(f):nodes.append(('C'+str(i+1),[last],list(t.shape)));last='C'+str(i+1)
 for i,t in enumerate(p):nodes.append(('L'+str(i+1),['C'+str(i+1)],list(t.shape)))
 nodes.append(('P3',['L3'],list(p[2].shape)))
 for i in [1,0]:nodes.extend([('U'+str(i+1),['P'+str(i+2)],list(p[i].shape)),('P'+str(i+1),['L'+str(i+1),'U'+str(i+1)],list(p[i].shape))])
 for i in range(3):nodes.extend([('class'+str(i+1),['P'+str(i+1)],list(cls[i].shape)),('box'+str(i+1),['P'+str(i+1)],list(box[i].shape))])
 nodes.extend([('seg_low',['P1'],[1,2,*p[0].shape[-2:]]),('seg',['seg_low'],list(seg.shape))]);lastuse={name:i for i,(name,_,_) in enumerate(nodes)}
 for i,(_,deps,_) in enumerate(nodes):
  for dep in deps:lastuse[dep]=i
 for name in ['class1','class2','class3','box1','box2','box3','seg']:lastuse[name]=len(nodes)
 alive={};peak=0;timeline=[]
 for i,(name,deps,shape) in enumerate(nodes):
  alive[name]=math.prod(shape)*8;peak=max(peak,sum(alive.values()));timeline.append(dict(node=name,shape=shape,allocated_bytes=alive[name],live_bytes=sum(alive.values()),live=list(alive)))
  for key in list(alive):
   if lastuse[key]==i:del alive[key]
 check(f'AI-22 lifetime bounds {h,w}',max(t['allocated_bytes'] for t in timeline)<=peak<=sum(t['allocated_bytes'] for t in timeline))
 graphs.append(dict(input=[h,w],stages=[list(t.shape) for t in f],pyramids=[list(t.shape) for t in p],class_shapes=[list(t.shape) for t in cls],box_shapes=[list(t.shape) for t in box],segmentation=list(seg.shape),parameters=sum(t.numel() for t in net.parameters()),peak_model_bytes=peak,timeline=timeline))
obs['graph']=graphs
C=[torch.arange(4*h*w).reshape(1,4,h,w)/100 for h,w in [(9,11),(5,6),(3,3)]]
def fuse(xs,weights):
 if not xs or len(xs)!=len(weights) or any(x.shape!=xs[0].shape for x in xs):raise ValueError('fusion shape/weight contract')
 w=torch.relu(torch.as_tensor(weights));return sum(v*t for v,t in zip(w,xs))/(w.sum()+1e-4)
def up(a,b):return F.interpolate(a,size=b.shape[-2:],mode='nearest')
def down(a,b):
 z=F.avg_pool2d(a,3,2,1,count_include_pad=False)
 if z.shape!=b.shape:raise ValueError('downsample shape mismatch')
 return z
fp=[None,None,C[2]]
for i in [1,0]:fp[i]=C[i]+up(fp[i+1],C[i])
pan=[fp[0]]
for i in [1,2]:pan.append(fp[i]+down(pan[i-1],fp[i]))
bt=[None,None,C[2]]
for i in [1,0]:bt[i]=fuse([C[i],up(bt[i+1],C[i])],[1,2])
bi=[bt[0],None,None];bi[1]=fuse([C[1],bt[1],down(bi[0],C[1])],[1,2,1]);bi[2]=fuse([C[2],down(bi[1],C[2])],[1,1])
for kind,ts in [('fpn',fp),('pan',pan),('bifpn',bi)]:
 for i,t in enumerate(ts):check(f'AI-23 shape {kind,i}',t.shape==C[i].shape);check(f'AI-23 finite {kind,i}',torch.isfinite(t).all())
close('AI-23 first pixel',fp[0][0,0,0,0],0.);close('AI-23 fine oracle',fp[0],C[0]+up(C[1]+up(C[2],C[1]),C[0]));close('AI-23 weighted oracle',fuse([torch.ones(2),torch.full((2,),3.)],[1,2]),torch.full((2,),7/3.0001));close('AI-23 inactive finite',fuse([torch.ones(2),torch.full((2,),3.)],[-1,0]),torch.zeros(2))
reject('AI-23 channel mismatch',lambda:fuse([C[0],C[0][:,:3]],[1,1]));reject('AI-23 odd doubling',lambda:C[0]+F.interpolate(C[1],scale_factor=2,mode='nearest'))
a=F.interpolate(C[1],size=C[0].shape[-2:],mode='bilinear',align_corners=True);b=F.interpolate(C[1],size=C[0].shape[-2:],mode='bilinear',align_corners=False);check('AI-23 same shape different geometry',a.shape==b.shape and not torch.allclose(a,b))
obs['pyramids']={k:[dict(shape=list(t.shape),channel0=rec(t[0,0]),mean=t.mean().item()) for t in ts] for k,ts in [('input',C),('fpn',fp),('pan',pan),('bifpn',bi)]}
def assign(points,boxes):
 if boxes.numel()==0:return torch.full((len(points),),-1,dtype=torch.long)
 if not torch.isfinite(boxes).all() or ((boxes[:,2:]-boxes[:,:2])<=0).any():raise ValueError('invalid box')
 d=torch.stack((points[:,None,0]-boxes[None,:,0],points[:,None,1]-boxes[None,:,1],boxes[None,:,2]-points[:,None,0],boxes[None,:,3]-points[:,None,1]),-1)
 area=(boxes[:,2]-boxes[:,0])*(boxes[:,3]-boxes[:,1]);cost=area.expand(len(points),-1).clone();cost[d.amin(-1)<=0]=float('inf');best,index=cost.min(1);return torch.where(torch.isfinite(best),index,-1)
points=torch.tensor([[4.,4.],[12.,4.],[20.,4.],[4.,12.],[12.,12.],[20.,12.]]);boxes=torch.tensor([[0.,0.,16.,16.],[8.,0.,24.,16.],[9.,9.,15.,15.]])
assigned=assign(points,boxes);close('AI-24 assignment',assigned,torch.tensor([0,0,1,0,2,1]));close('AI-24 empty',assign(points,torch.empty(0,4)),torch.full((6,),-1));close('AI-24 boundary',assign(torch.tensor([[0.,0.],[16.,16.]]),boxes[:1]),torch.tensor([-1,-1]));reject('AI-24 invalid box',lambda:assign(points,torch.tensor([[3.,0.,1.,1.]])))
anchor=torch.tensor([12.,12.,8.,16.]);delta=torch.tensor([.25,-.25,math.log(2),math.log(.5)]);decoded=torch.cat((anchor[:2]+delta[:2]*anchor[2:],anchor[2:]*delta[2:].exp()));close('AI-24 anchor decode',decoded,torch.tensor([14.,8.,16.,8.]))
p=torch.tensor([12.,12.]);dist=torch.tensor([1.,.5,2.,1.5]);xyxy=torch.cat((p-dist[:2]*8,p+dist[2:]*8));close('AI-24 stride units',xyxy,torch.tensor([4.,8.,28.,24.]))
probs=torch.tensor([[.1,.2,.4,.3],[.25,.25,.25,.25],[.6,.2,.1,.1],[.1,.1,.2,.6]]);logits=probs.log().requires_grad_();pm=logits.softmax(-1);expect=(pm*torch.arange(4.)).sum(-1);close('AI-24 expectation',expect,torch.tensor([1.9,1.5,.7,2.3]));close('AI-24 side softmax',pm.sum(-1),torch.ones(4));dfl=-(.75*logits.log_softmax(-1)[0,1]+.25*logits.log_softmax(-1)[0,2]);close('AI-24 DFL value',dfl,-.75*math.log(.2)-.25*math.log(.4));dfl.backward();close('AI-24 DFL gradient',logits.grad[0],torch.tensor([.1,-.55,.15,.3]));centerness=math.sqrt(1/2*.5/1.5);close('AI-24 centerness',centerness,math.sqrt(1/6))
obs['detector']=dict(points=rec(points),boxes=rec(boxes),assignment=rec(assigned),anchor=rec(anchor),delta=rec(delta),anchor_decoded=rec(decoded),distance=rec(dist),distance_box=rec(xyxy),probabilities=rec(pm),expected_bins=rec(expect),dfl=dfl.item(),centerness=centerness)
report=dict(environment=dict(torch=torch.__version__,python=platform.python_version(),device='CPU',dtype='float64',threads=1,seed=23),source_sha256=hashlib.sha256(pathlib.Path(__file__).read_bytes()).hexdigest(),passed=len(checks),checks=checks,observations=obs)
(R/'project/architecture/native-results.json').write_text(json.dumps(report,indent=2));print(json.dumps(dict(passed=len(checks),environment=report['environment'])))
