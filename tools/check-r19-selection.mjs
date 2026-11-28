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
