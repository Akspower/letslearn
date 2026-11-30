"""Single-request, bounded JSON pipe worker for an explicit host-only exercise."""
import sys,json,math,time
mode=sys.argv[1]
if mode=='crash':sys.exit(17)
if mode=='stall':time.sleep(5);sys.exit(0)
line=sys.stdin.readline(65537)
def fail(reason):print(json.dumps({'error':reason}));sys.exit(2)
if len(line)>65536:fail('length')
try:m=json.loads(line)
except (ValueError,TypeError):fail('json')
if not isinstance(m,dict):fail('contract')
if m.get('schema')!=1 or any(type(m.get(k)) is not int or m[k]<0 for k in ['id','epoch','revision']):fail('contract')
s=m.get('score100')
if type(s) not in (int,float) or not math.isfinite(s) or not 0<=s<=100:fail('contract')
print(json.dumps({'id':m['id'],'epoch':m['epoch'],'revision':m['revision'],'score':s/100}))
