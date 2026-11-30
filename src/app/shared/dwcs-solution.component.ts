import {ChangeDetectionStrategy,Component,SecurityContext,computed,inject,input} from '@angular/core';
import {DomSanitizer} from '@angular/platform-browser';
import type {Question} from '../core/questions';
import {answerCriteria,hasHtmlOutput,inlineParts,previewDocument,solutionBlocks} from '../core/solution-format';
import {questionGlossary} from '../core/study-glossary';
import {CodeSnippetComponent} from './code-snippet.component';

@Component({
  selector:'app-solution-text',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
  template:`@for(part of parts();track $index){@switch(part.kind){@case('strong'){<strong>{{part.text}}</strong>}@case('code'){<code>{{part.text}}</code>}@default{<span>{{part.text}}</span>}}}`,
  styles:[`:host{overflow-wrap:anywhere}strong{font-weight:750}code{font: .9em/1.6 'JetBrains Mono',monospace;background:var(--surface-2);padding:1px 4px;border-radius:4px;overflow-wrap:anywhere;white-space:pre-wrap}`]
})
export class SolutionTextComponent {
  readonly text=input.required<string>();
  readonly parts=computed(()=>inlineParts(this.text()));
}

@Component({
  selector:'app-dwcs-solution',standalone:true,imports:[SolutionTextComponent,CodeSnippetComponent],
  changeDetection:ChangeDetectionStrategy.OnPush,
  template:`
    @if(criteria().length){
      <section class="solution-essentials" aria-label="Ideas esenciales para autoevaluarte">
        <h3>Ideas esenciales de tu respuesta</h3>
        <ul>@for(point of criteria();track $index){<li><app-solution-text [text]="point"/></li>}</ul>
        <p class="solution-assessment">Completa: incluye estas ideas sin errores de concepto. Parcial: parte es correcta y faltan ideas o justificación. Los ejemplos adicionales amplían la explicación; son necesarios cuando el enunciado los pide.</p>
      </section>
    }
    @if(question()?.expectedOutput!==undefined){
      <section class="solution-output"><h3>Salida esperada</h3><pre tabindex="0" aria-label="Salida literal esperada">{{question()!.expectedOutput}}</pre>
        @if(preview();as document){<div class="solution-preview"><h4>Así se ve en el navegador</h4><iframe title="Vista del HTML esperado" sandbox="" referrerpolicy="no-referrer" [srcdoc]="document"></iframe></div>}
      </section>
    }
    @if(question()?.expectedError;as error){<section class="solution-output"><h3>Error esperado</h3><pre tabindex="0">{{error}}</pre></section>}
    @if(question()?.comparison;as comparison){
      <section class="solution-comparison"><h3>Comparación</h3><div class="solution-table" tabindex="0" role="region" aria-label="Tabla comparativa">
        <table><thead><tr>@for(header of comparison.headers;track $index){<th scope="col">{{header}}</th>}</tr></thead>
        <tbody>@for(row of comparison.rows;track $index){<tr>@for(cell of row;track $index){@if($first){<th scope="row"><app-solution-text [text]="cell"/></th>}@else{<td><app-solution-text [text]="cell"/></td>}}</tr>}</tbody></table>
      </div></section>
    }
    <section class="solution-reasoning"><h3>Explicación</h3>
      @for(block of blocks();track $index){
        @if(block.code!==undefined){<app-code-snippet [code]="block.code" [language]="block.language||'PHP'" label="Ejemplo de solución" hint=""/>}
        @else{<div class="solution-block">
          @if(block.heading){<h4 class="solution-heading"><app-solution-text [text]="block.heading"/></h4>}
          @if(block.list){<ul>@for(line of block.lines;track $index){<li>@if(line.label){<strong><app-solution-text [text]="line.label"/></strong> }<app-solution-text [text]="line.text"/></li>}</ul>}
          @else{@for(line of block.lines;track $index){<p>@if(line.label){<strong><app-solution-text [text]="line.label"/></strong> }<app-solution-text [text]="line.text"/></p>}}
        </div>}
      }
    </section>
    @if(optionFeedback().length){
      <section class="solution-options"><h3>Por qué cada opción</h3>
        @for(feedback of optionFeedback();track $index){<div class="solution-option" [class.solution-option-correct]="question()!.correct.includes($index)">
          <span class="solution-option-state">{{'ABCDEFGH'[$index]||$index+1}} · {{question()!.correct.includes($index)?'Correcta':'Se descarta'}}</span>
          <p class="solution-option-title">{{question()!.options[$index]}}</p><p><app-solution-text [text]="feedback"/></p>
        </div>}
      </section>
    }
    @if(glossary().length){
      <section class="solution-glossary"><h3>Siglas y términos</h3><dl>
        @for(entry of glossary().slice(0,4);track entry.term){<div><dt>{{entry.term}} <span>· {{entry.name}}</span></dt><dd>{{entry.meaning}}</dd></div>}
      </dl>
      @if(glossary().length>4){<details><summary>Más términos de esta explicación ({{glossary().length-4}})</summary><dl>@for(entry of glossary().slice(4);track entry.term){<div><dt>{{entry.term}} <span>· {{entry.name}}</span></dt><dd>{{entry.meaning}}</dd></div>}</dl></details>}
      </section>
    }
  `,
  styles:[`
    :host{display:block;min-width:0;margin:14px 0 18px;color:var(--text);font-size:15px;line-height:1.65;overflow-wrap:anywhere}
    section+section{margin-top:22px}h3{margin:0 0 11px;font-size:13px;font-weight:750;color:var(--blue)}h4{margin:0 0 7px;font-size:14px;font-weight:700}p{margin:0;font:inherit}p+p{margin-top:7px}ul{margin:0;padding-inline-start:1.2em;list-style:disc}li+li{margin-top:8px}strong{font-weight:750}
    .solution-essentials{padding:15px 16px;border:1px solid var(--line);border-left:3px solid var(--blue);border-radius:10px;background:var(--surface-2)}.solution-assessment{margin-top:13px;font-size:12px;color:var(--muted);line-height:1.6}
    .solution-block+.solution-block{margin-top:14px}.solution-block p{white-space:pre-wrap}.solution-heading{color:var(--text)}
    .solution-output pre{margin:0;padding:14px;border:1px solid var(--line);border-radius:10px;background:var(--surface-2);color:var(--text);font:13px/1.7 'JetBrains Mono',monospace;white-space:pre;overflow:auto;tab-size:4;max-width:100%}.solution-preview{margin-top:12px}.solution-preview h4{font-size:12px;color:var(--muted)}iframe{display:block;width:100%;height:175px;border:1px solid var(--line);border-radius:10px;background:#fff}
    .solution-table{max-width:100%;overflow-x:auto;border:1px solid var(--line);border-radius:10px}table{width:100%;border-collapse:collapse;text-align:left;font-size:13px;line-height:1.6}th,td{padding:11px 12px;border-bottom:1px solid var(--line);vertical-align:top;min-width:100px}thead th{background:var(--surface-2);font-weight:700}tbody th{font-weight:650}tr:last-child>*{border-bottom:0}
    .solution-option{padding:13px 0;border-bottom:1px solid var(--line)}.solution-option:last-child{border:0}.solution-option-state{display:block;margin-bottom:5px;font-size:11px;font-weight:750;color:var(--muted)}.solution-option-correct .solution-option-state{color:var(--blue)}.solution-option-title{font-size:13px;font-weight:650;margin-bottom:5px}.solution-option>p:last-child{font-size:14px}
    dl{margin:0}dl>div+div{margin-top:13px}dt{font-size:13px;font-weight:750}dt span{font-weight:500}dd{margin:3px 0 0;color:var(--muted);font-size:13px;line-height:1.6}summary{min-height:44px;align-content:center;font-size:13px;font-weight:650;cursor:pointer}details{margin-top:7px}
    pre:focus-visible,.solution-table:focus-visible,summary:focus-visible{outline:2px solid var(--blue);outline-offset:3px}
    @media(max-width:370px){:host{font-size:14px}.solution-essentials{padding:13px 12px}th,td{padding:9px;min-width:94px}}
  `]
})
export class DwcsSolutionComponent {
  private readonly sanitizer=inject(DomSanitizer);
  readonly solution=input.required<string>();
  readonly question=input<Question|null>(null);
  readonly blocks=computed(()=>solutionBlocks(this.solution()));
  readonly criteria=computed(()=>answerCriteria(this.question()?.check??''));
  readonly optionFeedback=computed(()=>this.question()?.optionFeedback??[]);
  readonly glossary=computed(()=>{const question=this.question();return question?questionGlossary(question):[];});
  readonly preview=computed(()=>{
    const output=this.question()?.expectedOutput;
    if(!output||!hasHtmlOutput(output))return null;
    const body=this.sanitizer.sanitize(SecurityContext.HTML,output)??'';
    return this.sanitizer.bypassSecurityTrustHtml(previewDocument(body));
  });
}
