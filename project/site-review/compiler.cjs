const fs=require('fs'),crypto=require('crypto'),path=require('path');
const {run}=require('../../tests/cpp-compiler.test.cjs');
const {load,root}=require('../review/load.cjs');
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p)));
const fixtures=new Map();
for(const f of fs.readdirSync(path.join(root,'project')).filter(x=>x.endsWith('-fixtures.json'))){
 const rows=read('project/'+f);if(!Array.isArray(rows))continue;
 for(const x of rows)if(x.file && (x.outputs||typeof x.output==='string'))fixtures.set(x.file,x);
}
const original={'frame_ownership.cpp':['acquire frame 7','source empty: true'],'camera_fov.cpp':['horizontal FOV: 77.32 deg','width on forward plane: 16.00 m'],'pipeline_queue.cpp':['completed: 136','dropped: 44','p95 frame age: 153.00 ms'],'tiny_network.cpp':['after one SGD step, w: 0.521875 b: 0.087500']};
const unique=new Map(),lessons=load().STUDIO_DATA.lessons;
for(const l of lessons)for(const x of [l,...l.scenarios||[]]){
 const f=fixtures.get(x.file),standard=x.standard||l.standard||f?.standard||'c++17';
 const k=x.file+'|'+standard;
 if(!unique.has(k))unique.set(k,{file:x.file,code:x.code,standard,expected:f?.outputs||(typeof f?.output==='string'?[f.output]:typeof x.output==='string'?[x.output]:null),uses:[]});
 unique.get(k).uses.push(l.id);
}
const queue=[...unique.values()],results=[],out=path.join(__dirname,'compiler.json');
async function worker(){while(queue.length){const x=queue.shift();let observed;try{observed=await run(x.code,'',x.standard)}catch(e){observed={ok:false,error:String(e)}}
 const expected=x.expected,stdout=observed.stdout||'',identity=fs.readFileSync(path.join(root,'examples',x.file),'utf8')===x.code;
 const matched=expected?expected.includes(stdout):original[x.file]?.every(s=>stdout.includes(s))??false;
 results.push({file:x.file,standard:x.standard,lessons:[...new Set(x.uses)],sha256:crypto.createHash('sha256').update(x.code).digest('hex'),compiled:observed.ok,matched,identity,stdout,diagnostic:observed.ok?undefined:(observed.error||observed.diagnostics)});
 if(results.length%15===0)console.log(results.length,unique.size);
 fs.writeFileSync(out,JSON.stringify({total:unique.size,checked:results.length,results},null,2));
}}
Promise.all(Array.from({length:3},worker)).then(()=>{
 const failed=results.filter(x=>!x.compiled || !x.matched || !x.identity);
 console.log(results.length+' programs checked, '+failed.length+' failed');
 process.exitCode=failed.length?1:0;
}).catch(error=>{console.error(error);process.exitCode=1;});

