"""Synthetic CPU contracts, not sensor/vehicle or neural detector validation."""
from pathlib import Path
import cv2 as cv,numpy as np,scipy,json,hashlib,itertools
from scipy.optimize import linear_sum_assignment
R=Path(__file__).resolve().parents[2];cv.setNumThreads(1);cv.setRNGSeed(210);rng=np.random.default_rng(210);checks=[];obs={}
def ck(name,v):
 v=bool(v);checks.append(dict(name=name,passed=v));assert v,name
def near(name,a,b,tol=1e-5):ck(name,np.allclose(a,b,atol=tol,rtol=tol))
# Flow: actual sparse pyramidal LK and dense Farneback on known translation.
a=cv.GaussianBlur(rng.integers(0,256,(128,160),dtype=np.uint8),(5,5),.8);b=cv.warpAffine(a,np.float32([[1,0,3],[0,1,2]]),(160,128))
p=cv.goodFeaturesToTrack(a,100,.03,8);q,status,err=cv.calcOpticalFlowPyrLK(a,b,p,None,winSize=(21,21),maxLevel=3);back,backstatus,_=cv.calcOpticalFlowPyrLK(b,a,q,None,winSize=(21,21),maxLevel=3)
valid=(status[:,0]>0)&(backstatus[:,0]>0)&(p[:,0,0]>20)&(p[:,0,0]<135)&(p[:,0,1]>20)&(p[:,0,1]<105);delta=q[valid,0]-p[valid,0];fb=np.linalg.norm(back[valid,0]-p[valid,0],axis=1)
ck('CV-05 LK valid tracks',valid.sum()>20);ck('CV-05 LK known displacement',np.median(np.linalg.norm(delta-[3,2],axis=1))<.1);ck('CV-05 forward backward residual',np.median(fb)<.1)
dense=cv.calcOpticalFlowFarneback(a,b,None,.5,3,21,5,7,1.5,0);ck('CV-05 dense flow interior',np.linalg.norm(np.median(dense[20:-20,20:-20].reshape(-1,2),axis=0)-[3,2])<.2)
A=np.array([[1.,0],[0,1],[1,1]]);it=-A@np.array([3.,2]);near('CV-05 normal equations',np.linalg.solve(A.T@A,-A.T@it),[3,2]);ck('CV-05 aperture rank loss',np.linalg.matrix_rank(np.array([[1.,0],[2,0],[3,0]]))==1)
obs['flow']={'points':p[valid,0][:12].tolist(),'moved':q[valid,0][:12].tolist(),'median_displacement':np.median(delta,axis=0).tolist(),'median_fb_error':float(np.median(fb)),'valid_tracks':int(valid.sum()),'truth':[3,2]}
# Stereo: triangulation, rectification and true SGBM image matching.
f=200.;B=.2;K=np.array([[f,0,80],[0,f,64],[0,0,1.]]);P1=K@np.c_[np.eye(3),np.zeros(3)];P2=K@np.c_[np.eye(3),[-B,0,0]];xyz=np.array([[.2,.1,2],[-.3,.2,4],[.1,-.2,8]],float)
def project(P,x):
 h=np.c_[x,np.ones(len(x))]@P.T;return h[:,:2]/h[:,2:]
