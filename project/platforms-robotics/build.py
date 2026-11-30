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
    lab='<div class="callout"><strong>Run, then connect to a target</strong><p>The editable C++ below executes a portable engineering model. <a href="native/platforms-robotics/README.md">Open the companion</a> for the ROS 2 package, URDF, Gazebo scene, CARLA client and board deployment contracts. Hardware and simulator steps require their named environment; the model does not execute those APIs.</p></div>'
    practicehtml=block('Predict → modify → verify',practice)+'<details><summary>Worked answer</summary><p>'+answer+'</p></details>'
    trace=dict(id=id+'-trace',title='Follow the checked calculation',file=file,code=code,standard='c++17',note='Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.',output=out,steps=[dict(label=a,detail=b) for a,b in steps],frames=[dict(expression=a,objects=[dict(name='State',detail=b)]) for a,b in steps])
    lessons.append(dict(id=id,number=str(1+len(lessons)),path=5,subject='boards' if topic.startswith('BOARD') else 'robotics',topic=topic,title=title,subtitle=subtitle,time='30 min',tag='Embedded platforms' if topic.startswith('BOARD') else 'ROS · Simulation',keywords=topic+' '+id+' '+title+' '+subtitle,file=file,code=code,quick=block('Recall in one minute',quick),understand=intro,deep=intro+lab+practicehtml,prerequisites=[prior] if prior else [],cards=cards+[[practice,answer]],quiz=dict(q=quiz[0],options=quiz[1],answer=0,why=quiz[2]),sources=sources,scenarios=[trace]))
    fixtures.append(dict(id=id,file=file,standard='c++17',output=out,sha256=hashlib.sha256(code.encode()).hexdigest()))

def lesson(topic,id,title,subtitle,prior,quick,sections,exercise,answer,cards,code,sources,quiz):
    add(topic,id,title,subtitle,prior,quick,sections,exercise,answer,cards,quiz,sources,code,[('Contract',quick),('Change',exercise),('Reason',answer),('Boundary','Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments.')])
N='https://docs.nvidia.com/jetson/archives/r36.4/DeveloperGuide/'
Q='https://dragonwingdocs.qualcomm.com/Linux/devices/iq9075-evk/device-overview'
RNS='https://www.renesas.com/en/'
ROS='https://raw.githubusercontent.com/ros2/ros2_documentation/jazzy/source/'
REP='https://raw.githubusercontent.com/ros-infrastructure/rep/master/'
for fragment in ['boards.pyfrag','robotics.pyfrag']:
    exec((R/'project/platforms-robotics'/fragment).read_text())
for l,correct in zip(lessons,[1,2,1,1,2,0,0,1,2,1,2,1,2]):l['quiz']['answer']=correct
(R/'assets/content-platforms-robotics.js').write_text('window.STUDIO_DATA.lessons.push(...'+json.dumps(lessons,ensure_ascii=False,indent=2)+');\n')
(R/'project/platforms-robotics-fixtures.json').write_text(json.dumps(fixtures,indent=2))
(R/'project/platforms-robotics/SOURCES.md').write_text('# Primary references\n\nVersion-specific documentation governs device and simulator work. These lessons use original models, not copied examples.\n\n'+'\n\n'.join('## '+l['topic']+' — '+l['title']+'\n\n'+'\n'.join('- ['+s[0]+']('+s[1]+')' for s in l['sources']) for l in lessons))
print(json.dumps({'lessons':len(lessons),'host_cpp':len(fixtures),'files':[f['file'] for f in fixtures]}))
