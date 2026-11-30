"""Synthetic camera/sensor reference; no physical device validation."""
import numpy as np, math, pathlib, hashlib, json, platform
R=pathlib.Path(__file__).resolve().parents[2];rng=np.random.default_rng(714);checks=[];obs={}
def check(name,ok):
    assert bool(ok),name
    checks.append(name)
def eq(a,b,tol=1e-9):return np.allclose(a,b,atol=tol,rtol=tol)
# SEN01: calibrated pressure fixture and uncertainty Jacobian.
press=np.array([0.,20,40,60,80,100]);volts=.04*press+.5;A=np.column_stack([press,np.ones(len(press))]);fit=np.linalg.lstsq(A,volts,rcond=None)[0]
check('transfer slope and intercept recovered',eq(fit,[.04,.5]));held=np.array([10.,35,75]);readings=(.04*held+.5-fit[1])/fit[0];check('held out pressure recovered',eq(readings,held))
def invert(v,a,b):return (v-b)/a
x=np.array([2.5,.04,.5]);J=np.array([25.,-1250.,-25.]);h=1e-7;fd=np.array([(invert(*(x+np.eye(3)[i]*h))-invert(*(x-np.eye(3)[i]*h)))/(2*h) for i in range(3)])
check('uncertainty Jacobian finite difference',eq(fd,J,1e-7));C=np.diag(np.array([.004,.0002,.002])**2);sigma=float(np.sqrt(J@C@J));check('pressure standard uncertainty',eq(sigma,np.sqrt(.075)))
check('bandwidth first order',eq(1/(2*np.pi*.02),7.957747154594767));check('step at time constant',eq(1-np.exp(-1),.6321205588285577))
biased=np.array([50.01,50.,49.99])+2;check('precise but biased readings',np.std(biased)<.02 and abs(biased.mean()-50)>1)
obs['measurement']={'slope':float(fit[0]),'offset':float(fit[1]),'heldout':readings.tolist(),'sigma_kPa':sigma,'bandwidth_Hz':1/(2*np.pi*.02)}
# SEN02: explicit mid-bin reconstruction, overload and uniform-phase variance.
bits=12;ref=3.3;levels=2**bits;delta=ref/levels
v=rng.uniform(0,ref,100000);codes=np.minimum(levels-1,np.floor(v/delta).astype(int));decoded=(codes+.5)*delta;error=decoded-v
check('quantization half LSB bound',np.max(np.abs(error))<=delta/2+1e-12);check('uniform phase variance',abs(np.var(error)/(delta*delta/12)-1)<.02);check('quantizer midpoint',int(1.65/delta)==2048);check('top code saturation',min(levels-1,int(ref/delta))==4095)
n=np.arange(16);check('6Hz 2Hz alias at8Hz',eq(np.cos(2*np.pi*6*n/8),np.cos(2*np.pi*2*n/8)))
check('clock ppm accumulation',eq(60*20e-6,.0012));check('time skew motion mismatch',eq(20*.002,.04));check('quantization noise shrinks with bits',ref/(2**13)<delta)
obs['conversion']={'lsb_V':delta,'variance':float(np.var(error)),'ideal_variance':delta*delta/12,'drift_ms':1.2,'motion_m':.04}
# SEN03: shot/read noise, timing, mosaic semantics and simple event threshold.
signal=100.;read=5.;draws=rng.poisson(signal,100000)+rng.normal(0,read,100000);var=float(np.var(draws));check('photon plus read variance',abs(var-125)<3);check('mean charge',abs(draws.mean()-100)<.2)
snr100=100/np.sqrt(125);snr400=400/np.sqrt(425);check('more photons improve SNR',snr400>snr100);check('digital multiplication preserves modeled SNR',eq((2*100)/np.sqrt(4*125),snr100))
starts=np.arange(1000)*10e-6;check('rolling row start skew',eq(starts[-1]-starts[0],.00999));check('global row starts equal',eq(np.zeros(1000).ptp() if hasattr(np.zeros(1000),'ptp') else np.ptp(np.zeros(1000)),0));check('finite exposure blur',eq(1000*.002,2));check('full well clipping',np.minimum(600,500)==500)
mosaic=np.array([['R','G'],['G','B']]);check('Bayer repeated cell counts',np.count_nonzero(mosaic=='G')==2 and np.count_nonzero(mosaic=='R')==1)
logs=[0,.1,.3,.2,-.1];reference=0.;events=[]
for value in logs:
    diff=value-reference;count=int(np.floor(abs(diff)/.2+1e-12));polarity=1 if diff>0 else -1;events.append(count*polarity if count else 0);reference+=count*polarity*.2
check('event threshold polarity fixture',events==[0,0,1,0,-1]);obs['imaging']={'variance':var,'snr100':float(snr100),'snr400':float(snr400),'skew_ms':9.99,'blur_px':2,'events':events,'mosaic':mosaic.tolist()}
# SEN04: independent linear intrinsic fit and a held-out synthetic image grid.
train=np.array([[-.4,-.3,1.5],[.2,.1,2],[.5,-.2,3],[-.1,.5,2.5],[.6,.3,2],[-.5,.2,1.8]])
K=np.array([[600.,0,320],[0,610,240],[0,0,1]])
def project(points,k):
    h=(k@points.T).T;return h[:,:2]/h[:,2,None]
