import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const readBank=name=>{const s=readFileSync(`src/app/data/${name}.questions.ts`,'utf8');return JSON.parse(s.slice(s.indexOf('= [')+2,s.lastIndexOf(']')+1));};
const bank=readBank('dwcs'),des=readBank('despregamento');
const url=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const transpile=s=>ts.transpileModule(s,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText;
const meta=url(transpile(readFileSync('src/app/core/exam-priority.ts','utf8')));
const code=transpile(readFileSync('src/app/core/question-selection.ts','utf8')).replace(/(['"])\.\/exam-priority\1/g,JSON.stringify(meta));
const {selectQuestions}=await import(url(code));
let seed=20261128;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
let runs=0;
for(const pool of [bank,...[1,2,3].map(u=>bank.filter(q=>q.unit===u)),[...bank,...des]]){
 const groups=new Set(pool.map(q=>q.conceptGroup)).size;
 for(const count of [10,20,30,50,0])for(let i=0;i<60;i++){
  const sample=selectQuestions(pool,count,{},{random,preparation:'exam'});const n=count?Math.min(count,pool.length):pool.length;
  assert.equal(sample.length,n);assert.equal(new Set(sample.map(q=>q.id)).size,n);
  assert.equal(new Set(sample.map(q=>q.conceptGroup)).size,Math.min(n,groups));runs++;
 }
}
console.log(`${runs} simulaciones R20: selección ponderada y mixta, sin IDs repetidos y máxima diversidad de conceptos.`);
