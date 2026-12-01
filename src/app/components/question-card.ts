import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  signal,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {SampleQuestion} from '../data/olympiad.types';
import {evaluatePracticeSelection} from '../data/olympiad-utils';
import {RichText} from './rich-text';

@Component({
  selector: 'app-question-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, RichText],
  template: `
    <article
      class="bg-white border border-slate-300 border-t-2 border-t-amber-600 rounded-lg p-4 sm:p-6 transition-colors"
    >
      <div class="flex flex-col gap-1.5">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h4 class="text-base font-bold text-[#0f294d]">
            {{ question().titlePrefix }}
          </h4>
          @if (practiceStatus() === 'correct') {
            <span class="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <mat-icon class="text-[16px]! w-4! h-4! leading-4!">check_circle</mat-icon>
              <span>Jawaban Tepat</span>
            </span>
          } @else if (practiceStatus() === 'partial') {
            <span class="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
              <mat-icon class="text-[16px]! w-4! h-4! leading-4!">info</mat-icon>
              <span>Pilih 1 jawaban lagi</span>
            </span>
          } @else if (practiceStatus() === 'incorrect') {
            <span class="inline-flex items-center gap-1 text-xs font-semibold text-rose-700">
              <mat-icon class="text-[16px]! w-4! h-4! leading-4!">cancel</mat-icon>
              <span>Belum Tepat</span>
            </span>
          }
        </div>
        <p class="text-xs sm:text-[13px] text-slate-600 leading-snug">
          {{ question().metaBracket }}
        </p>
      </div>

      <p
        class="mt-3.5 font-serif text-[15.5px] sm:text-base leading-relaxed text-slate-900"
      >
        <app-rich-text [segments]="question().prompt" />
      </p>

      <div
        class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2.5"
        role="group"
        [attr.aria-label]="'Pilihan jawaban untuk ' + question().titlePrefix"
      >
        @for (opt of question().options; track opt.letter) {
          <button
            type="button"
            (click)="toggleOption(opt.letter)"
            [attr.aria-pressed]="isSelected(opt.letter)"
            class="flex items-start gap-2.5 text-left rounded-lg border px-3.5 py-2.5 min-h-[44px] text-sm leading-relaxed transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294d] cursor-pointer"
            [class.border-[#0f294d]]="isSelected(opt.letter) && !isAnswerVisible()"
            [class.bg-slate-50]="isSelected(opt.letter) && !isAnswerVisible()"
            [class.border-emerald-600]="isAnswerVisible() && isCorrectOption(opt.letter)"
            [class.bg-emerald-50/70]="isAnswerVisible() && isCorrectOption(opt.letter)"
            [class.border-rose-400]="isAnswerVisible() && isSelected(opt.letter) && !isCorrectOption(opt.letter)"
            [class.bg-rose-50/60]="isAnswerVisible() && isSelected(opt.letter) && !isCorrectOption(opt.letter)"
            [class.border-slate-200]="!isSelected(opt.letter) && !(isAnswerVisible() && isCorrectOption(opt.letter))"
            [class.bg-white]="!isSelected(opt.letter) && !(isAnswerVisible() && isCorrectOption(opt.letter))"
            [class.hover:border-slate-300]="!isSelected(opt.letter)"
            [class.hover:bg-slate-50]="!isSelected(opt.letter)"
          >
            <span
              class="font-bold shrink-0 tabular-nums mt-0.5"
              [class.text-emerald-800]="isAnswerVisible() && isCorrectOption(opt.letter)"
              [class.text-slate-900]="!(isAnswerVisible() && isCorrectOption(opt.letter))"
            >
              {{ opt.letter }}.
            </span>
            <span class="text-slate-800">{{ opt.text }}</span>
          </button>
        }
      </div>

      <div class="mt-4 pt-3.5 border-t border-slate-200">
        @if (isAnswerVisible()) {
          <div class="bg-slate-50 border border-slate-200 rounded-lg p-3.5 sm:p-4">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <span class="text-sm font-bold text-[#0f294d]">
                {{ question().kunciPrefix }}
              </span>
              @if (!showAnswerGlobal()) {
                <button
                  type="button"
                  (click)="localReveal.set(false)"
                  class="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 py-1 px-2 rounded focus-visible:outline-2 focus-visible:outline-[#0f294d] cursor-pointer"
                >
                  <mat-icon class="text-[15px]! w-4! h-4! leading-4!">visibility_off</mat-icon>
                  <span>Sembunyikan Kunci</span>
                </button>
              }
            </div>
            <p class="text-sm text-slate-700 leading-relaxed">
              <span class="text-slate-500 mr-1" aria-hidden="true">—</span>
              <app-rich-text [segments]="question().pembahasan" />
            </p>
          </div>
        } @else {
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs text-slate-500">
              @if (question().type === 'PGK') {
                Pilih dua jawaban untuk berlatih, lalu buka kunci pembahasan.
              } @else {
                Pilih satu jawaban untuk berlatih, lalu buka kunci pembahasan.
              }
            </span>
            <button
              type="button"
              (click)="localReveal.set(true)"
              class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f294d] hover:text-[#1e3a8a] border border-slate-200 bg-slate-50 hover:bg-slate-100 rounded-lg px-3 py-2 min-h-[40px] transition-colors focus-visible:outline-2 focus-visible:outline-[#0f294d] cursor-pointer whitespace-nowrap shrink-0"
            >
              <mat-icon class="text-[16px]! w-4! h-4! leading-4!">visibility</mat-icon>
              <span>Lihat Kunci &amp; Pembahasan</span>
            </button>
          </div>
        }
      </div>
    </article>
  `,
})
export class QuestionCard {
  readonly question = input.required<SampleQuestion>();
  readonly showAnswerGlobal = input<boolean>(true);

  readonly selectedLetters = signal<('A' | 'B' | 'C' | 'D')[]>([]);
  readonly localReveal = signal<boolean>(false);

  readonly isAnswerVisible = computed(
    () => this.showAnswerGlobal() || this.localReveal(),
  );

  readonly practiceStatus = computed(() =>
    evaluatePracticeSelection(this.question(), this.selectedLetters()),
  );

  constructor() {
    effect(() => {
      if (this.showAnswerGlobal()) {
        this.localReveal.set(false);
      }
    });
  }

  isSelected(letter: 'A' | 'B' | 'C' | 'D'): boolean {
    return this.selectedLetters().includes(letter);
  }

  isCorrectOption(letter: 'A' | 'B' | 'C' | 'D'): boolean {
    return this.question().correctLetters.includes(letter);
  }

  toggleOption(letter: 'A' | 'B' | 'C' | 'D'): void {
    const q = this.question();
    const current = this.selectedLetters();

    if (q.type === 'PG') {
      this.selectedLetters.set(current.includes(letter) ? [] : [letter]);
      return;
    }

    if (current.includes(letter)) {
      this.selectedLetters.set(current.filter((l) => l !== letter));
    } else if (current.length < 2) {
      this.selectedLetters.set([...current, letter]);
    } else {
      this.selectedLetters.set([current[1], letter]);
    }
  }
}