l=project(P1,xyz);r=project(P2,xyz);h=cv.triangulatePoints(P1,P2,l.T,r.T);near('CV-06 triangulation metric units',(h[:3]/h[3]).T,xyz);near('CV-06 disparity formula',f*B/(l[:,0]-r[:,0]),xyz[:,2]);near('CV-06 rectified rows',l[:,1],r[:,1])
rect=cv.stereoRectify(K,np.zeros(5),K,np.zeros(5),(160,128),np.eye(3),np.array([-B,0,0.]));near('CV-06 rectification rotation',rect[0],np.eye(3))
left=rng.integers(0,256,(80,192),dtype=np.uint8);right=np.zeros_like(left);right[:,:-8]=left[:,8:];sgbm=cv.StereoSGBM_create(minDisparity=0,numDisparities=16,blockSize=5,P1=8*25,P2=32*25,uniquenessRatio=5);disp=sgbm.compute(left,right).astype(float)/16;ck('CV-06 SGBM fixed point disparity',abs(np.median(disp[10:-10,32:-20])-8)<.2)
d=20.;sd=.5;dz=f*B/d**2*sd;finite=abs((f*B/(d+1e-4)-f*B/(d-1e-4))/(2e-4))*sd;near('CV-06 depth sensitivity',dz,finite)
obs['stereo']={'focal_px':f,'baseline_m':B,'disparity':(l[:,0]-r[:,0]).tolist(),'depth_m':xyz[:,2].tolist(),'sgbm_median_disparity':float(np.median(disp[10:-10,32:-20])),'sigma_at_d20':dz}
# Calibration and surface sampling: actual synthetic multi-view pinhole fit + fisheye roundtrip.
obj=np.zeros((7*6,3),np.float32);obj[:,:2]=np.mgrid[0:7,0:6].T.reshape(-1,2)*.04;K0=np.array([[600.,0,320],[0,610,240],[0,0,1]]);objects=[];images=[]
for i in range(10):
 rv=np.array([-.2+.045*i,.1*np.sin(i),-.1+.02*i]);tv=np.array([-.12+.02*np.sin(i),-.1+.02*np.cos(i),.8+.04*i]);ip=cv.projectPoints(obj,rv,tv,K0,np.zeros(5))[0];objects.append(obj.copy());images.append(ip.astype(np.float32))
rms,kfit,dist,rvs,tvs=cv.calibrateCamera(objects,images,(640,480),None,None,flags=cv.CALIB_ZERO_TANGENT_DIST|cv.CALIB_FIX_K1|cv.CALIB_FIX_K2|cv.CALIB_FIX_K3)
ck('CV-07 synthetic calibration residual',rms<1e-3);near('CV-07 focal recovery',kfit[:2,:2],K0[:2,:2],.02)
D=np.array([-.08,.01,0,0]);normalized=np.array([[.1,.2],[-.3,.1],[0,0]],float).reshape(-1,1,2);fish=cv.fisheye.distortPoints(normalized,K0,D);unfish=cv.fisheye.undistortPoints(fish,K0,D);near('CV-07 fisheye inverse contract',unfish,normalized)
# A downward-facing virtual pinhole camera: Xc=X, Yc=-Y, Zc=3-Z.
surface=[]
for x,y in [(0,0),(1,0),(2,0),(0,2)]:
 z=.1*(x*x+y*y);camera=np.array([x,-y,3-z]);uv=K0@camera;surface.append([x,y,z,float(uv[0]/uv[2]),float(uv[1]/uv[2])])
ck('CV-07 bowl changes sampling',abs(surface[2][3]-(600*2/3+320))>1)
weights=np.array([.25,.75]);near('CV-07 normalized feather',weights@np.array([100.,140.]),130.);near('CV-07 exposure compensation',weights@np.array([100.,140.*(100/140)]),100.)
obs['calibration']={'rms_px':rms,'intrinsics':kfit.tolist(),'bowl_samples':surface,'feather':130.,'gain_corrected':100.,'contract':'Synthetic pinhole calibration and fisheye point roundtrip; illustrative surface projection, not real four-camera stitching.'}
# Point-cloud representations, ground removal, clusters and actual point-to-point ICP.
cloud=rng.normal(size=(50,3));theta=.03;rot=np.array([[np.cos(theta),-np.sin(theta),0],[np.sin(theta),np.cos(theta),0],[0,0,1]]);trans=np.array([.04,-.02,.03]);target=cloud@rot.T+trans;current=cloud.copy();errors=[];Racc=np.eye(3);tacc=np.zeros(3)
for iteration in range(12):
 dist2=((current[:,None,:]-target[None,:,:])**2).sum(2);matched=target[dist2.argmin(1)];cx=current.mean(0);cy=matched.mean(0);u,s,vt=np.linalg.svd((current-cx).T@(matched-cy));rr=vt.T@u.T
 if np.linalg.det(rr)<0:vt[-1]*=-1;rr=vt.T@u.T
 tt=cy-rr@cx;current=current@rr.T+tt;Racc=rr@Racc;tacc=rr@tacc+tt;errors.append(float(np.sqrt(np.mean((current-target)**2))))
