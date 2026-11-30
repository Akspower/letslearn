"""Direct file-origin checks for every protocol lab and a real edited input through the visible workbench."""
import hashlib
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

HERE=Path(__file__).resolve().parent
ROOT=Path(os.getenv("FIELDWORK_SITE_ROOT",HERE.parents[1]))
configs=[
 ("net-wire-budget",[1473,0],"exceeds the 1,500 B MTU"),
 ("net-next-hop",[1],"Who has 192.0.2.200"),
 ("net-stream-framing",[2,1],"EOF inside record"),
 ("net-socket-record",[4],"Length exceeds 8"),
 ("net-telemetry-events",[0,160],"4 unique fresh events"),
 ("net-video-playout",[70,1],"2 of 3 frames displayed"),
 ("net-serial-traces",[6],"Ninth sample high · NACK"),
 ("net-can-filter",[2,200],"5.20%"),
 ("net-uds-reply",[4],"Expected sequence 1, got 2"),
 ("net-service-age",[3,60],"Stale by 25 ms"),
 ("net-csi-counters",[3],"Compare VC routing"),
 ("net-io-boundary",[4],"1.536 / 3.072 MHz"),
 ("net-clock-pairs",[1,2300],"2 of 2 pairs admitted"),
 ("net-trace-diagnosis",[2],"The capture observer missed packets")
]
report={"runs":[],"errors":[]}
with sync_playwright() as pw:
    with pw.chromium.launch(executable_path=os.getenv("FIELDWORK_CHROME") or None) as browser:
        report["browser"]=browser.version
        for width,theme in ((1366,"light"),(360,"dark")):
            with browser.new_context(offline=True,viewport={"width":width,"height":850},color_scheme=theme) as context:
                page=context.new_page();page.on("pageerror",lambda e:report["errors"].append(str(e)))
                observations=[]
                for ident,values,result in configs:
                    page.goto((ROOT/"index.html").as_uri()+"#/learn/"+ident)
                    box=page.locator('[data-network-lab="'+ident+'"]')
                    expect(box).to_be_visible()
                    inputs=box.locator("input,select")
                    for idx,value in enumerate(values):
                        e=inputs.nth(idx)
                        e.evaluate("(e,n)=>{e.value=String(n);e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}",value)
                    expect(box.locator(".net-view")).to_contain_text(result)
                    if ident=="net-uds-reply":
                        inputs.first.focus();inputs.first.press("ArrowDown")
                        expect(box.locator(".net-view")).to_contain_text("130 ms")
                    for depth in ("quick","understand","deep"):
                        page.locator('[data-value="'+depth+'"]').click();expect(page.locator("#explanation h3").first).to_be_visible()
                    for link in page.locator("#explanation a[download]").all():assert (ROOT/link.get_attribute("href")).is_file()
                    observations.append({"id":ident,"input":values,"expected":result})
                report["runs"].append({"width":width,"theme":theme,"lessons":observations})
        with browser.new_context(offline=True) as context:
            page=context.new_page();page.goto((ROOT/"index.html").as_uri()+"#/learn/net-clock-pairs")
            page.locator("#cpp-stdin").fill("1 400")
            page.locator("#run-code").click()
            expected="signed skew 400 us; pair\nsigned skew 2300 us; outside\nadmitted 1/2"
            expect(page.locator("#cpp-output")).to_have_text(expected,timeout=90000)
            report["visible_compiler"]={"lesson":"net-clock-pairs","stdin":"1 400","stdout":page.locator("#cpp-output").inner_text()}
            page.locator("#lesson-notes").fill("Compare exposure clocks")
            page.reload();expect(page.locator("#lesson-notes")).to_have_value("Compare exposure clocks")
            report["saved_note_roundtrip"]=True
assert not report["errors"]
report["hashes"]={f:hashlib.sha256((ROOT/f).read_bytes()).hexdigest() for f in ("assets/content-networks.js","assets/network-labs.js","assets/network-link-labs.js","assets/app.js","assets/styles.css")}
(HERE/"browser-results.json").write_text(json.dumps(report,indent=2)+"\n")
print("14 protocol lessons at both widths, keyboard trace, saved notes and edited compiler input passed")

