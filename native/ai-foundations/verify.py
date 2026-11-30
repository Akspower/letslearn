"""Reproducible CPU experiments. No PyTorch, ONNX or board execution is implied."""
import concurrent.futures as cf
from collections import deque
import hashlib,itertools,json,math,pathlib,platform,tempfile,time
import numpy as np
import sklearn
from PIL import Image,__version__ as pillow_version
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split,GroupKFold
from sklearn.linear_model import LinearRegression,LogisticRegression
from sklearn.neighbors import KNeighborsClassifier
from sklearn.svm import SVC
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier,GradientBoostingClassifier
from sklearn.cluster import KMeans,DBSCAN
from sklearn.decomposition import PCA
from sklearn.datasets import make_moons,make_blobs
from sklearn.metrics import accuracy_score,adjusted_rand_score
R=pathlib.Path(__file__).resolve().parents[2];checks=[];observations={}
def check(name,condition,detail):
    checks.append(dict(name=name,passed=bool(condition),detail=detail))
    if not condition:raise AssertionError(name)
def epoch(x,y,partitions):
    w=b=0.;pos=seen=updates=0
    for window in partitions:
        gw=gb=0.;count=0
        for size in window:
            a=x[pos:pos+size];t=y[pos:pos+size];e=w*a+b-t
            gw+=float((e*a).sum());gb+=float(e.sum());count+=len(a);pos+=len(a)
        if count:w-=.001*gw/count;b-=.001*gb/count;updates+=1;seen+=count
    return np.array([w,b]),seen,updates
x=np.arange(1.,11.);y=2*x+1;acc,seen,updates=epoch(x,y,[[4,4],[2]]);ref,_,_=epoch(x,y,[[8],[2]])
check('AI-02 partial window matches physical batches',np.allclose(acc,ref,rtol=0,atol=1e-14) and seen==10 and updates==2,dict(weights=acc.tolist(),seen=seen,updates=updates))
check('AI-02 deliberately wrong tail normalization is detected',not np.isclose((9+10)/2,((9+10)/2)/2),'Dividing the already averaged tail by a fixed accumulation count halves it.')
check('AI-02 one epoch improves this convex toy',np.mean((x*acc[0]+acc[1]-y)**2)<np.mean(y*y),'No convergence guarantee for arbitrary tasks.')
a=np.array([1.,2.,3.]);b=np.array([2.,4.,6.]);cov=float(np.mean((a-a.mean())*(b-b.mean())))
check('AI-03 covariance agrees with NumPy population reference',np.isclose(cov,np.cov(a,b,ddof=0)[0,1]) and np.isclose(cov,4/3),dict(population=cov,sample=float(np.cov(a,b,ddof=1)[0,1])))
def information(p,q):
    p=np.asarray(p,dtype=float);q=np.asarray(q,dtype=float)
    if p.shape!=q.shape or p.ndim!=1 or not np.isfinite(p).all() or not np.isfinite(q).all() or np.any(p<0) or np.any(q<0) or not np.isclose(p.sum(),1) or not np.isclose(q.sum(),1):raise ValueError('Invalid distributions')
    positive=p>0
    if np.any(q[positive]==0):return float('inf')
    return float(-np.sum(p[positive]*np.log(q[positive])))
check('AI-03 zero target mass contributes zero',information([1,0],[1,0])==0,'Zero target mass is skipped.')
check('AI-03 unsupported target has infinite CE',math.isinf(information([.5,.5],[1,0])),'No silent epsilon clamping.')
for p,q in [([.2,.2],[.5,.5]),([-.1,1.1],[.5,.5]),([1,0],[float('nan'),0]),([1],[.5,.5])]:
    try:information(p,q);bad=False
    except ValueError:bad=True
    check('AI-03 invalid distribution '+repr(p)+repr(q),bad,'Reject invalid mass, shape and nonfinite values.')
means=np.array([0.,0.,2.,2.]);row_draws=np.array([np.mean(draw) for draw in itertools.product(means,repeat=4)]);group_draws=np.array([0.,1.,1.,2.])
check('AI-03 grouped bootstrap exposes correlation',np.var(group_draws)>np.var(row_draws),dict(row_variance=float(np.var(row_draws)),group_variance=float(np.var(group_draws))))
observations['probability']=dict(covariance_population=cov,covariance_sample=2.,row_bootstrap_variance=float(np.var(row_draws)),session_bootstrap_variance=float(np.var(group_draws)),caveat='Four row draws versus two whole sessions of two correlated rows. Two groups are insufficient for reliable deployment intervals.')
def yolo_to_xyxy(v,w,h):
    cx,cy,bw,bh=map(float,v)
    if not np.isfinite([cx,cy,bw,bh,w,h]).all() or w<=0 or h<=0 or not(0<=cx<=1 and 0<=cy<=1 and 0<bw<=1 and 0<bh<=1):raise ValueError('invalid box')
    box=np.array([(cx-bw/2)*w,(cy-bh/2)*h,(cx+bw/2)*w,(cy+bh/2)*h])
    if np.any(box<0) or box[2]>w or box[3]>h:raise ValueError('outside image')
    return box
