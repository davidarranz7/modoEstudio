import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

type SolutionLine = { label: string; text: string };
type SolutionBlock = { heading: string; list: boolean; lines: SolutionLine[] };

// Plain text only: no HTML or Markdown interpretation of PHP, HTML or user data.
export function solutionBlocks(text: string): SolutionBlock[] {
  const line = (value: string): SolutionLine => {
    const match = /^([^:\n]{1,55}):\s+(.+)$/.exec(value);
    return match && !/^[0-9]|[<>;=]/.test(match[1]) ? { label: match[1] + ':', text: match[2] } : { label: '', text: value };
  };
  return text.trim().split(/\n\s*\n/).filter(Boolean).map(paragraph => {
    const lines = paragraph.split('\n').map(v => v.trim()).filter(Boolean);
    const listStart = lines.findIndex(v => v.startsWith('• '));
    const list = listStart === 0 || listStart === 1 && lines.slice(1).every(v => v.startsWith('• '));
    const heading = list && listStart === 1 ? lines.shift()! : '';
    return { heading, list, lines: lines.map(v => line(list ? v.replace(/^•\s+/, '') : v)) };
  });
}

@Component({
  selector: 'app-dwcs-solution',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (block of blocks(); track $index) {
      <div class="solution-block">
        @if (block.heading) { <strong class="solution-heading">{{block.heading}}</strong> }
        @if (block.list) {
          <ul>@for (line of block.lines; track $index) { <li>@if (line.label) { <strong>{{line.label}}</strong> } {{line.text}}</li> }</ul>
        } @else {
          @for (line of block.lines; track $index) { <p>@if (line.label) { <strong>{{line.label}}</strong> } {{line.text}}</p> }
        }
      </div>
    }
  `,
  styles: [`
    :host { display: block; margin: 12px 0 16px; font-size: 15px; line-height: 1.6; overflow-wrap: anywhere; }
    .solution-block + .solution-block { margin-top: 14px; }
    .solution-block p { margin: 0; font: inherit; white-space: pre-wrap; }
    .solution-block p + p { margin-top: 5px; }
    .solution-heading { display: block; margin-bottom: 5px; }
    .solution-block ul { margin: 0; padding-inline-start: 1.25em; list-style: disc; }
    .solution-block li { padding-inline-start: 2px; white-space: pre-wrap; }
    .solution-block li + li { margin-top: 5px; }
    .solution-block strong { font-weight: 700; }
  `]
})
export class DwcsSolutionComponent {
  readonly solution = input.required<string>();
  readonly blocks = computed(() => solutionBlocks(this.solution()));
}
