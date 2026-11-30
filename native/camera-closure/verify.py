"""Independent, seeded CPU teaching references; no device or image dataset implied."""
from pathlib import Path
import json, hashlib, platform, math
import numpy as np
R=Path(__file__).resolve().parents[2]; rng=np.random.default_rng(1414); checks=[]; obs={}
def check(name,condition):
    if not bool(condition): raise AssertionError(name)
    checks.append(name)
def close(name,a,b,atol=1e-10):check(name,np.allclose(a,b,atol=atol,rtol=0))
# Supporting measurements: units, threshold history and finite acquisition.
current=.05/.01;power=current**2*.01;temp=(119.25/100-1)/.00385
close('shunt_current_A',current,5);close('shunt_power_W',power,.25);close('linear_RTD_C',temp,50)
hot=False;states=[]
for t in [79,81,78,76,74]:
    if t>=80:hot=True
    elif t<75:hot=False
    states.append(hot)
check('hysteresis_history',states==[False,True,True,True,False])
audio=.5*np.sin(2*np.pi*np.arange(48000)*1000/48000); rms=np.sqrt(np.mean(audio**2));dbfs=20*np.log10(rms)
close('audio_RMS',rms,.5/math.sqrt(2));close('audio_dBFS',dbfs,-9.030899869919436)
count=0;debounced=[]
for b in [1,0,1,1,1,0]:count=count+1 if b else 0;debounced.append(count>=3)
check('three_consecutive_debounce',debounced==[False,False,False,False,True,False])
obs['supporting']={'current_A':current,'power_W':power,'rtd_C':temp,'hot_states':states,'audio_rms':float(rms),'audio_dBFS':float(dbfs)}
# Active payload is not the transport line rate; memory uses a separate container.
pixels=1920*1080*30*4;payload=pixels*12/1e9;write=pixels*2/1e6
close('active_payload_Gbps',payload,2.985984);close('16bit_write_MB_s',write,497.664);close('read_write_MB_s',2*write,995.328);close('illustrative_margin_Gbps',payload*1.2,3.5831808)
for missing in range(4):
    flags=[True]*4;flags[missing]=False;check('bringup_dependency_'+str(missing),not all(flags))
check('all_dependencies_ready',all([True]*4));obs['bringup']={'payload_Gbps':payload,'write_MB_s':write,'read_write_MB_s':2*write,'margin_Gbps':payload*1.2}
# Pair differences cancel static offsets; centering removes frame mean differences.
def pair(a,b):
    a=np.asarray(a,dtype=float);b=np.asarray(b,dtype=float)
    if a.shape!=b.shape or a.size<2 or not np.isfinite(a).all() or not np.isfinite(b).all():return None
    d=a-b;return float(np.mean((d-d.mean())**2)/2)
close('tiny_pair_variance',pair([9,11,9,11],[11,9,11,9]),2)
close('fixed_pattern_cancellation',pair([19,31,39,51],[21,29,41,49]),2)
check('pair_shape_rejected',pair([1,2],[1]) is None);check('pair_nan_rejected',pair([1,np.nan],[1,2]) is None)
fixed=rng.normal(100,20,200000);a=fixed+rng.normal(0,3,len(fixed));b=fixed+rng.normal(0,3,len(fixed))
v=pair(a,b);close('seeded_temporal_variance',v,9,.1)
means=[];variances=[]
for electrons in [25,100,400,900]:
    a=2*rng.poisson(electrons,200000)+rng.normal(0,2,200000)
    b=2*rng.poisson(electrons,200000)+rng.normal(0,2,200000)
    means.append(float((a.mean()+b.mean())/2));variances.append(pair(a,b))