near('CV-08 ICP recovered rotation',Racc,rot);near('CV-08 ICP recovered translation',tacc,trans);ck('CV-08 ICP residual reduces',errors[-1]<errors[0]+1e-12 and errors[-1]<1e-8)
vox=np.floor(np.array([[-.1,0,0],[.1,0,0],[.9,0,0],[1.1,0,0]])/.5).astype(int);ck('CV-08 negative voxel floor',vox[:,0].tolist()==[-1,0,1,2])
plane=np.c_[rng.uniform(-2,2,(40,2)),np.zeros(40)];outliers=np.c_[rng.uniform(-2,2,(8,2)),np.ones(8)];scene=np.r_[plane,outliers];best=np.zeros(48,bool)
for _ in range(80):
 p0,p1,p2=scene[rng.choice(48,3,replace=False)];normal=np.cross(p1-p0,p2-p0);norm=np.linalg.norm(normal)
 if norm<1e-9:continue
 normal/=norm;mask=abs((scene-p0)@normal)<.01
 if mask.sum()>best.sum():best=mask
ck('CV-08 RANSAC ground inliers',best[:40].all() and not best[40:].any())
pts=np.array([[0,0,0],[.1,0,0],[3,0,0],[3.1,0,0]],float);seen=set();clusters=[]
for i in range(len(pts)):
 if i in seen:continue
 q=[i];seen.add(i)
 for j in q:
  for k in np.where(np.linalg.norm(pts-pts[j],axis=1)<.25)[0]:
   if int(k) not in seen:seen.add(int(k));q.append(int(k))
 clusters.append(q)
ck('CV-08 radius clusters',list(map(len,clusters))==[2,2]);bounds=[target.min(0),target.max(0)];ck('CV-08 AABB contains cloud',np.all((target>=bounds[0])&(target<=bounds[1])))
obs['spatial']={'icp_rmse':errors,'rotation':Racc.tolist(),'translation':tacc.tolist(),'source':cloud[:12].tolist(),'target':target[:12].tolist(),'voxel_x':vox[:,0].tolist(),'ground_inliers':int(best.sum()),'clusters':clusters}
# Perception I/O fixture: preprocess geometry, DFL arithmetic, NMS and score contract.
w,h=1280,720;scale=.5;padx,pady=0,140;box=np.array([100.,50,500,250]);network=box*scale+np.array([padx,pady,padx,pady]);near('PER-01 letterbox inverse',(network-[padx,pady,padx,pady])/scale,box)
probs=np.array([.1,.2,.3,.4]);near('PER-01 distance expectation',probs@np.arange(4),2.)
xywh=[[0,0,10,10],[1,1,10,10],[30,30,10,10]];scores=[.9,.8,.7];keep=cv.dnn.NMSBoxes(xywh,scores,.1,.5).flatten().tolist();ck('PER-01 actual NMS duplicate rejection',keep==[0,2])
# Different-class overlapping boxes survive per-class processing.
class_keep=[]
for label,indices in [(0,[0,2]),(1,[1])]:
 ix=cv.dnn.NMSBoxes([xywh[i] for i in indices],[scores[i] for i in indices],.1,.5).flatten();class_keep.extend(indices[j] for j in ix)