pix=project(train,K);fxcx=np.linalg.lstsq(np.column_stack([train[:,0]/train[:,2],np.ones(len(train))]),pix[:,0],rcond=None)[0];fycy=np.linalg.lstsq(np.column_stack([train[:,1]/train[:,2],np.ones(len(train))]),pix[:,1],rcond=None)[0]
Kfit=np.array([[fxcx[0],0,fxcx[1]],[0,fycy[0],fycy[1]],[0,0,1.]])
check('synthetic intrinsic recovery',eq(Kfit,K));heldout=np.array([[a,b,2.2] for a in [-.7,0,.7] for b in [-.4,0,.4]]);pred=project(heldout,Kfit);truth=project(heldout,K);rms=float(np.sqrt(np.mean(np.sum((pred-truth)**2,axis=1))));check('held out image grid reprojection',rms<1e-9)
wrong=K.copy();wrong[0,2]+=5;res=project(heldout,wrong)-truth;check('principal point residual signature',eq(res,np.tile([5,0],(len(heldout),1))))
fov=2*np.arctan(6.4/(2*4))*180/np.pi;check('known rectilinear FOV',eq(fov,77.31961650818019));check('sensor focal scale preserves angle',eq(fov,2*np.arctan(12.8/(2*8))*180/np.pi))
f=8;N=4;c=.005;s=1000;H=f*f/(N*c)+f;near=H*s/(H+s-f);far=H*s/(H-s+f);check('DOF boundaries bracket focus',near<s<far);check('DOF known near',eq(near,763.8095238095239));check('infinity far boundary',H-4000+f<0)
contrast=(.8-.2)/(.8+.2);check('sinusoidal modulation arithmetic',eq(contrast,.6));obs['optics']={'intrinsics':Kfit.tolist(),'heldout_rms_px':rms,'heldout_points':truth.tolist(),'shifted_residuals':res.tolist(),'fov_deg':float(fov),'near_mm':near,'far_mm':far,'hyper_mm':H}
# SEN05: coherent complex beat, FFT peak and separate range models.
c0=3e8;fs=2e6;count=256;slope=2e12;bin_id=32;beat=bin_id*fs/count;range_true=c0*beat/(2*slope);t=np.arange(count)/fs;y=np.exp(2j*np.pi*beat*t);spec=np.abs(np.fft.fft(y));peak=int(np.argmax(spec));recovered=c0*(peak*fs/count)/(2*slope)
check('synthetic radar beat bin',peak==32);check('beat range recovery',eq(recovered,18.75));check('optical round trip range',eq(c0*100e-9/2,15));check('ultrasound uses sound speed',eq(343*.01/2,1.715));check('FMCW bandwidth resolution',eq(c0/(2*1e9),.15));check('radial Doppler arithmetic',eq(2*10/(c0/77e9),5133.333333333333))
mod=20e6;period=c0/(2*mod);ranges=np.array([2.,9.5]);phase=np.mod(4*np.pi*mod*ranges/c0,2*np.pi);wrapped=c0*phase/(4*np.pi*mod);check('iToF wrapped range ambiguity',eq(wrapped,[2,2]));check('phase period',eq(period,7.5));obs['range']={'fft_peak':peak,'range_m':float(recovered),'beat_Hz':beat,'phase_period_m':period,'wrapped_m':wrapped.tolist(),'optical_m':15,'ultrasound_m':1.715}
# SEN06: body/nav gravity, exact piecewise acceleration integration and wheel model.
g=np.array([0,0,-9.80665]);specific=-g;check('stationary specific force plus gravity',eq(specific+g,[0,0,0]));check('free fall specific force zero',eq(g-g,[0,0,0]))
a=.02;dt=.01;v=x=0.
for i in range(1000):x+=v*dt+.5*a*dt*dt;v+=a*dt
check('acceleration bias velocity integration',eq(v,.2));check('acceleration bias position integration',eq(x,1));check('gyro bias integration',eq(.1*10,1));leak=9.80665*np.sin(np.pi/180);check('one degree gravity leak',.17<leak<.172)
distance=2*np.pi*.3*1024/2048;check('wheel count travel',eq(distance,.3*np.pi));dl=1.;dr=1.2;track=.5;ds=(dl+dr)/2;theta=(dr-dl)/track;check('differential turn increment',eq([ds,theta],[1.1,.4]));check('equal wheel distance straight',eq((1-1)/track,0));check('time skew displacement',eq(15*.004,.06))
obs['inertial']={'velocity_error':v,'position_error':x,'gyro_error_deg':1,'gravity_leak':float(leak),'wheel_distance':float(distance),'diff_drive':[ds,theta]}
result={'passed':len(checks),'checks':checks,'source_sha256':hashlib.sha256(pathlib.Path(__file__).read_bytes()).hexdigest(),'environment':{'python':platform.python_version(),'numpy':np.__version__,'seed':714,'device':'CPU'},'observations':obs,'limits':'Synthetic measurement and physics models only; no ADC/camera/radar/LiDAR/IMU/GNSS hardware, real held-out images, optical MTF or environmental qualification.'}
(R/'project/camera-foundations/native-results.json').write_text(json.dumps(result,indent=2));print(json.dumps(result,indent=2))
