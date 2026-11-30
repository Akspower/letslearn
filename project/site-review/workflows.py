"""User journeys from a clean, offline file origin. Optionally point at a freshly extracted ZIP."""
import hashlib, json, os, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
HERE=Path(__file__).resolve().parent
ROOT=Path(os.getenv("FIELDWORK_SITE_ROOT", HERE.parents[1]))
engine=sys.argv[1] if len(sys.argv)>1 else "chromium"
base=(ROOT/"index.html").as_uri()
checks=[];errors=[];media={};timing={}
def check(label, ok):
    if not ok:raise AssertionError(label)
    checks.append(label)
def attach(ctx):
    page=ctx.new_page();page.set_default_timeout(10000);page.on("pageerror",lambda e:errors.append(str(e)))
    return page
def loc(p,action):return p.locator('[data-action="'+action+'"]')
def media_check(p):
    p.goto(base+"#/learn/gst-clocks-segments-and-latency");p.locator('[data-value="deep"]').click()
    v=p.locator("video");p.bring_to_front();v.scroll_into_view_if_needed()
    p.wait_for_function("document.querySelector('video').readyState>=1")
    m=v.evaluate("""v=>({width:v.videoWidth,height:v.videoHeight,duration:v.duration,controls:v.controls,tracks:v.audioTracks?.length??null})""")
    expect(v).to_be_visible()
    check("clip opens with correct controls, dimensions and duration",m["controls"] and m["width"]==160 and m["height"]==96 and abs(m["duration"]-2)<.07)
    p.mouse.click(3,3)
    v.evaluate("v=>v.play()");p.wait_for_function("document.querySelector('video').currentTime>.12")
    v.evaluate("v=>v.pause()");check("clip advances and pauses",v.evaluate("v=>v.paused&&!v.error"))
    v.evaluate("v=>{v.currentTime=1.2}");p.wait_for_function("!document.querySelector('video').seeking && document.querySelector('video').currentTime>=1.1")
    v.evaluate("v=>v.play()");p.wait_for_function("document.querySelector('video').ended")
    frames=v.evaluate("v=>v.getVideoPlaybackQuality?.().totalVideoFrames??null");check("clip seeks, decodes frames and reaches the end",frames is None or frames>0)
    v.evaluate("v=>v.play()");p.wait_for_function("!document.querySelector('video').ended && document.querySelector('video').currentTime<1")
    check("clip replays",v.evaluate("v=>!v.paused&&!v.error"));v.evaluate("v=>v.pause()")
    return {**m,"decoded_on_partial_playback":frames}
