import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const src=readFileSync('src/app/data/despregamento.questions.ts','utf8');
const bank=JSON.parse(src.slice(src.indexOf('= [')+2,src.lastIndexOf(']')+1));
const url=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const transpile=s=>ts.transpileModule(s,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText;
const meta=url(transpile(readFileSync('src/app/core/exam-priority.ts','utf8')));
const code=transpile(readFileSync('src/app/core/question-selection.ts','utf8')).replace(/(['"])\.\/exam-priority\1/g,JSON.stringify(meta));
const {selectQuestions}=await import(url(code));
let state=123456;const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/2**32;};
let runs=0;
for(const pool of [bank,bank.filter(q=>q.unit===1),bank.filter(q=>q.unit===2)]){
 const groups=new Set(pool.map(q=>q.conceptGroup)).size,seen=new Set();
 for(const count of [10,20,30,50])for(let i=0;i<100;i++){
  const sample=selectQuestions(pool,count,{},{random});assert.equal(sample.length,Math.min(count,pool.length));
  assert.equal(new Set(sample.map(q=>q.id)).size,sample.length);
  assert.equal(new Set(sample.map(q=>q.conceptGroup)).size,Math.min(sample.length,groups));sample.forEach(q=>seen.add(q.id));runs++;
 }
 assert.equal(seen.size,pool.length);assert.equal(selectQuestions(pool,0).length,pool.length);
}
console.log(`${runs} simulaciones de selección: cobertura total, sin repetición de IDs y máxima diversidad de conceptos disponible.`);
const dwcsText=readFileSync('src/app/data/dwcs.questions.ts','utf8');
const dwcs=JSON.parse(dwcsText.slice(dwcsText.indexOf('= [')+2,dwcsText.lastIndexOf(']')+1));
for(const questions of [bank,dwcs]){
 const pool=[...new Map(questions.map(q=>[q.conceptGroup??q.id,q])).values()].slice(0,20),now=Date.parse('2026-11-30T12:00:00Z');
 const records=Object.fromEntries(pool.map(q=>[q.id,{seen:10,good:10,bad:0,medium:0,lastGrade:'good',lastDate:new Date(now).toISOString(),starred:false}]));
 records[pool[0].id]={...records[pool[0].id],lastGrade:'bad',bad:1};records[pool[1].id]={...records[pool[1].id],lastGrade:'medium',medium:1};delete records[pool[2].id];
 const picks=new Map();for(let i=0;i<1600;i++){const q=selectQuestions(pool,1,records,{random,now,preparation:'general'})[0];picks.set(q.id,(picks.get(q.id)??0)+1);}
 const stable=pool.slice(3).reduce((sum,q)=>sum+(picks.get(q.id)??0),0)/17;
 assert.ok(picks.get(pool[0].id)>stable*3,'Recent mistakes receive more practice than mastered concepts');
 assert.ok(picks.get(pool[1].id)>stable*2,'Partial understanding receives more practice');
 assert.ok(picks.get(pool[2].id)>stable*2,'Unseen concepts stay represented');
}
console.log('Repaso adaptativo verificado en las dos asignaturas: prioridad a fallos, comprensión parcial y conceptos nuevos frente a los ya dominados.');
