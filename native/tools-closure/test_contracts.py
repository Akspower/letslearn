import pytest
from contracts import validate_sample,fresh
from artifacts import manifest,verify
from deployment import compatible,select_slot
from packet_lab import make_capture,parse_capture,can_standard_id

@pytest.mark.parametrize('seq',[0,1,100])
def test_R1_accept_nonnegative(seq):
    assert validate_sample({'seq':seq,'timestamp_ms':0}).seq == seq

@pytest.mark.parametrize('record',[{}, {'seq':True,'timestamp_ms':0},{'seq':-1,'timestamp_ms':0},{'seq':0,'timestamp_ms':float('nan')},{'seq':0,'timestamp_ms':float('inf')},{'seq':0,'timestamp_ms':-1}])
def test_R1_reject_invalid(record):
    with pytest.raises(ValueError):validate_sample(record)

def test_R2_each_single_byte_corruption_detected():
    payload=b'original sensor fixture';m=manifest(payload)
    assert verify(payload,m)
    for i in range(len(payload)):
        changed=bytearray(payload);changed[i]^=1
        assert not verify(bytes(changed),m)

@pytest.mark.parametrize('stamp,expected',[(0,False),(15,True),(20,True),(40,True),(46,False)])
def test_R3_common_clock_freshness(stamp,expected):
    assert fresh(stamp,45,30) is expected

def test_R4_preflight_and_rollback():
    payload=b'model';r={'target':'fixture','bsp':'b1','runtime':'r1',**manifest(payload)}
    assert compatible(r,r,payload)
    for key in ['target','bsp','runtime']:
        bad={**r,key:'wrong'};assert not compatible(r,bad,payload)
    assert not compatible(r,r,b'changed')
    assert select_slot([False,False,True],2,'old')=='old'
    assert select_slot([False,True],2,'old')=='new'
    with pytest.raises(ValueError):select_slot([False],0,'old')

def test_R5_capture_bounds_and_can_flags():
    p=make_capture();assert parse_capture(p)['payload']=='frame=7'
    for bad in [p[:-1],p+b'x',b'',p[:36]+b'\0\0\0\0'+p[40:]]:
        with pytest.raises(ValueError):parse_capture(bad)
    assert can_standard_id(0x123)==0x123
    for bad in [0x80000123,0x20000123,0x1234,-1]:
        with pytest.raises(ValueError):can_standard_id(bad)