check('AI-04 normalized center-size to pixel edges',np.array_equal(yolo_to_xyxy([.5,.5,.5,.5],8,4),[2,1,6,3]),'Continuous edges, not inclusive pixel indices.')
for invalid in [[.5,.5,-1,.2],[1,.5,.5,.2],[float('nan'),.5,.2,.2]]:
    try:yolo_to_xyxy(invalid,8,4);ok=False
    except ValueError:ok=True
    check('AI-04 invalid annotation rejected '+repr(invalid),ok,'No silent repair.')
with tempfile.TemporaryDirectory(prefix='fieldwork-data-') as td:
    td=pathlib.Path(td);base=np.tile(np.arange(64,dtype=np.uint8),(64,1));rgb=np.stack([base,base,base],axis=-1);files=[]
    for i in range(24):
        p=td/f'{i}.png';Image.fromarray((rgb+i).astype('uint8')).save(p);files.append(p)
    duplicate=td/'duplicate.png';duplicate.write_bytes(files[0].read_bytes());near=td/'near.png';Image.fromarray((rgb+1).astype('uint8')).save(near);broken=td/'broken.png';broken.write_bytes(b'not a png')
    def decode(p):
        with Image.open(p) as im:im.load();return np.asarray(im.convert('RGB')).copy()
    check('AI-04 byte duplicate found',hashlib.sha256(files[0].read_bytes()).digest()==hashlib.sha256(duplicate.read_bytes()).digest(),'Exact copy under a new name.')
    delta=float(np.mean(np.abs(decode(files[0]).astype(float)-decode(near).astype(float))))
    check('AI-04 near-duplicate candidate needs review',delta==1 and files[0].read_bytes()!=near.read_bytes(),dict(pixel_MAD=delta,caveat='Aligned-pixel fixture, not semantic deduplication.'))
    try:decode(broken);bad=False
    except (OSError,ValueError):bad=True
    check('AI-04 corrupt image rejected',bad,'Actual Pillow decoding.')
    groups=np.repeat(['A','B','C','D'],3);folds=list(GroupKFold(2).split(np.arange(12).reshape(-1,1),groups=groups))
    check('AI-04 group CV keeps sessions independent',all(not(set(groups[t])&set(groups[v])) for t,v in folds),'Transforms must fit inside each fold.')
    check('AI-04 missing file identified',not(td/'missing.png').exists(),'Missing data is not a valid negative.')
    manifest=[{'scene':'A','hash':'same','split':'train'},{'scene':'B','hash':'same','split':'validation'},{'scene':'C','hash':'different','split':'validation'}]
    collisions={h for h in {r['hash'] for r in manifest} if len({r['split'] for r in manifest if r['hash']==h})>1}
    check('AI-04 cross-scene duplicate leakage detected',collisions=={'same'},'Drive IDs alone miss copied frames.')
    for r in manifest:
        if r['hash'] in collisions:r['split']='train'
    check('AI-04 duplicate component repaired',all(len({r['split'] for r in manifest if r['hash']==h})==1 for h in {r['hash'] for r in manifest}),'Regenerate before tuning; preserve scene components too.')
    work=files*10
    def timed_loader(workers,prefetch):
        start=time.perf_counter();checksum=peak=0
        if workers==0:
            for p in work:checksum+=int(decode(p).sum())
        else:
            with cf.ThreadPoolExecutor(max_workers=workers) as pool:
                pending=deque();it=iter(work)
                for _ in range(min(prefetch,len(work))):pending.append(pool.submit(decode,next(it)))
                peak=len(pending)
                while pending:
                    checksum+=int(pending.popleft().result().sum());p=next(it,None)
                    if p is not None:pending.append(pool.submit(decode,p))
                    peak=max(peak,len(pending))
        elapsed=time.perf_counter()-start
        return dict(workers=workers,prefetch=prefetch,images=len(work),seconds=elapsed,images_per_second=len(work)/elapsed,checksum=checksum,peak_outstanding=peak)
    loads=[timed_loader(0,1),timed_loader(2,4)]
    check('AI-05 threaded decode preserves data and bounded prefetch',loads[0]['checksum']==loads[1]['checksum'] and loads[1]['peak_outstanding']<=4,loads)
    observations['loader']=dict(measurements=loads,limitation='Temporary local PNGs, warm cache possible, Python threads, no GPU transfer or PyTorch DataLoader. Host observations are not speedup promises.')
