"""Synthetic CPU evidence: no model weights, camera recordings or board claims."""
import json, pathlib, hashlib, platform
import numpy as np
R=pathlib.Path(__file__).resolve().parents[2]; checks=[]; obs={}
def check(name, condition):
    assert bool(condition), name
    checks.append(name)
def close(a,b):return np.allclose(a,b,atol=1e-9,rtol=1e-9)
# Weighted least-squares solution independently formed as a linear system.
A=np.ones((2,1)); W=np.diag([1/4,1]); z=np.array([10.,12.])
P=np.linalg.inv(A.T@W@A); x=np.linalg.solve(A.T@W@A,A.T@W@z)
check('independent weighted least squares',close(x,[11.6]) and close(P,[[.8]]))
rot=np.array([[0.,-1,0],[1,0,0],[0,0,1]]); cov=np.diag([4.,1.,9.]); rotated=rot@cov@rot.T
check('covariance rotates',close(rotated,np.diag([1,4,9])))
check('covariance spectrum preserved',close(np.linalg.eigvalsh(rotated),np.linalg.eigvalsh(cov)))
F=np.array([[1.,.05],[0,1]]); state=np.array([10.,20.]); pred=F@state; pc=F@np.diag([4.,1.])@F.T
check('time aligned position',close(pred,[11,20]))
check('propagation grows position variance',pc[0,0]>4)
check('stale motion error',close(20*.05,1))
ci=1/(.5/4+.5/4); check('shared estimate CI preserves variance',close(ci,4))
check('naive independent duplicate is overconfident',1/(1/4+1/4)<ci)
# Known cross-covariance weighted solution.
S=np.array([[4.,.5],[.5,1.]]); weights=np.linalg.solve(S,np.ones(2));weights/=weights.sum()
check('correlated weights sum to one',close(weights.sum(),1))
check('correlated formula parity',close(weights[0],(1-.5)/(4+1-1)))
obs['fusion']={'x':float(x[0]),'variance':float(P[0,0]),'rotated_covariance':rotated.tolist(),'aligned_position':float(pred[0]),'ci_variance':ci,'correlated_weights':weights.tolist()}
# Eye geometry and explicit interval semantics.
eye=np.array([[0,0],[1,1],[3,1],[4,0],[3,-1],[1,-1]],float)
def ear(p):
    if not np.isfinite(p).all():return None
    width=np.linalg.norm(p[0]-p[3])
    return None if width<=1e-9 else float((np.linalg.norm(p[1]-p[5])+np.linalg.norm(p[2]-p[4]))/(2*width))
check('EAR known geometry',close(ear(eye),.5))
check('EAR scale translation invariance',close(ear(eye*3+7),ear(eye)))
bad=eye.copy();bad[3]=bad[0];check('EAR degenerate rejected',ear(bad) is None)
def temporal(durations,labels):
    if len(durations)!=len(labels) or any(not np.isfinite(d) or d<=0 for d in durations) or any(l not in (-1,0,1) for l in labels):raise ValueError('Invalid interval contract')
    total=sum(durations);valid=sum(d for d,l in zip(durations,labels) if l>=0);closed=sum(d for d,l in zip(durations,labels) if l==1);run=longest=0.
    for d,l in zip(durations,labels):
        run=run+d if l==1 else 0.;longest=max(longest,run)
    return {'coverage':valid/total if total else 0,'fraction':closed/valid if valid else None,'longest':longest}
t=temporal([.1,.2,.1,.2],[0,1,-1,1]);check('duration weighted coverage',close(t['coverage'],5/6));check('duration weighted closure',close(t['fraction'],.8));check('unknown interrupts closure',close(t['longest'],.2))
check('all unknown not open',temporal([1,1],[-1,-1])['fraction'] is None)
check('continuous intervals accumulate',close(temporal([.2,.3],[1,1])['longest'],.5))
# Event fixture: one prediction per truth, greedy ordered onset matching declared.
truth=[1.,5.];predicted=[1.2,1.3,8.];used=set();delays=[];false=0
for p in predicted:
    candidates=[i for i,t0 in enumerate(truth) if i not in used and 0<=p-t0<=.5]
    if candidates:i=candidates[0];used.add(i);delays.append(p-truth[i])
    else:false+=1
