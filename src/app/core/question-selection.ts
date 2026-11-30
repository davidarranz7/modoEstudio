import type { Question } from './questions';
import { DWCS_PRIORITY_SHARE, questionMetadata } from './exam-priority';

export interface SelectionRecord {
  seen: number; good: number; bad: number; medium: number;
  lastGrade: 'good' | 'medium' | 'bad' | null;
  starred: boolean; lastDate: string;
}
export interface SelectionOptions {
  preparation?: 'general' | 'exam';
  priorityShare?: number;
  now?: number;
  random?: () => number;
}
export function shuffleQuestions<T>(items: readonly T[], random = Math.random): T[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const other = Math.min(index, Math.max(0, Math.floor(random() * (index + 1))));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
}

/** Real sampling without replacement. Quotas fall back to the available pool, retaining secondary content. */
export function selectQuestions(pool: readonly Question[], count: number, records: Readonly<Record<string, SelectionRecord>> = {}, options: SelectionOptions = {}): Question[] {
  const unique = [...new Map(pool.map(question => [question.id, question])).values()];
  const limit = count > 0 ? Math.min(Math.floor(count), unique.length) : unique.length;
  const random = options.random ?? Math.random;
  if (options.preparation !== 'exam' || !unique.every(question => question.subjectId === 'dwcs')) {
    const remaining=[...unique],selected:Question[]=[],groups=new Set<string>(),sections=new Map<string,number>(),units=new Map<string,number>();
    const now=options.now??Date.now();
    while(selected.length<limit){
      const distinct=remaining.filter(q=>!groups.has(q.conceptGroup??q.id)),candidates=distinct.length?distinct:remaining;
      const weights=candidates.map(q=>{
        const record=records[q.id],rawDays=record?.lastDate?(now-Date.parse(record.lastDate))/86400000:30,days=Number.isFinite(rawDays)?Math.max(0,rawDays):30;
        let need=!record?.seen?2.5:1+Math.min(days,60)/60;
        if(record?.lastGrade==='bad')need+=4;
        if(record?.lastGrade==='medium')need+=2;
        if(record?.starred)need+=1.5;
        if(record?.lastGrade==='good')need/=1+Math.min(record.good??0,8)*.2;
        return need/((1+(sections.get(q.subjectId+':'+q.unit+':'+q.section)??0)*2)*(1+(units.get(q.subjectId+':'+q.unit)??0)*.5));
      });
      let point=Math.max(0,Math.min(.999999999,random()))*weights.reduce((a,b)=>a+b,0),choice=candidates[candidates.length-1];
      for(let i=0;i<candidates.length;i++){point-=weights[i];if(point<0){choice=candidates[i];break;}}
      selected.push(choice);remaining.splice(remaining.indexOf(choice),1);groups.add(choice.conceptGroup??choice.id);
      const section=choice.subjectId+':'+choice.unit+':'+choice.section,unit=choice.subjectId+':'+choice.unit;
      sections.set(section,(sections.get(section)??0)+1);units.set(unit,(units.get(unit)??0)+1);
    }
    return selected;
  }
  const metadata = new Map(unique.map(q => [q.id, questionMetadata(q)]));
  const group = (q: Question) => q.conceptGroup ?? q.id;
  const isHigh = (q: Question) => metadata.get(q.id)!.teacherHighlighted;
  const high = unique.filter(isHigh);
  const normal = unique.filter(q => !isHigh(q));
  const share = Math.min(90, Math.max(10, Number.isFinite(options.priorityShare) ? options.priorityShare! : DWCS_PRIORITY_SHARE)) / 100;
  let highCount = limit === 1 ? Number(random() < share) : Math.round(limit * share);
  if (limit >= 2 && high.length && normal.length) highCount = Math.max(1, Math.min(limit - 1, highCount));
  highCount = Math.min(high.length, Math.max(limit - normal.length, highCount));
  const selected: Question[] = [];
  const usedIds = new Set<string>();
  const usedGroups = new Set<string>();
  const coverage = new Map<string, number>();
  const unitCoverage = new Map<number, number>();
  const sectionSizes = new Map<string, number>();
  const now = options.now ?? Date.now();
  for (const question of unique) {
    const section = `${question.unit}:${question.section ?? ''}`;
    sectionSizes.set(section, (sectionSizes.get(section) ?? 0) + 1);
  }
  function sample(candidates: readonly Question[]): void {
    const weights = candidates.map(question => {
      const record = records[question.id];
      const section = `${question.unit}:${question.section ?? ''}`;
      const days = record?.lastDate ? Math.max(0, (now - Date.parse(record.lastDate)) / 86400000) : 30;
      const age = Number.isFinite(days) ? Math.min(days, 60) / 60 : 0;
      let need = !record?.seen ? 2.5 : 1 + age;
      if (record?.lastGrade === 'bad') need += 2.5 + (days < 7 ? 1 : 0);
      if (record?.lastGrade === 'medium') need += 1.5;
      if (record?.starred) need += 2;
      if (record?.bad) need += Math.min(record.bad, 6) * 0.3;
      if (record?.lastGrade === 'good') need /= 1 + Math.min(record.good ?? 0, 8) * 0.2;
      // In UD3 the explicitly announced written topics are especially valuable in a theory bank.
      const written = question.unit === 3 && metadata.get(question.id)!.examFocus === 'written' ? 2 : 1;
      return need * written / ((1 + (coverage.get(section) ?? 0) * 3) * Math.sqrt(sectionSizes.get(section) ?? 1) * (1 + (unitCoverage.get(question.unit) ?? 0) * 0.5));
    });
    let point = Math.max(0, Math.min(0.999999999, random())) * weights.reduce((sum, weight) => sum + weight, 0);
    let chosen = candidates[candidates.length - 1];
    for (let i = 0; i < candidates.length; i++) { point -= weights[i]; if (point < 0) { chosen = candidates[i]; break; } }
    selected.push(chosen); usedIds.add(chosen.id); usedGroups.add(group(chosen));
    const section = `${chosen.unit}:${chosen.section ?? ''}`;
    coverage.set(section, (coverage.get(section) ?? 0) + 1);
    unitCoverage.set(chosen.unit, (unitCoverage.get(chosen.unit) ?? 0) + 1);
  }
  // A theory-only UD3 session favors written exam content over practical foundations.
  // Two thirds of the priority quota is a study choice, never an official grade weight.
  const ud3Only = unique.every(q => q.unit === 3);
  const isWritten = (q: Question) => metadata.get(q.id)!.examFocus === 'written';
  const writtenAvailable = high.filter(isWritten).length;
  const writtenTarget = Math.min(writtenAvailable, Math.max(highCount - (high.length - writtenAvailable), Math.round(highCount * 2 / 3)));
  let pickedHigh = 0, pickedWritten = 0;
  for (let i = 0; i < limit; i++) {
    const remaining = unique.filter(q => !usedIds.has(q.id));
    const distinct = remaining.filter(q => !usedGroups.has(group(q)));
    const candidates = distinct.length ? distinct : remaining;
    // Preserve the priority target whenever it is compatible with concept diversity.
    // If a category runs out, use the other category instead of repeating a concept.
    const desiredHigh = pickedHigh < highCount && (i - pickedHigh >= limit - highCount || random() < (highCount - pickedHigh) / (limit - i));
    const preferred = candidates.filter(q => isHigh(q) === desiredHigh);
    let eligible = preferred.length ? preferred : candidates;
    if (ud3Only && eligible.every(isHigh)) {
      const slots = Math.max(1, highCount - pickedHigh);
      const needed = Math.max(0, writtenTarget - pickedWritten);
      const wantWritten = needed >= slots || (needed > 0 && random() < needed / slots);
      const focus = eligible.filter(q => isWritten(q) === wantWritten);
      if (focus.length) eligible = focus;
    }
    sample(eligible);
    const chosen = selected[selected.length - 1];
    if (isHigh(chosen)) pickedHigh++;
    if (isWritten(chosen)) pickedWritten++;
  }
  return shuffleQuestions(selected, random);
}
