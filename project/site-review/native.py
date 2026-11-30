"""Rebuild every workbench example on the host and compare stdout against its authored alternatives."""
import concurrent.futures, json, os, subprocess, tempfile
from pathlib import Path
HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[1]
compiler=os.environ.get("CXX","g++")
rows=json.loads((HERE/"compiler.json").read_text())["results"]
expectations={}
for p in (ROOT/"project").glob("*-fixtures.json"):
    data=json.loads(p.read_text())
    if isinstance(data,list):
        for row in data:
            if "file" in row and ("outputs" in row or "output" in row):
                expectations[row["file"]]=row.get("outputs",[row.get("output")])
def verify(row):
    with tempfile.TemporaryDirectory(prefix="fieldwork-gcc-") as tmp:
        f=row["file"];exe=Path(tmp)/"example"
        build=subprocess.run([compiler,"-std="+row["standard"],"-O0","-pthread",str(ROOT/"examples"/f),"-o",str(exe)],capture_output=True,text=True,timeout=60)
        if build.returncode:return {"file":f,"compiled":False,"diagnostic":build.stderr[:1500]}
        out=subprocess.run([str(exe)],input="",capture_output=True,text=True,timeout=10)
        targets=expectations.get(f,[row["stdout"]])
        return {"file":f,"compiled":True,"exit":out.returncode,"match":out.stdout in targets,"stdout":out.stdout}
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
    results=list(pool.map(verify,rows))
report={"compiler":subprocess.check_output([compiler,"--version"],text=True).splitlines()[0],"results":results}
(HERE/"native.json").write_text(json.dumps(report,indent=2)+"\n")
issues=[r["file"] for r in results if not r.get("match") or r.get("exit")!=0]
print("host examples",len(results),"differences",issues)
if issues:raise SystemExit(1)

