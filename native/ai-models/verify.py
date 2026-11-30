"""Bounded CPU contracts for AI25–29. No trained accuracy or board timing claims."""
from pathlib import Path
import hashlib,json,itertools,math,statistics,time
import torch
from torch import nn
from torch.nn import functional as F
import torchvision as tv
from torchvision.ops import nms,batched_nms,roi_align,roi_pool
R=Path(__file__).resolve().parents[2]
torch.set_num_threads(1);torch.manual_seed(37);torch.set_default_dtype(torch.float64)
checks=[]
def check(name,ok):
    if isinstance(ok,torch.Tensor):ok=bool(ok.all())
    checks.append(dict(name=name,passed=bool(ok)))
    assert ok,name
def near(name,a,b,tol=1e-10):check(name,torch.allclose(torch.as_tensor(a,dtype=torch.float64),torch.as_tensor(b,dtype=torch.float64),atol=tol,rtol=tol))
def iou(a,b):
    inter=max(0,min(a[2],b[2])-max(a[0],b[0]))*max(0,min(a[3],b[3])-max(a[1],b[1]))
    return inter/((a[2]-a[0])*(a[3]-a[1])+(b[2]-b[0])*(b[3]-b[1])-inter)
def suppress(boxes,scores,labels=None,soft=False):
    if any(b[2]<=b[0] or b[3]<=b[1] for b in boxes):raise ValueError('invalid box')
    scores=list(scores);todo=list(range(len(boxes)));kept=[]
    while todo:
        todo.sort(key=lambda i:(-scores[i],i));k=todo.pop(0)
        if scores[k]<.05:break
        kept.append(k);remain=[]
        for j in todo:
            overlap=iou(boxes[k],boxes[j]) if labels is None or labels[k]==labels[j] else 0
            if soft:scores[j]*=1-overlap if overlap>.5 else 1;remain.append(j)
            elif overlap<=.5:remain.append(j)
        todo=remain
    return kept,scores
boxes=[[0,0,10,10],[1,1,11,11],[0,0,10,10],[20,20,30,30]];scores=[.9,.8,.7,.6];labels=[0,0,1,0]
b=torch.tensor(boxes,dtype=torch.float64);s=torch.tensor(scores);lab=torch.tensor(labels)
hard=nms(b,s,.5).tolist();aware=batched_nms(b,s,lab,.5).tolist();soft,soft_scores=suppress(boxes,scores,soft=True)
check('AI-25 agnostic independent oracle',hard==suppress(boxes,scores)[0]==[0,3]);check('AI-25 class-aware oracle',aware==suppress(boxes,scores,labels)[0]==[0,2,3]);check('AI-25 soft reranking',soft==[0,3,1]);near('AI-25 decayed score',soft_scores[1],.8*(1-81/119))
check('AI-25 empty NMS',nms(b[:0],s[:0],.5).numel()==0);check('AI-25 manual ties',suppress(boxes,[.9,.9,.9,.9])[0]==[0,3])
try:suppress([[1,1,0,0]],[1]);raise AssertionError('missing validation')
except ValueError:check('AI-25 invalid-box guard',True)
ramp=(10*torch.arange(5)[:,None]+torch.arange(5)[None,:]).reshape(1,1,5,5).double();rois=torch.tensor([[0,1,1,3,3.]])
ra=roi_align(ramp,rois,(2,2),sampling_ratio=1,aligned=True)[0,0];rl=roi_align(ramp,rois,(2,2),sampling_ratio=1,aligned=False)[0,0];rp=roi_pool(ramp,rois,(2,2))[0,0]
near('AI-25 aligned independent ramp',ra,[[11,12],[21,22]]);near('AI-25 legacy independent ramp',rl,[[16.5,17.5],[26.5,27.5]]);check('AI-25 empty RoIs',roi_align(ramp,rois[:0],(2,2)).shape==(0,1,2,2));check('AI-25 pooling differs',not torch.equal(rp,ra))
cost=[[1,2],[1.1,100],[3,4]];assign=min(itertools.permutations(range(3),2),key=lambda p:sum(cost[p[t]][t] for t in range(2)));check('AI-25 global assignment',assign==(1,0));near('AI-25 assignment objective',sum(cost[assign[t]][t] for t in range(2)),3.1)
post=dict(boxes=boxes,scores=scores,classes=labels,hard=hard,aware=aware,soft=soft,soft_scores=soft_scores,roi_aligned=ra.tolist(),roi_legacy=rl.tolist(),roi_pool=rp.tolist(),assignment=list(assign),assignment_cost=3.1)
class DenseHeads(nn.Module):
    def __init__(self):
        super().__init__();self.enc=nn.Conv2d(3,4,3,padding=1);self.down=nn.Conv2d(4,8,3,2,1);self.decode=nn.Conv2d(12,4,3,padding=1);self.seg=nn.Conv2d(4,3,1);self.depth=nn.Conv2d(4,1,1);self.key=nn.Conv2d(4,2,1)
    def forward(self,x):
        skip=F.relu(self.enc(x));low=F.relu(self.down(skip));h=F.relu(self.decode(torch.cat([skip,F.interpolate(low,size=skip.shape[-2:],mode='bilinear',align_corners=False)],1)))
        return self.seg(h),F.softplus(self.depth(h)),self.key(h)
