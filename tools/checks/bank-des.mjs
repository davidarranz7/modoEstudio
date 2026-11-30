import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
const text=readFileSync('src/app/data/despregamento.questions.ts','utf8');
const bank=JSON.parse(text.slice(text.indexOf('= [')+2,text.lastIndexOf(']')+1));
assert.equal(bank.length,207);
for(const field of ['id','prompt','solution'])assert.equal(new Set(bank.map(q=>q[field])).size,bank.length,field);
for(const q of bank){
 assert.equal(q.subjectId,'despregamento');assert.ok(q.id.startsWith(`DES-R19-U${q.unit}-`));assert.ok(q.unit===1||q.unit===2);
 assert.ok(q.prompt.length>18&&q.solution.length>100&&q.section&&q.conceptGroup&&q.reference.includes(`UD${q.unit}`));
 assert.ok(q.sourcePage>=1&&q.sourcePage<=(q.unit===1?12:42));const pages=q.reference.match(/págs?\. (\d+)(?:[–-](\d+))?/);assert.ok(pages&&q.sourcePage>=Number(pages[1])&&q.sourcePage<=Number(pages[2]??pages[1]),q.id);
 assert.ok(q.codeTask!=='write');assert.ok(!q.phpTests&&!q.starterFiles);
 if(q.image)assert.ok(existsSync('public/temario/'+q.image));
 if(['single','multi'].includes(q.kind)){
  assert.ok(q.correct.length>=1&&new Set(q.correct).size===q.correct.length&&q.correct.every(i=>Number.isInteger(i)&&i>=0&&i<q.options.length));assert.equal(new Set(q.options).size,q.options.length);assert.ok(q.correct.length<q.options.length);
  if(q.kind==='single')assert.equal(q.correct.length,1);else assert.ok(q.correct.length>1);
 }else assert.ok(!q.options.length&&!q.correct.length);
 if(q.kind==='match'){assert.ok(q.pairs.length>=2);for(const side of ['left','right'])assert.equal(new Set(q.pairs.map(p=>p[side])).size,q.pairs.length);}
 if(q.kind==='order'){assert.ok(q.sequence.length>=3);assert.equal(new Set(q.sequence).size,q.sequence.length);}
 if(q.kind==='code')assert.equal(q.codeTask,'interpret');
}
assert.equal(bank.filter(q=>q.unit===1).length,47);assert.equal(bank.filter(q=>q.unit===2).length,160);
for(let i=1;i<=4;i++)assert.ok(bank.some(q=>q.unit===1&&q.section.startsWith(`${i}. `)));
for(let i=1;i<=15;i++)assert.ok(bank.some(q=>q.unit===2&&q.section.startsWith(`2.${i}. `)));
assert.ok(bank.some(q=>q.unit===2&&q.section.startsWith('1. ')));assert.ok(bank.some(q=>q.unit===2&&q.section.startsWith('2. ')));
assert.equal(bank.filter(q=>q.image).length,4);
assert.ok(readFileSync('src/app/core/questions.ts','utf8').includes('DESPREGAMENTO_QUESTIONS'));
for(const [n,hash] of [[1,'c727c6acac104d32265fab038420906c752d2d2553fa2f3533f14b57852f7215'],[2,'754472350d76935e8e8f330a050e60ccf20c0105babf316f307b2bbf6db10e14']])assert.equal(createHash('sha256').update(readFileSync(`public/apuntes/despregamento-ud${n}.pdf`)).digest('hex'),hash);
console.log('207 preguntas independientes; 47 UD1, 160 UD2; IDs, enunciados y soluciones únicos; modalidades, secciones, imágenes y referencias estructuralmente válidas.');