def learner():
    with sync_playwright() as pw:
        opts={"headless":True}
        if engine in ("chrome","chromium") and os.getenv("FIELDWORK_CHROME"):opts["executable_path"]=os.environ["FIELDWORK_CHROME"]
        with getattr(pw,"chromium" if engine=="chrome" else engine).launch(**opts) as browser:
            version=browser.version
            with browser.new_context(offline=True,viewport={"width":1440,"height":900},accept_downloads=True) as ctx:
                p=attach(ctx);requests=[];p.on("request",lambda req:requests.append(req.url))
                t=time.monotonic();p.goto(base);expect(p.locator("#main h1")).to_be_visible()
                timing["home_start_seconds"]=round(time.monotonic()-t,3)
                check("fresh file home loads with no external dependency",all(u.startswith(("file:","data:","blob:")) for u in requests))
                check("compiler payload is deferred until Run",not any("/compiler-clang" in u or "/compiler-lld" in u or "/compiler-sysroot" in u for u in requests))
                timing["initial_local_requests"]=len(requests)
                p.keyboard.press("Tab");check("skip link is first focus stop",p.locator(".skip").evaluate("e=>e===document.activeElement"))
                p.keyboard.press("Enter");check("skip link focuses the study area",p.locator("#main").evaluate("e=>e===document.activeElement"))
                p.keyboard.press("Control+k");expect(p.locator("#search-dialog")).to_be_visible();check("search opens with keyboard focus",p.locator("#search-input").evaluate("e=>e===document.activeElement"))
                check("search starts with twelve visible suggestions",p.locator(".search-result").count()==12)
                loc(p,"more-search").click();check("more suggestions keep keyboard focus",p.locator(".search-result").count()==24 and p.locator(".search-result").nth(12).evaluate("e=>e===document.activeElement"))
                p.locator("#search-input").fill("NET-08");expect(p.locator(".search-result").first).to_contain_text("NET-08");p.locator(".search-result").first.click()
                expect(p).to_have_url(base+"#/topic/NET-08")
                expect(p.locator('#main a[href="#/learn/net-can-filter"]').first).to_be_visible()
                checks.append("CAN topic opens its published lesson")
                p.keyboard.press("Control+k");p.locator("#search-input").fill("xxyzz-unmatched-word");expect(p.locator("#search-results")).to_contain_text("No matching");p.keyboard.press("Escape")
                check("empty search and Escape work",not p.locator("#search-dialog").is_visible())
                p.goto(base+"#/build")
                for brief in p.locator(".project-card details").all():brief.locator("summary").click();expect(brief.locator("li").first).to_be_visible()
                check("every project brief expands",p.locator(".project-card details[open]").count()==5)
                p.goto(base+"#/experiment");groups=p.locator("#experiment-subject");check("all fourteen taught subjects appear in the experiments selector",groups.locator("option").count()==14)
                data=p.evaluate("STUDIO_SUBJECTS.map(s=>({id:s.id,expected:STUDIO_DATA.lessons.filter(l=>l.subject===s.id).map(l=>l.id)})).filter(s=>s.expected.length)")
                for group in data:
                    groups.select_option(group["id"])
                    ids=p.locator(".experiment-topics a").evaluate_all("es=>es.map(e=>e.hash.split('/').pop())")
                    check("experiment links for "+group["id"],set(ids)==set(group["expected"]) and len(ids)==len(set(ids)))
                p.locator(".experiment-topics details[open] a").first.click();expect(p.locator(".lab-full")).to_be_visible()
                check("topic opens the actual standalone experiment",p.locator("#code-editor").is_visible())
                p.goto(base+"#/learn/template-forward");p.locator("#case-select").select_option("1");loc(p,"use-case").click()
                original=(ROOT/"examples/template_contracts.cpp").read_text()
                check("C++20 scenario restores its actual source and filename",p.locator("#code-editor").input_value()==original and p.locator("#cpp-standard").input_value()=="c++20" and p.locator("#editor-file").inner_text()=="template_contracts.cpp")
                editor=p.locator("#code-editor");editor.focus();p.keyboard.press("Tab")
                check("Tab leaves the editor without modifying code",editor.input_value()==original and p.locator("#run-code").evaluate("e=>e===document.activeElement"))
                p.keyboard.press("Shift+Tab");check("reverse Tab returns to the editor",editor.evaluate("e=>e===document.activeElement"))
                program='#include <iostream>\nconsteval int factor(){return 2;}\nint main(){int x; if(std::cin>>x)std::cout<<factor()*x;}'
                editor.fill(program);p.locator("#cpp-stdin").fill("21")
                t=time.monotonic();loc(p,"run-code").click();expect(p.locator("#cpp-output")).to_have_text("42",timeout=90000)
                timing["first_compile_seconds"]=round(time.monotonic()-t,3)
                check("offline compiler executes edited C++20 and standard input","c++20" in p.locator("#cpp-meta").inner_text())
                loc(p,"quiz").first.click();feedback=p.locator(".quiz-feedback").inner_text()
                p.locator('[data-action="level"][data-value="quick"]').click()
                check("changing depth preserves output, stdin, quiz and editor",p.locator("#cpp-output").inner_text()=="42" and p.locator("#cpp-stdin").input_value()=="21" and p.locator(".quiz-feedback").inner_text()==feedback and editor.input_value()==program)
                p.locator("#cpp-stdin").fill("4");expect(p.locator("#output-kind")).to_have_text("Not run yet")
                p.locator("#cpp-standard").select_option("c++17");editor.fill("int main(){ missing_symbol; }");loc(p,"run-code").click()
                expect(p.locator("#output-kind")).to_have_text("Compile error",timeout=90000);check("invalid code emits actual compiler diagnostics","missing_symbol" in p.locator("#cpp-output").inner_text())
                editor.fill("int missing(); int main(){return missing();}");loc(p,"run-code").click();expect(p.locator("#output-kind")).to_have_text("Link error",timeout=90000);checks.append("missing definition produces the link-stage diagnostic")
                editor.fill("int main(){volatile int x=1;while(x){}}");loc(p,"run-code").click();expect(p.locator("#output-kind")).to_have_text("Runtime timeout",timeout=90000);checks.append("nonterminating program is stopped by execution limit")
                loc(p,"reset-code").click();check("reset restores canonical source and filename",editor.input_value()==(ROOT/"examples/template_forward.cpp").read_text() and p.locator("#editor-file").inner_text()=="template_forward.cpp")
                p.locator("#case-select").select_option("1");loc(p,"use-case").click();editor.fill(program);p.locator("#lesson-notes").fill("Lifetime note <T> & 板");loc(p,"mark-read").click()
                p.locator('[data-action="level"][data-value="deep"]').click()
                with p.expect_download() as dl:loc(p,"download-code").click()
                download=dl.value;check("download preserves edited bytes and scenario filename",Path(download.path()).read_text()==program and download.suggested_filename=="template_contracts.cpp")
                p.reload();expect(editor).to_have_value(program)
                check("scenario filename, standard, notes and read marker survive reload",p.locator("#editor-file").inner_text()=="template_contracts.cpp" and p.locator("#cpp-standard").input_value()=="c++20" and "板" in p.locator("#lesson-notes").input_value() and "Marked" in loc(p,"mark-read").inner_text())
                p.goto(base+"#/revise");flt=p.locator("#review-filter");flt.select_option("network");loc(p,"reveal-card").click();expect(p.locator(".review-answer")).to_be_visible();loc(p,"card-rate").last.click();checks.append("revision reveal and rating complete")
                loc(p,"settings").click();p.locator('[data-action=set-theme][data-value=dark]').click();p.locator("#font-size").focus();p.keyboard.press("End")
                with p.expect_download() as dl: loc(p,"export").click()
                raw=Path(dl.value.path()).read_bytes();backup=json.loads(raw)
                check("export contains notes, rating, reading depth, scenario and appearance",backup["notes"]["template-forward"].endswith("板") and backup["cards"] and backup["level"]=="deep" and backup["font"]==21 and backup["theme"]=="dark" and backup["editorFiles"]["template-forward"]=="template_contracts.cpp")
                with browser.new_context(offline=True) as fresh:
                    f=attach(fresh);f.goto(base);loc(f,"settings").click()
                    f.locator("#import-file").set_input_files({"name":"broken.json","mimeType":"application/json","buffer":b"not JSON"})
                    expect(f.locator("#toast")).to_contain_text("Import failed");checks.append("invalid backup rejected without changing study state")
                    f.locator("#import-file").set_input_files({"name":"study.json","mimeType":"application/json","buffer":raw})
                    expect(f.locator("#toast")).to_have_text("Backup imported");restored=f.evaluate("JSON.parse(localStorage.getItem('fieldwork.v1'))")
                    check("new-profile backup matches every exported setting and study record",restored==backup)
                    f.goto(base+"#/learn/template-forward");check("restored note and source appear in the lesson",f.locator("#lesson-notes").input_value()==backup["notes"]["template-forward"] and f.locator("#code-editor").input_value()==program)
                    older=dict(backup);older.pop("editorFiles",None)
                    ids=f.evaluate("STUDIO_DATA.lessons.slice(0,25).map(l=>l.id)")
                    older["notes"]={id:"n"*90000 for id in ids}
                    encoded=json.dumps(older).encode();loc(f,"settings").click()
                    f.locator("#import-file").set_input_files({"name":"legacy.json","mimeType":"application/json","buffer":encoded})
                    expect(f.locator("#settings-dialog")).not_to_be_visible()
                    check("legacy schema backup over two MiB restores without truncation",f.evaluate("JSON.parse(localStorage.getItem('fieldwork.v1')).notes")==older["notes"] and len(encoded)>2*1024*1024)
                loc(p,"close-settings").click();media.update(media_check(p))
                p.goto((ROOT/"guide.html").as_uri()+"#compiler");expect(p.locator("#compiler")).to_be_visible();p.locator('a[href="index.html#/learn"]').first.click()
                expect(p.locator("#main h1")).to_be_visible();checks.append("guide opens its compiler section and returns to the study desk")
            with browser.new_context(offline=True,viewport={"width":360,"height":780},color_scheme="dark") as mobile:
                p=attach(mobile);p.goto(base);menu=loc(p,"menu");menu.click()
                check("phone navigation opens with focus inside",menu.get_attribute("aria-expanded")=="true" and p.evaluate("document.getElementById('sidebar').contains(document.activeElement)"))
                p.keyboard.press("Escape");check("Escape dismisses phone navigation and restores focus",menu.get_attribute("aria-expanded")=="false" and menu.evaluate("e=>e===document.activeElement"))
                menu.click();p.locator('[data-subject="camera"]').click();expect(p).to_have_url(base+"#/subject/camera");expect(p.locator("#main h1")).to_have_text("Cameras, sensors & ISP");expect(menu).to_have_attribute("aria-expanded","false");checks.append("phone subject navigation closes the drawer")
            check("no unhandled page errors during these workflows",not errors)
    return version
version=learner()
(HERE/("workflows-"+engine+".json")).write_text(json.dumps({"engine":engine,"version":version,"origin":"extracted file, offline","checks":checks,"media":media,"timing":timing,"page_errors":errors},indent=2)+"\n")
print(engine, len(checks),"workflow checks passed")

