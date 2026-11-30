import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';

const parse=name=>{const text=readFileSync('src/app/data/'+name+'.questions.ts','utf8');return JSON.parse(text.slice(text.indexOf('= [')+2,text.lastIndexOf(']')+1));};
const bank=[...parse('despregamento'),...parse('dwcs')];
const identity=bank.map(({id,subjectId,unit,kind,conceptGroup,sourcePage})=>({id,subjectId,unit,kind,conceptGroup,sourcePage}));
assert.deepEqual(identity,JSON.parse(readFileSync('tools/baselines/questions.json','utf8')),'Se conservan IDs, modalidades, unidades, grupos y referencias');
const pure=async file=>import('data:text/javascript;base64,'+Buffer.from(ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText).toString('base64'));
const {inlineParts,answerCriteria,solutionBlocks,hasHtmlOutput,previewDocument,questionCodeLanguage}=await pure('src/app/core/solution-format.ts');
const {questionGlossary,STUDY_GLOSSARY}=await pure('src/app/core/study-glossary.ts');
let open=0,test=0,comparisons=0;
for(const q of bank){
 if(['short','develop','code'].includes(q.kind)){
  const criteria=answerCriteria(q.check);assert.ok(criteria.length>=2&&criteria.length<=4,q.id);
  assert.equal(new Set(criteria).size,criteria.length,q.id);
  assert.ok(criteria.every(point=>point.length>=12&&point.length<=400),q.id);
  open++;
 }
 if(q.options.length){assert.equal(q.optionFeedback?.length,q.options.length,q.id);assert.ok(q.optionFeedback.every(reason=>reason.length>=25),q.id);test++;}
 if(q.comparison){const {headers,rows}=q.comparison;assert.ok(headers.length>=2&&rows.length>=2,q.id);assert.ok(rows.every(row=>row.length===headers.length),q.id);comparisons++;}
}
assert.equal(open,308);assert.equal(test,107);
const binary=bank.filter(q=>q.format==='true-false');
assert.equal(binary.length,15);assert.equal(binary.filter(q=>q.options[q.correct[0]]==='Verdadero').length,7);
for(const subject of ['dwcs','despregamento'])assert.equal(new Set(binary.filter(q=>q.subjectId===subject).map(q=>q.options[q.correct[0]])).size,2);
const get=id=>bank.find(q=>q.id===id);
assert.ok(answerCriteria(get('DWCS-R20-U2-075').check).some(line=>line.includes('TypeError')));
assert.equal(get('DWCS-R20-U2-035').expectedOutput.trim(),'<p>Inicia sesión</p>');
assert.equal(get('DWCS-R20-U2-062').expectedOutput.trim(),'&lt;b&gt;Ana&lt;/b&gt;');
assert.match(get('DES-R19-U2-053').solution,/\/\~maria/);
const glossary=questionGlossary(get('DWCS-R20-U1-002'));
for(const term of ['IETF','RFC','W3C'])assert.ok(glossary.some(entry=>entry.term===term));
assert.equal(new Set(STUDY_GLOSSARY.map(entry=>entry.term)).size,STUDY_GLOSSARY.length);
assert.ok(STUDY_GLOSSARY.every(entry=>entry.name&&entry.meaning.length>=25));
assert.equal(questionGlossary({...get('DWCS-R20-U1-001'),prompt:'ASPxNET',scenario:'',solution:'ASPxNET',check:'',options:[]}).some(entry=>entry.term==='ASP.NET'),false);
assert.deepEqual(inlineParts('**Clave**: `<b>Ana</b>` &lt;b&gt;').filter(part=>part.kind!=='text'),[{kind:'strong',text:'Clave'},{kind:'code',text:'<b>Ana</b>'}]);
assert.equal(solutionBlocks('Ejemplo\n```PHP\n<?php echo "<b>Ana</b>";\n```')[1].code,'<?php echo "<b>Ana</b>";');
assert.equal(hasHtmlOutput('bool(false)'),false);assert.equal(hasHtmlOutput('&lt;b&gt;Ana&lt;/b&gt;'),true);
assert.match(previewDocument('<p>Ana</p>'),/default-src 'none'/);assert.match(previewDocument('x'),/form-action 'none'/);
assert.equal(questionCodeLanguage(get('DWCS-R20-U3-004')),'HTTP');assert.equal(questionCodeLanguage(get('DES-R19-U2-006')),'Consola');
console.log(`Revisión didáctica: ${open} abiertas con criterios, ${test} test con explicación de cada opción, ${comparisons} comparaciones, ${STUDY_GLOSSARY.length} términos; V/F equilibrado y todos los identificadores conservados.`);
