"""Independent NumPy numerical references for five mathematics teaching topics."""
import numpy as np, pathlib, json, hashlib, platform, math
R=pathlib.Path(__file__).resolve().parents[2];checks=[];obs={};rng=np.random.default_rng(3406)
def check(name,ok):
    assert bool(ok),name
    checks.append(name)
def eq(a,b,tol=1e-9):return np.allclose(a,b,atol=tol,rtol=tol)
def quat(q):
    q=np.asarray(q,float);n=np.linalg.norm(q)
    if not np.isfinite(q).all() or n<1e-12:raise ValueError('Invalid quaternion')
    w,x,y,z=q/n
    return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
a=np.pi/2;Rz=np.array([[0.,-1,0],[1,0,0],[0,0,1]]);T=np.eye(4);T[:3,:3]=Rz;T[:3,3]=[1,0,0];p=np.array([1.,2,3,1]);inv=np.eye(4);inv[:3,:3]=Rz.T;inv[:3,3]=-Rz.T@T[:3,3]
check('rigid inverse equals general solve',eq(inv,np.linalg.inv(T)))
check('non axis point round trip',eq(inv@T@p,p))
shift=np.eye(4);shift[0,3]=1;rotation=np.eye(4);rotation[:3,:3]=Rz
check('composition noncommutes',not eq(rotation@shift,shift@rotation))
check('rightmost operation first',eq(rotation@shift@p,rotation@(shift@p)))
q=np.array([np.sqrt(.5),0,0,np.sqrt(.5)]);check('quaternion matches known rotation',eq(quat(q),Rz));check('double cover',eq(quat(q),quat(-q)));check('normalized scale',eq(quat(q*3),Rz));check('proper rotation determinant',eq(np.linalg.det(quat(q)),1))
obs['transforms']={'T':T.tolist(),'inverse':inv.tolist(),'point':(T@p).tolist(),'quaternion':q.tolist()}
# Analytic versus finite difference Jacobians.
def jac_fd(f,x,h=1e-5):
    eye=np.eye(len(x));return np.column_stack([(f(x+h*e)-f(x-h*e))/(2*h) for e in eye])
x=np.array([2.,3.]);J=np.array([[4.,1],[3,2]]);fun=lambda v:np.array([v[0]**2+v[1],v[0]*v[1]])
check('polynomial Jacobian finite difference',eq(jac_fd(fun,x),J))
f=200.;p=np.array([.2,.1,2.]);proj=lambda v:f*v[:2]/v[2];JP=np.array([[f/p[2],0,-f*p[0]/p[2]**2],[0,f/p[2],-f*p[1]/p[2]**2]])
check('projection Jacobian finite difference',eq(jac_fd(proj,p),JP))
A=np.column_stack([np.arange(3.),np.ones(3)]);b=np.array([1.,3,5]);theta,res,rank,s=np.linalg.lstsq(A,b,rcond=None)
check('independent line fit',eq(theta,[2,1]));check('least squares residual orthogonal',eq(A.T@(A@theta-b),[0,0]));check('line design full rank',rank==2)
check('repeated x loses rank',np.linalg.matrix_rank(np.ones((3,2)))==1)
def descent(alpha,steps=4,clamp=False):
    x=0.;values=[x]
    for _ in range(steps):
        x-=alpha*2*(x-3)
        if clamp:x=float(np.clip(x,0,2))
        values.append(x)
    return values
