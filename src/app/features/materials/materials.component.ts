import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeaderComponent } from '../../shared/header.component';
import { IconComponent } from '../../shared/icon.component';
import { SUBJECTS } from '../../core/subjects';
@Component({selector:'app-materials',standalone:true,imports:[HeaderComponent,IconComponent],changeDetection:ChangeDetectionStrategy.OnPush,template:`
<app-header title="Apuntes y materiales" back="/inicio"/>
<main class="page with-header topics-page academic-materials">
 <div class="intro-copy"><span class="eyebrow">ESTUDIO · MATERIAL DE CLASE</span><h2>Apuntes por asignatura</h2><p>PDF originales de cada unidad. Las referencias de las soluciones llevan a la página correspondiente.</p></div>
 @for(subject of subjects;track subject.id){
  <section class="academic-material-section">
   <h3>{{subject.name}}</h3>
   @if(subject.id==='dwcs'){
    @for(theme of subject.themes;track theme.id){<a class="academic-material-row" [href]="'/apuntes/dwcs-ud'+theme.id+'.pdf'" target="_blank" rel="noopener"><div><strong>UD{{theme.id}} · {{theme.name}}</strong><small>PDF original proporcionado · teoría</small></div><app-icon name="download" [size]="20"/></a>}
   }@else{@for(theme of subject.themes;track theme.id){<a class="academic-material-row" [href]="'/apuntes/despregamento-ud'+theme.id+'.pdf'" target="_blank" rel="noopener"><div><strong>UD{{theme.id}} · {{theme.name}}</strong><small>PDF original proporcionado</small></div><app-icon name="download" [size]="20"/></a>}}
  </section>
 }
 <p class="small-muted">Los documentos son los PDF proporcionados por el alumno, conservados sin cambios.</p>
</main>`})
export class MaterialsComponent {readonly subjects=SUBJECTS;}
