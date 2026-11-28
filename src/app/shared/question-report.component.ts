import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, input, signal, viewChild } from '@angular/core';
import { StudyService } from '../core/study.service';
import { reportReasonText } from '../core/report-export';

@Component({
 selector:'app-question-report',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
 template:`<div class="question-report">
   <div class="feedback-line"><button type="button" class="question-report-trigger" [class.has-report]="hasReport()" (click)="openEditor()">{{hasReport()?'⚑ Problema reportado · editar':'⚑ Reportar problema'}}</button></div>
   <dialog #reportDialog class="report-dialog" aria-label="Reportar pregunta" (click)="backdrop($event)">
    <section class="question-report-editor">
     <div class="report-dialog-title"><h2>Reportar pregunta</h2><button type="button" class="icon-button" aria-label="Cerrar" (click)="close()">×</button></div>
     <label>Motivo<textarea rows="4" maxlength="2000" [value]="comment()" (input)="comment.set($any($event.target).value)" placeholder="Explica qué debería corregirse…"></textarea></label>
     <div class="question-report-actions"><button type="button" class="question-report-save" [disabled]="!comment().trim()" (click)="save()">Guardar reporte</button><button type="button" (click)="close()">Cancelar</button>@if(hasReport()){<button type="button" class="question-report-remove" (click)="remove()">Quitar reporte</button>}</div>
    </section>
   </dialog>
 </div>`
})
export class QuestionReportComponent {
 readonly questionId=input.required<string>();
 private readonly dialog=viewChild<ElementRef<HTMLDialogElement>>('reportDialog');
 readonly study=inject(StudyService);
 readonly comment=signal('');
 readonly existing=computed(()=>this.study.reports()[this.questionId()]);
 readonly hasReport=computed(()=>!!(this.existing()?.reasons.length||this.existing()?.comment));
 private editingId='';
 constructor(){effect(()=>{this.questionId();const dialog=this.dialog()?.nativeElement;if(dialog?.open)dialog.close();this.editingId='';this.comment.set('');});}
 openEditor():void {this.editingId=this.questionId();this.comment.set(reportReasonText(this.existing()));this.dialog()?.nativeElement.showModal();}
 close():void {this.dialog()?.nativeElement.close();this.editingId='';}
 backdrop(event:MouseEvent):void {if(event.target===this.dialog()?.nativeElement)this.close();}
 save():void {if(this.editingId===this.questionId()&&this.comment().trim())this.study.reportQuestion(this.editingId,['otro'],this.comment());this.close();}
 remove():void {if(this.editingId===this.questionId())this.study.clearReport(this.editingId);this.close();}
}