check('contracting quadratic step',abs(descent(.25)[-1]-3)<3)
check('exact quadratic step',eq(descent(.5)[1],3))
check('boundary oscillation',eq(descent(1),[0,6,0,6,0]))
check('unstable step diverges',abs(descent(1.1)[-1]-3)>3)
check('constrained optimum has nonzero gradient',eq(descent(.25,10,True)[-1],2))
obs['calculus']={'jacobian':J.tolist(),'projection_jacobian':JP.tolist(),'line':theta.tolist(),'trajectories':{str(a):descent(a) for a in [.25,.5,1.,1.1]}}
# Probability: counts, PSD and covariance propagation, seeded sampling.
posterior=90/(90+495);check('Bayes counts versus formula',eq(posterior,(.01*.9)/(.01*.9+.99*.05)))
check('base rate changes posterior',posterior<.2)
C=np.array([[4.,3],[3,9]]);v=np.ones(2);check('valid covariance positive definite',(np.linalg.eigvalsh(C)>0).all());check('correlated sum variance',eq(v@C@v,19));check('independent sum differs',eq(v@np.diag([4.,9])@v,13))
samples=rng.multivariate_normal([2.,3.],C,size=100000);empirical=np.var(samples.sum(axis=1));check('Monte Carlo variance within declared tolerance',abs(empirical-19)<.3)
check('sample mean estimator',eq(np.mean([1.,2,3]),2));check('independent mean variance',eq(4/10,.4))
obs['probability']={'posterior':posterior,'covariance':C.tolist(),'sum_variance':19,'empirical_variance':float(empirical),'draws':100000}
# Fourier and numerical behavior.
n=np.arange(8);x=np.cos(2*np.pi*6*n/8);low=np.cos(2*np.pi*2*n/8)
check('alias cosine pair',eq(x,low));F=np.exp(-2j*np.pi*np.outer(n,n)/8);X=F@x
check('direct DFT versus FFT',eq(X,np.fft.fft(x)));check('inverse FFT round trip',eq(np.fft.ifft(X).real,x));check('frequency bins 2 and 6',set(np.flatnonzero(np.abs(X)>1e-8))=={2,6})
h=np.ones(3)/3;check('FIR DC gain',eq(h.sum(),1));check('constant interior preserved',eq(np.convolve(np.ones(9),h,mode='valid'),np.ones(7)))
check('Euler stable contraction',abs((1-2*.25)**4)<1);check('Euler unstable growth',abs((1-2*1.1)**4)>1)
steps=[1e-1,1e-2,1e-3,1e-5,1e-8,1e-12,1e-16];errors=[abs((np.cos(1+h)-np.cos(1-h))/(2*h)+np.sin(1)) for h in steps]
check('central truncation decreases initially',errors[2]<errors[1]<errors[0]);check('tiny difference loses accuracy',errors[-1]>min(errors))
ill=np.array([[1.,1],[1,1+1e-8]]);condition=np.linalg.cond(ill);check('near dependent matrix ill conditioned',condition>1e8)
obs['signals']={'samples':x.tolist(),'spectrum_magnitude':np.abs(X).tolist(),'steps':steps,'errors':errors,'condition':float(condition)}
# Projective geometry: known cameras, SVD triangulation, normalized DLT and RANSAC.
K=np.diag([200.,200.,1]);P1=K@np.column_stack([np.eye(3),np.zeros(3)]);P2=K@np.column_stack([np.eye(3),[-.2,0,0]])
point=np.array([.2,.1,2,1]);h1=P1@point;h2=P2@point;uv1=h1[:2]/h1[2];uv2=h2[:2]/h2[2]
tri=np.stack([uv1[0]*P1[2]-P1[0],uv1[1]*P1[2]-P1[1],uv2[0]*P2[2]-P2[0],uv2[1]*P2[2]-P2[1]])
_,_,vh=np.linalg.svd(tri);recovered=vh[-1]/vh[-1,-1]
check('SVD triangulation known point',eq(recovered,point));check('positive depth in both cameras',(P1@recovered)[2]>0 and (P2@recovered)[2]>0)
E=np.array([[0,0,0],[0,0,.2],[0,-.2,0]]);F=np.linalg.inv(K).T@E@np.linalg.inv(K);u1=np.r_[uv1,1];u2=np.r_[uv2,1]
check('epipolar residual',eq(u2@F@u1,0));check('fundamental rank2',np.linalg.matrix_rank(F)==2)
def normalized(points):
    center=points.mean(0);d=np.linalg.norm(points-center,axis=1).mean()
    if d<=1e-12:raise ValueError('Degenerate point set')
    s=np.sqrt(2)/d;T=np.array([[s,0,-s*center[0]],[0,s,-s*center[1]],[0,0,1.]])
    out=(T@np.column_stack([points,np.ones(len(points))]).T).T
    return out[:,:2],T
def homography(src,dst):
    a,T1=normalized(src);b,T2=normalized(dst);rows=[]
    for (x,y),(u,v) in zip(a,b):rows.extend([[-x,-y,-1,0,0,0,u*x,u*y,u],[0,0,0,-x,-y,-1,v*x,v*y,v]])
    A=np.array(rows)
    if np.linalg.matrix_rank(A)<8:raise ValueError('Degenerate homography design')
    _,_,vh=np.linalg.svd(A);H=np.linalg.solve(T2,vh[-1].reshape(3,3))@T1
    return H/H[2,2]
src=np.array([[1000,2000],[1600,2050],[1500,2500],[900,2600],[1200,2200],[1400,2400]],float);H=np.array([[1.1,.1,30],[-.05,.9,20],[.0001,-.00005,1.]])
def warp(H,p):
    q=(H@np.column_stack([p,np.ones(len(p))]).T).T;return q[:,:2]/q[:,2,None]
dst=warp(H,src);fitted=homography(src,dst);norm,Tn=normalized(src)
check('DLT zero centroid',eq(norm.mean(0),[0,0]));check('DLT mean radius sqrt2',eq(np.linalg.norm(norm,axis=1).mean(),np.sqrt(2)));check('normalized homography recovery',eq(fitted,H,1e-7));check('homography transfer error',np.max(np.linalg.norm(warp(fitted,src)-dst,axis=1))<1e-7)
try:homography(np.array([[0,0],[1,0],[2,0],[3,0]],float),np.array([[0,0],[1,0],[2,0],[3,0]],float));rejected=False
except ValueError:rejected=True
check('collinear homography rejected',rejected)
xs=np.arange(12.);ys=2*xs+1;ys[-3:]=[40,-20,50];best=np.zeros(12,bool)
for _ in range(80):
    i,j=rng.choice(12,2,replace=False);m=(ys[j]-ys[i])/(xs[j]-xs[i]);c=ys[i]-m*xs[i];mask=np.abs(ys-(m*xs+c))<.01
    if mask.sum()>best.sum():best=mask
fit=np.linalg.lstsq(np.column_stack([xs[best],np.ones(best.sum())]),ys[best],rcond=None)[0]
check('RANSAC recovers consensus',best.sum()==9);check('consensus refit recovers line',eq(fit,[2,1]));check('RANSAC budget',math.ceil(math.log(.01)/math.log(.75))==17)
obs['geometry']={'left':uv1.tolist(),'right':uv2.tolist(),'triangulated':recovered[:3].tolist(),'homography':fitted.tolist(),'inliers':int(best.sum()),'line':fit.tolist(),'trials':17}
result={'passed':len(checks),'checks':checks,'source_sha256':hashlib.sha256(pathlib.Path(__file__).read_bytes()).hexdigest(),'environment':{'python':platform.python_version(),'numpy':np.__version__,'device':'CPU','seed':3406},'observations':obs,'limits':'Synthetic mathematics only; no physical rig, target-device performance or road benchmark.'}
(R/'project/math/native-results.json').write_text(json.dumps(result,indent=2));print(json.dumps(result,indent=2))
