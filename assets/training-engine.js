/* Numerical teaching model: no framework or accelerator execution. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.StudioTraining=api;})(typeof window==='undefined'?globalThis:window,function(){
'use strict';
function finite(x){if(!Number.isFinite(x))throw new RangeError('Expected finite number');return x;}
function sigmoid(x){finite(x);if(x>=0)return 1/(1+Math.exp(-x));const e=Math.exp(x);return e/(1+e);}
function activation(kind,x){finite(x);let value,gradient;switch(kind){case 'sigmoid':value=sigmoid(x);gradient=value*(1-value);break;case 'tanh':value=Math.tanh(x);gradient=1-value*value;break;case 'relu':value=Math.max(0,x);gradient=x>0?1:0;break;case 'silu':{const s=sigmoid(x);value=x*s;gradient=s+x*s*(1-s);break;}case 'leakyrelu':value=x>=0?x:.1*x;gradient=x>=0?1:.1;break;
case 'elu':value=x>=0?x:Math.expm1(x);gradient=x>=0?1:Math.exp(x);break;
case 'softplus':value=Math.max(x,0)+Math.log1p(Math.exp(-Math.abs(x)));gradient=sigmoid(x);break;
case 'gelu-tanh':{const c=Math.sqrt(2/Math.PI),u=c*(x+.044715*x*x*x),t=Math.tanh(u);value=.5*x*(1+t);gradient=.5*(1+t)+.5*x*(1-t*t)*c*(1+3*.044715*x*x);break;}
case 'mish':{const sp=Math.max(x,0)+Math.log1p(Math.exp(-Math.abs(x))),t=Math.tanh(sp);value=x*t;gradient=t+x*(1-t*t)*sigmoid(x);break;}
default:throw new RangeError('Unknown activation');}return {value,gradient,nondifferentiable:['relu','leakyrelu'].includes(kind)&&x===0};}
function crossEntropy(logits,target){if(!Array.isArray(logits)||logits.length<2)throw new RangeError('At least two logits');logits.forEach(finite);if(!Number.isInteger(target)||target<0||target>=logits.length)throw new RangeError('Target index');const m=Math.max(...logits),exps=logits.map(x=>Math.exp(x-m)),sum=exps.reduce((a,b)=>a+b,0),probabilities=exps.map(x=>x/sum);return {loss:(m-logits[target])+Math.log(sum),probabilities,gradient:probabilities.map((p,i)=>p-(i===target?1:0))};}
function bce(logit,target){finite(logit);if(!Number.isFinite(target)||target<0||target>1)throw new RangeError('Target probability');return {loss:Math.max(logit,0)-logit*target+Math.log1p(Math.exp(-Math.abs(logit))),gradient:sigmoid(logit)-target};}
return {activation,crossEntropy,bce,sigmoid};
});
