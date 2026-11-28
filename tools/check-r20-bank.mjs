import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
const sha={
  "src/app/data/despregamento.questions.ts": "c274dba89fb4df11d22dade73d70cbc0fd58b14414abfe7f0c370153700159b8",
  "public/apuntes/despregamento-ud1.pdf": "c727c6acac104d32265fab038420906c752d2d2553fa2f3533f14b57852f7215",
  "public/apuntes/despregamento-ud2.pdf": "754472350d76935e8e8f330a050e60ccf20c0105babf316f307b2bbf6db10e14",
  "public/apuntes/dwcs-ud1.pdf": "27af5bcf90d7920450cb7a9e1074fb30c06967ba397b435cf28bd45470472e6a",
  "public/apuntes/dwcs-ud2.pdf": "23b2dc53faf68e1b9fdfb112c56ba35a15287e63ede2a8d8bf834dba1fa3b0f1",
  "public/apuntes/dwcs-ud3.pdf": "2cba35fbf2f49afe1890b458a292a41ecd4166f1a2aa718375623f292abdd225"
};
for(const [file,hash] of Object.entries(sha))assert.equal(createHash('sha256').update(readFileSync(file)).digest('hex'),hash,file);
const s=readFileSync('src/app/data/dwcs.questions.ts','utf8');
const bank=JSON.parse(s.slice(s.indexOf('= [')+2,s.lastIndexOf(']')+1));
assert.equal(bank.length,253);
for(const f of ['id','prompt','solution'])assert.equal(new Set(bank.map(q=>q[f])).size,bank.length,f);
for(const q of bank){
 assert.equal(q.subjectId,'dwcs');assert.ok(q.id.startsWith(`DWCS-R20-U${q.unit}-`));assert.equal(q.origin,'temario');
 assert.ok(q.prompt.length>=18&&q.solution.length>=100&&q.section&&q.reference&&q.conceptGroup);
 assert.ok(q.sourcePage>=1&&q.sourcePage<=[0,15,103,49][q.unit]);
 assert.ok(!q.activity&&!q.phpTests&&!q.starterFiles&&q.codeTask!=='write');
 if(q.kind==='code')assert.equal(q.codeTask,'interpret');
 if(q.image)assert.ok(existsSync('public/temario/'+q.image));
 if(['single','multi'].includes(q.kind)){
 assert.ok(q.correct.length>=1&&q.correct.length<q.options.length&&new Set(q.correct).size===q.correct.length&&q.correct.every(i=>Number.isInteger(i)&&i>=0&&i<q.options.length));
 assert.equal(new Set(q.options).size,q.options.length);
 assert.equal(q.kind==='single',q.correct.length===1);
 }else assert.ok(!q.correct.length&&!q.options.length);
 if(q.kind==='match')for(const key of ['left','right'])assert.equal(new Set(q.pairs.map(p=>p[key])).size,q.pairs.length);
 if(q.kind==='order')assert.equal(new Set(q.sequence).size,q.sequence.length);
}
for(const [u,count] of [[1,52],[2,126],[3,75]])assert.equal(bank.filter(q=>q.unit===u).length,count);
for(let i=1;i<=26;i++)assert.ok(bank.some(q=>q.unit===2&&q.section.startsWith(`1.${i}. `)));
assert.equal(bank.filter(q=>q.image).length,6);
console.log('R20: 253 preguntas independientes; cobertura UD1/UD2/UD3, referencias, modalidades y archivos; 207 preguntas DES (revisión R20.3 aprobada).');