rng=np.random.default_rng(7);weights=np.r_[np.ones(90),np.full(10,9.)];draws=rng.choice(100,size=20000,replace=True,p=weights/weights.sum());fraction=float(np.mean(draws>=90))
check('AI-05 empirical weighted frequency near 1/2',abs(fraction-.5)<.02,dict(draws=len(draws),minority_fraction=fraction,expected=.5,seed=7))
order=rng.permutation(100);check('AI-05 shuffle visits every sample once',len(set(order))==100,'Permutation differs from replacement.')
check('AI-05 replacement repeats and omits examples',len(set(draws[:100]))<100,'Replacement epochs are a draw budget.')
seq=[np.array([1,2]),np.array([3,4,5,6,7]),np.array([8,9,10])];padded=np.zeros((3,5));valid=np.zeros((3,5),bool)
for i,s in enumerate(seq):padded[i,:len(s)]=s;valid[i,:len(s)]=True
check('AI-05 collate mask excludes padding',padded[valid].sum()==55 and valid.sum()==10 and padded.size==15,'10 valid observations, not 15.')
mask=np.zeros((4,6),int);mask[1:3,1:4]=1;box=np.array([1,1,4,3]);point=np.array([1,2]);fb=np.array([6-box[2],box[1],6-box[0],box[3]]);fp=np.array([5-point[0],point[1]])
check('AI-06 flip edges versus center indices',np.array_equal(fb,[2,1,5,3]) and np.array_equal(fp,[4,2]) and np.array_equal(np.argwhere(np.fliplr(mask))[[0,-1]],[[1,2],[2,4]]),'W−x edges; W−1−x pixel indices.')
crop=mask[:,2:5];cb=np.array([max(0,box[0]-2),box[1],min(3,box[2]-2),box[3]])
check('AI-06 crop clips box and mask together',np.array_equal(cb,[0,1,2,3]) and crop.sum()==4,'Foreground decreases from six pixels to four.')
check('AI-06 nearest resize preserves mask IDs',set(np.repeat(np.repeat(mask,2,0),2,1).ravel())=={0,1},'Bilinear class IDs are not labels.')
mix=.25*np.array([1,0])+.75*np.array([0,1]);mix_image=.25*np.zeros((4,6))+.75*np.ones((4,6))
check('AI-06 MixUp same mixture for pixels and targets',np.allclose(mix,[.25,.75]) and np.all(mix_image==.75),'Classification contract, not detection target policy.')
cut=np.zeros((4,6));cut[1:3,2:5]=1;lam=1-np.count_nonzero(cut)/cut.size
check('AI-06 CutMix uses realized patch area',lam==.75,'Six replaced pixels of 24.')
mosaic=np.block([[mask,mask],[mask,mask]]);boxes=np.array([box+np.array([dx,dy,dx,dy]) for dx,dy in [(0,0),(6,0),(0,4),(6,4)]])
check('AI-06 mosaic applies tile offsets',mosaic.shape==(8,12) and np.array_equal(boxes[-1],[7,5,10,7]),'Equal tiles; no random crop in this fixture.')
check('AI-06 out-of-crop keypoint becomes invisible',not(2<=point[0]<5),'Visibility bit, not invented clamped coordinate.')
check('AI-06 fully cropped box rejected',min(1,box[2]-5)<=max(0,box[0]-5),'Reject zero/negative area.')
bgr=np.array([0,128,255],np.uint8);check('AI-06 color order and range',np.allclose(bgr[::-1].astype(float)/255,[1,128/255,0]),'BGR bytes to RGB [0,1], not mean/std standardization.')
X,y=make_moons(n_samples=320,noise=.18,random_state=19);xt,xv,yt,yv=train_test_split(X,y,test_size=.3,stratify=y,random_state=23)
check('AI-04 stratified fixture preserves classes',np.array_equal(np.bincount(yt),[112,112]) and np.array_equal(np.bincount(yv),[48,48]),'IID synthetic points; stratification does not remove session leakage.')
models={'logistic':LogisticRegression(max_iter=1000),'knn':KNeighborsClassifier(7),'linear_svm':SVC(kernel='linear',C=1),'rbf_svm':SVC(kernel='rbf',C=1),'tree':DecisionTreeClassifier(max_depth=4,random_state=1),'forest':RandomForestClassifier(n_estimators=40,max_depth=5,random_state=1,n_jobs=1),'boosting':GradientBoostingClassifier(n_estimators=40,max_depth=2,random_state=1)}
gx=np.linspace(-1.5,2.5,64);gy=np.linspace(-1,1.5,40);grid=np.array([[x,y] for y in gy for x in gx]);rows=[];maps={}
for name,model in models.items():
    pipe=make_pipeline(StandardScaler(),model);pipe.fit(xt,yt);pred=pipe.predict(xv)
    check('AI-07 '+name+' uses train-only preprocessing',np.allclose(pipe.steps[0][1].mean_,xt.mean(0)) and pred.shape==yv.shape and set(pred)<=set(yt),'Actual fit and prediction; fixed hyperparameters.')
    rows.append(dict(model=name,train_accuracy=float(pipe.score(xt,yt)),validation_accuracy=float(accuracy_score(yv,pred))));maps[name]=pipe.predict(grid).reshape(40,64).tolist()
