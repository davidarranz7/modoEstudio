import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const readBank=name=>{const s=readFileSync(`src/app/data/${name}.questions.ts`,'utf8');return JSON.parse(s.slice(s.indexOf('= [')+2,s.lastIndexOf(']')+1));};
const bank=readBank('dwcs'),des=readBank('despregamento');
const url=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const transpile=s=>ts.transpileModule(s,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText;
const meta=url(transpile(readFileSync('src/app/core/exam-priority.ts','utf8')));
const {questionMetadata,DWCS_PRIORITY_SHARE}=await import(meta);
const code=transpile(readFileSync('src/app/core/question-selection.ts','utf8')).replace(/(['"])\.\/exam-priority\1/g,JSON.stringify(meta));
const {selectQuestions}=await import(url(code));
assert.equal(DWCS_PRIORITY_SHARE,75);
const focus=id=>questionMetadata(bank.find(q=>q.id===`DWCS-R20-${id}`)).examFocus;
for(const id of ['U1-011','U1-016','U1-017','U1-023','U1-027','U3-002','U3-006','U3-008','U3-027','U3-039','U3-041','U3-043','U3-072'])assert.equal(focus(id),'written',id);
for(const id of ['U2-003','U2-038','U2-050','U2-054','U2-074','U2-081','U2-083','U2-087','U3-021','U3-034','U3-051','U3-053','U3-060'])assert.equal(focus(id),'practical',id);
for(const id of ['U1-001','U1-003','U2-002','U2-018','U2-067','U3-025','U3-026','U3-037'])assert.equal(focus(id),'support',id);
assert.ok(des.every(q=>questionMetadata(q).priority==='normal'));
let state=14235;const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/2**32;};
const high=q=>questionMetadata(q).teacherHighlighted;
const group=q=>q.conceptGroup??q.id;
let runs=0,exact=0;const summaries=[];
for(const unit of [1,2,3]){
 const pool=bank.filter(q=>q.unit===unit),counts={written:0,practical:0,support:0};
 for(const q of pool)counts[questionMetadata(q).examFocus]++;
 const allGroups=new Set(pool.map(group));
 const highGroups=new Set(pool.filter(high).map(group));const normalGroups=new Set(pool.filter(q=>!high(q)).map(group));
 assert.equal(allGroups.size,highGroups.size+normalGroups.size,'group priority consistency');
 const visited=new Set();let sum=0,written=0;
 for(let i=0;i<250;i++){
  const sample=selectQuestions(pool,20,{},{random,preparation:'exam'});
  const highCount=sample.filter(high).length;sum+=highCount;written+=sample.filter(q=>questionMetadata(q).examFocus==='written').length;
  if(highGroups.size>=15&&normalGroups.size>=5)assert.equal(highCount,15);
  if(unit===3)assert.equal(sample.filter(q=>questionMetadata(q).examFocus==='written').length,10);
  assert.equal(new Set(sample.map(group)).size,Math.min(20,allGroups.size));
  sample.forEach(q=>visited.add(q.id));runs++;
 }
 assert.equal(visited.size,pool.length);
 summaries.push({unit,...counts,meanHigh:sum/250,meanWritten:written/250});
 for(const kind of ['single','multi','short','develop','code','match','order']){
  const subset=pool.filter(q=>q.kind===kind);
  for(const n of [1,2,10,20,0])for(let i=0;i<15;i++){
   const sample=selectQuestions(subset,n,{},{random,preparation:'exam'}),len=n?Math.min(n,subset.length):subset.length;
   assert.equal(sample.length,len);assert.equal(new Set(sample.map(q=>q.id)).size,len);
   assert.equal(new Set(sample.map(group)).size,Math.min(len,new Set(subset.map(group)).size));
   assert.ok(sample.every(q=>q.kind===kind&&q.unit===unit));runs++;
   if(len>=2){const target=Math.max(1,Math.min(len-1,Math.round(len*.75)));
    const hg=new Set(subset.filter(high).map(group)),ng=new Set(subset.filter(q=>!high(q)).map(group));
    if(hg.size>=target&&ng.size>=len-target){assert.equal(sample.filter(high).length,target);exact++;}
   }
  }
 }
}
console.log(JSON.stringify(summaries,null,2));
console.log(`${runs} simulaciones adicionales; ${exact} comprobaciones de cuota exacta por modalidad cuando hay grupos suficientes.`);