model=DenseHeads();runs=[]
for h,w in [(8,10),(7,9),(1,1)]:
    x=torch.linspace(-1,1,3*h*w).reshape(1,3,h,w).requires_grad_();seg,dep,key=model(x)
    for name,out,ch in [('seg',seg,3),('depth',dep,1),('key',key,2)]:check(f'AI-26 {h}x{w} {name} shape',out.shape==(1,ch,h,w))
    (seg.square().mean()+dep.mean()+key.square().mean()).backward();check(f'AI-26 {h}x{w} finite gradient',torch.isfinite(x.grad));check(f'AI-26 {h}x{w} positive depth',dep>0)
    runs.append(dict(input=[h,w],seg_shape=list(seg.shape),depth_shape=list(dep.shape),key_shape=list(key.shape),seg_class=seg.argmax(1)[0].tolist(),depth=dep[0,0].detach().tolist()))
labels2=torch.tensor([[[[0.,2.],[2.,0.]]]]);nearest=F.interpolate(labels2,size=(5,5),mode='nearest')[0,0];bilinear=F.interpolate(labels2,size=(5,5),mode='bilinear',align_corners=False)[0,0]
check('AI-26 nearest retains classes',set(nearest.flatten().tolist())=={0,2});check('AI-26 bilinear invents IDs',bool(((bilinear%1)>0).any()))
def dice(a,b):
    a=torch.tensor(a).bool();b=torch.tensor(b).bool();den=int(a.sum()+b.sum());return 2*int((a&b).sum())/den if den else 1.