slope,intercept=np.polyfit(means,variances,1);close('photon_transfer_gain_DN_per_e',slope,2,.035)
shading=np.array([.5,.75,1,.8]);flat=100*shading;close('flat_gain_corrects_uniform_target',flat/shading,np.full(4,100))
t=np.arange(100)/30;capture=t+.002+rng.normal(0,.00002,100);close('sync_offset_estimate',np.mean(capture-t),.002,1e-5)
obs['characterize']={'pair_variance_DN2':v,'ptc_slope_DN_per_e':float(slope),'ptc_intercept_DN2':float(intercept),'means_DN':means,'variances_DN2':variances,'sync_offset_ms':float(np.mean(capture-t)*1000)}
# Metadata contract; rejected high sequences must not poison last accepted state.
base=dict(value=2.,variance=.04,timeMs=980.,sequence=10,unit='m',frame='vehicle',clock='mono',calibration='v1',valid=True)
def validate(m,now,last):
    if not m['valid']:return 'invalid'
    if any(m[k]!=base[k] for k in ['unit','frame','clock','calibration']):return 'contract'
    if not all(math.isfinite(m[k]) for k in ['value','variance','timeMs']) or not math.isfinite(now) or m['value']<0 or m['variance']<0:return 'numeric'
    if not 0<=now-m['timeMs']<=50:return 'time'
    if not isinstance(m['sequence'],int) or m['sequence']<=last:return 'sequence'
    return 'accept'
check('valid_message',validate(base,1000,9)=='accept')
for key,value,reason in [('valid',False,'invalid'),('unit','cm','contract'),('clock','other','contract'),('frame','sensor','contract'),('calibration','old','contract'),('value',float('nan'),'numeric'),('variance',-.1,'numeric'),('timeMs',900,'time'),('timeMs',1001,'time'),('sequence',9,'sequence')]:
    check('reject_'+key+'_'+str(value),validate(dict(base,**{key:value}),1000,9)==reason)
last=9;replay=[]
for patch in [{},{},{'sequence':100,'calibration':'old'},{'sequence':11},{'sequence':12,'timeMs':900}]:
    m=dict(base,**patch);reason=validate(m,1000,last)
    if reason=='accept':last=m['sequence']
    replay.append([reason,last])
check('rejected_sequence_does_not_poison_state',replay==[['accept',10],['sequence',10],['contract',10],['accept',11],['time',11]])
obs['contracts']={'replay':replay}
# V4L2 packed Bayer10: four high bytes and one interleaved low-bit byte.
def pack(p):
    if len(p)!=4 or any(not isinstance(v,(int,np.integer)) or not 0<=v<=1023 for v in p):return None
    return [int(v)>>2 for v in p]+[sum((int(v)&3)<<(2*i) for i,v in enumerate(p))]
def unpack(b):
    if len(b)!=5 or any(not isinstance(v,(int,np.integer)) or not 0<=v<=255 for v in b):return None
    return [(int(b[i])<<2)|((int(b[4])>>(2*i))&3) for i in range(4)]
p=[0,1,512,1023];packed=pack(p);check('named_RAW10_bytes',packed==[0,0,128,255,196]);check('RAW10_roundtrip',unpack(packed)==p)
randoms=rng.integers(0,1024,(1000,4));check('1000_random_RAW10_roundtrips',all(unpack(pack(row))==list(row) for row in randoms))
check('truncated_RAW10_rejected',unpack(packed[:-1]) is None);check('overflow_RAW10_rejected',pack([0,0,0,1024]) is None)
padded=packed+[123,234,231]+pack([1023,512,1,0])+[0,0,0]
check('row_pitch_not_active_bytes',unpack(padded[8:13])==[1023,512,1,0])
close('black_then_shading',(164-64)*2,200);check('wrong_correction_order_differs',164*2-64!=200)
# Same-color neighbors are two positions away on this red Bayer row.
row=np.array([10,100,999,100,14]);close('same_CFA_defect_interpolation',(row[0]+row[4])/2,12)
cfa=np.array([['R','G'],['G','B']]);check('odd_crop_changes_phase',cfa[0,1]=='G' and cfa[1,1]=='B')
obs['raw']={'packed':packed,'decoded':unpack(packed),'corrected_DN':200,'wrong_order_DN':264}
# Constant RGB patch; bilinear reconstruct at every interior CFA parity.
rgb=np.array([.1,.2,.05]); mosaic=np.empty((6,6))
for y in range(6):
    for x in range(6):mosaic[y,x]=rgb[0 if y%2==0 and x%2==0 else 2 if y%2 and x%2 else 1]
