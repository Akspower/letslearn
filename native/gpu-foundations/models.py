"""Explicit CPU models, not device execution or cycle-accurate simulation."""
import math

def residency(threads,registers,shared):
    if any(type(x) is not int or x<=0 for x in (threads,registers,shared)) or threads>1024:raise ValueError('resource inputs')
    blocks=min(2048//threads,65536//(threads*registers),65536//shared,16)
    warps=blocks*math.ceil(threads/32)
    # Bound the model by its declared64-warp limit as well.
    blocks=min(blocks,64//math.ceil(threads/32));warps=blocks*math.ceil(threads/32)
    return blocks,warps,warps/64

def coverage(shape,block):
    if len(shape)!=len(block) or not 1<=len(shape)<=3 or any(type(x) is not int or x<=0 for x in (*shape,*block)):raise ValueError('positive dimensions')
    import itertools
    grid=[(n+b-1)//b for n,b in zip(shape,block)];hits={}
    for group in itertools.product(*(range(g) for g in grid)):
        for local in itertools.product(*(range(b) for b in block)):
            point=tuple(g*b+t for g,b,t in zip(group,block,local))
            if all(p<n for p,n in zip(point,shape)):hits[point]=hits.get(point,0)+1
    return grid,hits,math.prod(grid)*math.prod(block)

def sectors(stride,offset=0):
    addresses=[offset+lane*stride*4 for lane in range(32)]
    return len({byte//32 for address in addresses for byte in range(address,address+4)})

def banks(stride):
    # Distinct word addresses only; same-address broadcast is not modeled.
    loads=[0]*32
    for lane in range(32):loads[(lane*stride)%32]+=1
    return max(loads)

def reduction(values,omit_last=False):
    count=1
    while count<len(values):count*=2
    tile=list(values)+[0]*(count-len(values));stride=count//2
    while stride:
        if omit_last and stride==1:break
        for i in range(stride):tile[i]+=tile[i+stride]
        stride//=2
    return tile[0]

def scan(values,broken=False):
    out=list(values);step=1
    while step<len(out):
        previous=out if broken else out.copy()
        for i in range(step,len(out)):out[i]=previous[i]+previous[i-step]
        step*=2
    return out

def stencil(values):return [x+(values[i-1] if i else 0)+(values[i+1] if i+1<len(values) else 0) for i,x in enumerate(values)]

def timeline(h,k,d,frames=3):
    if any(not math.isfinite(x) or x<=0 for x in (h,k,d)) or type(frames) is not int or frames<1:raise ValueError('positive durations/count')
    copy=compute=out=0;rows=[]
    for i in range(frames):
        cs=copy;copy+=h;ks=max(copy,compute);compute=ks+k;ds=max(compute,out);out=ds+d
        rows.append(dict(frame=i,h=[cs,copy],k=[ks,compute],d=[ds,out]))
    return rows

def roofline(intensity,bandwidth,compute):
    if any(not math.isfinite(x) or x<0 for x in (intensity,bandwidth,compute)):raise ValueError('nonnegative finite inputs')
    return min(compute,intensity*bandwidth)
