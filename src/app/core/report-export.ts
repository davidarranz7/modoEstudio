import type { Question } from './questions';
import type { QuestionReport, ReportReason } from './study.service';
import { findSubject } from './subjects';
const labels:Record<ReportReason,string>={enunciado:'Enunciado ambiguo',contexto:'Falta contexto',respuesta:'Solución incorrecta','respuesta-incompleta':'Respuesta incompleta',referencia:'Referencia académica incorrecta',codigo:'Código no corresponde','salida-falta':'Falta salida del código','salida-incorrecta':'Salida de código incorrecta',imagen:'Imagen equivocada',opciones:'Opciones de test incorrectas',pista:'Pista revela la respuesta',duplicada:'Pregunta repetida','fuera-temario':'Fuera del temario',dificultad:'Dificultad inadecuada',redaccion:'Redacción deficiente',otro:'Otro'};
export function reportReasonText(report?:QuestionReport):string {
 if(!report)return '';
 const reasons=report.reasons.filter(r=>r!=='otro').map(r=>labels[r]??r).join('; ');
 return [reasons,report.comment].filter(Boolean).join('\n')|| (report.reasons.length?'Otro':'');
}
export function reportedQuestions(questions:Question[],reports:Record<string,QuestionReport>):Question[]{return questions.filter(q=>reports[q.id]?.reasons?.length||reports[q.id]?.comment);}
export function exportReportText(questions:Question[],reports:Record<string,QuestionReport>):string {
 return questions.map((q,i)=>[`# ${i+1} · ${q.id}`,`Asignatura: ${findSubject(q.subjectId)?.name??q.subjectId}`,`Unidad: UD${q.unit}`,`Motivo: ${reportReasonText(reports[q.id])}`,`Pregunta: ${q.prompt}`,`Contenido completo (JSON):\n${JSON.stringify(q,null,2)}`].join('\n')).join('\n\n--------------------\n\n');
}
