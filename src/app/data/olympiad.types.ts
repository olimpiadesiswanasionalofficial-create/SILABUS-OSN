export type CategoryId = 'A' | 'B' | 'C';

export type SubjectKey =
  | 'matematika'
  | 'ipa'
  | 'ips'
  | 'bahasa-indonesia'
  | 'bahasa-inggris';

export interface RichSegment {
  text: string;
  bold?: boolean;
  italic?: boolean;
  sup?: boolean;
  sub?: boolean;
}

export interface MetadataField {
  label: string;
  value: string;
}

export interface SyllabusRow {
  no: number;
  domain: string;
  submateri: RichSegment[];
  indikator: RichSegment[];
  bobot: string;
}

export interface QuestionOption {
  letter: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface SampleQuestion {
  id: string;
  titlePrefix: string;
  metaBracket: string;
  type: 'PG' | 'PGK';
  prompt: RichSegment[];
  options: QuestionOption[];
  correctLetters: ('A' | 'B' | 'C' | 'D')[];
  kunciPrefix: string; // e.g., "Kunci: C (635)" or "Kunci: A, C"
  pembahasan: RichSegment[];
}

export interface SubjectSection {
  key: SubjectKey;
  shortLabel: string;
  heading: string;
  syllabusSubheading: string;
  tableHeaders: {
    no: string;
    domain: string;
    submateri: string;
    indikator: string;
    bobot: string;
  };
  syllabusRows: SyllabusRow[];
  questionsSubheading: string;
  questions: SampleQuestion[];
}

export interface MatrixRow {
  mataPelajaran: string;
  jumlahSoal: string;
  komposisiBentuk: string;
  distribusiKognitif: string;
  durasiUjian: string;
}

export interface CategoryDocument {
  id: CategoryId;
  tabLabel: string;
  shortGradeLabel: string;
  pdfUrl: string;
  pdfFileName: string;
  totalPages: number;
  runningHeaderFooter: string;
  institutionHeader: {
    superTitle: string;
    institutionName: string;
    programName: string;
    motto: string;
    referenceLabel: string;
    references: string[];
  };
  documentTitle: string;
  documentSubtitle: string;
  metadataRows: MetadataField[];
  frameworkTitle?: string;
  frameworkSegments: RichSegment[];
  subjects: SubjectSection[];
  matrixHeading: string;
  matrixHeaders: {
    mataPelajaran: string;
    jumlahSoal: string;
    komposisiBentuk: string;
    distribusiKognitif: string;
    durasiUjian: string;
  };
  matrixRows: MatrixRow[];
  officialFooter: {
    establishedLabel: string;
    committeeLabel: string;
    organizationLabel: string;
  };
}
