import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {CategoryDocumentView} from './components/category-document';
import {
  ALL_DOCUMENTS,
  CategoryFilter,
  DASHBOARD_OSN_URL,
  filterDocuments,
  OFFICIAL_ASSETS,
  SUBJECT_FILTERS,
  SubjectFilter,
} from './data/olympiad-utils';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [ReactiveFormsModule, MatIconModule, CategoryDocumentView],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly assets = OFFICIAL_ASSETS;
  readonly dashboardOsnUrl = DASHBOARD_OSN_URL;
  readonly allDocuments = ALL_DOCUMENTS;
  readonly subjectFilters = SUBJECT_FILTERS;

  readonly categoryOptions: readonly {
    id: CategoryFilter;
    label: string;
    detail: string;
  }[] = [
    {id: 'ALL', label: 'Semua Kategori', detail: 'A, B & C (Lengkap)'},
    {id: 'A', label: 'Kategori A', detail: 'SD / MI Kelas 1–3'},
    {id: 'B', label: 'Kategori B', detail: 'SD / MI Kelas 4–6'},
    {id: 'C', label: 'Kategori C', detail: 'SMP / MTs Kelas 7–9'},
  ];

  readonly activeCategory = signal<CategoryFilter>('ALL');
  readonly activeSubject = signal<SubjectFilter>('all');
  readonly showAnswers = signal<boolean>(true);

  readonly searchControl = new FormControl<string>('', {nonNullable: true});
  readonly searchQuery = toSignal(this.searchControl.valueChanges, {
    initialValue: '',
  });

  readonly filteredResults = computed(() =>
    filterDocuments(
      this.activeCategory(),
      this.activeSubject(),
      this.searchQuery(),
    ),
  );

  readonly activePdfUrl = computed(() => {
    const cat = this.activeCategory();
    if (cat === 'ALL') {
      return this.allDocuments[0].pdfUrl;
    }
    const found = this.allDocuments.find((d) => d.id === cat);
    return found ? found.pdfUrl : this.allDocuments[0].pdfUrl;
  });

  readonly activePdfLabel = computed(() => {
    const cat = this.activeCategory();
    return cat === 'ALL' ? 'Unduh PDF' : `Unduh PDF ${cat}`;
  });

  readonly totalVisibleQuestions = computed(() =>
    this.filteredResults().reduce(
      (sum, res) =>
        sum +
        res.subjects.reduce((subSum, s) => subSum + s.questions.length, 0),
      0,
    ),
  );

  readonly totalVisibleDomains = computed(() =>
    this.filteredResults().reduce(
      (sum, res) =>
        sum +
        res.subjects.reduce((subSum, s) => subSum + s.syllabusRows.length, 0),
      0,
    ),
  );

  readonly activeMatrixAnchor = computed(() => {
    const cat = this.activeCategory();
    if (cat === 'B') return '#matriks-B';
    if (cat === 'C') return '#matriks-C';
    return '#matriks-A';
  });

  selectCategory(cat: CategoryFilter): void {
    this.activeCategory.set(cat);
  }

  selectSubject(subject: SubjectFilter): void {
    this.activeSubject.set(subject);
  }

  ensureMatrixVisible(): void {
    if (this.activeSubject() !== 'all') {
      this.activeSubject.set('all');
    }
    if (this.searchControl.value.trim()) {
      this.searchControl.setValue('');
    }
  }

  toggleShowAnswers(): void {
    this.showAnswers.update((v) => !v);
  }

  clearFilters(): void {
    this.activeCategory.set('ALL');
    this.activeSubject.set('all');
    this.searchControl.setValue('');
  }
}