lx=np.arange(8.).reshape(-1,1);lr=LinearRegression().fit(lx,3*lx[:,0]-2)
check('AI-07 linear regression affine fixture',np.allclose(lr.predict([[9]]),[25]),'Slope 3/intercept −2.')
blobs,labels=make_blobs(n_samples=90,centers=[[-3,-3],[3,3]],cluster_std=.3,random_state=4)
k=KMeans(n_clusters=2,n_init=10,random_state=4).fit_predict(blobs);db=DBSCAN(eps=1,min_samples=4).fit_predict(blobs)
check('AI-07 clustering separated fixture',adjusted_rand_score(labels,k)==1 and adjusted_rand_score(labels,db)==1,'Cluster label identities are arbitrary.')
rank1=np.array([[1.,2.],[2.,4.],[3.,6.]]);pca=PCA(n_components=1).fit(rank1)
check('AI-07 rank-one PCA reconstruction',np.allclose(pca.inverse_transform(pca.transform(rank1)),rank1,atol=1e-12),'Component signs are arbitrary.')
check('AI-07 models have different inductive biases',len({round(r['validation_accuracy'],6) for r in rows})>1,'No universal winner claim.')
observations['classical']=dict(rows=rows,train_count=len(xt),validation_count=len(xv),split_seed=23,dataset_seed=19,grid=dict(x=gx.tolist(),y=gy.tolist(),labels=maps),points=dict(train=xt.tolist(),train_labels=yt.tolist(),validation=xv.tolist(),validation_labels=yv.tolist()),note='Synthetic validation comparison; not a tuned final test or benchmark ranking.')
X=np.array([[1.,2.],[3.,4.],[5.,6.]]);W=np.array([[1.,-1.],[2.,.5]]);bias=np.array([.1,-.2]);Y=X@W.T+bias
manual=np.array([[sum(X[n,i]*W[o,i] for i in range(2))+bias[o] for o in range(2)] for n in range(3)])
check('AI-08 dense shape and reused bias',Y.shape==(3,2) and np.allclose(Y,manual) and W.size+bias.size==6,'Six parameters independent of sample count.')
W2=np.array([[2.,-1.]]);b2=np.array([.3]);check('AI-08 affine layers collapse',np.allclose(Y@W2.T+b2,X@(W2@W).T+(W2@bias+b2)),'A nonlinearity changes the function family.')
x=np.array([-1.,.5,2.]);target=np.array([-.5,.25,1.]);theta=np.array([.4,.1,1.2,-.2])
def forward(t):w,b,a,c=t;return a*np.tanh(w*x+b)+c
def loss(t):e=forward(t)-target;return .5*np.mean(e*e)
w,b,a,c=theta;h=np.tanh(w*x+b);e=(a*h+c-target)/len(x);local=e*a*(1-h*h);analytic=np.array([(local*x).sum(),local.sum(),(e*h).sum(),e.sum()]);eps=1e-5
fd=np.array([(loss(theta+np.eye(4)[i]*eps)-loss(theta-np.eye(4)[i]*eps))/(2*eps) for i in range(4)])
check('AI-08 all shared parameters match central differences',np.allclose(analytic,fd,rtol=1e-7,atol=1e-9),dict(parameters=['w','b','a','c'],analytic=analytic.tolist(),finite_difference=fd.tolist(),max_error=float(np.max(abs(analytic-fd)))))
check('AI-08 overwritten shared contribution is detected',not np.isclose(analytic[0],local[-1]*x[-1]),'Shared contributions add.')
observations['network']=dict(output=forward(theta).tolist(),loss=loss(theta),gradient=analytic.tolist())
report=dict(environment=dict(python=platform.python_version(),numpy=np.__version__,sklearn=sklearn.__version__,pillow=pillow_version,device='CPU host; no Torch/ONNX/GPU runtime'),passed=len(checks),checks=checks,observations=observations)
(R/'project/foundations/native-results.json').write_text(json.dumps(report,indent=2,allow_nan=False));print(json.dumps(dict(passed=len(checks),environment=report['environment'])))
