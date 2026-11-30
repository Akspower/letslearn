"""Focused VFY-19 exercise on loopback HTTP, disposable profile. No direct-file/offline release audit."""
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import hashlib, json, os, threading
from playwright.sync_api import sync_playwright,expect
R=Path(__file__).resolve().parents[2];P=R/'project/testing-closure'
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
http=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(R)));threading.Thread(target=http.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(http.server_port)+'/index.html';checks=[];errors=[]
def check(n,v):
    if not v:raise AssertionError(n)
    checks.append(n)
try:
 with sync_playwright() as pw:
    launch={'headless':True,'args':['--disable-dev-shm-usage','--disable-gpu','--no-sandbox']}
    if os.getenv('FIELDWORK_CHROME'):launch['executable_path']=os.environ['FIELDWORK_CHROME']
    with pw.chromium.launch(**launch) as browser:
        page=browser.new_page(viewport={'width':1280,'height':800});page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(15000)
        page.goto(url+'#/subject/testing');links=page.locator('#main .study-sequence a');check('nineteen navigable lessons',links.count()==19)
        links.last.focus();links.last.press('Enter');expect(page.locator('h1')).to_have_text('Make a learning lab tell the truth');checks.append('keyboard opens final lesson')
        ids=[f['id'] for f in json.loads((P.parent/'testing-closure-fixtures.json').read_text())]
        for id in ids:
            page.goto(url+'#/learn/'+id);slider=page.locator('[data-vc-input]');result=page.locator('[data-vc-result]');before=result.inner_text();slider.focus();slider.press('Home');slider.press('ArrowRight')
            if before==result.inner_text():slider.press('End')
            check('keyboard changes '+id,result.inner_text()!=before and 'NaN' not in result.inner_text())
        source=(R/'examples/vfy_workbench_truth.cpp').read_text();editor=page.locator('#code-editor');check('exact editor/download source',editor.input_value()==source)
        theme=page.locator('html').get_attribute('data-theme');page.locator('[data-action=theme]').click();check('theme changes',page.locator('html').get_attribute('data-theme')!=theme)
        page.evaluate("document.documentElement.style.zoom='1.25'");check('selected lesson fits at CSS zoom 125%',page.evaluate('document.documentElement.scrollWidth <= window.innerWidth+1'));page.evaluate("document.documentElement.style.zoom=''")
        editor.fill('#include <iostream>\nint main(){std::cout<<"laptop-42";}');page.locator('#run-code').click();expect(page.locator('#cpp-output')).to_have_text('laptop-42',timeout=90000);checks.append('real browser compiler runs edited source')
        page.locator('#cpp-stdin').fill('changed input');expect(page.locator('#output-kind')).to_have_text('Not run yet');check('stdin invalidates displayed result','laptop-42' not in page.locator('#cpp-output').inner_text())
        # Both clicks in one task: no dependence on machine speed.
        page.evaluate("document.querySelector('#run-code').click();document.querySelector('#stop-code').click()")
        expect(page.locator('#output-kind')).to_have_text('Stopped');checks.append('stop invalidates actual pending run')
        page.locator('[data-action=reset-code]').click();check('reset restores original and clears output',editor.input_value()==source and page.locator('#output-kind').inner_text()=='Not run yet')
        # Controlled worker delivery isolates the already-queued stale callback edge case.
        page.evaluate("""window.__realWorker=Worker;window.__jobs=[];window.Worker=class {constructor(){window.__jobs.push(this)} postMessage(){} terminate(){} };void 0;""")
        page.locator('#run-code').click();page.wait_for_function('window.__jobs.length===1');editor.fill('int main(){return 0;}')
        page.locator('#run-code').click();page.wait_for_function('window.__jobs.length===2')
        page.evaluate("window.__jobs[0].onmessage({data:{type:'result',ok:true,phase:'run',stdout:'STALE-A'}})")
        check('late A discarded while B is pending',page.locator('#cpp-output').inner_text()!='STALE-A' and page.locator('#stop-code').is_enabled())
        page.evaluate("window.__jobs[1].onmessage({data:{type:'result',ok:true,phase:'run',stdout:'CURRENT-B'}});window.Worker=window.__realWorker;void 0")
        expect(page.locator('#cpp-output')).to_have_text('CURRENT-B');checks.append('current controlled callback accepted')
        page.locator('#cpp-standard').select_option('c++20');expect(page.locator('#output-kind')).to_have_text('Not run yet');checks.append('standard change invalidates result')
        page.evaluate("Storage.prototype.setItem=function(){throw new DOMException('fixture quota','QuotaExceededError')};void 0")
        page.locator('#lesson-notes').fill('temporary note');expect(page.locator('#storage-warning')).to_be_visible()
        check('session notes survive rejected write with export warning',page.locator('#lesson-notes').input_value()=='temporary note' and 'export' in page.locator('#storage-warning').inner_text())
        check('no unhandled page errors',not errors)
        report={'browser':browser.version,'checks':checks,'passed':len(checks),'boundary':'Loopback HTTP desktop Chromium, one focused lesson at CSS zoom, nine other lesson controls. Real worker plus separately identified synthetic late-callback test. Not offline, mobile, full accessibility or release certification.','source_hashes':{s:hashlib.sha256((R/s).read_bytes()).hexdigest() for s in ['assets/app.js','assets/testing-closure-labs.js','native/testing-closure/browser_check.py']}}
        (P/'browser-results.json').write_text(json.dumps(report,indent=2));print(report['passed'],'browser checks passed')
finally:http.shutdown();http.server_close()

