import {CategoryDocument} from './olympiad.types';

export const KATEGORI_B_DATA: CategoryDocument = {
  id: 'B',
  tabLabel: 'Kategori B',
  shortGradeLabel: 'SD / MI Kelas 4, 5, 6',
  pdfUrl:
    '/assets/aistudio/Silabus_Kisi_Kisi_dan_Contoh_Soal_Kategori_B_Semua_Mapel_ATMA_LKP_PRESTASI_NUSANTARA_b83ad1b0.pdf',
  pdfFileName:
    'Silabus_Kisi_Kisi_dan_Contoh_Soal_Kategori_B_Semua_Mapel_ATMA_LKP_PRESTASI_NUSANTARA.pdf',
  totalPages: 10,
  runningHeaderFooter:
    'Pedoman Silabus, Kisi-Kisi & Contoh Soal Olimpiade Kategori B (Multi-Mapel) | ATMA — LKP Prestasi Nusantara',
  institutionHeader: {
    superTitle: 'LEMBAGA KURSUS DAN PELATIHAN PENDIDIKAN NASIONAL',
    institutionName: 'LKP PRESTASI NUSANTARA',
    programName: 'ASESMEN TALENTA MUDA AKADEMIK (ATMA)',
    motto:
      '“Mengukur Potensi, Meraih Prestasi” — Panitia Pelaksana Olimpiade Akademik',
    referenceLabel: 'REFERENSI STANDAR PENDIDIKAN & PRESTASI:',
    references: [
      'Kemendikdasmen (Tut Wuri Handayani)',
      'Rumah Pendidikan',
      'Puspresnas (Pusat Prestasi Nasional)',
    ],
  },
  documentTitle:
    'PEDOMAN SILABUS, KISI-KISI, DAN CONTOH SOAL OLIMPIADE AKADEMIK',
  documentSubtitle:
    'Kategori B (Jenjang SD / MI Kelas Atas: Kelas 4, 5, dan 6) — Multi-Mata Pelajaran',
  metadataRows: [
    {label: 'Penyelenggara', value: 'LKP Prestasi Nusantara (ATMA)'},
    {label: 'Sasaran Peserta', value: 'Kategori B (SD / MI Kelas 4 – 6)'},
    {
      label: 'Cakupan Mapel',
      value: 'Matematika, IPA, IPS, B. Indonesia, B. Inggris',
    },
    {label: 'Level Kognitif', value: 'HOTS Olimpiade Nasional (L2 – L3)'},
    {
      label: 'Acuan Kurikulum',
      value: 'Kurikulum Merdeka, Cambridge, IB, Singapore',
    },
    {label: 'Format Ujian', value: '20 Soal Acak dari Bank Soal (PG & PGK)'},
  ],
  frameworkTitle:
    'Kerangka Desain Asesmen Kategori B (Upper Elementary Olympiad Standard):',
  frameworkSegments: [
    {
      text: 'Dokumen ini disusun sebagai acuan resmi bagi peserta, guru pembina, dan orang tua dalam mempersiapkan kompetisi akademik ',
    },
    {text: 'Kategori B (SD/MI Kelas Atas: Kelas 4, 5, dan 6)', bold: true},
    {
      text: '. Seluruh instrumen soal dikembangkan dari keterpaduan capaian ',
    },
    {text: 'Kurikulum Merdeka (Fase B dan Fase C)', bold: true},
    {
      text: ' dengan standar kompetisi internasional: pemodelan aljabar visual dan heuristik ',
    },
    {text: 'Singapore Curriculum', bold: true},
    {text: ', literasi sains eksperimental serta ketepatan berbahasa '},
    {text: 'Cambridge Primary Checkpoint', bold: true},
    {text: ', dan penalaran analitis lintas konteks '},
    {
      text: 'International Baccalaureate (IB PYP Exhibition Standard)',
      bold: true,
    },
    {text: '.'},
  ],
  subjects: [
    {
      key: 'matematika',
      shortLabel: 'Matematika',
      heading:
        '1. MATA PELAJARAN MATEMATIKA — KATEGORI B (SD / MI KELAS ATAS)',
      syllabusSubheading: 'A. Silabus & Kisi-Kisi Kompetensi Matematika',
      tableHeaders: {
        no: 'No.',
        domain: 'Domain / Lingkup Materi',
        submateri: 'Submateri & Ruang Lingkup Silabus',
        indikator: 'Indikator Pencapaian Kompetensi (Kisi-Kisi)',
        bobot: 'Level & Bobot',
      },
      syllabusRows: [
        {
          no: 1,
          domain: 'Teori Bilangan & Aritmetika',
          submateri: [
            {
              text: 'Operasi bilangan bulat, pecahan biasa/campuran, desimal, dan persen; FPB dan KPK dalam soal cerita kompleks; keterbagian (habis dibagi 2, 3, 4, 5, 8, 9, 11); bilangan prima, faktorisasi prima, kuadrat, dan kubik; perbandingan senilai dan berbalik nilai.',
            },
          ],
          indikator: [
            {
              text: 'Menentukan sisa pembagian bilangan berpangkat/besar menggunakan pola keterbagian, memecahkan soal KPK-FPB bertingkat, dan menyelesaikan perbandingan tiga besaran.',
            },
          ],
          bobot: 'L2 – L3 (30%)',
        },
        {
          no: 2,
          domain: 'Aljabar & Pemodelan Visual',
          submateri: [
            {
              text: 'Barisan aritmetika dan geometri dasar; deret teleskopik sederhana; persamaan linear satu variabel dan sistem dua persamaan sederhana (metode batang/substitusi); aritmetika sosial (diskon bertingkat, untung-rugi); kecepatan, jarak, dan waktu berpapasan/menyusul.',
            },
          ],
          indikator: [
            {
              text: 'Menyelesaikan masalah selisih umur, waktu berpapasan dua kendaraan berbeda kecepatan, serta menentukan nilai variabel menggunakan model kesetimbangan aljabar.',
            },
          ],
          bobot: 'L3 (25%)',
        },
        {
          no: 3,
          domain: 'Geometri & Pengukuran',
          submateri: [
            {
              text: 'Sudut pada garis sejajar dan segitiga; luas serta keliling bangun datar gabungan (segitiga, trapesium, belah ketupat, layang-layang, lingkaran); kesebangunan dasar; volume dan luas permukaan kubus, balok, prisma, dan tabung; debit dan konversi satuan.',
            },
          ],
          indikator: [
            {
              text: 'Menghitung luas daerah berarsir pada bangun gabungan tanpa rumus rumit (metode pemotongan dan pergeseran luas) serta menentukan tinggi kenaikan air dalam wadah.',
            },
          ],
          bobot: 'L3 (25%)',
        },
        {
          no: 4,
          domain: 'Statistika & Kombinatorika',
          submateri: [
            {text: 'Rata-rata gabungan ('},
            {text: 'weighted mean', italic: true},
            {
              text: '), median, dan modus; diagram batang, garis, dan lingkaran; kaidah pencacahan (aturan perkalian dan penjumlahan); permutasi/kombinasi sederhana; prinsip sarang merpati (',
            },
            {text: 'Pigeonhole Principle', italic: true},
            {text: ') dan peluang dasar.'},
          ],
          indikator: [
            {
              text: 'Menentukan nilai data yang hilang dari perubahan nilai rata-rata, menghitung banyaknya bilangan yang dapat disusun dengan syarat tertentu, dan menganalisis diagram lingkaran.',
            },
          ],
          bobot: 'L3 (20%)',
        },
      ],
      questionsSubheading: 'B. Contoh Soal HOTS Matematika Kategori B',
      questions: [
        {
          id: 'b-mat-1',
          titlePrefix: 'Contoh Soal 1.1 — Matematika',
          metaBracket:
            '[Pilihan Ganda | Domain: Teori Bilangan & Keterbagian | Pendekatan: Singapore Heuristics]',
          type: 'PG',
          prompt: [
            {text: 'Diketahui bilangan enam angka '},
            {text: '73A48B', bold: true},
            {text: ' habis dibagi oleh '},
            {text: '45', bold: true},
            {text: '. Jika '},
            {text: 'A', bold: true},
            {text: ' dan '},
            {text: 'B', bold: true},
            {
              text: ' merupakan angka-angka yang berbeda, berapakah nilai terbesar yang mungkin dari ',
            },
            {text: 'A + B', bold: true},
            {text: '?'},
          ],
          options: [
            {letter: 'A', text: '9'},
            {letter: 'B', text: '10'},
            {letter: 'C', text: '14'},
            {letter: 'D', text: '18'},
          ],
          correctLetters: ['C'],
          kunciPrefix: 'Kunci: C (14)',
          pembahasan: [
            {
              text: 'Agar habis dibagi 45, bilangan harus habis dibagi 5 dan 9. Syarat habis dibagi 5: ',
            },
            {text: 'B = 0', bold: true},
            {text: ' atau '},
            {text: 'B = 5', bold: true},
            {
              text: '. Syarat habis dibagi 9: jumlah digit = 7 + 3 + A + 4 + 8 + B = 22 + A + B harus kelipatan 9. Jika B = 5, maka 27 + A kelipatan 9 sehingga A = 0 atau A = 9. Karena A ≠ B dan dicari A + B terbesar, dipilih A = 9 dan B = 5, sehingga ',
            },
            {text: 'A + B = 14', bold: true},
            {text: '.'},
          ],
        },
        {
          id: 'b-mat-2',
          titlePrefix: 'Contoh Soal 1.2 — Matematika',
          metaBracket:
            '[PG Kompleks — Pilih dua jawaban benar | Domain: Statistika & Rata-Rata | Pendekatan: Kurikulum Merdeka]',
          type: 'PGK',
          prompt: [
            {
              text: 'Nilai rata-rata ulangan Matematika 14 siswa adalah 78. Ketika nilai dua siswa susulan—Rani dan Bagas—digabungkan, nilai rata-rata seluruh kelas naik menjadi 79,5. Diketahui nilai Rani 6 poin lebih tinggi daripada nilai Bagas. Pilihlah ',
            },
            {text: 'DUA', bold: true},
            {text: ' pernyataan yang '},
            {text: 'BENAR', bold: true},
            {text: '!'},
          ],
          options: [
            {letter: 'A', text: 'Jumlah nilai Rani dan Bagas adalah 180.'},
            {letter: 'B', text: 'Nilai Rani adalah 96.'},
            {letter: 'C', text: 'Nilai Bagas adalah 87.'},
            {letter: 'D', text: 'Rata-rata nilai Rani dan Bagas adalah 85.'},
          ],
          correctLetters: ['A', 'C'],
          kunciPrefix: 'Kunci: A, C',
          pembahasan: [
            {
              text: 'Total nilai 14 siswa = 14 × 78 = 1.092. Total nilai 16 siswa = 16 × 79,5 = 1.272. Jumlah nilai Rani + Bagas = 1.272 − 1.092 = ',
            },
            {text: '180', bold: true},
            {
              text: ' (A benar). Karena Rani − Bagas = 6, maka nilai Bagas = (180 − 6) ÷ 2 = ',
            },
            {text: '87', bold: true},
            {text: ' (C benar) dan nilai Rani = 93.'},
          ],
        },
      ],
    },
    {
      key: 'ipa',
      shortLabel: 'IPA',
      heading: '2. MATA PELAJARAN ILMU PENGETAHUAN ALAM (IPA) — KATEGORI B',
      syllabusSubheading: 'A. Silabus & Kisi-Kisi Kompetensi IPA',
      tableHeaders: {
        no: 'No.',
        domain: 'Domain / Lingkup Materi',
        submateri: 'Submateri & Ruang Lingkup Silabus',
        indikator: 'Indikator Pencapaian Kompetensi (Kisi-Kisi)',
        bobot: 'Level & Bobot',
      },
      syllabusRows: [
        {
          no: 1,
          domain: 'Struktur & Fungsi Sistem Organ',
          submateri: [
            {
              text: 'Sistem gerak manusia (tulang, sendi, otot); sistem pernapasan, pencernaan (enzim dasar), dan peredaran darah manusia; perkembangbiakan tumbuhan (generatif & vegetatif) dan hewan; adaptasi morfologi, fisiologi, dan tingkah laku makhluk hidup.',
            },
          ],
          indikator: [
            {
              text: 'Menganalisis gangguan sistem organ berdasarkan gejala klinis/studi kasus, menentukan mekanisme penyerbukan atau perkembangbiakan vegetatif, dan mengaitkan bentuk adaptasi dengan habitat.',
            },
          ],
          bobot: 'L2 – L3 (30%)',
        },
        {
          no: 2,
          domain: 'Ekologi & Pelestarian Lingkungan',
          submateri: [
            {
              text: 'Rantai makanan dan jaring-jaring makanan; piramida energi dasar; simbiosis (mutualisme, komensalisme, parasitisme); siklus air dan dampaknya; pencemaran lingkungan, erosi, abrasi, serta konservasi keanekaragaman hayati.',
            },
          ],
          indikator: [
            {
              text: 'Memprediksi ketidakseimbangan populasi pada jaring-jaring makanan apabila salah satu komponen punah atau meledak populasinya.',
            },
          ],
          bobot: 'L3 (25%)',
        },
        {
          no: 3,
          domain: 'Materi, Kalor & Mekanika Dasar',
          submateri: [
            {
              text: 'Perubahan wujud zat dan perpindahan kalor (konduksi, konveksi, radiasi); pemuaian dan penyusutan benda; gaya dan gerak (gaya gesek, gravitasi, pegas, magnet); pesawat sederhana dasar (tuas, katrol, bidang miring).',
            },
          ],
          indikator: [
            {
              text: 'Menentukan jenis perpindahan kalor pada rancangan alat rumah tangga/eksperimen dan menganalisis pengaruh gaya terhadap percepatan atau bentuk benda.',
            },
          ],
          bobot: 'L2 – L3 (25%)',
        },
        {
          no: 4,
          domain: 'Energi, Listrik, Cahaya & Tata Surya',
          submateri: [
            {
              text: 'Rangkaian listrik seri, paralel, dan campuran sederhana; sifat-sifat cahaya (pemantulan, pembiasan, dispersi) dan alat optik sederhana; energi terbarukan; rotasi dan revolusi Bumi-Bulan (gerhana, fase bulan, perubahan musim).',
            },
          ],
          indikator: [
            {
              text: 'Menganalisis nyala lampu pada rangkaian listrik campuran ketika salah satu sakelar diputus/dihubungkan serta menentukan posisi Matahari–Bumi–Bulan pada peristiwa gerhana.',
            },
          ],
          bobot: 'L3 (20%)',
        },
      ],
      questionsSubheading: 'B. Contoh Soal HOTS IPA Kategori B',
      questions: [
        {
          id: 'b-ipa-1',
          titlePrefix: 'Contoh Soal 2.1 — IPA',
          metaBracket:
            '[Pilihan Ganda | Domain: Ekologi & Jaring Makanan | Pendekatan: IB PYP Inquiry]',
          type: 'PG',
          prompt: [
            {text: 'Dalam suatu ekosistem sawah terdapat rantai makanan: '},
            {
              text: 'Tanaman Padi → Tikus Sawah → Ular Sawah → Elang',
              italic: true,
            },
            {
              text: '. Akibat perburuan liar, populasi ular sawah menurun drastis hingga hampir punah. Dampak jangka pendek yang paling logis terjadi pada ekosistem tersebut adalah ....',
            },
          ],
          options: [
            {
              letter: 'A',
              text: 'Populasi tanaman padi meningkat pesat karena tidak ada predator.',
            },
            {
              letter: 'B',
              text: 'Populasi elang bertambah banyak karena sumber makanannya melimpah.',
            },
            {
              letter: 'C',
              text: 'Populasi tikus sawah melonjak tajam sehingga hasil panen padi merosot drastis.',
            },
            {
              letter: 'D',
              text: 'Tikus sawah berubah menjadi pemakan daging dan memangsa burung elang.',
            },
          ],
          correctLetters: ['C'],
          kunciPrefix: 'Kunci: C',
          pembahasan: [
            {
              text: 'Penurunan populasi ular sawah (predator tikus) menyebabkan populasi ',
            },
            {text: 'tikus sawah melonjak tajam', bold: true},
            {
              text: ' tanpa pengendali alami, sehingga konsumsi terhadap tanaman padi meningkat dan ',
            },
            {text: 'hasil panen padi merosot', bold: true},
            {text: '.'},
          ],
        },
        {
          id: 'b-ipa-2',
          titlePrefix: 'Contoh Soal 2.2 — IPA',
          metaBracket:
            '[PG Kompleks — Pilih dua jawaban benar | Domain: Kalor & Sifat Bahan | Pendekatan: Cambridge Primary Checkpoint]',
          type: 'PGK',
          prompt: [
            {
              text: 'Seorang siswa melakukan percobaan dengan memasang rel kereta api mini dari batang logam tanpa celah sambungan, lalu memanaskan seluruh batang logam tersebut menggunakan lampu spiritus selama 10 menit. Pilihlah ',
            },
            {text: 'DUA', bold: true},
            {text: ' kesimpulan ilmiah yang '},
            {text: 'BENAR', bold: true},
            {text: '!'},
          ],
          options: [
            {
              letter: 'A',
              text: 'Batang logam mengalami pemuaian panjang akibat menerima energi kalor sehingga rel melengkung.',
            },
            {
              letter: 'B',
              text: 'Batang logam menyusut memendek ketika dipanaskan pada suhu tinggi.',
            },
            {
              letter: 'C',
              text: 'Celah sambungan pada rel kereta api nyata berfungsi memberi ruang muai saat suhu udara siang hari meningkat.',
            },
            {
              letter: 'D',
              text: 'Perpindahan panas di sepanjang batang logam padat tersebut terjadi secara konveksi.',
            },
          ],
          correctLetters: ['A', 'C'],
          kunciPrefix: 'Kunci: A, C',
          pembahasan: [
            {text: 'Logam yang dipanaskan mengalami '},
            {text: 'pemuaian panjang', bold: true},
            {
              text: ' sehingga jika tidak diberi celah akan melengkung (A benar). Itulah sebabnya rel kereta api nyata selalu diberi celah pemuaian (C benar). Perpindahan panas pada logam padat berlangsung secara ',
            },
            {text: 'konduksi', italic: true},
            {text: ', bukan konveksi.'},
          ],
        },
      ],
    },
    {
      key: 'ips',
      shortLabel: 'IPS',
      heading: '3. MATA PELAJARAN ILMU PENGETAHUAN SOSIAL (IPS) — KATEGORI B',
      syllabusSubheading: 'A. Silabus & Kisi-Kisi Kompetensi IPS',
      tableHeaders: {
        no: 'No.',
        domain: 'Domain / Lingkup Materi',
        submateri: 'Submateri & Ruang Lingkup Silabus',
        indikator: 'Indikator Pencapaian Kompetensi (Kisi-Kisi)',
        bobot: 'Level & Bobot',
      },
      syllabusRows: [
        {
          no: 1,
          domain: 'Geografi Indonesia & Kawasan ASEAN',
          submateri: [
            {
              text: 'Letak astronomis dan geografis Indonesia; pembagian zona waktu (WIB, WITA, WIT); unsur peta (skala, simbol, legenda, koordinat); kenampakan alam dan sumber daya alam unggulan; karakter geografis dan kerja sama negara-negara ASEAN.',
            },
          ],
          indikator: [
            {
              text: 'Menghitung perbedaan waktu antarwilayah di Indonesia berdasarkan selisih garis bujur, menentukan jarak sebenarnya menggunakan skala peta, dan menganalisis potensi ekonomi kawasan ASEAN.',
            },
          ],
          bobot: 'L2 – L3 (30%)',
        },
        {
          no: 2,
          domain: 'Sejarah Perjuangan Bangsa',
          submateri: [
            {
              text: 'Kerajaan Hindu-Buddha dan Islam di Nusantara beserta peninggalannya; perlawanan rakyat daerah terhadap kolonialisme; pergerakan nasional (Budi Utomo, Sumpah Pemuda 1928); peristiwa sekitar Proklamasi Kemerdekaan 17 Agustus 1945 dan upaya mempertahankan kemerdekaan.',
            },
          ],
          indikator: [
            {
              text: 'Menganalisis faktor pendorong lahirnya pergerakan nasional, menyimpulkan nilai persatuan peristiwa Rengasdengklok dan Proklamasi, serta mengidentifikasi warisan budaya kerajaan Nusantara.',
            },
          ],
          bobot: 'L2 – L3 (25%)',
        },
        {
          no: 3,
          domain: 'Sosiologi & Dinamika Budaya',
          submateri: [
            {
              text: 'Interaksi sosial (asosiatif dan disosiatif); interaksi manusia dengan lingkungan alam dan dampaknya; keragaman sosial budaya Nusantara; modernisasi, globalisasi, dan pelestarian kearifan lokal.',
            },
          ],
          indikator: [
            {
              text: 'Mengklasifikasikan bentuk interaksi sosial dalam studi kasus masyarakat dan merumuskan solusi pelestarian budaya lokal di tengah arus globalisasi.',
            },
          ],
          bobot: 'L2 – L3 (20%)',
        },
        {
          no: 4,
          domain: 'Ekonomi & Kegiatan Usaha',
          submateri: [
            {
              text: 'Kegiatan ekonomi (produksi, distribusi, konsumsi); jenis usaha ekonomi masyarakat (agraris, ekstraktif, industri, jasa, perdagangan); badan usaha (BUMN, BUMS, Koperasi); kegiatan ekspor dan impor antarnegara.',
            },
          ],
          indikator: [
            {
              text: 'Menganalisis peran pelaku rantai distribusi barang dari produsen hingga konsumen serta dampak kegiatan ekspor-impor terhadap perekonomian nasional.',
            },
          ],
          bobot: 'L2 – L3 (25%)',
        },
      ],
      questionsSubheading: 'B. Contoh Soal HOTS IPS Kategori B',
      questions: [
        {
          id: 'b-ips-1',
          titlePrefix: 'Contoh Soal 3.1 — IPS',
          metaBracket:
            '[Pilihan Ganda | Domain: Geografi & Zona Waktu | Pendekatan: Kurikulum Merdeka]',
          type: 'PG',
          prompt: [
            {
              text: 'Sebuah pesawat terbang lepas landas dari Bandar Udara Soekarno-Hatta, Tangerang (zona ',
            },
            {text: 'WIB', bold: true},
            {text: ') pada pukul '},
            {text: '07.30 WIB', bold: true},
            {text: ' menuju Bandar Udara Sentani, Jayapura (zona '},
            {text: 'WIT', bold: true},
            {text: '). Jika lama penerbangan langsung tersebut adalah '},
            {text: '5 jam 15 menit', bold: true},
            {
              text: ', pukul berapakah pesawat tersebut mendarat menurut waktu setempat di Jayapura?',
            },
          ],
          options: [
            {letter: 'A', text: '12.45 WIT'},
            {letter: 'B', text: '13.45 WIT'},
            {letter: 'C', text: '14.45 WIT'},
            {letter: 'D', text: '10.45 WIT'},
          ],
          correctLetters: ['C'],
          kunciPrefix: 'Kunci: C (14.45 WIT)',
          pembahasan: [
            {
              text: 'Waktu tiba dalam WIB = 07.30 + 5 jam 15 menit = 12.45 WIB. Karena selisih waktu antara WIT (UTC+9) dan WIB (UTC+7) adalah ',
            },
            {text: '+2 jam', bold: true},
            {text: ', maka waktu setempat di Jayapura adalah 12.45 + 2 jam = '},
            {text: '14.45 WIT', bold: true},
            {text: '.'},
          ],
        },
        {
          id: 'b-ips-2',
          titlePrefix: 'Contoh Soal 3.2 — IPS',
          metaBracket:
            '[PG Kompleks — Pilih dua jawaban benar | Domain: Sejarah Pergerakan Nasional | Pendekatan: IB PYP]',
          type: 'PGK',
          prompt: [
            {
              text: 'Peristiwa Kongres Pemuda II tanggal 28 Oktober 1928 melahirkan ikrar Sumpah Pemuda yang menjadi tonggak sejarah persatuan Indonesia. Pilihlah ',
            },
            {text: 'DUA', bold: true},
            {text: ' pernyataan yang '},
            {text: 'BENAR', bold: true},
            {text: ' mengenai makna strategis Sumpah Pemuda 1928!'},
          ],
          options: [
            {
              letter: 'A',
              text: 'Mengubah sifat perjuangan bangsa yang semula bersifat kedaerahan menjadi persatuan nasional yang terorganisasi.',
            },
            {
              letter: 'B',
              text: 'Menandai berakhirnya seluruh penjajahan asing di wilayah Indonesia pada tahun 1928.',
            },
            {
              letter: 'C',
              text: 'Meneguhkan bahasa Indonesia sebagai bahasa persatuan yang menjembatani komunikasi antarsuku di Nusantara.',
            },
            {
              letter: 'D',
              text: 'Menghapuskan seluruh bahasa daerah dan pakaian adat dari kehidupan masyarakat Indonesia.',
            },
          ],
          correctLetters: ['A', 'C'],
          kunciPrefix: 'Kunci: A, C',
          pembahasan: [
            {
              text: 'Sumpah Pemuda 1928 menyatukan pergerakan pemuda yang sebelumnya terpecah-pecah secara kedaerahan (A benar) serta mengukuhkan bahasa Indonesia sebagai bahasa pemersatu bangsa (C benar).',
            },
          ],
        },
      ],
    },
    {
      key: 'bahasa-indonesia',
      shortLabel: 'B. Indonesia',
      heading:
        '4. MATA PELAJARAN BAHASA INDONESIA — KATEGORI B (SD / MI KELAS ATAS)',
      syllabusSubheading: 'A. Silabus & Kisi-Kisi Kompetensi Bahasa Indonesia',
      tableHeaders: {
        no: 'No.',
        domain: 'Domain / Lingkup Materi',
        submateri: 'Submateri & Ruang Lingkup Silabus',
        indikator: 'Indikator Pencapaian Kompetensi (Kisi-Kisi)',
        bobot: 'Level & Bobot',
      },
      syllabusRows: [
        {
          no: 1,
          domain: 'Kaidah Ejaan Mutakhir (EYD V) & KBBI VI',
          submateri: [
            {
              text: 'Penulisan huruf kapital pada judul karangan, nama lembaga, dan unsur geografi; huruf miring untuk istilah asing dan judul buku; penulisan bentuk terikat (',
            },
            {text: 'pasca-, antar-, semi-, non-', italic: true},
            {text: '); partikel '},
            {text: 'pun', italic: true},
            {
              text: '; penulisan bilangan di awal kalimat; singkatan umum dan daftar pustaka.',
            },
          ],
          indikator: [
            {
              text: 'Menyunting kesalahan ejaan, kapitalisasi judul, gabungan kata terikat, singkatan baku, serta tanda baca titik koma dan tanda petik dalam teks.',
            },
          ],
          bobot: 'L2 – L3 (25%)',
        },
        {
          no: 2,
          domain: 'Morfologi & Sintaksis Kalimat Efektif',
          submateri: [
            {text: 'Peluluhan awalan '},
            {text: 'meN-', italic: true},
            {
              text: ' pada kata dasar berklaster vs. konsonan tunggal; konfiks ',
            },
            {text: 'ke-...-an', italic: true},
            {text: ' dan '},
            {text: 'meng-...-kan', italic: true},
            {text: ' vs. '},
            {text: 'meng-...-i', italic: true},
            {
              text: '; perbaikan kalimat rancu tanpa subjek akibat preposisi; konjungsi korelatif; transformasi kalimat pasif persona pertama/kedua; koherensi paragraf.',
            },
          ],
          indikator: [
            {text: 'Menentukan bentuk afiksasi baku ('},
            {
              text: 'mengklasifikasi, menyurvei, mengubah, memperhatikan',
              italic: true,
            },
            {
              text: '), memperbaiki kalimat rancu tidak bersubjek, dan mendeteksi kalimat sumbang.',
            },
          ],
          bobot: 'L3 (25%)',
        },
        {
          no: 3,
          domain: 'Semantik, Relasi Makna & Peribahasa',
          submateri: [
            {
              text: 'Polisemi vs. homonimi, homofon, dan homograf; ketepatan makna leksikal KBBI (',
            },
            {text: 'acuh vs. tak acuh, selektif, autentik', italic: true},
            {
              text: '); analogi hubungan makna kata; ungkapan idiomatik dan peribahasa kontekstual.',
            },
          ],
          indikator: [
            {
              text: 'Membedakan gejala polisemi dan homograf dalam konteks kalimat, melengkapi analogi istilah ilmiah/sastra, serta menafsirkan makna idiom dan peribahasa.',
            },
          ],
          bobot: 'L2 – L3 (25%)',
        },
        {
          no: 4,
          domain: 'Literasi Teks Nonsastra & Kritik Sastra',
          submateri: [
            {
              text: 'Paragraf deduktif, induktif, dan campuran; penalaran silogisme deduktif dan matriks logika; fakta vs. opini dalam teks campuran; perbandingan fokus dua teks berita; unsur intrinsik cerpen anak, sudut pandang, gurindam vs. pantun, serta majas metafora dan apostrof dalam puisi.',
            },
          ],
          indikator: [
            {
              text: 'Menarik simpulan kausalitas teks eksposisi ilmiah, membedakan struktur gurindam dan pantun, mengidentifikasi majas puisi, dan memecahkan matriks penalaran literasi.',
            },
          ],
          bobot: 'L3 (25%)',
        },
      ],
      questionsSubheading: 'B. Contoh Soal HOTS Bahasa Indonesia Kategori B',
      questions: [
        {
          id: 'b-bind-1',
          titlePrefix: 'Contoh Soal 4.1 — Bahasa Indonesia',
          metaBracket:
            '[Pilihan Ganda | Domain: Morfologi & Sintaksis | Pendekatan: Kurikulum Merdeka]',
          type: 'PG',
          prompt: [
            {text: 'Cermati kalimat berikut: '},
            {
              text: '“Dalam laporan percobaan itu membuktikan bahwa air cucian beras mampu ______ (subur) tanaman cabai serta ______ (ubah) struktur tanah menjadi lebih gembur.”',
              italic: true,
            },
            {
              text: ' Perbaikan awal kalimat dan bentuk kata berimbuhan baku yang paling tepat adalah ....',
            },
          ],
          options: [
            {
              letter: 'A',
              text: 'Dalam laporan percobaan itu membuktikan — menyuburkan — merubah',
            },
            {
              letter: 'B',
              text: 'Di dalam laporan percobaan itu membuktikan — mensuburkan — mengubah',
            },
            {
              letter: 'C',
              text: 'Laporan percobaan itu membuktikan — menyuburkan — mengubah',
            },
            {
              letter: 'D',
              text: 'Laporan percobaan itu membuktikan — mensuburkan — merubah',
            },
          ],
          correctLetters: ['C'],
          kunciPrefix: 'Kunci: C',
          pembahasan: [
            {text: 'Preposisi '},
            {text: 'Dalam', italic: true},
            {text: ' di awal kalimat harus dihilangkan agar frasa '},
            {text: 'Laporan percobaan itu', italic: true},
            {text: ' berfungsi sebagai Subjek. Kata dasar '},
            {text: 'subur', italic: true},
            {text: ' luluh menjadi '},
            {text: 'menyuburkan', bold: true},
            {text: ', dan kata dasar '},
            {text: 'ubah', italic: true},
            {text: ' berimbuhan '},
            {text: 'meN-', italic: true},
            {text: ' menjadi '},
            {text: 'mengubah', bold: true},
            {text: ' (bukan '},
            {text: 'merubah', italic: true},
            {text: ').'},
          ],
        },
        {
          id: 'b-bind-2',
          titlePrefix: 'Contoh Soal 4.2 — Bahasa Indonesia',
          metaBracket:
            '[PG Kompleks — Pilih dua jawaban benar | Domain: Literasi Fakta-Opini | Pendekatan: Cambridge International]',
          type: 'PGK',
          prompt: [
            {text: 'Cermati kutipan teks berikut: '},
            {
              text: '“(1) Danau Toba terletak di Provinsi Sumatera Utara dengan Pulau Samosir di bagian tengahnya. (2) Danau vulkanik ini terbentuk akibat letusan supervulkan puluhan ribu tahun silam. (3) Pemandangan kabut pagi di atas Danau Toba merupakan panorama alam yang paling memukau di seluruh dunia. (4) Suasana tenang di tepi danau terasa jauh lebih menenangkan dibandingkan destinasi wisata mana pun.”',
              italic: true,
            },
            {text: ' Pilihlah '},
            {text: 'DUA', bold: true},
            {text: ' kalimat yang merupakan pernyataan '},
            {text: 'OPINI', bold: true},
            {text: '!'},
          ],
          options: [
            {letter: 'A', text: 'Kalimat (1)'},
            {letter: 'B', text: 'Kalimat (2)'},
            {letter: 'C', text: 'Kalimat (3)'},
            {letter: 'D', text: 'Kalimat (4)'},
          ],
          correctLetters: ['C', 'D'],
          kunciPrefix: 'Kunci: C, D',
          pembahasan: [
            {
              text: 'Kalimat (1) dan (2) memuat data geografis dan geologis objektif (',
            },
            {text: 'fakta', bold: true},
            {
              text: '), sedangkan kalimat (3) dan (4) memuat penilaian subjektif penulis (',
            },
            {text: 'paling memukau, jauh lebih menenangkan', italic: true},
            {text: ') yang tergolong '},
            {text: 'opini', bold: true},
            {text: '.'},
          ],
        },
      ],
    },
    {
      key: 'bahasa-inggris',
      shortLabel: 'B. Inggris',
      heading:
        '5. MATA PELAJARAN BAHASA INGGRIS (ENGLISH) — KATEGORI B',
      syllabusSubheading: 'A. Silabus & Kisi-Kisi Kompetensi Bahasa Inggris',
      tableHeaders: {
        no: 'No.',
        domain: 'Domain / Lingkup Materi',
        submateri: 'Submateri & Ruang Lingkup Silabus',
        indikator: 'Indikator Pencapaian Kompetensi (Kisi-Kisi)',
        bobot: 'Level & Bobot',
      },
      syllabusRows: [
        {
          no: 1,
          domain: 'Vocabulary in Context & Word Formation',
          submateri: [
            {
              text: 'Synonyms, antonyms, homophones, compound nouns, prefixes/suffixes (',
            },
            {text: 'un-, dis-, re-, -ful, -less', italic: true},
            {
              text: '), phrasal verbs in daily life, collocations, and common English idioms for young learners.',
            },
          ],
          indikator: [
            {
              text: 'Menentukan makna kata berafiks atau idiom dari petunjuk konteks kalimat (',
            },
            {text: 'context clues', italic: true},
            {text: ') serta memilih padanan kata yang tepat secara semantik.'},
          ],
          bobot: 'L2 – L3 (25%)',
        },
        {
          no: 2,
          domain: 'Grammar & Sentence Mechanics',
          submateri: [
            {
              text: 'Tenses (Simple Present, Present Continuous, Simple Past, Past Continuous, Present Perfect, Future with ',
            },
            {text: 'will/going to', italic: true},
            {
              text: '); degrees of comparison (comparative & superlative); countable/uncountable nouns & quantifiers (',
            },
            {text: 'much, many, a few, a little', italic: true},
            {text: '); modal verbs ('},
            {text: 'must, should, have to, might', italic: true},
            {text: '); conjunctions ('},
            {text: 'although, because, unless, while', italic: true},
            {text: '); passive voice (Simple Present & Simple Past).'},
          ],
          indikator: [
            {
              text: 'Menyunting kesalahan tata bahasa pada kalimat majemuk bertingkat, mengubah kalimat aktif ke pasif sederhana, dan melengkapi bentuk perbandingan bertingkat.',
            },
          ],
          bobot: 'L2 – L3 (30%)',
        },
        {
          no: 3,
          domain: 'Functional Discourse & Dialogue',
          submateri: [
            {
              text: 'Asking for and giving directions, making suggestions, expressing agreement/disagreement politely, apologizing, asking for permission, and jumbled dialogue arrangement.',
            },
          ],
          indikator: [
            {
              text: 'Menyusun dialog acak menjadi percakapan transaksional yang koheren dan memilih respons pragmatis yang paling santun sesuai konteks.',
            },
          ],
          bobot: 'L2 (20%)',
        },
        {
          no: 4,
          domain: 'Reading Comprehension & Critical Inference',
          submateri: [
            {
              text: 'Narrative texts (fables, folktales, adventure stories), descriptive & report texts (science, environment, inventions), procedural texts, announcements, and graphic organizers/timetables.',
            },
          ],
          indikator: [
            {text: 'Menemukan gagasan utama, referensi kata ganti ('},
            {text: 'pronoun reference', italic: true},
            {
              text: '), amanat cerita naratif, serta menarik kesimpulan tersirat dari teks ekspositori sains.',
            },
          ],
          bobot: 'L3 (25%)',
        },
      ],
      questionsSubheading: 'B. Contoh Soal HOTS Bahasa Inggris Kategori B',
      questions: [
        {
          id: 'b-eng-1',
          titlePrefix: 'Contoh Soal 5.1 — Bahasa Inggris',
          metaBracket:
            '[Pilihan Ganda | Domain: Grammar & Tenses | Pendekatan: Cambridge Flyers–KET]',
          type: 'PG',
          prompt: [
            {
              text: 'Complete the sentence with the most accurate grammatical structure: ',
            },
            {
              text: '“While the young scientists ______ the water samples in the laboratory yesterday afternoon, the electricity suddenly ______ out.”',
              italic: true,
            },
          ],
          options: [
            {letter: 'A', text: 'examined — goes'},
            {letter: 'B', text: 'are examining — went'},
            {letter: 'C', text: 'were examining — went'},
            {letter: 'D', text: 'were examining — was going'},
          ],
          correctLetters: ['C'],
          kunciPrefix: 'Kunci: C (were examining — went)',
          pembahasan: [
            {text: 'Aktivitas yang sedang berlangsung di masa lampau ('},
            {text: 'Past Continuous: were examining', italic: true},
            {text: ') disela oleh kejadian singkat di masa lampau ('},
            {text: 'Simple Past: went out', italic: true},
            {text: ').'},
          ],
        },
        {
          id: 'b-eng-2',
          titlePrefix: 'Contoh Soal 5.2 — Bahasa Inggris',
          metaBracket:
            '[PG Kompleks — Pilih dua jawaban benar | Domain: Reading Inference | Pendekatan: Cambridge Primary Checkpoint]',
          type: 'PGK',
          prompt: [
            {text: 'Read the short passage: '},
            {
              text: '“Mangrove forests grow along tropical coastlines where freshwater rivers meet salty ocean tides. Their tangled roots trap sediment, protect coastal villages from giant storm waves, and serve as nurseries for young fish and crabs. Unfortunately, clearing mangroves for coastal construction leaves shorelines vulnerable to severe erosion.”',
              italic: true,
            },
            {text: ' Choose '},
            {text: 'TWO', bold: true},
            {text: ' correct conclusions!'},
          ],
          options: [
            {
              letter: 'A',
              text: 'Mangrove roots play a crucial role in preventing coastal erosion and sheltering marine life.',
            },
            {
              letter: 'B',
              text: 'Mangroves can only survive in high-altitude mountains far away from seawater.',
            },
            {
              letter: 'C',
              text: 'Destroying mangrove ecosystems increases the risk of shoreline damage during storms.',
            },
            {
              letter: 'D',
              text: 'Young fish and crabs avoid mangrove roots because the water is completely frozen.',
            },
          ],
          correctLetters: ['A', 'C'],
          kunciPrefix: 'Kunci: A, C',
          pembahasan: [
            {
              text: 'Akar bakau menahan sedimen, melindungi desa pesisir dari gelombang badai, dan menjadi tempat pembesaran ikan/kepiting muda (A benar), sedangkan pembukaan hutan bakau membuat garis pantai rentan terhadap erosi berat (C benar).',
            },
          ],
        },
      ],
    },
  ],
  matrixHeading:
    '6. MATRIKS REKAPITULASI SPESIFIKASI UJIAN OLIMPIADE KATEGORI B',
  matrixHeaders: {
    mataPelajaran: 'Mata Pelajaran',
    jumlahSoal: 'Jumlah Soal Ujian',
    komposisiBentuk: 'Komposisi Bentuk Soal',
    distribusiKognitif: 'Distribusi Kognitif',
    durasiUjian: 'Durasi Ujian',
  },
  matrixRows: [
    {
      mataPelajaran: 'Matematika',
      jumlahSoal: '20 Soal Acak dari Bank Soal',
      komposisiBentuk: '80% PG + 20% PG Kompleks',
      distribusiKognitif: '20% MOTS / 80% HOTS',
      durasiUjian: '60 Menit',
    },
    {
      mataPelajaran: 'Ilmu Pengetahuan Alam (IPA)',
      jumlahSoal: '20 Soal Acak dari Bank Soal',
      komposisiBentuk: '80% PG + 20% PG Kompleks',
      distribusiKognitif: '20% MOTS / 80% HOTS',
      durasiUjian: '60 Menit',
    },
    {
      mataPelajaran: 'Ilmu Pengetahuan Sosial (IPS)',
      jumlahSoal: '20 Soal Acak dari Bank Soal',
      komposisiBentuk: '80% PG + 20% PG Kompleks',
      distribusiKognitif: '25% MOTS / 75% HOTS',
      durasiUjian: '60 Menit',
    },
    {
      mataPelajaran: 'Bahasa Indonesia',
      jumlahSoal: '20 Soal Acak dari Bank Soal',
      komposisiBentuk: '80% PG + 20% PG Kompleks',
      distribusiKognitif: '20% MOTS / 80% HOTS',
      durasiUjian: '60 Menit',
    },
    {
      mataPelajaran: 'Bahasa Inggris (English)',
      jumlahSoal: '20 Soal Acak dari Bank Soal',
      komposisiBentuk: '80% PG + 20% PG Kompleks',
      distribusiKognitif: '25% MOTS / 75% HOTS',
      durasiUjian: '60 Menit',
    },
  ],
  officialFooter: {
    establishedLabel: 'Ditetapkan dan diterbitkan secara resmi oleh:',
    committeeLabel: 'Komite Kurikulum, Penyusun Silabus & Asesmen Akademik',
    organizationLabel:
      'LKP Prestasi Nusantara — Asesmen Talenta Muda Akademik (ATMA)',
  },
};
