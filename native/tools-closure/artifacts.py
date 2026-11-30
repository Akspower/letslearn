"""Content identity and deterministic compression; not signature validation."""
import hashlib, gzip, json, platform, sys, importlib.metadata

def digest(data):
    return hashlib.sha256(data).hexdigest()

def manifest(data):
    return {'schema':1,'size':len(data),'sha256':digest(data),'encoding':'utf-8-json'}

def verify(data, record):
    return record.get('schema') == 1 and record.get('size') == len(data) and record.get('sha256') == digest(data)

def canonical(value):
    return json.dumps(value,sort_keys=True,separators=(',',':'),allow_nan=False).encode()

def experiment():
    payload = canonical({'clock':'fixture-ms','samples':[0,20,40],'schema':1})
    record = manifest(payload)
    packed = gzip.compress(payload,mtime=0)
    assert packed == gzip.compress(payload,mtime=0)
    assert gzip.decompress(packed) == payload
    assert verify(payload,record) and not verify(payload+b' ',record)
    return {'manifest':record,'compressed_bytes':len(packed),'roundtrip':True,'deterministic_in_recorded_environment':True}

def environment_record():
    return {'python':sys.version.split()[0],'platform':platform.platform(),'packages':{name:importlib.metadata.version(name) for name in ['numpy','onnx','onnxruntime','pytest','coverage','opencv-python-headless']}}
