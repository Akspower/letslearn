"""Verify revision text, diagrams, zoom, decoding and repository-subpath behavior on a loopback fixture."""
import hashlib, json, os, subprocess, tempfile, threading
from functools import partial
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright,expect
HERE=Path(__file__).resolve().parent
ROOT=Path(os.getenv("FIELDWORK_SITE_ROOT",HERE.parents[1]))
FILE=(ROOT/"index.html").as_uri()
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
data={"issues":[]}
def check(v,label):
    if not v:data["issues"].append(label)
with sync_playwright() as pw:
  with pw.chromium.launch(executable_path=os.getenv("FIELDWORK_CHROME") or None) as browser:
    data["browser"]=browser.version
    with browser.new_context(offline=True,viewport={"width":390,"height":820}) as c:
        p=c.new_page();p.goto(FILE+"#/revise");p.wait_for_selector("#review-filter")
        data["cards"]=p.evaluate("""()=>{let count=0,bad=[];const get=s=>document.querySelector(s);for(const l of STUDIO_DATA.lessons){const f=get('#review-filter');f.value=l.id;f.dispatchEvent(new Event('change',{bubbles:true}));for(const [q,a] of l.cards){if(get('.review-card h2').textContent!==q)bad.push(l.id+' prompt');get('[data-action=reveal-card]').click();if(get('.review-answer').textContent!==a)bad.push(l.id+' answer');get('[data-action=next-card]').click();count++;}}return {count,bad}}""")
        check(not data["cards"]["bad"],"revision transcription")
        outlines=p.evaluate("""()=>{const routes=[],bad=[],imgs=new Set(),textTags=new Set(),missing=[],svgLabels=[];let diagrams=0;const t=document.createElement('template');for(const l of STUDIO_DATA.lessons){for(const depth of ['quick','understand','deep']){t.innerHTML=l[depth];for(const e of t.content.querySelectorAll('*')){if(e instanceof HTMLUnknownElement)bad.push([l.id,depth,e.localName]);textTags.add(e.localName)}for(const im of t.content.querySelectorAll('img'))imgs.add(im.getAttribute('src'));}history.replaceState(null,'','#/learn/'+l.id);dispatchEvent(new HashChangeEvent('hashchange'));const main=document.querySelector('#main');for(const a of main.querySelectorAll('a[data-scroll]')){if(!document.getElementById(a.dataset.scroll))missing.push([l.id,a.dataset.scroll]);}for(const svg of main.querySelectorAll('#experiment-panel svg[viewBox]')){if(!svg.getBoundingClientRect().width)continue;diagrams++;const box=svg.viewBox.baseVal;for(const e of svg.querySelectorAll('text')){if(!e.getBoundingClientRect().width)continue;const b=e.getBoundingClientRect(),r=svg.getBoundingClientRect();if(b.left<r.left-3||b.right>r.right+3||b.top<r.top-3||b.bottom>r.bottom+3)svgLabels.push([l.id,e.textContent.slice(0,55)]);}}}return {unknownElements:bad,missingAnchors:missing,localImages:[...imgs],defaultDiagrams:diagrams,clippedDiagramText:svgLabels}}""")
        data["lesson_markup"]=outlines
        check(not outlines["unknownElements"] and not outlines["missingAnchors"] and not outlines["clippedDiagramText"],"lesson markup or SVG label geometry")
        data["images"]=p.evaluate("""async urls=>Promise.all(urls.map(async url=>{const image=new Image();image.src=url;await image.decode();return [url,image.naturalWidth,image.naturalHeight]}))""",outlines["localImages"])
        data["paths"]=p.evaluate("""()=>STUDIO_DATA.paths.map((path,i)=>{history.replaceState(null,'','#/path/'+i);dispatchEvent(new HashChangeEvent('hashchange'));return {name:path.title,starters:document.querySelectorAll('.path-detail a[href^="#/learn/"]').length,topicLinks:document.querySelectorAll('.path-detail a[href^="#/topic/"]').length};})""")
        check(all(r["starters"] and r["topicLinks"] for r in data["paths"]),"path has no lesson or topic")
    with browser.new_context(offline=True,viewport={"width":1440,"height":900}) as c:
        p=c.new_page();p.goto(FILE);p.wait_for_selector("h1");data["zoom"]=[]
        for width,zoom in [(1440,1.25),(1440,1.5),(1440,2),(1024,1.25),(768,1),(320,1)]:
            p.set_viewport_size({"width":width,"height":820})
            # Browser zoom reflows to fewer CSS pixels. Use that width, plus the site's largest reading font.
            cssw=round(width/zoom);p.set_viewport_size({"width":cssw,"height":820})
            p.evaluate("localStorage.setItem('fieldwork.v1',JSON.stringify({schema:1,font:21,theme:'dark',level:'deep'}))");p.reload();p.wait_for_selector("h1")
            item=p.evaluate("""()=>{const paths=['learn','experiment','revise','build',...STUDIO_SUBJECTS.map(x=>'subject/'+x.id),...STUDIO_COVERAGE.map(x=>'topic/'+x.id),...STUDIO_DATA.lessons.map(x=>'learn/'+x.id),...STUDIO_DATA.paths.map((_,i)=>'path/'+i)];const over=[];for(const route of paths){history.replaceState(null,'','#/'+route);dispatchEvent(new HashChangeEvent('hashchange'));if(document.documentElement.scrollWidth>document.documentElement.clientWidth+2)over.push(route);}return {layouts:paths.length,overflow:over}}""")
            data["zoom"].append({"nominal_width":width,"scale":zoom,"effective_css_width":cssw,"reading_font":21,**item})
            check(not item["overflow"],"reflow at "+str(width)+" / "+str(zoom))
    with tempfile.TemporaryDirectory(prefix="fieldwork-subpath-") as tmp:
        static=Path(tmp)/"courses"/"fieldwork";static.parent.mkdir();static.symlink_to(ROOT,target_is_directory=True)
        http=ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=tmp))
        threading.Thread(target=http.serve_forever,daemon=True).start()
        try:
            origin="http://127.0.0.1:"+str(http.server_port);prefix="/courses/fieldwork/";base=origin+prefix+"index.html"
            with browser.new_context() as c:
                p=c.new_page();requests=[];fail=[];err=[]
                p.on("request",lambda r:requests.append(r.url));p.on("response",lambda r:fail.append([r.url,r.status]) if r.status>=400 else None);p.on("pageerror",lambda e:err.append(str(e)))
                p.goto(base+"#/learn/camera");p.wait_for_selector("#code-editor")
                p.reload();expect(p.locator("#code-editor")).to_be_visible()
                groups=p.evaluate("STUDIO_SUBJECTS.filter(s=>STUDIO_DATA.lessons.some(l=>l.subject===s.id)).map(s=>STUDIO_DATA.lessons.find(l=>l.subject===s.id).id)")
                for id in groups:
                    p.goto(base+"#/learn/"+id);expect(p.locator("#code-editor")).to_be_visible()
                p.locator("#code-editor").fill('#include <iostream>\nint main(){std::cout<<"subpath-ok";}');p.locator("#run-code").click()
                expect(p.locator("#cpp-output")).to_have_text("subpath-ok",timeout=90000)
                p.goto(base+"#/learn/gst-clocks-segments-and-latency");p.locator('[data-value=deep]').click();v=p.locator("video");v.evaluate("v=>v.play()");p.wait_for_function("document.querySelector('video').ended")
                p.locator('a[href="guide.html#compiler"]').click();expect(p.locator("#compiler")).to_be_visible()
                p.locator('a[href="index.html#/learn"]').first.click();expect(p.locator("h1")).to_be_visible()
                remote=[u for u in requests if not u.startswith((origin+prefix,"blob:","data:"))]
                data["subpath"]={"prefix":prefix,"lesson_deep_links":len(groups),"resource_requests":len(requests),"outside_prefix":remote,"failed":fail,"page_errors":err,"edited_compiler_result":"subpath-ok","video_ended":True,"guide_return":True}
                check(not remote and not fail and not err,"repository subpath")
        finally:http.shutdown();http.server_close()
media=ROOT/"project/video-foundations/synthetic-ball.webm"
cmd=["ffprobe","-v","error","-count_frames","-show_entries","stream=codec_name,width,height,r_frame_rate,nb_read_frames:format=duration,size","-of","json",str(media)]
data["video"]=json.loads(subprocess.check_output(cmd));data["video"]["sha256"]=hashlib.sha256(media.read_bytes()).hexdigest()
subprocess.run(["ffmpeg","-v","error","-i",str(media),"-f","null","-"],check=True)
data["video"]["full_decode"]=True
(HERE/"surfaces.json").write_text(json.dumps(data,indent=2)+"\n")
print("cards",data["cards"]["count"],"issues",data["issues"])
if data["issues"]:raise SystemExit(1)

