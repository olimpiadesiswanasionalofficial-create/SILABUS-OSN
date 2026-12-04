import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_DOCUMENTS,
  DASHBOARD_OSN_URL,
  evaluatePracticeSelection,
  filterDocuments,
  getDocumentsForFilter,
  OFFICIAL_ASSETS,
  segmentsToPlainText,
  sumSubjectWeights,
} from './olympiad-utils';

test('all 7 official logo and stamp assets and dashboard return URL are configured accurately', () => {
  const entries = Object.values(OFFICIAL_ASSETS);
  assert.equal(entries.length, 7);
  for (const path of entries) {
    assert.ok(path.startsWith('/assets/aistudio/'), `Invalid path: ${path}`);
  }
  assert.equal(DASHBOARD_OSN_URL, 'https://ujiancbt.ai.studio/');
});

test('all 3 categories (A, B, C) are loaded with complete 5 subjects each', () => {
  assert.equal(ALL_DOCUMENTS.length, 3);
  assert.deepEqual(
    ALL_DOCUMENTS.map((d) => d.id),
    ['A', 'B', 'C'],
  );

  for (const doc of ALL_DOCUMENTS) {
    assert.equal(
      doc.subjects.length,
      5,
      `Kategori ${doc.id} must have 5 subjects`,
    );
    assert.equal(
      doc.matrixRows.length,
      5,
      `Kategori ${doc.id} matrix must have 5 rows`,
    );
    assert.ok(
      doc.pdfUrl.startsWith('/assets/aistudio/') && doc.pdfUrl.endsWith('.pdf'),
      `Kategori ${doc.id} must link to local PDF`,
    );
  }
});

test('every subject in every category has 4 syllabus rows totaling 100% weight and 2 HOTS questions', () => {
  for (const doc of ALL_DOCUMENTS) {
    for (const subject of doc.subjects) {
      assert.equal(
        subject.syllabusRows.length,
        4,
        `Kategori ${doc.id} ${subject.shortLabel} must have 4 syllabus rows`,
      );
      assert.equal(
        sumSubjectWeights(subject.syllabusRows),
        100,
        `Kategori ${doc.id} ${subject.shortLabel} weights must sum to 100%`,
      );
      assert.equal(
        subject.questions.length,
        2,
        `Kategori ${doc.id} ${subject.shortLabel} must have 2 sample questions`,
      );
      assert.equal(subject.questions[0].type, 'PG');
      assert.equal(subject.questions[1].type, 'PGK');
      assert.equal(subject.questions[0].correctLetters.length, 1);
      assert.equal(subject.questions[1].correctLetters.length, 2);
    }
  }
});

test('getDocumentsForFilter returns exact category or all 3', () => {
  assert.equal(getDocumentsForFilter('A').length, 1);
  assert.equal(getDocumentsForFilter('A')[0].id, 'A');
  assert.equal(getDocumentsForFilter('B')[0].id, 'B');
  assert.equal(getDocumentsForFilter('C')[0].id, 'C');
  assert.equal(getDocumentsForFilter('ALL').length, 3);
});

test('filterDocuments filters by subject and search query accurately', () => {
  const ipaOnly = filterDocuments('A', 'ipa', '');
  assert.equal(ipaOnly.length, 1);
  assert.equal(ipaOnly[0].subjects.length, 1);
  assert.equal(ipaOnly[0].subjects[0].section.key, 'ipa');
  assert.equal(ipaOnly[0].showOverviewAndMatrix, false);

  const searchFotosintesis = filterDocuments('ALL', 'all', 'Hydrilla');
  assert.equal(searchFotosintesis.length, 1);
  assert.equal(searchFotosintesis[0].document.id, 'C');
  assert.equal(searchFotosintesis[0].subjects[0].section.key, 'ipa');
  assert.equal(searchFotosintesis[0].subjects[0].questions.length, 1);

  const emptySearch = filterDocuments('ALL', 'all', 'zzzznonexistentterm');
  assert.equal(emptySearch.length, 0);
});

test('segmentsToPlainText preserves superscripts and subscripts cleanly', () => {
  const mathQ = ALL_DOCUMENTS[2].subjects[0].questions[0];
  const prompt = segmentsToPlainText(mathQ.prompt);
  assert.equal(
    prompt,
    'Berapakah angka satuan dari hasil penjumlahan 32026 + 72026?',
  );
});

test('evaluatePracticeSelection handles PG and PGK states accurately', () => {
  const pgQuestion = ALL_DOCUMENTS[0].subjects[0].questions[0]; // Correct: C
  assert.equal(evaluatePracticeSelection(pgQuestion, []), 'idle');
  assert.equal(evaluatePracticeSelection(pgQuestion, ['A']), 'incorrect');
  assert.equal(evaluatePracticeSelection(pgQuestion, ['C']), 'correct');

  const pgkQuestion = ALL_DOCUMENTS[0].subjects[0].questions[1]; // Correct: A, C
  assert.equal(evaluatePracticeSelection(pgkQuestion, ['A']), 'partial');
  assert.equal(evaluatePracticeSelection(pgkQuestion, ['B']), 'incorrect');
  assert.equal(evaluatePracticeSelection(pgkQuestion, ['A', 'C']), 'correct');
  assert.equal(evaluatePracticeSelection(pgkQuestion, ['A', 'B']), 'incorrect');
});
