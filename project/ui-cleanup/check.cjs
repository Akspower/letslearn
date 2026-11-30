// Focused route/template check; not browser layout or offline verification.
const fs=require('fs'), vm=require('vm'), path=require('path'), assert=require('assert/strict');
const root=path.resolve(__dirname,'../..');
const elements=new Map(), events={};
const element=()=>({innerHTML:'',textContent:'',value:'',scrollTop:0,dataset:{},style:{setProperty(){}},classList:{add(){},remove(){}},close(){},showModal(){},querySelector(){return null},querySelectorAll(){return []}});
for(const s of ['#main','#sidebar','#topbar','.subject-tree','#storage-warning','#settings-dialog','#search-input','#search-results'])elements.set(s,element());
const document={querySelector:s=>elements.get(s)||null,querySelectorAll:()=>[],documentElement:element(),addEventListener:(k,v)=>events[k]=v};
const stored={schema:1,theme:'dark',font:18,read:{ownership:true},notes:{ownership:'Keep my note'},editors:{ownership:'// My edited source'},cards:{'ownership-0':{rating:'remember',at:1}},last:'ownership',level:'understand'};
let saved=JSON.stringify(stored);
const window={document,addEventListener(){},scrollTo(){}};
const location={hash:'#/learn'};
const ctx={window,document,location,history:{replaceState(a,b,hash){location.hash=hash}},localStorage:{getItem:()=>saved,setItem:(k,v)=>saved=v},matchMedia:()=>({matches:false,addEventListener(){}}),clearTimeout(){},clearInterval(){},setTimeout(){},setInterval(){},console,TextEncoder,TextDecoder,URL};
vm.createContext(ctx);
for(const m of fs.readFileSync(root+'/index.html','utf8').matchAll(/src="(assets\/[^\"]+\.js)"/g)){
 let source=fs.readFileSync(root+'/'+m[1],'utf8');
 if(m[1]==='assets/app.js')source=source.replace('  render();\n})();','  window.__check={render,search,showSettings,setLevel:l=>state.level=l};\n  render();\n})();');
 vm.runInContext(source,ctx,{filename:m[1]});
}
const ui=window.__check, w=window, forbidden=/overall checklist completion|build progress|acceptance (gates?|checks)|full topic accepted|topic review in progress|remaining verification|topics fully reviewed|planned headings receive no credit|whole-product checks|working features|final validation checks|authoring groups|planned curriculum|broader topic (?:review|acceptance)|before this topic is accepted/i;
let renders=0;
function check(route){location.hash='#/'+route;ui.render();for(const s of ['#main','#sidebar','#topbar'])assert.doesNotMatch(elements.get(s).innerHTML,forbidden,route+' '+s);renders++;}
check('learn');check('progress');assert.equal(location.hash,'#/learn');assert.match(elements.get('#main').innerHTML,/Choose a subject/);
for(const s of w.STUDIO_SUBJECTS)check('subject/'+s.id);
for(const g of w.STUDIO_COVERAGE)check('topic/'+g.id);
for(const l of w.STUDIO_DATA.lessons){for(const level of ['quick','understand','deep']){ui.setLevel(level);check('learn/'+l.id);const html=elements.get('#main').innerHTML;assert.match(html,/C\+\+ workbench/);assert.match(html,/Sources &amp; further reading|Sources & further reading/);}check('experiment/'+l.id);}
for(let i=0;i<w.STUDIO_DATA.paths.length;i++)check('path/'+i);
for(const route of ['build','revise','experiment'])check(route);
ui.showSettings();assert.doesNotMatch(elements.get('#settings-dialog').innerHTML,forbidden);
for(const s of w.STUDIO_SUBJECTS){elements.get('#search-input').value=s.title.split(' ')[0];ui.search();assert.doesNotMatch(elements.get('#search-results').innerHTML,forbidden);}
check('learn/ownership');const ownership=elements.get('#main').innerHTML;
assert.match(ownership,/Keep my note/);assert.match(ownership,/My edited source/);assert.match(ownership,/Marked as read/);
assert.equal(JSON.parse(saved).theme,'dark');assert.equal(JSON.parse(saved).cards['ownership-0'].rating,'remember');
assert.equal(w.STUDIO_DATA.lessons.length,278);assert.equal(w.STUDIO_COVERAGE.length,234);assert.equal(w.STUDIO_PROGRESS.summary().content.done,936);
for(const l of w.STUDIO_DATA.lessons)for(const r of [l,...l.scenarios||[]])assert.equal(r.code,fs.readFileSync(root+'/examples/'+r.file,'utf8'));
console.log(JSON.stringify({renderedViews:renders,subjects:w.STUDIO_SUBJECTS.length,topics:w.STUDIO_COVERAGE.length,lessons:w.STUDIO_DATA.lessons.length,depths:3,legacyProgressRoute:'study desk',personalState:'preserved',sourceExamplePairs:'match',internalAuditCounts:'unchanged',scope:'VM route/template checks, not browser visual/offline verification'},null,2));
