"""Build ten closure lessons and capture actual host C++ output; no runtime data fetching."""
from pathlib import Path
import json, html, subprocess, tempfile, hashlib
R=Path(__file__).resolve().parents[2];P=Path(__file__).parent
exec((P/'chapters.py').read_text());exec((P/'programs.py').read_text())
d=json.loads((P/'host-results.json').read_text());obs=d['observations']
details=[
 ('Inspect by independent drive', 'The fixture contains two training drives, two validation drives and one held-out tunnel drive. The injected duplicate drive ID is caught. At threshold 0.5 the validation confusion counts are 1/1/1/1; the held-out tunnel counts are 0/1/1/0 (TP/FP/FN/TN).', 'Select thresholds on validation, then freeze them. Repeat on more independent drives before estimating uncertainty.'),
 ('Inspect CPU provider outputs', 'Actual serialized ONNX graph executed on '+', '.join(obs['onnx']['providers'])+'. At pixel 129 the intermediate center is 1 and score is 0.125. On the five-pixel input, reference quantization changes one decision.', 'Compare both exported outputs. Add a wrong scale before preprocessing to identify the first mismatch.'),
 ('Inspect renderer and tail', 'Observed renderer: '+obs['gl']['renderer']+'. Real two-pass shader results match the CPU oracle for lengths 1, 8, 9 and 17; the guard remains intact. Padded readback from a two-row RGB texture matches the visible pixels.', 'Repeat the same sizes with another supported driver. Keep its tool diagnostics separate from numerical results.'),
 ('Inspect the replay trace', 'Two actual GStreamer pipeline lifecycles: black pixels despite nonzero padding; gap, sidecar time reversal and a short payload; next good frame; EOS. Both epochs pass.', 'Push a fixture, pull its actual bytes with a deadline, compare, then assert EOS and restart. Compare sensor timing only on a separately instrumented camera.'),
 ('Inspect the host distribution', 'For the recorded 64 KiB warm CPU copy, p50/p95/p99 = '+', '.join(map(str,obs['timing']['p50_p95_p99_ns']))+' ns. These numbers belong to the recorded machine and workload.', 'Recompute ranks from the retained 500 samples. Change workload or buffer reuse and label that as a different experiment.'),
 ('Balance the queue ledger', 'Recorded [epoch, peak, drops, served, drained] on the first cycle: '+str(obs['resilience']['rows'][0])+'. All sixteen simulated cycles agree.', 'Change the stall interval or service period. Check conservation and terminal occupancy even if the number of drops changes.'),
 ('Inspect recovery tick', 'A host monitor processes the scheduled fault trace. Only tick 4 is stale; tick 5 recovers. Replaying the same ordered events returns the same states.', 'Move one arrival by a tick and compare transitions with the hand-derived deadline; record clock and tie-breaking rules.'),
 ('Review a bounded safety argument', 'The enumerated stale-use branch is true only for stale input with an unavailable monitor. The glare counterexample lies outside the freshness branch. Independent review and certification have not been performed.', 'Introduce a fresh timestamp on repeated image content. Add the missing causal path and name what evidence another reviewer should challenge.'),
 ('Inspect the paired resample', 'Six synthetic drives yield a mean saving of %.3f ms and a seeded percentile bootstrap interval of %s ms.'%(obs['statistics']['mean_A_minus_B'],obs['statistics']['percentile_95_interval']), 'Keep each drive pair intact during resampling. Check whether the interval and a practical improvement margin support the same decision.'),
 ('Try Stop, Reset and an unavailable store', 'Use a disposable browser context for storage failures and a real compiler run with a distinctive changed output. The companion includes a focused browser exercise and records the checks that actually passed.', 'Compare exact editor source after Reset; test a late run token separately from real worker termination. Broad offline and release validation remain separate.')
]
lessons=[];fixtures=[];prior='vfy-training-sanity'
def block(t,b):return '<h3>'+html.escape(t)+'</h3><p>'+html.escape(b)+'</p>'
for i,(slug,title,subtitle,quick,sections,exercise,answer,card,quiz,refs) in enumerate(chapters):
    num=10+i;topic=f'VFY-{num:02d}';lid='vfy-'+slug;file=lid.replace('-','_')+'.cpp'
    code=''.join('#include <'+h+'>\n' for h in ['algorithm','array','cmath','deque','iomanip','iostream','numeric','string','vector'])+'\n'+programs[i]+'\n'
    (R/'examples'/file).write_text(code)
    with tempfile.TemporaryDirectory() as td:
        exe=Path(td)/'lab';subprocess.run(['g++','-std=c++17','-O2','-Wall','-Wextra','-Werror','-pedantic',R/'examples'/file,'-o',exe],check=True);out=subprocess.check_output([exe],text=True,timeout=8)
    sha=hashlib.sha256(code.encode()).hexdigest();fixtures.append(dict(id=lid,file=file,standard='c++17',output=out,sha256=sha))
    title2,observed,how=details[i];intro=''.join(block(*s) for s in sections)
    deep=intro+block(title2,observed)+block('Repeat the experiment',how)+'<p><a href="native/testing-closure/README.md">Open host commands and evidence</a></p>'+block('Predict before running',exercise)+'<details><summary>Worked answer</summary><p>'+html.escape(answer)+'</p></details>'
    q,options,why=quiz;shift=(num-1)%3;options=options[-shift:]+options[:-shift] if shift else options
    steps=[dict(label=k,detail=v) for k,v in [('Question',exercise),('Prediction',answer),('Host observation',observed)]]
    scenario=dict(id=lid+'-trace',title='Reason through the supplied example',file=file,code=code,standard='c++17',output=out,note='Explained trace for the original source. Run edited code for new observations.',steps=steps,frames=[dict(expression=s['label'],objects=[dict(name='Reasoning',detail=s['detail'])]) for s in steps])
    lessons.append(dict(id=lid,number=str(num),topic=topic,subject='testing',path=5,title=title,subtitle=subtitle,tag='Testing · Practical validation',time='25 min',keywords=' '.join([topic,title,subtitle]),file=file,code=code,quick=block('One-minute recall',quick),understand=intro,deep=deep,prerequisites=[prior],cards=[card,[exercise,answer],[q,why]],quiz=dict(q=q,options=options,answer=shift,why=why),sources=refs,scenarios=[scenario]));prior=lid
(R/'assets/content-testing-closure.js').write_text('window.STUDIO_DATA.lessons.push(...'+json.dumps(lessons,ensure_ascii=False,indent=2)+');\n');(R/'project/testing-closure-fixtures.json').write_text(json.dumps(fixtures,indent=2)+'\n')
print(len(lessons),'host-compiled lessons')

