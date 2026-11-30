"""Pinned CPU reference checks on synthetic fixtures; not a camera benchmark."""
from pathlib import Path
import cv2 as cv,numpy as np,json,hashlib,platform
R=Path(__file__).resolve().parents[2];cv.setNumThreads(1);cv.setRNGSeed(104);ck=[]
def check(name,v):
 v=bool(v);ck.append(dict(name=name,passed=v));assert v,name
def near(name,a,b):check(name,np.allclose(a,b,atol=1e-5,rtol=1e-5))
def idx(i,n,mode):
 if 0<=i<n:return i
 if mode=='zero':return None
 if mode=='replicate':return min(n-1,max(0,i))
 if n==1:return 0
 while i<0 or i>=n:i=-i if i<0 else 2*n-i-2
 return i
def corr(a,k,mode):
 out=np.zeros_like(a,float)
 for y in range(a.shape[0]):
  for x in range(a.shape[1]):
   for j in range(k.shape[0]):
    for i in range(k.shape[1]):
     yy=idx(y+j-k.shape[0]//2,a.shape[0],mode);xx=idx(x+i-k.shape[1]//2,a.shape[1],mode)
     if yy is not None and xx is not None:out[y,x]+=a[yy,xx]*k[j,i]
 return out
im=np.arange(25,dtype=float).reshape(5,5);k=np.array([[0,0,0],[-1,0,1],[0,0,0]],float);borders=[]
for name,b in [('zero',cv.BORDER_CONSTANT),('replicate',cv.BORDER_REPLICATE),('reflect101',cv.BORDER_REFLECT_101)]:
 out=cv.filter2D(im,-1,k,borderType=b);near('CV-01 border '+name,out,corr(im,k,name));borders.append(dict(mode=name,output=out.tolist()))
v=np.array([1,2,1],float)/4
near('CV-01 separable parity',cv.filter2D(im,-1,np.outer(v,v)),cv.sepFilter2D(im,-1,v,v))
near('CV-01 constant preserved',cv.filter2D(np.ones((5,5))*9,-1,np.outer(v,v)),np.ones((5,5))*9)
near('CV-01 kernel reversal changes derivative sign',cv.filter2D(im,-1,k),-cv.filter2D(im,-1,k[::-1,::-1]))
step=np.array([[255,255,0,0,0]]*5,np.uint8);check('CV-01 signed derivative clipping',cv.Sobel(step,cv.CV_64F,1,0).min()<0 and cv.Sobel(step,cv.CV_8U,1,0).max()==0)
check('CV-01 BGR RGB order',cv.cvtColor(np.array([[[10,20,30]]],np.uint8),cv.COLOR_BGR2RGB).tolist()==[[[30,20,10]]])
roi=np.zeros((5,10),np.uint8)[:,2:7];check('CV-01 ROI stride',roi.strides[0]==10 and not roi.flags.c_contiguous)
a=np.zeros((7,7),np.uint8);a[2:5,2:5]=1;a[0,0]=1;k3=np.ones((3,3),np.uint8)
def morph(m,erode):
 out=np.zeros_like(m)
 for y in range(len(m)):
  for x in range(len(m[0])):
   vals=[m[j,i] if 0<=j<len(m) and 0<=i<len(m[0]) else 0 for j in range(y-1,y+2) for i in range(x-1,x+2)]
   out[y,x]=min(vals) if erode else max(vals)
 return out
ops={}
for name,code in [('erode',cv.MORPH_ERODE),('dilate',cv.MORPH_DILATE),('open',cv.MORPH_OPEN),('close',cv.MORPH_CLOSE)]:
 out=cv.morphologyEx(a,code,k3,borderType=cv.BORDER_CONSTANT,borderValue=0);oracle=morph(a,name=='erode') if name in ('erode','dilate') else morph(morph(a,name=='open'),name=='close');near('CV-02 '+name,out,oracle);ops[name]=out.tolist()
check('CV-02 opening removes isolated pixel',ops['open'][0][0]==0)
hole=np.ones((7,7),np.uint8);hole[3,3]=0;check('CV-02 closing fills interior hole',cv.morphologyEx(hole,cv.MORPH_CLOSE,k3,borderType=cv.BORDER_CONSTANT,borderValue=0)[3,3]==1)
diag=np.eye(3,dtype=np.uint8);c4=cv.connectedComponents(diag,connectivity=4)[0]-1;c8=cv.connectedComponents(diag,connectivity=8)[0]-1;check('CV-02 connectivity',c4==3 and c8==1)
check('CV-02 threshold strict comparison',cv.threshold(np.array([[99,100,101]],np.uint8),100,1,cv.THRESH_BINARY)[1].tolist()==[[0,0,1]])
near('CV-02 Sobel ramp scale',cv.Sobel(np.tile(np.arange(9,dtype=float),(9,1)),cv.CV_64F,1,0)[1:-1,1:-1],8)
rect=np.zeros((64,64),np.uint8);rect[16:48,16:48]=255;edges=cv.Canny(cv.GaussianBlur(rect,(5,5),1),50,100,L2gradient=True);check('CV-02 Canny rectangle',0<np.count_nonzero(edges)<200);check('CV-02 Canny constant empty',not cv.Canny(np.full((32,32),80,np.uint8),50,100).any())
rng=np.random.default_rng(104);texture=cv.GaussianBlur(rng.integers(0,256,(192,192),dtype=np.uint8),(3,3),.6);shift=cv.warpAffine(texture,np.float32([[1,0,5],[0,1,3]]),(192,192));orb=cv.ORB_create(nfeatures=400,fastThreshold=10);kp,d1=orb.detectAndCompute(texture,None);kq,d2=orb.detectAndCompute(shift,None);check('CV-03 ORB descriptor contract',d1.dtype==np.uint8 and d1.shape[1]==32)
pairs=cv.BFMatcher(cv.NORM_HAMMING).knnMatch(d1,d2,k=2);good=[m for m,n in pairs if m.distance<.75*n.distance];err=np.array([np.linalg.norm(np.array(kq[m.trainIdx].pt)-kp[m.queryIdx].pt-[5,3]) for m in good]);check('CV-03 ORB known translation',len(good)>15 and np.median(err)<1)
check('CV-03 Hamming oracle',cv.norm(d1[0],d1[1],cv.NORM_HAMMING)==sum(int(x).bit_count() for x in np.bitwise_xor(d1[0],d1[1])))
ks,ds=cv.SIFT_create(nfeatures=150).detectAndCompute(texture,None);check('CV-03 SIFT descriptor contract',ds.dtype==np.float32 and ds.shape[1]==128);check('CV-03 FAST executes',len(cv.FastFeatureDetector_create(threshold=10).detect(texture))>0);check('CV-03 Harris corner',cv.cornerHarris(rect,2,3,.04).max()>0)
H=np.array([[1.1,.1,8],[-.05,.9,4],[.001,-.0005,1]],float);p=np.array([[x,y] for y in [0,20,40,60] for x in [0,20,40,60]],float)
def project(p,h):
 v=np.c_[p,np.ones(len(p))]@h.T
 if np.any(abs(v[:,2])<1e-10):raise ValueError('horizon')
 return v[:,:2]/v[:,2:]
q=project(p,H);bad=q.copy();bad[-3:]=[[150,10],[10,150],[140,140]];fit,inliers=cv.findHomography(p,bad,cv.RANSAC,.2,maxIters=3000,confidence=.999)
probe=np.array([[11,17],[38,49]],float);near('CV-03 RANSAC held-out geometry',project(probe,fit),project(probe,H));check('CV-03 outliers excluded',inliers[-3:].sum()==0 and inliers[:-3].sum()==13)
col=np.array([[0,0],[1,0],[2,0],[3,0]],float);check('CV-03 collinear degeneracy',cv.findHomography(col,col)[0] is None)
near('CV-04 point mapping',cv.perspectiveTransform(p.reshape(-1,1,2),H).reshape(-1,2),q);near('CV-04 scale invariance',project(p,H*7),q);near('CV-04 inverse roundtrip',project(q,np.linalg.inv(H)),p)
T=np.array([[1,0,2],[0,1,1],[0,0,1]],float);grid=np.arange(25,dtype=np.uint8).reshape(5,5);warped=cv.warpPerspective(grid,T,(5,5),flags=cv.INTER_NEAREST);expected=np.zeros_like(grid);expected[1:,2:]=grid[:-1,:-2];near('CV-04 warp translation',warped,expected);near('CV-04 inverse flag',warped,cv.warpPerspective(grid,np.linalg.inv(T),(5,5),flags=cv.INTER_NEAREST|cv.WARP_INVERSE_MAP));near('CV-04 affine equivalence',warped,cv.warpAffine(grid,T[:2],(5,5),flags=cv.INTER_NEAREST))
value=cv.remap(np.array([[0,10],[20,30]],np.float32),np.array([[.25]],np.float32),np.array([[.5]],np.float32),cv.INTER_LINEAR);near('CV-04 bilinear value',value,12.5)
try:project(np.array([[-10.,0.]]),np.array([[1,0,0],[0,1,0],[.1,0,1.]]));check('CV-04 horizon',False)
except ValueError:check('CV-04 horizon',True)
obs={'filters':{'input':im.tolist(),'kernel':k.tolist(),'borders':borders},'edges':{'input':a.tolist(),**ops,'components4':c4,'components8':c8,'canny_pixels':int(np.count_nonzero(edges))},'features':{'ratio_matches':len(good),'median_error':float(np.median(err)),'source':p.tolist(),'target':bad.tolist(),'truth':q.tolist(),'inliers':inliers.ravel().tolist()},'transforms':{'H':H.tolist(),'points':p.tolist(),'mapped':q.tolist(),'T':T.tolist(),'source':grid.tolist(),'warped':warped.tolist(),'bilinear':float(value[0,0])}}
result={'environment':{'python':platform.python_version(),'opencv':cv.__version__,'numpy':np.__version__,'device':'CPU, one OpenCV thread'},'source_sha256':hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),'checks':ck,'passed':len(ck),'observations':obs};(R/'project/cv-foundations/native-results.json').write_text(json.dumps(result,indent=2));print(json.dumps({'passed':len(ck),'ratio_matches':len(good)}))