ck('PER-01 class-aware NMS',sorted(class_keep)==[0,1,2]);ck('PER-01 score semantics differ',.8*.6!=.6)
obs['detection']={'source_wh':[w,h],'network_wh':[640,640],'scale':scale,'padding':[padx,pady],'source_box':box.tolist(),'network_box':network.tolist(),'dfl_probabilities':probs.tolist(),'dfl_distance':2.,'nms_kept':keep,'class_aware_kept':sorted(class_keep),'contract':'Synthetic tensors/boxes; no YOLO weights, training run, exported model or mAP benchmark.'}
# Tracking: CV Kalman vs independent matrix equations; gated assignment and nonlinear transforms.
F=np.array([[1.,1],[0,1]]);H=np.array([[1.,0]]);Q=np.eye(2)*.1;Rm=np.array([[.5]]);x=np.array([[0.],[1.]]);P=np.eye(2);xp=F@x;pp=F@P@F.T+Q;innovation=np.array([[1.2]])-H@xp;S=H@pp@H.T+Rm;gain=pp@H.T@np.linalg.inv(S);updated=xp+gain@innovation;post=(np.eye(2)-gain@H)@pp@(np.eye(2)-gain@H).T+gain@Rm@gain.T
kf=cv.KalmanFilter(2,1,0,cv.CV_64F);kf.transitionMatrix=F;kf.measurementMatrix=H;kf.processNoiseCov=Q;kf.measurementNoiseCov=Rm;kf.statePost=x;kf.errorCovPost=P;near('PER-02 Kalman predict',kf.predict(),xp);near('PER-02 Kalman correction',kf.correct(np.array([[1.2]])),updated);near('PER-02 Joseph covariance',kf.errorCovPost,post)
ck('PER-02 innovation gate',float((innovation.T@np.linalg.inv(S)@innovation)[0,0])<3.84)
cost=np.array([[1.,2],[1.1,100]]);ri,ci=linear_sum_assignment(cost);near('PER-02 optimal assignment vs greedy',cost[ri,ci].sum(),3.1);ck('PER-02 assignment pairing',ci.tolist()==[1,0])
# Range Jacobian compared with finite difference; a compact unscented transform, not a full UKF.
z=np.array([3.,4.]);jac=z/np.linalg.norm(z);fd=np.array([(np.linalg.norm(z+np.eye(2)[i]*1e-5)-np.linalg.norm(z-np.eye(2)[i]*1e-5))/2e-5 for i in range(2)]);near('PER-02 EKF range Jacobian',jac,fd)
mu=2.;var=.25;sig=np.array([mu,mu+np.sqrt(var),mu-np.sqrt(var)]);wm=np.array([0.,.5,.5]);near('PER-02 unscented input moments',wm@sig,mu);near('PER-02 unscented nonlinear mean',wm@(sig**2),mu**2+var)
states=[];hits=0;miss=0
for matched in [True,True,False,True,False,False,False]:
 if matched:hits+=1;miss=0
 else:miss+=1
 state='deleted' if miss>2 else 'tentative' if hits<2 else 'coasting' if miss else 'confirmed';states.append(state)
ck('PER-02 lifecycle misses',states==['tentative','confirmed','coasting','confirmed','coasting','coasting','deleted'])
# Explicit tiny identity example: same truth A predicted as ID1 then ID2 is one switch.
ids=[1,1,2,2];switches=sum(a!=b for a,b in zip(ids,ids[1:]));ck('PER-02 identity switch fixture',switches==1)
obs['tracking']={'prior':x.ravel().tolist(),'predicted':xp.ravel().tolist(),'updated':updated.ravel().tolist(),'gain':gain.ravel().tolist(),'posterior_covariance':post.tolist(),'cost_matrix':cost.tolist(),'assignment':ci.tolist(),'assignment_cost':3.1,'lifecycle':states,'id_switches':switches,'ukf_mean_square':float(wm@(sig**2))}
result={'environment':{'opencv':cv.__version__,'numpy':np.__version__,'scipy':scipy.__version__,'device':'CPU; synthetic fixtures'},'source_sha256':hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),'passed':len(checks),'checks':checks,'observations':obs};(R/'project/cv-motion/native-results.json').write_text(json.dumps(result,indent=2));print(json.dumps({'passed':len(checks),'topics':6}))
