import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { StudyService } from '../core/study.service';
import { exportReportText, reportedQuestions, reportReasonText } from '../core/report-export';
import { findSubject } from '../core/subjects';
import { HeaderComponent } from '../shared/header.component';
import { IconComponent } from '../shared/icon.component';

@Component({standalone:true,imports:[HeaderComponent,IconComponent],changeDetection:ChangeDetectionStrategy.OnPush,template:`
 <app-header title="Preguntas reportadas" back="/inicio"/>
 <main class="page with-header report-list-page">
  @if(cards().length){
   <div class="report-list-header"><label><input type="checkbox" [checked]="allSelected()" (change)="selectAll($any($event.target).checked)"/> Seleccionar todas</label><small>{{selectedCards().length}} de {{cards().length}}</small></div>
   <button class="primary-button wide" type="button" [disabled]="!selectedCards().length" (click)="copy()">Copiar seleccionadas ({{selectedCards().length}})</button>
   <button class="outline-button wide" type="button" [disabled]="!selectedCards().length" (click)="removeSelected()">Quitar reportes seleccionados</button>
   @if(feedback()){<p class="report-feedback" role="status">{{feedback()}}</p>}
   @if(fallback()){<label class="report-copy-fallback">Copia manualmente el texto:<textarea readonly rows="6" [value]="fallback()" (focus)="$any($event.target).select()"></textarea></label>}
   @for(q of cards();track q.id){<article class="exam-review-item report-list-item"><div class="report-list-item-row"><input type="checkbox" [checked]="selected().includes(q.id)" (change)="toggle(q.id,$any($event.target).checked)" [attr.aria-label]="'Seleccionar '+q.id"/><div><small>{{subjectName(q.subjectId)}} · UD{{q.unit}}</small><strong>{{q.prompt}}</strong><p>{{reason(q.id)}}</p></div><button class="icon-button" type="button" aria-label="Quitar reporte" (click)="remove(q.id)"><app-icon name="close" [size]="18"/></button></div></article>}
  }@else{<div class="study-empty"><h2>No tienes preguntas reportadas</h2><p>Los avisos que guardes durante el estudio aparecerán aquí.</p></div>}
 </main>`})
export class ReportsComponent {
 readonly study=inject(StudyService);
 readonly cards=computed(()=>reportedQuestions(this.study.questions(),this.study.reports()));
 readonly selected=signal(this.cards().map(q=>q.id));
 readonly selectedCards=computed(()=>this.cards().filter(q=>this.selected().includes(q.id)));
 readonly allSelected=computed(()=>this.cards().length>0&&this.selectedCards().length===this.cards().length);
 readonly feedback=signal('');
 readonly fallback=signal('');
 subjectName(id:string):string{return findSubject(id)?.name??id;}
 reason(id:string):string{return reportReasonText(this.study.reports()[id]);}
 selectAll(on:boolean):void{this.selected.set(on?this.cards().map(q=>q.id):[]);this.fallback.set('');}
 toggle(id:string,on:boolean):void{this.selected.update(old=>on?[...new Set([...old,id])]:old.filter(x=>x!==id));this.fallback.set('');}
 async copy():Promise<void>{const cards=this.selectedCards();if(!cards.length)return;const text=exportReportText(cards,this.study.reports());try{await navigator.clipboard.writeText(text);this.feedback.set(`Copiadas ${cards.length} preguntas. Puedes pegarlas en ChatGPT.`);this.fallback.set('');}catch{this.fallback.set(text);this.feedback.set('No se pudo acceder al portapapeles. Selecciona y copia el texto manualmente.');}}
 remove(id:string):void{this.study.clearReport(id);this.toggle(id,false);this.feedback.set('Reporte quitado. La pregunta sigue en el banco.');}
 removeSelected():void{const ids=this.selectedCards().map(q=>q.id);if(!ids.length||!window.confirm(`¿Quitar ${ids.length} reportes? Las preguntas se conservarán.`))return;for(const id of ids)this.study.clearReport(id);this.selectAll(false);this.feedback.set('Reportes quitados.');}
}
