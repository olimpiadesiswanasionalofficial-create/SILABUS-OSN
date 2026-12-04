import {KATEGORI_A_DATA} from './kategori-a.data';
import {KATEGORI_B_DATA} from './kategori-b.data';
import {KATEGORI_C_DATA} from './kategori-c.data';
import {
  CategoryDocument,
  CategoryId,
  RichSegment,
  SampleQuestion,
  SubjectKey,
  SubjectSection,
  SyllabusRow,
} from './olympiad.types';

export type CategoryFilter = CategoryId | 'ALL';
export type SubjectFilter = SubjectKey | 'all';

export const OFFICIAL_ASSETS = {
  logoLkp: '/assets/aistudio/LOGO_LKP_2_0fa60fd3.jpeg',
  logoOsn: '/assets/aistudio/LOGO_OSN_2_40a5bbae.jpeg',
  stempelLkp: '/assets/aistudio/STEMPEL_LKP_474ebc1b.jpeg',
  logoTutWuri: '/assets/aistudio/images_557237bb.png',
  logoRumahPendidikan: '/assets/aistudio/rumah-pendidikan_4654675c.png',
  logoAtma: '/assets/aistudio/ATMA_-_BIRU_KUNING_NO_BACKGROUND_28b88032.png',
  logoPuspresnas: '/assets/aistudio/image_eea6fe56.png',
} as const;

export const DASHBOARD_OSN_URL = 'https://ujiancbt.ai.studio/';

export const ALL_DOCUMENTS: readonly CategoryDocument[] = [
  KATEGORI_A_DATA,
  KATEGORI_B_DATA,
  KATEGORI_C_DATA,
];

export const SUBJECT_FILTERS: readonly {key: SubjectFilter; label: string}[] =
  [
    {key: 'all', label: 'Semua Mapel'},
    {key: 'matematika', label: 'Matematika'},
    {key: 'ipa', label: 'IPA'},
    {key: 'ips', label: 'IPS'},
    {key: 'bahasa-indonesia', label: 'Bahasa Indonesia'},
    {key: 'bahasa-inggris', label: 'Bahasa Inggris'},
  ];

export function segmentsToPlainText(segments: readonly RichSegment[]): string {
  return segments.map((seg) => seg.text).join('');
}

export function extractWeightPercentage(bobotText: string): number {
  const match = bobotText.match(/(\d+)\s*%/);
  return match ? Number(match[1]) : 0;
}

export function sumSubjectWeights(rows: readonly SyllabusRow[]): number {
  return rows.reduce(
    (sum, row) => sum + extractWeightPercentage(row.bobot),
    0,
  );
}

export function getDocumentsForFilter(
  categoryFilter: CategoryFilter,
): CategoryDocument[] {
  if (categoryFilter === 'ALL') {
    return [...ALL_DOCUMENTS];
  }
  return ALL_DOCUMENTS.filter((doc) => doc.id === categoryFilter);
}

export function matchesQuery(haystack: string, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  return haystack.toLowerCase().includes(normalizedQuery);
}

export function rowMatchesQuery(
  row: SyllabusRow,
  normalizedQuery: string,
): boolean {
  if (!normalizedQuery) return true;
  const combined = [
    row.domain,
    segmentsToPlainText(row.submateri),
    segmentsToPlainText(row.indikator),
    row.bobot,
  ]
    .join(' ')
    .toLowerCase();
  return combined.includes(normalizedQuery);
}

export function questionMatchesQuery(
  question: SampleQuestion,
  normalizedQuery: string,
): boolean {
  if (!normalizedQuery) return true;
  const combined = [
    question.titlePrefix,
    question.metaBracket,
    segmentsToPlainText(question.prompt),
    question.options.map((o) => `${o.letter}. ${o.text}`).join(' '),
    question.kunciPrefix,
    segmentsToPlainText(question.pembahasan),
  ]
    .join(' ')
    .toLowerCase();
  return combined.includes(normalizedQuery);
}

export interface FilteredSubjectSection {
  section: SubjectSection;
  syllabusRows: SyllabusRow[];
  questions: SampleQuestion[];
}

export interface FilteredCategoryResult {
  document: CategoryDocument;
  subjects: FilteredSubjectSection[];
  showOverviewAndMatrix: boolean;
}

export function filterDocuments(
  categoryFilter: CategoryFilter,
  subjectFilter: SubjectFilter,
  rawQuery: string,
): FilteredCategoryResult[] {
  const docs = getDocumentsForFilter(categoryFilter);
  const query = rawQuery.trim().toLowerCase();

  return docs
    .map((doc) => {
      const subjectCandidates =
        subjectFilter === 'all'
          ? doc.subjects
          : doc.subjects.filter((s) => s.key === subjectFilter);

      const filteredSubjects: FilteredSubjectSection[] = subjectCandidates
        .map((section) => {
          const subjectHeadingMatch = matchesQuery(section.heading, query);
          if (!query || subjectHeadingMatch) {
            return {
              section,
              syllabusRows: section.syllabusRows,
              questions: section.questions,
            };
          }

          const syllabusRows = section.syllabusRows.filter((row) =>
            rowMatchesQuery(row, query),
          );
          const questions = section.questions.filter((q) =>
            questionMatchesQuery(q, query),
          );

          return {
            section,
            syllabusRows,
            questions,
          };
        })
        .filter(
          (item) => item.syllabusRows.length > 0 || item.questions.length > 0,
        );

      const metadataOrFrameworkMatch =
        !query ||
        matchesQuery(doc.documentTitle, query) ||
        matchesQuery(doc.documentSubtitle, query) ||
        matchesQuery(segmentsToPlainText(doc.frameworkSegments), query) ||
        doc.matrixRows.some((m) =>
          matchesQuery(
            `${m.mataPelajaran} ${m.jumlahSoal} ${m.komposisiBentuk} ${m.distribusiKognitif} ${m.durasiUjian}`,
            query,
          ),
        );

      return {
        document: doc,
        subjects: filteredSubjects,
        showOverviewAndMatrix:
          subjectFilter === 'all' && (!query || metadataOrFrameworkMatch),
      };
    })
    .filter((res) => res.subjects.length > 0 || (query !== '' && res.showOverviewAndMatrix));
}

export function evaluatePracticeSelection(
  question: SampleQuestion,
  selected: readonly ('A' | 'B' | 'C' | 'D')[],
): 'idle' | 'partial' | 'correct' | 'incorrect' {
  if (selected.length === 0) return 'idle';
  const target = new Set(question.correctLetters);
  const chosen = new Set(selected);

  if (question.type === 'PGK' && chosen.size < target.size) {
    const allChosenValid = [...chosen].every((l) => target.has(l));
    return allChosenValid ? 'partial' : 'incorrect';
  }

  if (chosen.size !== target.size) return 'incorrect';
  const exactMatch = [...chosen].every((l) => target.has(l));
  return exactMatch ? 'correct' : 'incorrect';
}
