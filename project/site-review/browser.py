"""Render published routes against the extracted index with external network access disabled."""
import json, os, sys, time
from pathlib import Path
from urllib.parse import unquote
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent
ROOT = Path(os.getenv("FIELDWORK_SITE_ROOT", HERE.parents[1]))
engine = sys.argv[1] if len(sys.argv) > 1 else "chromium"
widths = [int(x) for x in sys.argv[2:]] or [1280,390]
probe = (HERE / "routes.js").read_text()
report = {"engine": engine, "origin":"file://, offline browser context", "runs":[], "errors":[], "failed_requests":[]}
with sync_playwright() as pw:
    options = {"headless":True}
    if engine in ("chrome","chromium") and os.getenv("FIELDWORK_CHROME"):
        options["executable_path"] = os.environ["FIELDWORK_CHROME"]
    with getattr(pw,"chromium" if engine=="chrome" else engine).launch(**options) as browser:
        report["version"] = browser.version
        for i,width in enumerate(widths):
            with browser.new_context(offline=True, viewport={"width":width,"height":820},color_scheme="light" if i%2==0 else "dark") as ctx:
                p=ctx.new_page()
                p.on("pageerror",lambda e:report["errors"].append(str(e)))
                p.on("requestfailed",lambda req:report["failed_requests"].append([req.url,req.failure]))
                t=time.monotonic();p.goto((ROOT/"index.html").as_uri(),wait_until="load")
                p.wait_for_selector("#main h1")
                result={"width":width,"theme":p.locator("html").get_attribute("data-theme"),"load_seconds":round(time.monotonic()-t,3),"stats":{}}
                local=set()
                for offset in range(0,p.evaluate("STUDIO_DATA.lessons.length"),16):
                    batch=p.evaluate(probe,{"from":offset,"to":offset+16,"controls":i==0})
                    local.update(batch.pop("links"))
                    for k,v in batch.pop("stats").items():
                        result["stats"][k]=result["stats"].get(k,0)+v
                    for k,v in batch.items():result.setdefault(k,[]).extend(v)
                result["local_targets"]=len(local)
                result["missing_local"]=[x for x in sorted(local) if not (ROOT/unquote(x.split("#")[0])).is_file()]
                report["runs"].append(result)
                print(engine,width,result["stats"],"errors",len(result["problems"]),"overflow",len(result["overflow"]),"unresponsive",result["notChanged"],flush=True)
(HERE/("browser-"+engine+".json")).write_text(json.dumps(report,indent=2)+"\n")
if report["errors"] or report["failed_requests"] or any(r["problems"] or r["missing_local"] or r["overflow"] or r["notChanged"] for r in report["runs"]):
    raise SystemExit(1)
