import { DESPREGAMENTO_QUESTIONS } from '../data/despregamento.questions';
import { DWCS_QUESTIONS } from '../data/dwcs.questions';

export type QuestionKind = 'single' | 'multi' | 'short' | 'develop' | 'code' | 'match' | 'order';
export type Level = 'medio' | 'alto';
export type Source = 'audio' | 'temario';
export interface PhpTestCase { label: string; functionName: string; args: unknown[]; expected: unknown; mode?: 'return' | 'output'; }
export interface Question {
  id: string;
  subjectId: string;
  unit: number;
  kind: QuestionKind;
  level: Level;
  origin: Source;
  prompt: string;
  solution: string;
  options: string[];
  correct: number[];
  code: string;
  check: string;
  optionFeedback?: string[];
  comparison?: { headers: string[]; rows: string[][] };
  revision?: number;
  previousVersion?: { revision: number; prompt: string; solution: string; options: string[]; correct: number[] };
  image?: string;
  activity?: string;
  codeTask?: 'write' | 'interpret';
  scenario?: string;
  exampleInput?: string;
  exampleOutput?: string;
  expectedOutput?: string;
  expectedError?: string;
  imageCaption?: string;
  section?: string;
  reference?: string;
  referenceUrl?: string;
  sourcePage?: number;
  format?: 'true-false' | 'fill' | 'fix-code';
  phpTests?: PhpTestCase[];
  runnerMode?: 'console' | 'tests' | 'manual';
  consoleInput?: string;
  explanation?: string;
  hints?: string[];
  starterFiles?: Record<string,string>;
  pairs?: {left:string;right:string}[];
  sequence?: string[];
  conceptGroup?: string;
}

export const QUESTIONS: Question[] = [...DESPREGAMENTO_QUESTIONS, ...DWCS_QUESTIONS];

/** Saved attempts keep the statement and choices that were actually answered. */
export function questionAtRevision(question: Question, revision = 1): Question {
  const previous = question.previousVersion;
  return previous && revision < (question.revision ?? 1)
    ? { ...question, ...previous, previousVersion: undefined, optionFeedback: undefined, comparison: undefined, check: '' }
    : question;
}
export const TYPE_NAMES: Record<QuestionKind,string> = {
  single: 'Test · una respuesta', multi: 'Test · varias respuestas',
  short: 'Respuesta breve', develop: 'Desarrollo', code: 'Código e interpretación', match: 'Relacionar conceptos', order: 'Ordenar pasos'
};
