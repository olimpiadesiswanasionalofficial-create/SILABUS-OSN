import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {RichSegment} from '../data/olympiad.types';

@Component({
  selector: 'app-rich-text',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@for (seg of segments(); track $index) {@if (seg.sup && seg.italic) {<sup><em>{{ seg.text }}</em></sup>} @else if (seg.sup) {<sup>{{ seg.text }}</sup>} @else if (seg.sub && seg.bold) {<sub><strong>{{ seg.text }}</strong></sub>} @else if (seg.sub) {<sub>{{ seg.text }}</sub>} @else if (seg.bold && seg.italic) {<strong><em>{{ seg.text }}</em></strong>} @else if (seg.bold) {<strong class="font-semibold text-slate-950">{{ seg.text }}</strong>} @else if (seg.italic) {<em>{{ seg.text }}</em>} @else {{{ seg.text }}}}`,
})
export class RichText {
  readonly segments = input.required<readonly RichSegment[]>();
}
