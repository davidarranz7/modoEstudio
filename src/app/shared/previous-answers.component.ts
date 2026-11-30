import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { StudyService } from '../core/study.service';
import { DwcsSolutionComponent } from './dwcs-solution.component';
import { QuestionSourceComponent } from './question-source.component';
import { QuestionReportComponent } from './question-report.component';
@Component({
  selector:'app-previous-answers', standalone:true,
  imports:[DwcsSolutionComponent,QuestionSourceComponent,QuestionReportComponent],
  changeDetection:ChangeDetectionStrategy.OnPush,
  template:`
    @if(entries().length){
      <details class="previous-list">
        <summary>Revisar preguntas anteriores ({{entries().length}})</summary>
        @for(entry of entries();track entry.question.id){
          <details class="previous-item">
            <summary>{{entry.index+1}}. {{entry.question.prompt}}</summary>
            @if(entry.question.image){<img [src]="'/temario/'+entry.question.image" [alt]="entry.question.imageCaption||'Imagen del temario'" loading="lazy"/>}
            @if(entry.question.code){<pre>{{entry.question.code}}</pre>}
            @if(entry.question.kind==='match'){
              @for(pair of entry.question.pairs;track pair.left){
                <p><strong>{{pair.left}}</strong><br>Tu respuesta: {{entry.answer.matched?.[pair.left]||'Sin elegir'}}<br>Correcta: {{pair.right}}</p>
              }
            }@else if(entry.question.kind==='single'||entry.question.kind==='multi'){
              <p><strong>Tu respuesta:</strong> {{selectedText(entry.answer.selected,entry.question.options)}}</p>
              <p><strong>Respuesta correcta:</strong> {{selectedText(entry.question.correct,entry.question.options)}}</p>
            }@else if(entry.question.kind==='order'){
              <p><strong>Tu orden:</strong> {{entry.answer.ordered?.join(' → ')||'Sin registrar'}}</p>
              <p><strong>Orden correcto:</strong> {{entry.question.sequence?.join(' → ')}}</p>
            }@else{
              <p><strong>Tu respuesta:</strong></p><pre>{{entry.answer.draft||'Sin responder'}}</pre>
            }
            @if(entry.question.expectedOutput!==undefined){<p><strong>Salida esperada:</strong></p><pre>{{entry.question.expectedOutput}}</pre>}
            <app-dwcs-solution [solution]="entry.question.solution"/>
            <app-question-source [question]="entry.question"/>
            <app-question-report [questionId]="entry.question.id"/>
          </details>
        }
      </details>
    }
  `,
  styles:[`:host{display:block}.previous-list{margin:0 0 12px;border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--surface-2);color:var(--text);font-size:13px}.previous-list summary{cursor:pointer;font-weight:600;line-height:1.5}.previous-item{border-top:1px solid var(--line);margin-top:10px;padding:10px 0 2px}.previous-item img{max-width:100%;height:auto}.previous-item pre{white-space:pre-wrap;overflow-wrap:anywhere}.previous-item p{line-height:1.6;overflow-wrap:anywhere}`]
})
export class PreviousAnswersComponent {
  readonly study=inject(StudyService);
  readonly entries=computed(()=>{
    const s=this.study.session();if(!s||s.config.strict||s.pointer===0)return [];
    const prior=s.ids.slice(0,s.pointer),questions=new Map(this.study.questions().map(q=>[q.id,q]));
    return prior.flatMap((id,index)=>{const question=questions.get(id),answer=s.answers?.find(a=>a.questionId===id);return question&&answer?[{question,answer,index}]:[];}).reverse();
  });
  selectedText(indices:number[],options:string[]):string{return indices.map(i=>options[i]).filter(Boolean).join(' · ')||'Sin responder';}
}
