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
    lab='<div class="callout"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href="native/video-closure/README.md">Open the practical companion</a> for actual GStreamer C++ exercises with synthetic media and explicit camera/hardware limits. The browser executes portable C++ models. Native results identify the installed GStreamer runtime separately from camera and hardware codec execution.</p></div>'
    practicehtml=block('Predict → modify → verify',practice)+'<details><summary>Worked answer</summary><p>'+answer+'</p></details>'
    trace=dict(id=id+'-trace',title='Follow the checked calculation',file=file,code=code,standard='c++17',note='Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.',output=out,steps=[dict(label=a,detail=b) for a,b in steps],frames=[dict(expression=a,objects=[dict(name='State',detail=b)]) for a,b in steps])
    lessons.append(dict(id=id,number=str(1+len(lessons)),path=4,subject='video',topic=topic,title=title,subtitle=subtitle,time='30 min',tag='Video · Buffers and time',keywords=topic+' '+id+' '+title+' '+subtitle,file=file,code=code,quick=block('Recall in one minute',quick),understand=intro,deep=intro+lab+practicehtml,prerequisites=[prior] if prior else [],cards=cards+[[practice,answer]],quiz=dict(q=quiz[0],options=quiz[1],answer=0,why=quiz[2]),sources=sources,scenarios=[trace]))
    fixtures.append(dict(id=id,file=file,standard='c++17',output=out,sha256=hashlib.sha256(code.encode()).hexdigest()))

def lesson(topic,id,title,subtitle,prior,quick,sections,exercise,answer,cards,code,sources,quiz):
    add(topic,id,title,subtitle,prior,quick,sections,exercise,answer,cards,quiz,sources,code,[('Contract',quick),('Change',exercise),('Reason',answer),('Boundary','Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment.')])


exec((R/'project/video-closure/lessons.pyfrag').read_text())
for i,l in enumerate(lessons):
    shift=i%3;o=l['quiz']['options'];l['quiz']['options']=o[-shift:]+o[:-shift] if shift else o;l['quiz']['answer']=shift
    names=['stream_lab.cpp'] if l['topic']!='GST-10' else ['fieldwork_bias.cpp','stream_lab.cpp']
    for name in names:
        source=(R/'native/video-closure'/name).read_text()
        l['deep']+='<h3>Practical source: '+name+'</h3><p>Native GStreamer C++; build outside the browser compiler. The companion README distinguishes observed software pipelines from target hardware paths.</p><details><summary>Read '+name+'</summary><pre style="overflow:auto;max-width:100%;white-space:pre"><code>'+html.escape(source)+'</code></pre></details>'
for l in lessons:
    if l['topic']=='GST-07':
        source=(R/'native/video-closure/opencv_bridge.hpp').read_text()
        l['deep']+='<h3>OpenCV adapter: reviewed source, not executed here</h3><pre style="overflow:auto;max-width:100%;white-space:pre"><code>'+html.escape(source)+'</code></pre>'
(R/'assets/content-video-closure.js').write_text('window.STUDIO_DATA.lessons.push(...'+json.dumps(lessons,ensure_ascii=False,indent=2)+');\n')
(R/'project/video-closure-fixtures.json').write_text(json.dumps(fixtures,indent=2))
(R/'project/video-closure/SOURCES.md').write_text('# Primary references\n\nOriginal teaching and code. Examples name their installed software API and keep target hardware paths separate.\n\n'+'\n\n'.join('## '+l['topic']+' — '+l['title']+'\n\n'+'\n'.join('- ['+s[0]+']('+s[1]+')' for s in l['sources']) for l in lessons))
print(json.dumps({'lessons':len(lessons),'host_cpp':len(fixtures)}))
