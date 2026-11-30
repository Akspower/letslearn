from pathlib import Path
import subprocess,tempfile,json
root=Path(__file__).resolve().parents[1]
fixtures=json.loads((root/'project/vision-fixtures.json').read_text());results=[]
with tempfile.TemporaryDirectory() as d:
 p=Path(d)/'case.cpp';out=Path(d)/'case'
 def run(source,name,standard='c++17',expected=None):
  p.write_text(source)
  c=subprocess.run(['g++','-std='+standard,'-Wall','-Wextra','-Werror','-pedantic',str(p),'-o',str(out)],capture_output=True,text=True)
  assert c.returncode==0,(name,c.stderr)
  r=subprocess.run([str(out)],capture_output=True,text=True,timeout=3)
  assert r.returncode==0,(name,r.stdout,r.stderr)
  if expected is not None:assert r.stdout==expected,(name,r.stdout,expected)
  results.append({'case':name,'standard':standard,'passed':True,'observed_stdout':r.stdout})
  return r.stdout
 for f in fixtures:
  for std in ['c++17','c++20']:run((root/'examples'/f['file']).read_text(),f['id'],std,f['output'])
 # Independent Python reference for edited native convolution geometry.
 for h,w,k,s,dil,pad,g in [(3,5,3,1,1,0,2),(5,5,3,2,2,1,4),(4,6,1,2,1,0,2)]:
  source=(root/'examples/convolution.cpp').read_text().replace('h=5,w=5,ci=4,co=4,k=3,s=2,d=1,p=1,g=2',f'h={h},w={w},ci=4,co=4,k={k},s={s},d={dil},p={pad},g={g}')
  oh=(h+2*pad-dil*(k-1)-1)//s+1;ow=(w+2*pad-dil*(k-1)-1)//s+1
  # Form one explicit patch per output from coordinates; output channel zero belongs to group zero.
  vals=[]
  for y in range(oh):
   for x in range(ow):
    terms=[]
    for c in range(4//g):
     for ky in range(k):
      for kx in range(k):
       iy=y*s-pad+ky*dil;ix=x*s-pad+kx*dil
       if 0<=iy<h and 0<=ix<w:terms.append((((c*h+iy)*w+ix)%9-4)*((c+ky+kx)%3-1))
    vals.append(sum(terms))
  weights=4*(4//g)*k*k
  expected=f'output 4 {oh} {ow}\nweights {weights} dense MACs {weights*oh*ow}\nfirst channel'+''.join(' '+str(v) for v in vals)+'\nother group unchanged true\nbad group rejected true\n'
  run(source,f'edited_conv_{h}_{w}_{k}_{s}_{dil}_{g}',expected=expected)
 source=(root/'examples/resampling.cpp').read_text().replace('constexpr int phase=0','constexpr int phase=1')
 run(source,'checkerboard_phase_flip',expected=fixtures[4]['output'].replace('nearest mean 0.000','nearest mean 1.000'))
 source=(root/'examples/tensor_layout.cpp').read_text().replace('mean{.5,.4,.3}','mean{.25,.4,.3}')
 run(source,'normalization_mean_edit',expected=fixtures[1]['output'].replace('normalized -1.608','normalized -0.608'))
 source=(root/'examples/pixel_formats.cpp').read_text().replace(']=90;',']=128;').replace(']=180;',']=128;')
 run(source,'neutral_chroma_edit',expected=fixtures[0]['output'].replace('YUV 100 90 180','YUV 100 128 128').replace('RGB 181 70 21','RGB 98 98 98'))
 source=(root/'examples/pooling.cpp').read_text().replace('-4,-2,-2,-5,-3,6','-4,6,-2,-5,-3,6').replace('indices[0]==5','indices[0]==1')
 expected=fixtures[3]['output'].replace('indices 5 6 9 10','indices 1 6 9 10').replace('average -0.75','average 1.25').replace('gradient index 5','gradient index 1')
 run(source,'first_winner_tie_edit',expected=expected)
 # Validate the numerical bound before multiply/accumulate.
 source=(root/'examples/convolution.cpp').read_text().split('int main() {')[0]+'int main(){Shape a;std::vector<int> x(a.ci*a.h*a.w,0),out;x[0]=101;const bool high=!convolve(x,a,out);x[0]=-101;const bool low=!convolve(x,a,out);std::cout << "input bounds rejected " << std::boolalpha << (high && low) << "\\n";return high && low ? 0 : 1;}'
 run(source,'unsafe_input_magnitudes_rejected',expected='input bounds rejected true\n')
(root/'project/vision-native-results.json').write_text(json.dumps({'passed':len(results),'environment':'native CPU C++, no camera or GPU hardware execution','results':results},indent=2)+'\n')
print('PASS',len(results),'native checks')
