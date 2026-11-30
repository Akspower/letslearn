"""Authoritative companion authoring source. Run native verify.py before this builder."""
import pathlib,json,subprocess,tempfile,hashlib,html,re
R=pathlib.Path(__file__).resolve().parents[2];lessons=[];fixtures=[]
HEADER='#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n'
def prose(text):return text
def block(title,text):return '<h3>'+html.escape(prose(title))+'</h3><p>'+html.escape(prose(text))+'</p>'
def add(topic,id,title,subtitle,prior,quick,sections,practice,answer,cards,quiz,sources,code,steps):
    practice,answer=prose(practice),prose(answer);cards=[[prose(a),prose(b)] for a,b in cards]
    code=HEADER+'\n'+code.strip()+'\n';file=id.replace('-','_')+'.cpp';(R/'examples'/file).write_text(code)
    with tempfile.TemporaryDirectory() as td:
        exe=pathlib.Path(td)/'run';subprocess.run(['g++','-std=c++17','-O2','-Wall','-Wextra','-Werror','-pedantic',str(R/'examples'/file),'-o',str(exe)],check=True,capture_output=True,text=True)
        out=subprocess.run([str(exe)],check=True,capture_output=True,text=True,timeout=10).stdout
    intro=''.join(block(a,b) for a,b in sections)
    lab='<div class="callout"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href="native/testing-foundations/README.md">Open the practical companion</a> for native C++, diagnostic and CPU PyTorch exercises with explicit execution limits. The visual explains a fixed model; edited C++ executes separately. Native diagnostic and AI results identify the actual host tools, versions and unsupported paths.</p></div>'
    practicehtml=block('Predict → modify → verify',practice)+'<details><summary>Worked answer</summary><p>'+answer+'</p></details>'
    trace=dict(id=id+'-trace',title='Follow the checked calculation',file=file,code=code,standard='c++17',note='Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.',output=out,steps=[dict(label=a,detail=b) for a,b in steps],frames=[dict(expression=a,objects=[dict(name='State',detail=b)]) for a,b in steps])
    lessons.append(dict(id=id,number=str(1+len(lessons)),path=5,subject='testing',topic=topic,title=title,subtitle=subtitle,time='30 min',tag='Testing · Evidence and oracles',keywords=topic+' '+id+' '+title+' '+subtitle,file=file,code=code,quick=block('Recall in one minute',quick),understand=intro,deep=intro+lab+practicehtml,prerequisites=[prior] if prior else [],cards=cards+[[practice,answer]],quiz=dict(q=quiz[0],options=quiz[1],answer=0,why=quiz[2]),sources=sources,scenarios=[trace]))
    fixtures.append(dict(id=id,file=file,standard='c++17',output=out,sha256=hashlib.sha256(code.encode()).hexdigest()))

def lesson(topic,id,title,subtitle,prior,quick,sections,exercise,answer,cards,code,sources,quiz):
    add(topic,id,title,subtitle,prior,quick,sections,exercise,answer,cards,quiz,sources,code,[('Contract',quick),('Change',exercise),('Reason',answer),('Boundary','Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment.')])


exec((R/'project/testing-foundations/lessons.pyfrag').read_text())
companions=['contracts.hpp','contract_tests.cpp','contract_tests.cpp','defects.cpp','coverage.cpp','fuzz.cpp','ai_checks.py','ai_checks.py','ai_checks.py']
for i,l in enumerate(lessons):
    shift=i%3;o=l['quiz']['options'];l['quiz']['options']=o[-shift:]+o[:-shift] if shift else o;l['quiz']['answer']=shift
    file=companions[i]
    l['deep']+='<h3>Native companion: '+file+'</h3><p>Run outside the browser compiler. Read the companion README for dependencies, commands, expected failures and recorded execution limits.</p><details><summary>Inspect the native source</summary><pre style="overflow:auto;max-width:100%;white-space:pre"><code>'+html.escape((R/'native/testing-foundations'/file).read_text())+'</code></pre></details>'
(R/'assets/content-testing-foundations.js').write_text('window.STUDIO_DATA.lessons.push(...'+json.dumps(lessons,ensure_ascii=False,indent=2)+');\n')
(R/'project/testing-foundations-fixtures.json').write_text(json.dumps(fixtures,indent=2))
(R/'project/testing-foundations/SOURCES.md').write_text('# Primary references\n\nOriginal teaching examples. Native execution scope is recorded separately.\n\n'+'\n\n'.join('## '+l['topic']+' — '+l['title']+'\n\n'+'\n'.join('- ['+s[0]+']('+s[1]+')' for s in l['sources']) for l in lessons))
print(json.dumps({'lessons':len(lessons),'host_cpp':len(fixtures)}))
