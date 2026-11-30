import {questionCodeLanguage} from '../../core/solution-format';
import { PreviousAnswersComponent } from '../../shared/previous-answers.component';
import { CodeSnippetComponent } from '../../shared/code-snippet.component';
import { DwcsSolutionComponent } from '../../shared/dwcs-solution.component';
import { ImageViewerComponent } from '../../shared/image-viewer.component';
import { QuestionSourceComponent } from '../../shared/question-source.component';
import { ChangeDetectionStrategy,Component,computed,inject,signal } from '@angular/core';
import { Router } from '@angular/router';
import { StudyService,Grade,examScore } from '../../core/study.service';
import { LauncherService } from '../../core/launcher.service';
import { Question, TYPE_NAMES } from '../../core/questions';
import { themeName, findSubject } from '../../core/subjects';
import { IconComponent } from '../../shared/icon.component';
import { HeaderComponent } from '../../shared/header.component';
import { QuestionReportComponent } from '../../shared/question-report.component';
@Component({selector:'app-exam',standalone:true,imports: [CodeSnippetComponent,PreviousAnswersComponent,DwcsSolutionComponent,ImageViewerComponent,QuestionSourceComponent,IconComponent,HeaderComponent,QuestionReportComponent],changeDetection:ChangeDetectionStrategy.OnPush,templateUrl:'./theory-study.component.html'})
export class TheoryStudyComponent {
  readonly codeLanguage=questionCodeLanguage;
  readonly router=inject(Router);readonly study=inject(StudyService);readonly launcher=inject(LauncherService);
  readonly paused=signal(false);readonly imageOpen=signal(false);
  readonly typeNames=TYPE_NAMES;readonly themeName=themeName;readonly findSubject=findSubject;
  readonly position=computed(()=>Math.min((this.study.session()?.pointer??0)+1,this.study.session()?.ids.length??0));
  readonly total=computed(()=>this.study.session()?.ids.length??0);
  readonly progressPct=computed(()=>Math.round(this.position()*100/Math.max(1,this.total())));
  readonly openAnswer=computed(()=>{const q=this.study.current();return q?.kind==='short'||q?.kind==='develop'||q?.kind==='code';});
  readonly matchRows=computed(()=>{const q=this.study.current();return (q?.pairs??[]).map(p=>({...p,key:`${q?.id}:${p.left}`}));});
  matchOptions(q:Question):string[]{return (q.pairs??[]).map(p=>p.right).sort((a,b)=>a.localeCompare(b,'es'));}
  allMatched(q:Question):boolean { const matched=this.study.session()?.matched;return !!q.pairs?.length && q.pairs.every(p=>q.pairs!.some(option=>option.right===matched?.[p.left])); }
  isCorrect(index:number){return this.study.current()?.correct.includes(index)??false;}
  goHome(){this.paused.set(false);void this.router.navigateByUrl('/inicio');}
  grade(g:Grade){this.study.grade(g);}
  revealAnswer(){
    if(!this.confirmFinish())return;
    this.study.reveal();
    setTimeout(() => document.querySelector('.answer')?.scrollIntoView({behavior:'instant',block:'nearest'}), 0);
  }
  previous(){this.study.previous();window.scrollTo({top:0,behavior:'instant'});}
  private confirmFinish():boolean {const s=this.study.session();return !s?.config.strict||this.position()!==this.total()||window.confirm('¿Entregar el examen y ver los resultados? Pulsa Cancelar si quieres volver atrás para revisar o cambiar alguna respuesta.');}
  next(){this.study.next();window.scrollTo({top:0,behavior:'instant'});}
  skip(){if(this.confirmFinish()){this.study.skip();window.scrollTo({top:0,behavior:'instant'});}}
  togglePause(){this.paused.update(v=>!v);}
  pendingCount():number {return (this.study.session()?.answers??[]).filter(a=>a.grade===null&&!a.skipped).length;}
  questionScore():number {const s=this.study.session(),q=this.study.current();const a=s?.answers?.find(x=>x.questionId===q?.id);return a?.score??(a?.grade==='good'?1:a?.grade==='medium'?0.5:0);}
  finalAccuracy():number {const s=this.study.session();return s?examScore(s.answers??[],s.ids.length):0;}
  viewResult():void {const id=this.study.session()?.resultId;if(id)void this.router.navigate(['/examenes',id]);else void this.router.navigateByUrl('/examenes');}
  restart(){this.study.abandon();this.goHome();this.launcher.open();}
  discardExam(): void {
    if (!window.confirm('¿Eliminar el examen en curso y sus respuestas? Esto no borrará tus resultados anteriores ni tus favoritas.')) return;
    this.study.discardActiveExam();
    this.goHome();
  }
}
