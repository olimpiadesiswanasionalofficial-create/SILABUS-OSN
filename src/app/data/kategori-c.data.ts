import {CategoryDocument} from './olympiad.types';

export const KATEGORI_C_DATA: CategoryDocument = {
  id: 'C',
  tabLabel: 'Kategori C',
  shortGradeLabel: 'SMP / MTs Kelas 7, 8, 9',
  pdfUrl:
    '/assets/aistudio/Silabus_Kisi_Kisi_dan_Contoh_Soal_Kategori_C_Semua_Mapel_ATMA_LKP_PRESTASI_NUSANTARA_27b1c3ff.pdf',
  pdfFileName:
    'Silabus_Kisi_Kisi_dan_Contoh_Soal_Kategori_C_Semua_Mapel_ATMA_LKP_PRESTASI_NUSANTARA.pdf',
  totalPages: 9,
  runningHeaderFooter:
    'Silabus, Kisi-Kisi & Contoh Soal Olimpiade Kategori C (SMP/MTs) | ATMA — LKP Prestasi Nusantara',
  institutionHeader: {
    superTitle: 'LEMBAGA KURSUS DAN PELATIHAN PENDIDIKAN NASIONAL',
    institutionName: 'LKP PRESTASI NUSANTARA',
    programName: 'ASESMEN TALENTA MUDA AKADEMIK (ATMA)',
    motto:
      '“Mengukur Potensi, Meraih Prestasi” — Panitia Pelaksana Olimpiade Akademik',
    referenceLabel: 'Referensi Standar Pendidikan & Prestasi:',
    references: [
      'Kemendikdasmen (Tut Wuri Handayani)',
      'Rumah Pendidikan',
      'Puspresnas (Pusat Prestasi Nasional)',
    ],
  },
  documentTitle: 'SILABUS, KISI-KISI, DAN CONTOH SOAL OLIMPIADE KATEGORI C',
  documentSubtitle:
    'Jenjang Sekolah Menengah Pertama / Madrasah Tsanawiyah (SMP / MTs — Kelas 7, 8, dan 9)',
  metadataRows: [
    {label: 'Penyelenggara', value: 'LKP Prestasi Nusantara (ATMA)'},
    {label: 'Kategori Peserta', value: 'Kategori C (SMP / MTs Kelas 7 – 9)'},
    {
      label: 'Mata Pelajaran',
      value: 'Matematika, IPA, IPS, B. Indonesia, B. Inggris',
    },
    {label: 'Format Ujian', value: '20 Soal Acak dari Bank Soal (PG & PGK)'},
    {
      label: 'Acuan Kurikulum',
      value: 'Kurikulum Merdeka, Cambridge, IB, Singapore',
    },
    {
      label: 'Tingkat Kognitif',
      value: 'HOTS Olimpiade Menengah Pertama (L2 – L3)',
    },
  ],
  frameworkSegments: [
    {
      text: 'Pedoman ini memuat silabus, kisi-kisi kompetensi, dan contoh soal berstandar tinggi untuk ',
    },
    {text: 'Kategori C (SMP/MTs)', bold: true},
    {
      text: ' pada lima mata pelajaran utama. Setiap butir dirancang untuk melatih pemodelan matematis dan aljabar, analisis eksperimen dan sistem sains, penalaran spasial-historis-ekonomi, ketajaman sintaksis-semantik-wacana bahasa, serta pemahaman teks akademik dan tata bahasa Inggris lanjutan.',
    },
  ],
  subjects: [
    {
      key: 'matematika',
      shortLabel: 'Matematika',
      heading: '1. MATEMATIKA — KATEGORI C (SMP / MTS)',
      syllabusSubheading: 'A. Silabus & Kisi-Kisi Matematika',
      tableHeaders: {
        no: 'No.',
        domain: 'Domain Materi',
        submateri: 'Cakupan Silabus',
        indikator: 'Indikator Kisi-Kisi',
        bobot: 'Bobot',
      },
      syllabusRows: [
        {
          no: 1,
          domain: 'Aljabar & Fungsi',
          submateri: [
            {
              text: 'Bentuk aljabar, persamaan & pertidaksamaan linear satu variabel, sistem persamaan linear dua variabel (SPLDV), barisan dan deret aritmetika/geometri, serta relasi, fungsi linear, dan fungsi kuadrat sederhana.',
            },
          ],
          indikator: [
            {
              text: 'Menyelesaikan model SPLDV pada masalah kontekstual, menentukan suku ke-',
            },
            {text: 'n', italic: true},
            {
              text: ' atau jumlah deret pola, dan menganalisis nilai maksimum/minimum fungsi kuadrat sederhana.',
            },
          ],
          bobot: '30%',
        },
        {
          no: 2,
          domain: 'Teori Bilangan',
          submateri: [
            {
              text: 'Bilangan bulat, pecahan, bentuk pangkat dan akar, aritmetika modular sederhana (sisa pembagian), FPB–KPK lanjutan, bilangan prima, serta sifat keterbagian dan angka satuan bilangan berpangkat.',
            },
          ],
          indikator: [
            {
              text: 'Menentukan angka satuan atau sisa pembagian ekspresi bilangan besar, menemukan pasangan bilangan bulat dari syarat FPB/KPK, dan membuktikan sifat keterbagian.',
            },
          ],
          bobot: '25%',
        },
        {
          no: 3,
          domain: 'Geometri & Pengukuran',
          submateri: [
            {
              text: 'Hubungan antar-sudut, kekongruenan dan kesebangunan segitiga/bangun datar, Teorema Pythagoras, luas bangun datar gabungan & juring lingkaran, serta luas permukaan dan volume bangun ruang sisi datar dan lengkung.',
            },
          ],
          indikator: [
            {
              text: 'Menghitung panjang sisi tak diketahui menggunakan kesebangunan atau Pythagoras, menentukan luas daerah berarsir, dan menganalisis perubahan volume akibat skala ukuran.',
            },
          ],
          bobot: '25%',
        },
        {
          no: 4,
          domain: 'Kombinatorika, Statistika & Peluang',
          submateri: [
            {
              text: 'Aturan pencacahan (perkalian/penjumlahan), permutasi dan kombinasi dasar, prinsip sarang merpati, rata-rata tertimbang, kuartil/jangkauan, serta peluang teoretis kejadian majemuk sederhana.',
            },
          ],
          indikator: [
            {
              text: 'Menghitung banyaknya susunan atau kombinasi objek dengan pembatasan, menentukan data yang hilang dari rata-rata/median, dan menghitung peluang kejadian sederhana.',
            },
          ],
          bobot: '20%',
        },
      ],
      questionsSubheading: 'B. Contoh Soal HOTS Matematika Kategori C',
      questions: [
        {
          id: 'c-mat-1',
          titlePrefix: 'Contoh Soal 1.1 — Matematika',
          metaBracket: '[Pilihan Ganda | Teori Bilangan | Singapore Math]',
          type: 'PG',
          prompt: [
            {text: 'Berapakah angka satuan dari hasil penjumlahan 3'},
            {text: '2026', sup: true},
            {text: ' + 7'},
            {text: '2026', sup: true},
            {text: '?'},
          ],
          options: [
            {letter: 'A', text: '2'},
            {letter: 'B', text: '4'},
            {letter: 'C', text: '8'},
            {letter: 'D', text: '0'},
          ],
          correctLetters: ['C'],
          kunciPrefix: 'Kunci: C',
          pembahasan: [
            {text: 'Siklus angka satuan 3'},
            {text: 'n', sup: true, italic: true},
            {
              text: ' berulang tiap 4 pangkat: 3, 9, 7, 1. Karena 2026 = 4 × 506 + 2, angka satuan 3',
            },
            {text: '2026', sup: true},
            {text: ' adalah '},
            {text: '9', bold: true},
            {text: '. Siklus angka satuan 7'},
            {text: 'n', sup: true, italic: true},
            {
              text: ' juga berulang tiap 4 pangkat: 7, 9, 3, 1, sehingga angka satuan 7',
            },
            {text: '2026', sup: true},
            {text: ' adalah '},
            {text: '9', bold: true},
            {
              text: '. Jumlah angka satuannya adalah 9 + 9 = 18, yang memiliki angka satuan ',
            },
            {text: '8', bold: true},
            {text: '.'},
          ],
        },
        {
          id: 'c-mat-2',
          titlePrefix: 'Contoh Soal 1.2 — Matematika',
          metaBracket:
            '[PG Kompleks — Pilih dua benar | Aljabar & SPLDV | Kurikulum Merdeka]',
          type: 'PGK',
          prompt: [
            {
              text: 'Harga 3 buku tulis dan 2 pulpen adalah Rp34.000,00, sedangkan harga 2 buku tulis dan 3 pulpen adalah Rp31.000,00. Pilihlah ',
            },
            {text: 'DUA', bold: true},
            {text: ' pernyataan yang BENAR!'},
          ],
          options: [
            {letter: 'A', text: 'Harga satu buku tulis adalah Rp8.000,00.'},
            {letter: 'B', text: 'Harga satu pulpen adalah Rp7.000,00.'},
            {
              letter: 'C',
              text: 'Harga 1 buku tulis dan 1 pulpen adalah Rp13.000,00.',
            },
            {
              letter: 'D',
              text: 'Harga 5 buku tulis dan 5 pulpen adalah Rp75.000,00.',
            },
          ],
          correctLetters: ['A', 'C'],
          kunciPrefix: 'Kunci: A, C',
          pembahasan: [
            {text: 'Misalkan buku = '},
            {text: 'x', italic: true},
            {text: ' dan pulpen = '},
            {text: 'y', italic: true},
            {text: ': 3'},
            {text: 'x', italic: true},
            {text: ' + 2'},
            {text: 'y', italic: true},
            {text: ' = 34.000 dan 2'},
            {text: 'x', italic: true},
            {text: ' + 3'},
            {text: 'y', italic: true},
            {
              text: ' = 31.000. Menjumlahkan kedua persamaan memberi 5',
            },
            {text: 'x', italic: true},
            {text: ' + 5'},
            {text: 'y', italic: true},
            {text: ' = 65.000, sehingga '},
            {text: 'x', italic: true},
            {text: ' + '},
            {text: 'y', italic: true},
            {text: ' = '},
            {text: 'Rp13.000,00', bold: true},
            {
              text: ' (C benar). Mengurangkan persamaan pertama dengan kedua memberi ',
            },
            {text: 'x', italic: true},
            {text: ' − '},
            {text: 'y', italic: true},
            {text: ' = 3.000; dengan substitusi diperoleh '},
            {text: 'x', italic: true},
            {text: ' = '},
            {text: 'Rp8.000,00', bold: true},
            {text: ' (A benar) dan '},
            {text: 'y', italic: true},
            {text: ' = Rp5.000,00.'},
          ],
        },
      ],
    },
    {
      key: 'ipa',
      shortLabel: 'IPA',
      heading: '2. ILMU PENGETAHUAN ALAM (IPA) — KATEGORI C (SMP / MTS)',
      syllabusSubheading: 'A. Silabus & Kisi-Kisi IPA',
      tableHeaders: {
        no: 'No.',
        domain: 'Domain Materi',
        submateri: 'Cakupan Silabus',
        indikator: 'Indikator Kisi-Kisi',
        bobot: 'Bobot',
      },
      syllabusRows: [
        {
          no: 1,
          domain: 'Biologi & Ekologi',
          submateri: [
            {
              text: 'Organisasi kehidupan (sel, jaringan, organ, sistem organ), klasifikasi makhluk hidup, interaksi ekosistem, aliran energi, pencemaran & perubahan iklim, fotosintesis, respirasi, dan genetika/pewarisan sifat dasar.',
            },
          ],
          indikator: [
            {
              text: 'Menganalisis hasil percobaan respirasi/fotosintesis, memprediksi dampak gangguan jaring-jaring makanan, dan menentukan rasio fenotipe/genotipe persilangan monohibrid.',
            },
          ],
          bobot: '30%',
        },
        {
          no: 2,
          domain: 'Fisika: Mekanika & Kalor',
          submateri: [
            {
              text: 'Besaran, satuan & pengukuran, gerak lurus (GLB/GLBB), hukum Newton tentang gerak, usaha & energi mekanik, pesawat sederhana, tekanan zat padat/cair/gas, suhu & kalor, serta perpindahan kalor dan pemuaian.',
            },
          ],
          indikator: [
            {
              text: 'Menghitung besaran gerak, usaha, tekanan hidrostatis/Archimedes, atau kalor campuran berdasarkan data percobaan dan prinsip kesetimbangan energi.',
            },
          ],
          bobot: '30%',
        },
        {
          no: 3,
          domain: 'Fisika: Gelombang, Optik & Listrik',
          submateri: [
            {
              text: 'Getaran, gelombang mekanik & bunyi, pemantulan & pembiasan cahaya (cermin dan lensa), elektrostatika, rangkaian arus searah (Hukum Ohm & Kirchhoff dasar), energi/daya listrik, serta kemagnetan dan induksi.',
            },
          ],
          indikator: [
            {
              text: 'Menentukan letak/sifat bayangan pada cermin atau lensa, menghitung kuat arus/tegangan/daya pada rangkaian seri-paralel, dan menganalisis interaksi kutub/gaya magnet.',
            },
          ],
          bobot: '20%',
        },
        {
          no: 4,
          domain: 'Kimia Dasar & Kebumian',
          submateri: [
            {
              text: 'Atom, ion, dan molekul; unsur, senyawa, dan campuran; perubahan fisika dan kimia; asam, basa, dan garam; reaksi kimia sederhana; serta struktur lapisan Bumi, lempeng tektonik, dan astronomi dasar.',
            },
          ],
          indikator: [
            {
              text: 'Membedakan perubahan fisika dan kimia dari gejala eksperimen, mengidentifikasi sifat larutan asam-basa, dan mengaitkan aktivitas tektonik dengan fenomena kebumian.',
            },
          ],
          bobot: '20%',
        },
      ],
      questionsSubheading: 'B. Contoh Soal HOTS IPA Kategori C',
      questions: [
        {
          id: 'c-ipa-1',
          titlePrefix: 'Contoh Soal 2.1 — IPA',
          metaBracket:
            '[Pilihan Ganda | Kalor & Termodinamika Dasar | Cambridge Lower Secondary]',
          type: 'PG',
          prompt: [
            {
              text: 'Sebuah balok es bermassa 200 g bersuhu 0 °C dicampurkan ke dalam 400 g air bersuhu 30 °C di dalam wadah terisolasi. Jika kalor jenis air 4,2 J/(g·°C) dan kalor lebur es 334 J/g, keadaan akhir campuran setelah tercapai kesetimbangan termal adalah ....',
            },
          ],
          options: [
            {
              letter: 'A',
              text: 'Seluruh es mencair dan suhu akhir campuran di atas 0 °C.',
            },
            {
              letter: 'B',
              text: 'Sebagian es tetap berupa es dan suhu akhir campuran 0 °C.',
            },
            {
              letter: 'C',
              text: 'Seluruh es mencair dan suhu akhir campuran tepat 0 °C.',
            },
            {
              letter: 'D',
              text: 'Seluruh air membeku seluruhnya menjadi balok es pada −10 °C.',
            },
          ],
          correctLetters: ['B'],
          kunciPrefix: 'Kunci: A',
          pembahasan: [
            {
              text: 'Kalor maksimum yang dilepas air untuk turun hingga 0 °C adalah ',
            },
            {text: 'Q', italic: true},
            {text: 'lepas', sub: true},
            {
              text: ' = 400 × 4,2 × 30 = 50.400 J. Kalor yang dibutuhkan untuk meleburkan seluruh 200 g es adalah ',
            },
            {text: 'Q', italic: true},
            {text: 'lebur', sub: true},
            {text: ' = 200 × 334 = 66.800 J. Karena '},
            {text: 'Q', italic: true},
            {text: 'lepas', sub: true},
            {text: ' (50.400 J) < '},
            {text: 'Q', italic: true},
            {text: 'lebur', sub: true},
            {
              text: ' (66.800 J), tidak seluruh es melebur; sebagian es tersisa dan kesetimbangan termal tercapai pada ',
            },
            {text: '0 °C', bold: true},
            {text: ' (koreksi kunci: '},
            {text: 'B', bold: true},
            {
              text: ' — sebagian es tetap berupa es dan suhu akhir campuran 0 °C).',
            },
          ],
        },
        {
          id: 'c-ipa-2',
          titlePrefix: 'Contoh Soal 2.2 — IPA',
          metaBracket:
            '[PG Kompleks — Pilih dua benar | Biologi & Ekologi | IB MYP Sciences]',
          type: 'PGK',
          prompt: [
            {
              text: 'Dalam percobaan fotosintesis menggunakan tanaman air ',
            },
            {text: 'Hydrilla verticillata', italic: true},
            {
              text: ' di bawah pencahayaan lampu LED, gelembung gas yang muncul diukur setiap menit pada berbagai jarak lampu. Pilihlah ',
            },
            {text: 'DUA', bold: true},
            {text: ' pernyataan ilmiah yang BENAR!'},
          ],
          options: [
            {
              letter: 'A',
              text: 'Gas yang dihasilkan dari proses fotosintesis tersebut adalah oksigen (O₂).',
            },
            {
              letter: 'B',
              text: 'Fotosintesis mengubah energi kimia glukosa menjadi energi listrik murni di kloroplas.',
            },
            {
              letter: 'C',
              text: 'Semakin dekat jarak lampu dalam batas optimum, intensitas cahaya meningkat sehingga laju fotosintesis cenderung naik.',
            },
            {
              letter: 'D',
              text: 'Gas yang dihasilkan pada fotosintesis adalah karbon monoksida yang mematikan sel tumbuhan.',
            },
          ],
          correctLetters: ['A', 'C'],
          kunciPrefix: 'Kunci: A, C',
          pembahasan: [
            {
              text: 'Reaksi fotosintesis pada kloroplas menghasilkan glukosa dan ',
            },
            {text: 'oksigen (O', bold: true},
            {text: '2', sub: true, bold: true},
            {text: ')', bold: true},
            {
              text: ' (A benar). Peningkatan intensitas cahaya hingga titik jenuh mempercepat laju reaksi terang sehingga produksi gelembung oksigen meningkat (C benar).',
            },
          ],
        },
      ],
    },
    {
      key: 'ips',
      shortLabel: 'IPS',
      heading: '3. ILMU PENGETAHUAN SOSIAL (IPS) — KATEGORI C (SMP / MTS)',
      syllabusSubheading: 'A. Silabus & Kisi-Kisi IPS',
      tableHeaders: {
        no: 'No.',
        domain: 'Domain Materi',
        submateri: 'Cakupan Silabus',
        indikator: 'Indikator Kisi-Kisi',
        bobot: 'Bobot',
      },
      syllabusRows: [
        {
          no: 1,
          domain: 'Geografi & Interaksi Keruangan',
          submateri: [
            {
              text: 'Konektivitas antarruang, iklim dan cuaca, bentuk muka bumi, potensi dan pengelolaan sumber daya alam, dinamika kependudukan (bonus demografi, migrasi), serta pembangunan berkelanjutan.',
            },
          ],
          indikator: [
            {
              text: 'Menganalisis keterkaitan faktor iklim/topografi dengan pola permukiman dan ekonomi, menafsirkan piramida/dinamika penduduk, dan mengevaluasi isu lingkungan.',
            },
          ],
          bobot: '25%',
        },
        {
          no: 2,
          domain: 'Sejarah Nasional & Dunia',
          submateri: [
            {
              text: 'Kehidupan masa praaksara dan kerajaan Nusantara, kedatangan bangsa Eropa dan sistem tanam paksa/politik pintu terbuka, pergerakan nasional, pendudukan Jepang, Proklamasi hingga Orde Baru/Reformasi, serta revolusi industri.',
            },
          ],
          indikator: [
            {
              text: 'Menghubungkan sebab-akibat peristiwa sejarah (sebab umum/khusus), menganalisis dampak kebijakan kolonial/ekonomi terhadap masyarakat, dan menilai makna historis keputusan bangsa.',
            },
          ],
          bobot: '30%',
        },
        {
          no: 3,
          domain: 'Sosiologi & Perubahan Sosial',
          submateri: [
            {
              text: 'Lembaga sosial, mobilitas sosial (vertikal/horizontal), pluralitas dan konflik sosial, integrasi sosial, serta perubahan sosial budaya akibat globalisasi dan digitalisasi.',
            },
          ],
          indikator: [
            {
              text: 'Mengidentifikasi saluran dan faktor pendorong/penghambat mobilitas sosial serta merumuskan mekanisme resolusi konflik dan penguatan integrasi sosial.',
            },
          ],
          bobot: '20%',
        },
        {
          no: 4,
          domain: 'Ekonomi & Perdagangan Global',
          submateri: [
            {text: 'Kelangkaan dan biaya peluang ('},
            {text: 'opportunity cost', italic: true},
            {
              text: '), motif dan prinsip ekonomi, permintaan, penawaran, dan keseimbangan harga pasar, inflasi/bank/lembaga keuangan, ekonomi kreatif, serta perdagangan internasional.',
            },
          ],
          indikator: [
            {
              text: 'Menghitung biaya peluang dari pilihan alokasi sumber daya, menganalisis pergeseran kurva permintaan/penawaran akibat faktor eksternal, dan menilai dampak perdagangan global.',
            },
          ],
          bobot: '25%',
        },
      ],
      questionsSubheading: 'B. Contoh Soal HOTS IPS Kategori C',
      questions: [
        {
          id: 'c-ips-1',
          titlePrefix: 'Contoh Soal 3.1 — IPS',
          metaBracket:
            '[Pilihan Ganda | Ekonomi: Biaya Peluang | Kurikulum Merdeka]',
          type: 'PG',
          prompt: [
            {
              text: 'Rina memiliki waktu luang sore hari selama 3 jam. Ia dihadapkan pada dua pilihan: bekerja paruh waktu membantu pengarsipan perpustakaan dengan upah Rp90.000,00 atau mengikuti pelatihan desain grafis gratis yang bernilai manfaat keterampilan bagi masa depannya. Jika Rina memilih mengikuti pelatihan desain grafis, berapakah biaya peluang (',
            },
            {text: 'opportunity cost', italic: true},
            {text: ') langsung dari keputusan tersebut?'},
          ],
          options: [
            {letter: 'A', text: 'Rp0,00 karena pelatihan gratis'},
            {letter: 'B', text: 'Rp180.000,00 gabungan dua pilihan'},
            {letter: 'C', text: 'Rp90.000,00 berupa upah yang dikorbankan'},
            {letter: 'D', text: 'Nilai manfaat jangka panjang desain grafis'},
          ],
          correctLetters: ['C'],
          kunciPrefix: 'Kunci: C',
          pembahasan: [
            {text: 'Biaya peluang ('},
            {text: 'opportunity cost', italic: true},
            {
              text: ') adalah nilai alternatif terbaik yang dikorbankan ketika seseorang memilih suatu tindakan. Dengan memilih pelatihan desain grafis, Rina mengorbankan kesempatan memperoleh upah langsung sebesar ',
            },
            {text: 'Rp90.000,00', bold: true},
            {text: '.'},
          ],
        },
        {
          id: 'c-ips-2',
          titlePrefix: 'Contoh Soal 3.2 — IPS',
          metaBracket:
            '[PG Kompleks — Pilih dua benar | Sejarah Pergerakan Nasional | IB MYP Humanities]',
          type: 'PGK',
          prompt: [
            {
              text: 'Pada awal abad ke-20, pergerakan kemerdekaan Indonesia berubah arah dari perlawanan fisik bersenjata yang bersifat lokal menuju organisasi modern. Pilihlah ',
            },
            {text: 'DUA', bold: true},
            {text: ' faktor pendorong yang melatarbelakangi perubahan strategi tersebut!'},
          ],
          options: [
            {
              letter: 'A',
              text: 'Munculnya golongan terpelajar hasil Politik Etis yang memiliki kesadaran kebangsaan modern.',
            },
            {
              letter: 'B',
              text: 'Penyerahan kekuasaan kolonial secara sukarela oleh pemerintah pusat di Eropa pada 1905.',
            },
            {
              letter: 'C',
              text: 'Pengalaman kegagalan perlawanan fisik kedaerahan yang terpecah-pecah dan kalah persenjataan.',
            },
            {
              letter: 'D',
              text: 'Dihapuskannya seluruh pajak dan kerja paksa di seluruh kepulauan Nusantara sejak 1850.',
            },
          ],
          correctLetters: ['A', 'C'],
          kunciPrefix: 'Kunci: A, C',
          pembahasan: [
            {
              text: 'Kaum terpelajar yang berjejaring lintas daerah (A benar) serta evaluasi atas terpecah-pecahnya perjuangan kedaerahan sebelumnya (C benar) mendorong lahirnya organisasi pergerakan nasional modern.',
            },
          ],
        },
      ],
    },
    {
      key: 'bahasa-indonesia',
      shortLabel: 'B. Indonesia',
      heading: '4. BAHASA INDONESIA — KATEGORI C (SMP / MTS)',
      syllabusSubheading: 'A. Silabus & Kisi-Kisi Bahasa Indonesia',
      tableHeaders: {
        no: 'No.',
        domain: 'Domain Materi',
        submateri: 'Cakupan Silabus',
        indikator: 'Indikator Kisi-Kisi',
        bobot: 'Bobot',
      },
      syllabusRows: [
        {
          no: 1,
          domain: 'Morfofonemik & EYD V / KBBI',
          submateri: [
            {text: 'Proses morfofonemik afiksasi (peluluhan '},
            {text: 'k, p, t, s', italic: true},
            {
              text: ', kata dasar bersuku satu, konfiks, reduplikasi, kata ulang semu), kata serapan baku, kapitalisasi, huruf miring, tanda pisah, tanda petik, singkatan, dan kutipan.',
            },
          ],
          indikator: [
            {
              text: 'Menentukan bentuk berimbuhan/serapan baku, menyunting kesalahan EYD V dan tanda baca kalimat/kutipan, serta mengidentifikasi kata ulang semu atau bentuk terikat.',
            },
          ],
          bobot: '25%',
        },
        {
          no: 2,
          domain: 'Sintaksis & Kalimat Efektif',
          submateri: [
            {
              text: 'Fungsi sintaksis (S, P, O, Pel, Ket), kalimat majemuk bertingkat/campuran, konjungsi korelatif dan antarkalimat, paralelisme, kalimat pasif persona, ambiguitas frasa, dan perbaikan kalimat rancu/pleonastis.',
            },
          ],
          indikator: [
            {
              text: 'Membedakan Objek dan Pelengkap, memperbaiki kalimat tidak bersubjek atau ambigu, menjaga kesejajaran bentuk, serta memilih konjungsi yang tepat secara logis.',
            },
          ],
          bobot: '25%',
        },
        {
          no: 3,
          domain: 'Semantik & Retorika',
          submateri: [
            {
              text: 'Polisemi, homonim, homofon, homograf, ameliorasi, peyorasi, sinestesia, asosiasi, diksi leksikal KBBI, ungkapan idiomatik, peribahasa, dan identifikasi sesat pikir (',
            },
            {text: 'logical fallacy', italic: true},
            {text: ').'},
          ],
          indikator: [
            {
              text: 'Menganalisis jenis perubahan/relasi makna dan majas retorika, menafsirkan idiom/peribahasa dalam konteks, serta mendeteksi kekeliruan penalaran seperti ',
            },
            {text: 'ad hominem', italic: true},
            {text: '.'},
          ],
          bobot: '25%',
        },
        {
          no: 4,
          domain: 'Literasi Wacana & Sastra',
          submateri: [
            {
              text: 'Teks argumentasi, eksposisi, eksplanasi, laporan, pidato persuasif, tajuk rencana, ulasan, dan tanggapan kritis; kohesi anaforis/kataforis; penalaran deduktif/induktif; serta cerpen, novel, drama, puisi, gurindam, dan pantun.',
            },
          ],
          indikator: [
            {
              text: 'Menyimpulkan argumen, fakta/opini, atau evaluasi teks; menganalisis kohesi dan alur wacana; serta menafsirkan sudut pandang, simbolisme, dan majas karya sastra.',
            },
          ],
          bobot: '25%',
        },
      ],
      questionsSubheading: 'B. Contoh Soal HOTS Bahasa Indonesia Kategori C',
      questions: [
        {
          id: 'c-bind-1',
          titlePrefix: 'Contoh Soal 4.1 — Bahasa Indonesia',
          metaBracket:
            '[Pilihan Ganda | Sintaksis & Keefektifan Kalimat | Kurikulum Merdeka]',
          type: 'PG',
          prompt: [
            {
              text: 'Kalimat manakah yang memenuhi kaidah kalimat baku efektif menurut tata bahasa Indonesia dan EYD V?',
            },
          ],
          options: [
            {
              letter: 'A',
              text: 'Bagi para siswa yang mengikuti lomba diharapkan hadir tiga puluh menit sebelum acara dimulai.',
            },
            {
              letter: 'B',
              text: 'Mereka saling bermaaf-maafan satu sama lain setelah diskusi kelompok selesai.',
            },
            {
              letter: 'C',
              text: 'Siswa yang mengikuti lomba diharapkan hadir tiga puluh menit sebelum acara dimulai.',
            },
            {
              letter: 'D',
              text: 'Desa wisata di mana kami meneliti memiliki tradisi tenun ikat yang unik.',
            },
          ],
          correctLetters: ['C'],
          kunciPrefix: 'Kunci: C',
          pembahasan: [
            {text: 'Kalimat (A) kehilangan subjek karena didahului preposisi '},
            {text: 'Bagi', italic: true},
            {text: '; kalimat (B) bersifat pleonastis karena menggabungkan '},
            {text: 'saling', italic: true},
            {text: ', reduplikasi resiprokal '},
            {text: 'bermaaf-maafan', italic: true},
            {text: ', dan '},
            {text: 'satu sama lain', italic: true},
            {text: '; kalimat (D) menyalahgunakan kata tanya '},
            {text: 'di mana', italic: true},
            {
              text: ' sebagai penghubung klausa. Kalimat (C) berstruktur S–P–Ket secara jelas dan hemat.',
            },
          ],
        },
        {
          id: 'c-bind-2',
          titlePrefix: 'Contoh Soal 4.2 — Bahasa Indonesia',
          metaBracket:
            '[PG Kompleks — Pilih dua benar | Semantik & Retorika | Cambridge International]',
          type: 'PGK',
          prompt: [
            {text: 'Cermati dua ungkapan berikut: (1) '},
            {
              text: '“Kata ‘tunakarya’ digunakan untuk menggantikan sebutan yang berkonotasi kurang sedap bagi orang yang belum bekerja.”',
              italic: true,
            },
            {text: ' (2) '},
            {
              text: '“Dalam rapat itu, argumennya ditolak bukan karena isinya lemah, melainkan karena ia berasal dari daerah terpencil.”',
              italic: true,
            },
            {text: ' Pilihlah '},
            {text: 'DUA', bold: true},
            {text: ' pernyataan yang BENAR!'},
          ],
          options: [
            {
              letter: 'A',
              text: 'Contoh (1) menggambarkan gejala ameliorasi (penghalusan makna/istilah).',
            },
            {
              letter: 'B',
              text: 'Contoh (1) merupakan contoh homograf karena memiliki lafal yang berbeda.',
            },
            {
              letter: 'C',
              text: 'Contoh (2) menunjukkan sesat pikir ad hominem karena menilai argumen dari latar belakang pembicaranya.',
            },
            {
              letter: 'D',
              text: 'Contoh (2) membuktikan bahwa asal daerah selalu membatalkan kebenaran fakta ilmiah.',
            },
          ],
          correctLetters: ['A', 'C'],
          kunciPrefix: 'Kunci: A, C',
          pembahasan: [
            {
              text: 'Penggantian istilah agar terdengar lebih halus/santun tergolong ',
            },
            {text: 'ameliorasi', bold: true},
            {
              text: ' (A benar), sedangkan penolakan argumen berdasarkan asal-usul pembicara tanpa menguji substansinya adalah ',
            },
            {text: 'ad hominem', bold: true},
            {text: ' (C benar).'},
          ],
        },
      ],
    },
    {
      key: 'bahasa-inggris',
      shortLabel: 'B. Inggris',
      heading: '5. BAHASA INGGRIS (ENGLISH) — KATEGORI C (SMP / MTS)',
      syllabusSubheading: 'A. Silabus & Kisi-Kisi Bahasa Inggris',
      tableHeaders: {
        no: 'No.',
        domain: 'Domain Materi',
        submateri: 'Cakupan Silabus',
        indikator: 'Indikator Kisi-Kisi',
        bobot: 'Bobot',
      },
      syllabusRows: [
        {
          no: 1,
          domain: 'Grammar & Complex Clauses',
          submateri: [
            {
              text: 'All core tenses & aspect contrasts, conditional sentences (Type 0, 1, 2), relative clauses (',
            },
            {text: 'who, whom, whose, which, where', italic: true},
            {
              text: '), passive voice across tenses, reported speech basics, gerunds & infinitives, and modal verbs of deduction/obligation.',
            },
          ],
          indikator: [
            {
              text: 'Menyelesaikan kalimat bersyarat, klausa relatif, dan bentuk pasif/',
            },
            {text: 'gerund', italic: true},
            {
              text: ' dengan ketepatan waktu dan kesesuaian subjek-predikat dalam konteks kalimat majemuk.',
            },
          ],
          bobot: '30%',
        },
        {
          no: 2,
          domain: 'Academic Vocabulary & Semantics',
          submateri: [
            {
              text: 'Contextual word meaning, affixes and root families (prefixes/suffixes changing word class), phrasal verbs, collocations, idiomatic expressions, synonyms/antonyms in nuanced contexts, and register awareness.',
            },
          ],
          indikator: [
            {text: 'Menentukan makna kata, '},
            {text: 'phrasal verb', italic: true},
            {
              text: ', atau ungkapan idiomatik dari petunjuk konteks serta memilih bentuk kata yang sesuai dengan kelas kata dan laras kalimat.',
            },
          ],
          bobot: '25%',
        },
        {
          no: 3,
          domain: 'Pragmatics & Discourse Cohesion',
          submateri: [
            {
              text: 'Functional expressions (clarifying, persuading, softening disagreement, expressing certainty/uncertainty), discourse markers/connectors (',
            },
            {text: 'despite, whereas, therefore, consequently', italic: true},
            {text: '), and logical ordering of sentences or dialogues.'},
          ],
          indikator: [
            {
              text: 'Memilih penanda wacana/konjungsi yang tepat sesuai relasi logis antarklausa/kalimat serta menyusun kalimat atau dialog acak menjadi teks yang kohesif dan koheren.',
            },
          ],
          bobot: '20%',
        },
        {
          no: 4,
          domain: 'Critical Reading & Text Analysis',
          submateri: [
            {
              text: 'Expository, argumentative, explanation, recount, narrative, and biographical texts; author’s purpose, tone, and attitude; fact vs. opinion/claim; inference, pronoun/lexical reference, and summarizing main ideas.',
            },
          ],
          indikator: [
            {
              text: 'Menyimpulkan gagasan utama, tujuan penulis, sikap/nada teks, dan makna tersirat berdasarkan bukti tekstual serta menelusuri rujukan kata ganti atau frasa acuan.',
            },
          ],
          bobot: '25%',
        },
      ],
      questionsSubheading: 'B. Contoh Soal HOTS Bahasa Inggris Kategori C',
      questions: [
        {
          id: 'c-eng-1',
          titlePrefix: 'Contoh Soal 5.1 — Bahasa Inggris',
          metaBracket:
            '[Pilihan Ganda | Grammar: Conditionals & Contrast | Cambridge Lower Secondary]',
          type: 'PG',
          prompt: [
            {text: 'Choose the most accurate completion: '},
            {
              text: '“______ the city council expanded the bicycle lanes and improved bus frequency, many commuters still preferred private cars because of unpredictable rain.”',
              italic: true,
            },
          ],
          options: [
            {letter: 'A', text: 'Unless'},
            {letter: 'B', text: 'Because'},
            {letter: 'C', text: 'Although'},
            {letter: 'D', text: 'Therefore'},
          ],
          correctLetters: ['C'],
          kunciPrefix: 'Kunci: C',
          pembahasan: [
            {
              text: 'Klausa pertama menyatakan kondisi positif (perluasan jalur sepeda dan peningkatan frekuensi bus), sedangkan klausa utama menyatakan hasil yang bertentangan dengan ekspektasi tersebut (banyak komuter tetap memakai mobil pribadi). Konjungsi pertentangan yang tepat adalah ',
            },
            {text: 'Although', bold: true},
            {text: '.'},
          ],
        },
        {
          id: 'c-eng-2',
          titlePrefix: 'Contoh Soal 5.2 — Bahasa Inggris',
          metaBracket:
            '[PG Kompleks — Pilih dua benar | Critical Reading | IB MYP Language & Literature]',
          type: 'PGK',
          prompt: [
            {text: 'Read the excerpt: '},
            {
              text: '“Urban vertical farms use stacked layers and controlled water circulation to grow leafy greens using significantly less land and water than conventional open fields. However, high initial setup costs and continuous electricity demand for artificial lighting remain major challenges for small-scale adoption.”',
              italic: true,
            },
            {text: ' Choose '},
            {text: 'TWO', bold: true},
            {text: ' correct statements!'},
          ],
          options: [
            {
              letter: 'A',
              text: 'Vertical farming requires less land and water per unit area than traditional open-field farming.',
            },
            {
              letter: 'B',
              text: 'The passage claims vertical farming has zero energy costs and no financial barriers.',
            },
            {
              letter: 'C',
              text: 'High initial capital and ongoing electricity needs for lighting limit easy adoption by small operators.',
            },
            {
              letter: 'D',
              text: 'Open-field agriculture is described as completely impossible due to water shortages.',
            },
          ],
          correctLetters: ['A', 'C'],
          kunciPrefix: 'Kunci: A, C',
          pembahasan: [
            {
              text: 'Teks menyatakan efisiensi lahan dan air pada pertanian vertikal (A benar) serta hambatan biaya awal yang tinggi dan kebutuhan listrik untuk pencahayaan buatan bagi adopsi skala kecil (C benar).',
            },
          ],
        },
      ],
    },
  ],
  matrixHeading: '6. REKAPITULASI SPESIFIKASI UJIAN KATEGORI C',
  matrixHeaders: {
    mataPelajaran: 'Mata Pelajaran',
    jumlahSoal: 'Jumlah Soal Ujian',
    komposisiBentuk: 'Bentuk Instrumen',
    distribusiKognitif: 'Komposisi HOTS',
    durasiUjian: 'Durasi',
  },
  matrixRows: [
    {
      mataPelajaran: 'Matematika',
      jumlahSoal: '20 Soal Acak dari Bank Soal',
      komposisiBentuk: 'PG & PG Kompleks',
      distribusiKognitif: '80% HOTS / 20% MOTS',
      durasiUjian: '60 Menit',
    },
    {
      mataPelajaran: 'Ilmu Pengetahuan Alam (IPA)',
      jumlahSoal: '20 Soal Acak dari Bank Soal',
      komposisiBentuk: 'PG & PG Kompleks',
      distribusiKognitif: '80% HOTS / 20% MOTS',
      durasiUjian: '60 Menit',
    },
    {
      mataPelajaran: 'Ilmu Pengetahuan Sosial (IPS)',
      jumlahSoal: '20 Soal Acak dari Bank Soal',
      komposisiBentuk: 'PG & PG Kompleks',
      distribusiKognitif: '75% HOTS / 25% MOTS',
      durasiUjian: '60 Menit',
    },
    {
      mataPelajaran: 'Bahasa Indonesia',
      jumlahSoal: '20 Soal Acak dari Bank Soal',
      komposisiBentuk: 'PG & PG Kompleks',
      distribusiKognitif: '80% HOTS / 20% MOTS',
      durasiUjian: '60 Menit',
    },
    {
      mataPelajaran: 'Bahasa Inggris (English)',
      jumlahSoal: '20 Soal Acak dari Bank Soal',
      komposisiBentuk: 'PG & PG Kompleks',
      distribusiKognitif: '75% HOTS / 25% MOTS',
      durasiUjian: '60 Menit',
    },
  ],
  officialFooter: {
    establishedLabel: 'Ditetapkan secara resmi oleh:',
    committeeLabel: 'Tim Kurikulum & Asesmen Akademik',
    organizationLabel:
      'LKP Prestasi Nusantara — Asesmen Talenta Muda Akademik (ATMA)',
  },
};
