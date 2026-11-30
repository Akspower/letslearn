"""Check public further-reading links without fetching complete documents. GET confirms HEAD failures."""
import collections, concurrent.futures, json, os, subprocess, sys, threading, urllib.error, urllib.parse, urllib.request
from pathlib import Path
HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[1]
def sources():
    script="const w=require('./project/review/load.cjs').load();console.log(JSON.stringify(w.STUDIO_DATA.lessons.flatMap(l=>l.sources.map(([t,u])=>[l.id,t,u]))))"
    return json.loads(subprocess.check_output(["node","-e",script],cwd=ROOT))
grouped=collections.defaultdict(list)
for lesson,title,url in sources():grouped[urllib.parse.urldefrag(url)[0]].append(lesson)
hosts=collections.defaultdict(list)
for url in grouped:hosts[urllib.parse.urlparse(url).netloc].append(url)
limits={host:threading.Semaphore(2) for host in hosts}
def check(url):
    host=urllib.parse.urlparse(url).netloc
    with limits[host]:
        for method in ["HEAD","GET"]:
            try:
                req=urllib.request.Request(url,headers={"User-Agent":"Mozilla/5.0 (compatible; Fieldwork-course-reference-check/1.0)"},method=method)
                with urllib.request.urlopen(req,timeout=7) as res:
                    status=res.status
                    if method=="GET":res.read(128)
                    return {"url":url,"status":status,"method":method,"final":res.geturl()}
            except urllib.error.HTTPError as e:
                status=e.code;e.close()
            except (OSError,ValueError) as e:status=type(e).__name__
        return {"url":url,"status":status,"method":method}
# Interleave domains to avoid queuing work behind a single publication.
order=[group[i] for i in range(max(map(len,hosts.values()))) for group in hosts.values() if i<len(group)]
output=HERE/"references.json"
previous={}
if "--changed" in sys.argv and output.exists():
    previous={r["url"]:r for r in json.loads(output.read_text())["results"]}
with concurrent.futures.ThreadPoolExecutor(max_workers=14) as pool:
    refreshed=list(pool.map(check,(url for url in order if url not in previous)))
previous.update({r["url"]:r for r in refreshed})
data=[previous[url] for url in order]
out={"method":"Public HEAD, then streamed GET on failure. Status codes include any responses from the network gateway. Fragments are outside this check.","results":data}
output.write_text(json.dumps(out,indent=2)+"\n")
print(collections.Counter(str(x["status"]) for x in data))