check('duplicate events count false positives',len(used)==1 and false==2 and len(truth)-len(used)==1)
check('onset latency',close(delays,[.2]))
obs['driver']={'eye':eye.tolist(),'ear':ear(eye),'durations':[.1,.2,.1,.2],'labels':[0,1,-1,1],**t,'events':{'tp':len(used),'fp':false,'fn':len(truth)-len(used),'delays':delays}}
# Confusion matrix and explicit ignored labels.
def metrics(gt,pr,n=3):
    if len(gt)!=len(pr):raise ValueError('Length mismatch')
    c=np.zeros((n,n),int)
    for a,b in zip(gt,pr):
        if a==-1:continue
        if not 0<=a<n or not 0<=b<n:raise ValueError('Invalid class')
        c[a,b]+=1
    tp=np.diag(c);union=c.sum(0)+c.sum(1)-tp;present=union>0
    values=np.divide(tp,union,out=np.full(n,np.nan),where=present)
    return c,values,float(values[present].mean()) if present.any() else None
cm,ious,miou=metrics([0,0,1,1,2,2],[0,1,1,1,0,2]);check('class IoUs',close(ious,[1/3,2/3,1/2]));check('macro IoU',close(miou,.5))
check('ignore pixels excluded',metrics([0,-1],[0,2])[0].sum()==1)
check('absent classes excluded',close(metrics([0],[0])[2],1))
check('all ignored remains undefined',metrics([-1],[0])[2] is None)
pq=(.8+.6)/(2+.5+.5);check('PQ matched fixture',close(pq,7/15))
logodds=np.log(.7/.3)+np.log(.3/.7);occ=1/(1+np.exp(-logodds));check('opposite occupancy evidence',close(occ,.5))
mask=np.array([True,False,True]);errs=np.array([1.,100.,9.]);check('masked task loss',close(errs[mask].mean(),5))
obs['scene']={'confusion':cm.tolist(),'ious':ious.tolist(),'miou':miou,'pq_given_matches':pq,'occupancy':float(occ),'masked_mean_loss':5}
# Vector and frame contracts, including inverse and determinant.
a=np.array([3.,4.,0]);check('vector norm',close(np.linalg.norm(a),5));check('unit norm',close(np.linalg.norm(a/5),1));check('dot perpendicular',close(np.dot([1,0,0],[0,2,0]),0));check('cross orientation',close(np.cross([1,0,0],[0,2,0]),[0,0,2]))
B=np.array([[0,0,1],[-1,0,0],[0,-1,0]],float);p=np.array([1.,2.,3.]);shift=np.array([.5,0,1]);direction=B@p;point=direction+shift
check('optical body orthonormal',close(B.T@B,np.eye(3)))
check('right handed conversion',close(np.linalg.det(B),1))
check('point direction distinction',close(point,[3.5,-1,-1]) and close(direction,[3,-1,-2]))
check('inverse round trip',close(B.T@(point-shift),p))
check('cross rotation equivariance',close(np.cross(B@a,B@p),B@np.cross(a,p)))
obs['vectors']={'norm':5,'unit':(a/5).tolist(),'point':point.tolist(),'direction':direction.tolist(),'rotation':B.tolist(),'determinant':float(np.linalg.det(B))}
result={'passed':len(checks),'checks':checks,'environment':{'python':platform.python_version(),'numpy':np.__version__,'device':'CPU'},'source_sha256':hashlib.sha256(pathlib.Path(__file__).read_bytes()).hexdigest(),'observations':obs,'limits':'Synthetic equations and event/metric contracts only; no learned detector, physical rig, clinical DMS validation, road benchmark or target device.'}
(R/'project/cv-closure/native-results.json').write_text(json.dumps(result,indent=2));print(json.dumps(result,indent=2))
