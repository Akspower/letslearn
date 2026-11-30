"""Run axe at common templates on two themes. Supply a local copy of axe.min.js for development."""
import json, os
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE=Path(__file__).resolve().parent
ROOT=Path(os.getenv("FIELDWORK_SITE_ROOT",HERE.parents[1]))
script=os.environ["FIELDWORK_AXE"]
routes=["learn","subject/ai","topic/SEN-07","topic/NET-08","topic/NET-01","learn/net-wire-budget","learn/net-next-hop","learn/net-stream-framing","learn/net-socket-record","learn/net-telemetry-events","learn/net-video-playout","learn/net-serial-traces","learn/net-can-filter","learn/net-uds-reply","learn/net-service-age","learn/net-csi-counters","learn/net-io-boundary","learn/net-clock-pairs","learn/net-trace-diagnosis","learn/ownership","learn/camera","learn/network","learn/gpu-indexing","learn/runtime-parity","learn/inverse-image-maps","learn/gst-clocks-segments-and-latency","learn/vfy-workbench-truth","experiment","revise","build","dialog/search","dialog/settings","guide"]
report={"runs":[]}
with sync_playwright() as pw:
    with pw.chromium.launch(executable_path=os.getenv("FIELDWORK_CHROME") or None) as browser:
        for width,theme in [(1280,"light"),(390,"dark")]:
            with browser.new_context(offline=True,viewport={"width":width,"height":820},color_scheme=theme) as ctx:
                p=ctx.new_page();p.goto((ROOT/"index.html").as_uri());p.wait_for_selector("h1");p.add_script_tag(path=script)
                for route in routes:
                    if route=="guide":
                        p.goto((ROOT/"guide.html").as_uri());p.add_script_tag(path=script)
                    elif route.startswith("dialog/"):
                        p.evaluate("action=>document.querySelector('[data-action='+action+']').click()",route.split("/")[1])
                    else:
                        p.evaluate("r=>{history.replaceState(null,'','#/'+r);dispatchEvent(new HashChangeEvent('hashchange'))}",route)
                        if route.startswith("learn/"):p.locator('[data-value=deep]').click()
                    o=p.evaluate("""async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});return {version:axe.version,rules:r.passes.length,issues:r.violations.map(v=>({rule:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary})).slice(0,9),total:v.nodes.length}))}}""")
                    report["runs"].append({"width":width,"theme":theme,"route":route,**o})
                    if route.startswith("dialog/"):p.keyboard.press("Escape")
(HERE/"accessibility.json").write_text(json.dumps(report,indent=2)+"\n")
bad=[(r["width"],r["route"],[(i["rule"],i["total"]) for i in r["issues"]]) for r in report["runs"] if r["issues"]]
print("violations",bad)
if bad:raise SystemExit(1)

