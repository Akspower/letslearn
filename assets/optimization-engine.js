(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.StudioOptimization=api;})(typeof window==='undefined'?globalThis:window,function(){
'use strict';
function bounded(v,min,max,name){if(!Number.isFinite(v)||v<min||v>max)throw new RangeError(name);return v;}
function regression(kind,r,delta=1){bounded(r,-1e6,1e6,'residual');bounded(delta,.001,1000,'delta');const a=Math.abs(r),sign=Math.sign(r);if(kind==='mse')return {loss:r*r,gradient:2*r,corner:false};if(kind==='mae')return {loss:a,gradient:sign,corner:r===0};if(kind==='huber')return {loss:a<=delta?.5*r*r:delta*(a-.5*delta),gradient:a<=delta?r:delta*sign,corner:false};if(kind==='smoothl1'){const h=regression('huber',r,delta);return {loss:h.loss/delta,gradient:h.gradient/delta,corner:false};}throw new RangeError('loss kind');}
function trajectory(options={}){
 const {kind='adamw',steps=10,lr=.1,decay=0,initial=4,target=1,curvature=1}=options;
 if(!['sgd','momentum','nesterov','adagrad','rmsprop','adam','adamw'].includes(kind))throw new RangeError('optimizer');
 bounded(steps,0,50,'steps');if(!Number.isInteger(steps))throw new RangeError('integer steps');bounded(lr,0,1,'learning rate');bounded(decay,0,1,'decay');bounded(initial,-10,10,'initial');bounded(target,-5,5,'target');bounded(curvature,.1,4,'curvature');
 const beta1=.9,beta2=.999,alpha=.99,epsilon=1e-8;let w=initial,m=0,v=0;const rows=[];
 for(let t=1;t<=steps;t++){
  const before=w,dataGradient=curvature*(w-target),g=dataGradient+(kind==='adamw'?0:decay*w);let direction=g,mhat=null,vhat=null;
  if(kind==='momentum'||kind==='nesterov'){m=.9*m+g;direction=kind==='nesterov'?g+.9*m:m;}
  if(kind==='adagrad'){v+=g*g;direction=g/(Math.sqrt(v)+epsilon);}
  if(kind==='rmsprop'){v=alpha*v+(1-alpha)*g*g;direction=g/(Math.sqrt(v)+epsilon);}
  if(kind==='adam'||kind==='adamw'){m=beta1*m+(1-beta1)*g;v=beta2*v+(1-beta2)*g*g;mhat=m/(1-beta1**t);vhat=v/(1-beta2**t);direction=mhat/(Math.sqrt(vhat)+epsilon);}
  const decayUpdate=kind==='adamw'?lr*decay*before:0,gradientUpdate=lr*direction;
  w=before-decayUpdate-gradientUpdate;
  rows.push({t,before,dataGradient,g,m,v,mhat,vhat,direction,decayUpdate,gradientUpdate,after:w,loss:.5*curvature*(w-target)**2});
 }
 return {rows,final:w,constants:{beta1,beta2,alpha,epsilon},objective:'.5 * curvature * (w-target)^2'};
}
function schedule({kind='cosine',peak=.2,warmup=3,count=20}={}) {
 if(!['constant','step','exponential','cosine'].includes(kind))throw new RangeError('schedule');
 bounded(peak,0,1,'peak');bounded(count,3,100,'count');bounded(warmup,0,count-2,'warmup');if(!Number.isInteger(count)||!Number.isInteger(warmup))throw new RangeError('integer schedule length');
 let w=4;const rows=[];for(let k=0;k<count;k++) {const j=Math.max(0,k-warmup),p=j/(count-1-warmup);let rate=peak;
 if(k<warmup)rate=peak*(k+1)/warmup;
 else if(kind==='step')rate=peak*.5**Math.floor(j/5);
 else if(kind==='exponential')rate=peak*.9**j;
 else if(kind==='cosine')rate=.01*peak+.5*(peak-.01*peak)*(1+Math.cos(Math.PI*p));
 const before=w;w-=rate*(w-1);rows.push({index:k,rate,before,after:w,loss:.5*(w-1)**2});}
 return {rows,final:w};
}
return {regression,trajectory,schedule};
});