near('AI-26 overlap Dice',dice([1,1,0],[1,0,1]),.5);near('AI-26 empty Dice policy',dice([0],[0]),1);near('AI-26 false-positive Dice',dice([1],[0]),0)
pred=torch.tensor([2.,4.,99.]);truth=torch.tensor([1.,5.,0.]);mae=(pred[truth>0]-truth[truth>0]).abs().mean();near('AI-26 masked depth',mae,1)
for rate in [1,2,3]:check(f'AI-26 atrous rate {rate}',F.conv2d(torch.ones(1,1,7,9),torch.ones(1,1,3,3),padding=rate,dilation=rate).shape==(1,1,7,9))
dense=dict(runs=runs,nearest_labels=nearest.tolist(),bilinear_labels=bilinear.tolist(),valid_mae=mae.item(),dice_overlap=.5)
# Complete random-weight classifiers. Hooks count only Conv2d/Linear MACs.
rows=[]
for name in ['alexnet','vgg11','googlenet','resnet18','densenet121','mobilenet_v2','shufflenet_v2_x0_5','efficientnet_b0','convnext_tiny']:
    kwargs=dict(weights=None)
    if name=='googlenet':kwargs.update(aux_logits=False,init_weights=False)
    net=getattr(tv.models,name)(**kwargs).float().eval();x=torch.randn(1,3,64,64,dtype=torch.float32);counts=[];hooks=[]
    def hook(m,inp,out):
        if isinstance(m,nn.Conv2d):counts.append(out.numel()*(m.in_channels//m.groups)*math.prod(m.kernel_size))
        else:counts.append(out.numel()*m.in_features)
    for m in net.modules():
        if isinstance(m,(nn.Conv2d,nn.Linear)):hooks.append(m.register_forward_hook(hook))
    with torch.inference_mode():out=net(x)
    for handle in hooks:handle.remove()
    check(f'AI-27 {name} output',out.shape==(1,1000) and torch.isfinite(out).all())
    samples=[]
    with torch.inference_mode():
        for _ in range(2):net(x)
        for _ in range(5):
            t=time.perf_counter();net(x);samples.append((time.perf_counter()-t)*1000)
    rows.append(dict(name=name,input=list(x.shape),parameters=sum(p.numel() for p in net.parameters()),conv_linear_macs=sum(counts),median_ms=statistics.median(samples),samples_ms=samples))
    del net
check('AI-27 ResNet18 parameters',rows[3]['parameters']==11689512)
families=dict(rows=rows,contract='torchvision '+tv.__version__+' CPU float32; batch 1, RGB 64x64, eval, random weights, one thread, two warmups, five timed forwards. Conv2d/Linear MACs only, excluding bias/norm/activation/pooling. No trained accuracy, target-device ranking, preprocessing or transfer timing.')
q=torch.randn(1,2,4,3);k=torch.randn_like(q);v=torch.randn(1,2,4,2);logits=q@k.transpose(-1,-2)/math.sqrt(3);weights=logits.softmax(-1);allowed=torch.ones(4,4,dtype=torch.bool).tril();causal=logits.masked_fill(~allowed,float('-inf')).softmax(-1)
near('AI-28 SDPA global',F.scaled_dot_product_attention(q,k,v),weights@v);near('AI-28 SDPA causal',F.scaled_dot_product_attention(q,k,v,is_causal=True),causal@v);near('AI-28 key-axis sums',weights.sum(-1),torch.ones(1,2,4));check('AI-28 causal upper zeros',causal[...,~allowed]==0)
v2=v.clone();v2[:,:,3]+=100;near('AI-28 future invariance',F.scaled_dot_product_attention(q,k,v,is_causal=True)[:,:,:3],F.scaled_dot_product_attention(q,k,v2,is_causal=True)[:,:,:3]);near('AI-28 all blocked SDPA',F.scaled_dot_product_attention(q,k,v,attn_mask=torch.zeros(4,4,dtype=torch.bool)),torch.zeros(1,2,4,2));check('AI-28 naive all-masked NaN',torch.isnan(torch.full((4,),float('-inf')).softmax(-1)))
attn=nn.MultiheadAttention(6,2,batch_first=True);x=torch.randn(1,4,6);packed=F.linear(x,attn.in_proj_weight,attn.in_proj_bias);Q,K,V=[a.reshape(1,4,2,3).transpose(1,2) for a in packed.chunk(3,-1)];manual=F.linear(F.scaled_dot_product_attention(Q,K,V,attn_mask=allowed).transpose(1,2).reshape(1,4,6),attn.out_proj.weight,attn.out_proj.bias);near('AI-28 MHA boolean blocks',attn(x,x,x,attn_mask=~allowed,need_weights=False)[0],manual)
patch=nn.Conv2d(3,6,2,2);image=torch.randn(1,3,4,6);tokens=patch(image).flatten(2).transpose(1,2);near('AI-28 patch projection',tokens,F.linear(F.unfold(image,2,stride=2).transpose(1,2),patch.weight.flatten(1),patch.bias))
perm=torch.tensor([2,0,3,1]);near('AI-28 no-position equivariance',F.scaled_dot_product_attention(q[:,:,perm],k[:,:,perm],v[:,:,perm]),(weights@v)[:,:,perm])
coords=[(y,x) for y in range(4) for x in range(4)]
def mask(shift):return [[int(((y-shift)//2,(x-shift)//2)==((a-shift)//2,(b-shift)//2)) for a,b in coords] for y,x in coords]
window=mask(0);shifted=mask(1);check('AI-28 local pair count',sum(map(sum,window))==64);check('AI-28 shifted no wrap',shifted[0][15]==0 and shifted[5][10]==1)
attention=dict(weights=weights[0].tolist(),causal_weights=causal[0].tolist(),window_allowed=window,shifted_allowed=shifted,patch_shape=list(tokens.shape),all_masked='PyTorch SDPA returns zero for this all-blocked CPU fixture; naive all-negative-infinity softmax produces NaN. Other APIs need separate contracts.')
seq=torch.randn(1,5,2);states={}
for name,klass in [('rnn',nn.RNN),('lstm',nn.LSTM),('gru',nn.GRU)]:
    net=klass(2,3,batch_first=True);full,_=net(seq);a,state=net(seq[:,:3]);b,_=net(seq[:,3:],state);reset,_=net(seq[:,3:]);near(f'AI-29 {name} carried chunks',torch.cat([a,b],1),full);check(f'AI-29 {name} reset differs',not torch.allclose(reset,b))
    h=torch.zeros(1,3);c=h.clone();manual=[]
    for t in range(5):
        gi=F.linear(seq[:,t],net.weight_ih_l0,net.bias_ih_l0);gh=F.linear(h,net.weight_hh_l0,net.bias_hh_l0)
        if name=='rnn':h=torch.tanh(gi+gh)
        elif name=='lstm':
            ii,ff,gg,oo=(gi+gh).chunk(4,-1);c=ff.sigmoid()*c+ii.sigmoid()*gg.tanh();h=oo.sigmoid()*c.tanh()
        else:
            ir,iz,inn=gi.chunk(3,-1);hr,hz,hn=gh.chunk(3,-1);r=(ir+hr).sigmoid();z=(iz+hz).sigmoid();n=(inn+r*hn).tanh();h=(1-z)*n+z*h
        manual.append(h)
    near(f'AI-29 {name} gate equations',torch.stack(manual,1),full);states[name]=full[0].detach().tolist()
x=torch.arange(8.).reshape(1,1,8);kernel=torch.tensor([[[1.,2.,3.]]]);conv=F.conv1d(F.pad(x,(4,0)),kernel,dilation=2).flatten();oracle=[sum((t-(4-2*j))*float(j+1) for j in range(3) if t-(4-2*j)>=0) for t in range(8)];near('AI-29 causal independent loop',conv,oracle);xx=x.clone();xx[:,:,5:]+=100;near('AI-29 causal future invariance',F.conv1d(F.pad(xx,(4,0)),kernel,dilation=2).flatten()[:5],conv[:5])
rows=[];state=0.;last=None
for t,value in zip([0,.1,.2,1.2,1.3],[0,1,1,0,1]):
    reset=last is None or t-last>.5
    state=float(value) if reset else math.exp(-(t-last)/.2)*state+(1-math.exp(-(t-last)/.2))*value
    rows.append(dict(time=t,value=value,state=state,reset=reset));last=t
near('AI-29 timestamp update',rows[1]['state'],1-math.exp(-.5));check('AI-29 gap reset',rows[3]['reset'] and rows[3]['state']==0)
temporal=dict(states=states,causal=conv.tolist(),timestamp_rows=rows,contract='One-layer unidirectional CPU cells with carried state. EMA uses tau .2 seconds, resets after a gap >.5 seconds. This is a teaching policy, not a DMS safety threshold.')
report=dict(environment=dict(torch=torch.__version__,torchvision=tv.__version__,device='CPU',threads=1,seed=37),source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),passed=sum(c['passed'] for c in checks),checks=checks,observations=dict(postprocess=post,dense=dense,families=families,attention=attention,temporal=temporal))
(R/'project/models/native-results.json').write_text(json.dumps(report,indent=2));print(json.dumps(dict(passed=report['passed'],checks=len(checks))))
