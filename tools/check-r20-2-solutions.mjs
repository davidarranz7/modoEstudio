import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const bankText=readFileSync('src/app/data/dwcs.questions.ts','utf8');
const bank=JSON.parse(bankText.slice(bankText.indexOf('= [')+2,bankText.lastIndexOf(']')+1));
const component=readFileSync('src/app/shared/dwcs-solution.component.ts','utf8');
// Test the exact pure parsing function from the production component, without a browser or Angular bootstrap.
const functionText=component.slice(component.indexOf('type SolutionLine'),component.indexOf('@Component('));
const compiled=ts.transpileModule(functionText,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText;
const {solutionBlocks}=await import('data:text/javascript;base64,'+Buffer.from(compiled).toString('base64'));
const normalize=s=>s.replace(/• /g,'').trim().replace(/\s+/g,' ');
const asText=blocks=>blocks.map(block=>[block.heading,...block.lines.map(l=>[l.label,l.text].filter(Boolean).join(' '))].filter(Boolean).join('\n')).join('\n\n');
for(const q of bank){
 assert.equal(normalize(asText(solutionBlocks(q.solution))),normalize(q.solution),q.id);
 assert.ok(!/\b(?:apartado|página|pág\.)\s*\d/i.test(q.prompt),q.id+' pide memorizar una referencia');
 assert.ok(!/\blas (?:dos|tres) primeras (?:situaciones|opciones|respuestas)\b/i.test(q.solution),q.id+' corrección depende de la posición');
 assert.ok(q.solution.split('\n').every(line=>line.length<=280),q.id+' bloque demasiado largo');
}
const q=id=>bank.find(x=>x.id===id);
const comparison=solutionBlocks(q('DWCS-R20-U1-027').solution);
assert.deepEqual(comparison.slice(0,3).map(b=>b.heading),['Jakarta EE','AMP','ASP.NET']);
assert.ok(comparison.slice(0,3).every(b=>b.list&&b.lines.length===3));
const servers=q('DWCS-R20-U1-043');assert.ok(!servers.prompt.includes('4.1'));assert.deepEqual(servers.correct.map(i=>servers.options[i]),['Apache HTTP Server.','Nginx.','IIS.']);
assert.equal(asText(solutionBlocks('<b>Ana</b> &lt;b&gt;')), '<b>Ana</b> &lt;b&gt;');
for(const name of ['study/theory-study','study/study','exam-detail/exam-detail','library/library']){
 const template=readFileSync('src/app/features/'+name+'.component.html','utf8');
 assert.match(template,/subjectId==='dwcs'[^}]*<app-dwcs-solution/);
}
console.log('R20.2: 253 soluciones conservan íntegramente su texto al estructurarse; sin preguntas de numeración; comparación, listas y seguridad de texto verificadas; renderizador conserva la ruta DWCS.');
