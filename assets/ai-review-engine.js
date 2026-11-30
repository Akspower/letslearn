(function(root){
'use strict';
const defs={
'probability-learning':{label:'Event prevalence (%)',min:1,max:50,step:1,value:1,title:'Why the base rate matters',note:'Expected counts per 1,000 frames. Sensitivity 0.9; false-positive rate 0.1. Counts can be fractional.'},
'sampling-batches':{label:'Minority sample weight',min:1,max:18,step:1,value:9,title:'Selection is not new diversity',note:'Expected draw probability with replacement. Dataset has 90 majority and 10 minority records.'},
'gradient-debugging':{label:'Residual branch weight w',min:-2,max:2,step:.1,value:.5,title:'Follow both gradient paths',note:'y=ReLU(2w)+2; target 0; loss=0.5y². At w=0 the ReLU derivative is nonsmooth; this model uses 0.'},
'network-anatomy':{label:'Input side (pixels)',min:128,max:640,step:32,value:256,title:'Resolution becomes memory',note:'Three NCHW float32 taps only: channels 64/128/256 and strides 8/16/32. No allocator, training or other activation storage included.'},
'cnn-families':{label:'Output channels',min:1,max:128,step:1,value:32,title:'Count work before measuring speed',note:'32×32 output, 16 input channels, 3×3 kernel, no biases. Operation counts are not measured device latency.'},
'voice-generative':{label:'Temperature',min:.1,max:3,step:.1,value:1,title:'Watch a token distribution change',note:'Toy logits [2,1,0]. This is probability arithmetic, not a running language model. Top-p=0.8 is applied after temperature.'},
'normalization':{label:'Groups',min:1,max:4,step:1,value:2,title:'Which values share statistics?',note:'One sample, four channels [1,2,3,4], one spatial value per channel. Valid group counts divide four; three is rejected.'},
'anchor-decode':{label:'Horizontal logit tx',min:-4,max:4,step:.2,value:0,title:'Decode one declared head',note:'YOLOv5-style example: cell x=4, stride=16, anchor width=64, tw=0. Other head encodings differ.'},
'temporal-smoothing':{label:'EMA alpha',min:.05,max:1,step:.05,value:.35,title:'Smoothing adds response delay',note:'Synthetic scores only. Enter above 0.70; exit below 0.35. No dwell rule or medical/safety validation.'},
'quantization-int8':{label:'Quantization scale',min:.01,max:.2,step:.01,value:.1,title:'Rounding versus clipping',note:'Signed INT8, zero point 0; round ties away from zero in this model. Values [-3.5,0,1.25,7.8].'},
'knowledge-distillation':{label:'Teacher/student temperature',min:1,max:5,step:.25,value:3,title:'Soften the teacher’s distribution',note:'Teacher logits [5,2.5,-2], student [2.1,0.8,-0.5], alpha=0.7. Shows T² KL and CE separately.'}
};
function softmax(z,t=1){const m=Math.max(...z),e=z.map(x=>Math.exp((x-m)/t)),s=e.reduce((a,b)=>a+b,0);return e.map(x=>x/s);}
function run(id,v){const d=defs[id];if(!d||!Number.isFinite(v)||v<d.min-1e-9||v>d.max+1e-9)throw new RangeError('Outside the declared model range');let labels,values,metrics;
if(id==='probability-learning'){const p=v/100,a=1000*.9*p,b=1000*.1*(1-p);labels=['True flags','False flags'];values=[a,b];metrics=[['Precision',a/(a+b)],['True flags',a],['False flags',b]];}
if(id==='sampling-batches'){const p=10*v/(90+10*v);labels=['Majority','Minority'];values=[1-p,p];metrics=[['Minority probability',p],['Independent records',100]];}
if(id==='gradient-debugging'){const y=Math.max(0,2*v)+2,g=y,a=g*(v>0?v:0);labels=['Branch → dx','Identity → dx','Total dx','dw'];values=[a,g,a+g,g*(v>0?2:0)];metrics=[['Loss',.5*y*y],['dx',a+g],['dw',values[3]]];}
if(id==='network-anatomy'){labels=['C3 bytes','C4 bytes','C5 bytes'];values=[64,128,256].map((c,i)=>c*Math.ceil(v/[8,16,32][i])**2*4);metrics=[['Tap bytes',values.reduce((a,b)=>a+b,0)],['Input side',v]];}
if(id==='cnn-families'){labels=['Dense MACs','Separable MACs'];values=[9*16*v*1024,(9*16+16*v)*1024];metrics=[['MAC ratio',values[0]/values[1]],['Parameter difference',9*16*v-(9*16+16*v)]];}
if(id==='voice-generative'){labels=['Token 0','Token 1','Token 2'];values=softmax([2,1,0],v);let mass=0,k=0;for(const p of values){mass+=p;k++;if(mass>=.8)break;}metrics=[['Top-p candidates',k],['Retained mass',mass]];}
if(id==='normalization'){if(!Number.isInteger(v)||4%v)throw new RangeError('Choose 1, 2 or 4 groups: groups must divide channels.');const x=[1,2,3,4],size=4/v;values=x.map((n,i)=>{const a=x.slice(Math.floor(i/size)*size,Math.floor(i/size)*size+size),m=a.reduce((a,b)=>a+b,0)/size;return(n-m)/Math.sqrt(a.reduce((s,b)=>s+(b-m)**2,0)/size+1e-5);});labels=['Channel 0','Channel 1','Channel 2','Channel 3'];metrics=[['Values / group',size],['Groups',v]];}
if(id==='anchor-decode'){const center=(2/(1+Math.exp(-v))-.5+4)*16;labels=['Left x','Center x','Right x'];values=[center-32,center,center+32];metrics=[['Center (px)',center],['Width (px)',64]];}
if(id==='temporal-smoothing'){const x=[.1,.12,.08,.95,.15,.1,.88,.92,.95,.93,.9,.3,.2];let s=0,on=false,first=-1;values=x.map((n,i)=>{s=v*n+(1-v)*s;if(!on&&s>.7){on=true;if(first<0)first=i;}else if(on&&s<.35)on=false;return s;});labels=x.map((_,i)=>'Frame '+i);metrics=[['First entry frame (−1=none)',first],['Final state (1=active)',+on],['Final score',s]];}
if(id==='quantization-int8'){const x=[-3.5,0,1.25,7.8],round=n=>Math.sign(n)*Math.floor(Math.abs(n)+.5);values=x.map(n=>Math.min(127,Math.max(-128,round(n/v)))*v);labels=x.map(n=>'Input '+n);metrics=[['RMSE',Math.sqrt(values.reduce((s,n,i)=>s+(n-x[i])**2,0)/x.length)],['Positive limit',127*v]];}
if(id==='knowledge-distillation'){const p=softmax([5,2.5,-2],v),q=softmax([2.1,.8,-.5],v),ce=-Math.log(softmax([2.1,.8,-.5])[0]),kd=v*v*p.reduce((s,n,i)=>s+n*Math.log(n/q[i]),0);labels=['Teacher pedestrian','Teacher cyclist','Teacher background'];values=p;metrics=[['Hard CE',ce],['T² KL',kd],['Combined',.3*ce+.7*kd]];}
return {labels,values,metrics};}
root.StudioAIReviewEngine={defs,run,softmax};
})(typeof window==='undefined'?globalThis:window);
