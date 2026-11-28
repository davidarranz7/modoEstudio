import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import ts from 'typescript';
const src=readFileSync('src/app/data/despregamento.questions.ts','utf8');
const bank=JSON.parse(src.slice(src.indexOf('= [')+2,src.lastIndexOf(']')+1));
const cmp=readFileSync('src/app/shared/dwcs-solution.component.ts','utf8');
const fn=cmp.slice(cmp.indexOf('type SolutionLine'),cmp.indexOf('@Component('));
const {solutionBlocks}=await import('data:text/javascript;base64,'+Buffer.from(ts.transpileModule(fn,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText).toString('base64'));
const norm=s=>s.replace(/• /g,'').trim().replace(/\s+/g,' ');
const flatten=blocks=>blocks.map(b=>[b.heading,...b.lines.map(l=>[l.label,l.text].filter(Boolean).join(' '))].filter(Boolean).join('\n')).join('\n\n');
assert.equal(bank.length,207);
assert.equal(createHash('sha256').update(readFileSync('src/app/data/dwcs.questions.ts')).digest('hex'),'71af317d100c7e1caa2bb87a30ed2aeae453bf2fb9a78feda0bf65a81f717186');
for(const q of bank){
 assert.equal(norm(flatten(solutionBlocks(q.solution))),norm(q.solution),q.id);
 assert.ok(!/\b(apuntes|temario|apartado\s+\d|página\s+\d)\b/i.test(q.prompt),q.id);
 assert.ok(q.solution.split('\n').every(l=>l.length<=280),q.id);
 assert.ok(q.codeTask!=='write');
}
const get=id=>bank.find(q=>q.id==='DES-R19-'+id);
assert.deepEqual(solutionBlocks(get('U2-102').solution).slice(1).map(b=>b.heading),['Prefork','Worker','Event']);
assert.equal(solutionBlocks(get('U2-057').solution).slice(0,3).map(b=>b.lines[0].label).join(','),'Confidencialidad:,Integridad:,Autenticidad:');
for(const file of ['study/theory-study','study/study','exam-detail/exam-detail','library/library'])assert.match(readFileSync('src/app/features/'+file+'.component.html','utf8'),/subjectId==='despregamento'[^}]*<app-dwcs-solution/);
console.log('207 DES: texto íntegro al renderizar, enunciados sin remisiones a apuntes, longitud, comparaciones y cuatro pantallas; banco DWCS idéntico.');