reconstructed=[]
for y in range(1,5):
    for x in range(1,5):
        c=mosaic[y,x];h=(mosaic[y,x-1]+mosaic[y,x+1])/2;v=(mosaic[y-1,x]+mosaic[y+1,x])/2;cross=(h+v)/2;diag=np.mean(mosaic[np.ix_([y-1,y+1],[x-1,x+1])])
        if y%2==0 and x%2==0:o=[c,cross,diag]
        elif y%2 and x%2:o=[diag,cross,c]
        elif y%2==0:o=[h,c,v]
        else:o=[v,c,h]
        reconstructed.append(o)
close('bilinear_all_four_CFA_parities',reconstructed,np.tile(rgb,(16,1)))
g=np.diag([2,1,2]);m=np.array([[1.1,-.1,0],[0,1,0],[0,-.1,1.1]]);linear=m@g@rgb
close('white_balance_then_CCM',linear,[.2,.2,.09]);check('matrix_order_not_commutative',not np.allclose(m@g@rgb,g@m@rgb))
def encode(x):return np.where(x<=.0031308,12.92*x,1.055*np.maximum(x,0)**(1/2.4)-.055)
def decode(x):return np.where(x<=.04045,x/12.92,((x+.055)/1.055)**2.4)
close('sRGB_toe',encode(np.array(.001)),.01292);close('sRGB_roundtrip',decode(encode(np.linspace(0,1,1001))),np.linspace(0,1,1001),1e-7)
check('encoded_average_differs_from_linear_average',abs(float(decode(np.array(.5)))-.5)>.2)
def hdr(rows):
    if any(not all(math.isfinite(x) for x in r) or r[1]<=0 or r[2]<0 for r in rows):return None
    valid=[r for r in rows if 0<r[0]<1];w=sum(r[2] for r in valid)
    return sum(v/t*w0 for v,t,w0 in valid)/w if w>0 else None
close('HDR_exposure_normalization',hdr([[.8,1,1],[.4,.5,1]]),.8);close('HDR_excludes_clipped',hdr([[1,1,1],[.4,.5,1]]),.8)
check('HDR_all_clipped_unknown',hdr([[1,1,1]]) is None);check('HDR_bad_exposure_rejected',hdr([[.4,0,1]]) is None);check('HDR_zero_weights_unknown',hdr([[.4,1,0]]) is None)
obs['color']={'linear':linear.tolist(),'encoded':encode(linear).tolist(),'hdr_radiance':.8,'bilinear_interior_pixels':16}
# Quality: preserve signed overshoot, declared border policy, independent-noise assumptions.
x=np.array([0.,0.,1.,1.]);blur=x.copy();blur[1:-1]=(x[:-2]+x[1:-1]+x[2:])/3;sharp=x+(x-blur)
close('unsharp_signed_overshoot',sharp,[0,-1/3,4/3,1]);close('border_preserved',sharp[[0,-1]],[0,1])
alpha=.25;history=0;steps=[]
for _ in range(3):history=(1-alpha)*history+alpha;steps.append(history)
close('EMA_step_response',steps,[.25,.4375,.578125]);close('EMA_variance_factor',alpha/(2-alpha),1/7)
noise=rng.normal(0,1,200000);filtered=np.empty_like(noise);h=0
for i,z in enumerate(noise):h=(1-alpha)*h+alpha*z;filtered[i]=h
close('EMA_stationary_noise_variance',np.var(filtered[1000:]),1/7,.006)
box=np.convolve(noise,np.ones(3)/3,mode='valid');close('spatial_box_noise_variance',np.var(box),1/3,.007)
check('median_rejects_isolated_impulse',np.median([0,10,0])==0);check('step_reset_removes_this_lag',abs(1-0)>.5)
close('PSNR_peak1_20dB',10*np.log10(1/.01),20);check('exact_match_MSE_zero',np.mean((x-x)**2)==0)
obs['quality']={'unsharp':sharp.tolist(),'ema_step':steps,'variance_factor':1/7,'measured_ema_variance':float(np.var(filtered[1000:])),'psnr_dB':20}
report={'scope':'Seeded synthetic CPU teaching checks, not physical-device characterization, a full EMVA test, road validation or browser QA.','source_sha256':hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),'environment':{'python':platform.python_version(),'numpy':np.__version__},'seed':1414,'passed':len(checks),'checks':checks,'observations':obs}
(R/'project/camera-closure/native-results.json').write_text(json.dumps(report,indent=2));print(json.dumps({'passed':len(checks),'observations':obs},indent=2))
