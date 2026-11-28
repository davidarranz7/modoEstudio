import type { Question } from './questions';

export type ExamFocus = 'written' | 'practical' | 'support';
export interface QuestionMetadata {
  unit: number;
  section: string;
  topics: string[];
  priority: 'high' | 'normal';
  teacherHighlighted: boolean;
  modality: 'theory' | 'practice';
  difficulty: 'medio' | 'alto';
  classificationSource: string;
  examFocus: ExamFocus;
}

/** Didactic frequency, not the teacher's grading weights. */
export const DWCS_PRIORITY_SHARE = 75;
export const DWCS_EXAM_GUIDANCE = {
  date: '2026-12-02', start: '15:00', latestEnd: '18:30',
  units: [
    { unit: 1, written: 90, practical: 0, coursework: 10, notesAllowed: false },
    { unit: 2, written: 0, practical: 80, coursework: 20, notesAllowed: true },
    { unit: 3, written: 25, practical: 50, coursework: 25, notesAllowed: true }
  ],
  source: 'Indicaciones de la profesora facilitadas por el alumno para la primera evaluación.'
} as const;

// Concept groups, not keyword matches in the question text: e.g. a question about
// legal consent is not automatically an exam priority just because it mentions cookies.
const writtenU1: Record<string, readonly string[]> = {
  'Web estática y dinámica': ['static-dynamic','dynamic-benefits','dynamic-db'],
  'Ejecución en cliente y servidor': ['thick','client','execution-location'],
  'Servidores web y de aplicaciones': ['server-role','server-examples','app-examples','tomcat','apache-vs'],
  'Lenguajes, tecnologías y plataformas servidor': ['server-languages','amp','platforms','jakarta','asp','cgi','java-web','jsp','mvc']
};
const writtenU3: Record<string, readonly string[]> = {
  'HTTP sin estado y mantenimiento del estado': ['stateless','http-flow','state-comparison'],
  'Cookies: definición y ciclo de vida': ['cookie-definition','cookie-cycle','headers-cookie','cookie-next'],
  'Sesiones: definición y funcionamiento': ['session-definition','sid-cycle','session-start','session-auth','session-storage'],
  'Mecanismos de autenticación': ['auth-mechanisms','mfa','oauth-oidc']
};
const practicalU3: Record<string, readonly string[]> = {
  'Creación y eliminación de cookies': ['cookie-arguments','cookie-expiry','cookie-path','cookie-domain','cookie-flags','samesite','cookie-options','cookie-delete','headers-sent'],
  'Añadir y eliminar variables de sesión': ['session-counter','session-unset','session-delete','logout','logout-incomplete'],
  'Autenticación con JSON y hash de contraseña': ['hash-salt','hash-verify','hash-compare','hash-image','credentials','auth-files','auth-separation','flash','json','login-validation','login-null','login-session'],
  'Redirecciones y autorización por roles': ['redirect','redirect-image','private','rbac','role-check']
};
function topicFor(group: string, mapping: Record<string, readonly string[]>): string | undefined {
  return Object.keys(mapping).find(topic => mapping[topic].includes(group));
}
export function questionMetadata(question: Question): QuestionMetadata {
  const section = question.section ?? 'Sin apartado';
  const group = (question.conceptGroup ?? '').replace(/^DWCS-U[123]-/, '');
  let examFocus: ExamFocus = 'support';
  let topic: string | undefined;
  if (question.subjectId === 'dwcs') {
    if (question.unit === 1) {
      topic = topicFor(group, writtenU1);
      if (topic) examFocus = 'written';
    } else if (question.unit === 2) {
      const part = Number(/^1\.(\d+)\./.exec(section)?.[1] ?? 0);
      if (part >= 11 && part <= 15) topic = 'Arrays de una y dos dimensiones';
      else if (part >= 16 && part <= 19) topic = 'Formularios GET y POST';
      else if (part === 22) topic = 'Funciones de usuario';
      else if (part === 23) topic = 'PHPDoc';
      else if (part === 24) topic = 'Include y require';
      else if (part === 25) topic = 'Ámbito de variables';
      else if ((part >= 1 && part <= 10 && part !== 7) || (section === '1. PHP' && group !== 'phpinfo')) topic = 'Sintaxis básica de PHP';
      if (topic) examFocus = 'practical';
    } else if (question.unit === 3) {
      topic = topicFor(group, writtenU3);
      if (topic) examFocus = 'written';
      else {
        topic = topicFor(group, practicalU3);
        if (topic) examFocus = 'practical';
      }
    }
  }
  const high = examFocus !== 'support';
  return {
    unit: question.unit, section, topics: [topic ?? section], priority: high ? 'high' : 'normal',
    teacherHighlighted: high, examFocus,
    modality: question.codeTask === 'write' || (question.kind === 'develop' && !!question.activity) ? 'practice' : 'theory',
    difficulty: question.level,
    classificationSource: question.subjectId === 'dwcs'
      ? 'Clasificación didáctica de los conocimientos de la guía de evaluación. written: prueba escrita; practical: fundamentos para la prueba práctica, no ejercicio ejecutable; support: resto del temario.'
      : 'Sin clasificación de prioridad académica para esta asignatura.'
  };
}
