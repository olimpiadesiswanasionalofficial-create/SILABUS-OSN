import {CategoryDocument} from './olympiad.types';

export const KATEGORI_A_DATA: CategoryDocument = {
  id: 'A',
  tabLabel: 'Kategori A',
  shortGradeLabel: 'SD / MI Kelas 1, 2, 3',
  pdfUrl:
    '/assets/aistudio/Silabus_Kisi_Kisi_dan_Contoh_Soal_Kategori_A_Semua_Mapel_ATMA_LKP_PRESTASI_NUSANTARA_3c0e4ec0.pdf',
  pdfFileName:
    'Silabus_Kisi_Kisi_dan_Contoh_Soal_Kategori_A_Semua_Mapel_ATMA_LKP_PRESTASI_NUSANTARA.pdf',
  totalPages: 9,
  runningHeaderFooter:
    'Pedoman Silabus, Kisi-Kisi & Contoh Soal Olimpiade Kategori A (Multi-Mapel) | ATMA — LKP Prestasi Nusantara',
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
    'Kategori A (Jenjang SD / MI Kelas Bawah: Kelas 1, 2, dan 3) — Multi-Mata Pelajaran',
  metadataRows: [
    {label: 'Penyelenggara', value: 'LKP Prestasi Nusantara (ATMA)'},
    {label: 'Sasaran Peserta', value: 'Kategori A (SD / MI Kelas 1 – 3)'},
    {
      label: 'Cakupan Mapel',
      value: 'Matematika, IPA, IPS, B. Indonesia, B. Inggris',
    },
    {label: 'Level Kognitif', value: 'MOTS – HOTS (L1, L2, L3 Olimpiade)'},
    {
      label: 'Acuan Kurikulum',
      value: 'Kurikulum Merdeka, Cambridge, IB, Singapore',
    },
    {label: 'Format Instrumen', value: 'Pilihan Ganda & PG Kompleks'},
  ],
  frameworkTitle:
    'Kerangka Desain Asesmen Kategori A (Young Learners Olympiad Standard):',
  frameworkSegments: [
    {
      text: 'Dokumen ini disusun sebagai acuan resmi bagi peserta, guru pembina, dan orang tua dalam mempersiapkan kompetisi akademik ',
    },
    {text: 'Kategori A (SD/MI Kelas Bawah)', bold: true},
    {
      text: '. Setiap mata pelajaran dirancang melalui integrasi kompetensi esensial ',
    },
    {text: 'Kurikulum Merdeka (Fase A dan awal Fase B)', bold: true},
    {
      text: ' dengan standar penalaran tingkat tinggi (',
    },
    {text: 'Higher Order Thinking Skills', italic: true},
    {text: ') yang diadaptasi dari '},
    {text: 'Singapore Curriculum', bold: true},
    {text: ' (pemodelan visual & heuristik), '},
    {text: 'Cambridge Primary', bold: true},
    {text: ' (literasi ilmiah & kebahasaan fungsional), serta '},
    {
      text: 'International Baccalaureate Primary Years Programme (IB PYP)',
      bold: true,
    },
    {text: ' (inkuiri kontekstual lintas disiplin).'},
  ],
  subjects: [
    {
      key: 'matematika',
      shortLabel: 'Matematika',
      heading:
        '1. MATA PELAJARAN MATEMATIKA — KATEGORI A (SD / MI KELAS BAWAH)',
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
          domain: 'Bilangan & Operasi Hitung',
          submateri: [
            {
              text: 'Bilangan cacah hingga 1.000; nilai tempat (ratusan, puluhan, satuan); penjumlahan & pengurangan bersusun; perkalian sebagai penjumlahan berulang; pembagian dasar; pecahan sederhana (1/2, 1/3, 1/4).',
            },
          ],
          indikator: [
            {
              text: 'Menentukan bilangan misterius dari petunjuk nilai tempat, menyelesaikan operasi hitung campuran tersembunyi (',
            },
            {text: 'cryptarithm', italic: true},
            {
              text: ' sederhana), dan membandingkan bagian pecahan pada model gambar.',
            },
          ],
          bobot: 'L2 – L3 (30%)',
        },
        {
          no: 2,
          domain: 'Aljabar & Pola Bilangan',
          submateri: [
            {
              text: 'Pola barisan bilangan melompat (+2, +3, +5, −2); pola gambar berulang; kesetimbangan timbangan dua lengan; kalimat matematika dengan simbol kotak/gambar.',
            },
          ],
          indikator: [
            {
              text: 'Menemukan suku berikutnya pada barisan bilangan dua tingkat sederhana dan menentukan nilai simbol pada persamaan timbangan seimbang.',
            },
          ],
          bobot: 'L2 – L3 (20%)',
        },
        {
          no: 3,
          domain: 'Geometri & Pengukuran',
          submateri: [
            {
              text: 'Sifat bangun datar (segitiga, persegi, persegi panjang, lingkaran) dan bangun ruang (kubus, balok, bola, tabung); menghitung banyak bangun bertumpuk; satuan panjang, berat, waktu (jam & kalender), serta nilai mata uang Rupiah.',
            },
          ],
          indikator: [
            {
              text: 'Menghitung total segitiga/persegi tersembunyi dalam gabungan bangun, membaca selisih waktu pada jam analog, dan memecahkan transaksi uang kembalian bertingkat.',
            },
          ],
          bobot: 'L2 – L3 (25%)',
        },
        {
          no: 4,
          domain: 'Kombinatorika & Logika',
          submateri: [
            {
              text: 'Membilang banyak cara berpakaian/rute jalan; diagram gambar (piktogram) dan tabel frekuensi; prinsip sarang merpati dasar; penalaran urutan posisi (antrean).',
            },
          ],
          indikator: [
            {
              text: 'Menentukan banyaknya kombinasi pasangan dua kelompok benda, menafsirkan selisih data pada piktogram berskala, dan menyimpulkan urutan posisi dari beberapa petunjuk.',
            },
          ],
          bobot: 'L3 (25%)',
        },
      ],
      questionsSubheading: 'B. Contoh Soal HOTS Matematika Kategori A',
      questions: [
        {
          id: 'a-mat-1',
          titlePrefix: 'Contoh Soal 1.1 — Matematika',
          metaBracket:
            '[Pilihan Ganda | Domain: Bilangan & Logika | Pendekatan: Singapore Heuristics]',
          type: 'PG',
          prompt: [
            {
              text: 'Aku adalah sebuah bilangan tiga angka. Angka ratusanku adalah bilangan genap terkecil yang lebih besar dari 4. Angka satuanku adalah hasil dari 9 − 4. Jika jumlah ketiga angkaku adalah 14, bilangan berapakah aku?',
            },
          ],
          options: [
            {letter: 'A', text: '625'},
            {letter: 'B', text: '455'},
            {letter: 'C', text: '635'},
            {letter: 'D', text: '815'},
          ],
          correctLetters: ['C'],
          kunciPrefix: 'Kunci: C (635)',
          pembahasan: [
            {text: 'Bilangan genap terkecil yang lebih besar dari 4 adalah '},
            {text: '6', bold: true},
            {text: ' (ratusan). Angka satuan = 9 − 4 = '},
            {text: '5', bold: true},
            {
              text: '. Karena jumlah ketiga angka = 14, maka angka puluhan = 14 − (6 + 5) = ',
            },
            {text: '3', bold: true},
            {text: '. Jadi, bilangan tersebut adalah '},
            {text: '635', bold: true},
            {text: '.'},
          ],
        },
        {
          id: 'a-mat-2',
          titlePrefix: 'Contoh Soal 1.2 — Matematika',
          metaBracket:
            '[PG Kompleks — Pilih dua jawaban benar | Domain: Pengukuran & Waktu | Pendekatan: Kurikulum Merdeka]',
          type: 'PGK',
          prompt: [
            {
              text: 'Raka mulai belajar membaca pukul 08.15 pagi dan selesai pukul 09.45 pagi. Setelah itu, ia beristirahat selama 20 menit sebelum membantu Ibu menyiram tanaman hingga pukul 10.35 pagi. Pilihlah ',
            },
            {text: 'DUA', bold: true},
            {text: ' pernyataan yang '},
            {text: 'BENAR', bold: true},
            {text: '!'},
          ],
          options: [
            {
              letter: 'A',
              text: 'Lama waktu Raka belajar membaca adalah 1 jam 30 menit.',
            },
            {
              letter: 'B',
              text: 'Raka menyiram tanaman selama 50 menit penuh.',
            },
            {
              letter: 'C',
              text: 'Raka mulai menyiram tanaman tepat pada pukul 10.05 pagi.',
            },
            {
              letter: 'D',
              text: 'Total waktu dari mulai belajar hingga selesai menyiram tanaman adalah 3 jam.',
            },
          ],
          correctLetters: ['A', 'C'],
          kunciPrefix: 'Kunci: A, C',
          pembahasan: [
            {
              text: 'Dari pukul 08.15 ke 09.45 berdurasi 1 jam 30 menit (A benar). Setelah istirahat 20 menit dari 09.45, Raka mulai menyiram tanaman pukul ',
            },
            {text: '10.05', bold: true},
            {text: ' (C benar) dan selesai pukul 10.35 (selama 30 menit).'},
          ],
        },
      ],
    },
    {
      key: 'ipa',
      shortLabel: 'IPA',
      heading: '2. MATA PELAJARAN ILMU PENGETAHUAN ALAM (IPA) — KATEGORI A',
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
          domain: 'Makhluk Hidup & Proses Kehidupan',
          submateri: [
            {
              text: 'Ciri-ciri makhluk hidup vs. benda tak hidup; bagian tubuh tumbuhan dan fungsinya (akar, batang, daun, bunga, buah); bagian tubuh hewan dan alat geraknya; pertumbuhan dan daur hidup hewan (metamorfosis sederhana); pancaindra manusia dan cara merawatnya.',
            },
          ],
          indikator: [
            {
              text: 'Menganalisis fungsi bagian tumbuhan/hewan berdasarkan studi kasus pengamatan, mengurutkan fase pertumbuhan makhluk hidup, dan menentukan hubungan gangguan pancaindra dengan kebiasaan hidup sehat.',
            },
          ],
          bobot: 'L1 – L3 (35%)',
        },
        {
          no: 2,
          domain: 'Lingkungan & Ekosistem Dasar',
          submateri: [
            {
              text: 'Tempat hidup (habitat) hewan dan tumbuhan (darat, air, amfibi); penggolongan hewan berdasarkan jenis makanan (herbivora, karnivora, omnivora); kebersihan dan pelestarian lingkungan sekitar.',
            },
          ],
          indikator: [
            {
              text: 'Mengelompokkan makhluk hidup berdasarkan kesamaan ciri habitat atau jenis makanannya serta memprediksi dampak pencemaran air/tanah bagi hewan dan tumbuhan sekitar.',
            },
          ],
          bobot: 'L2 – L3 (25%)',
        },
        {
          no: 3,
          domain: 'Benda & Sifatnya',
          submateri: [
            {
              text: 'Wujud benda (padat, cair, gas) dan ciri-cirinya; perubahan wujud sederhana (mencair, membeku, menguap); kegunaan benda berdasarkan sifat bahannya (kayu, plastik, kaca, logam, karet).',
            },
          ],
          indikator: [
            {
              text: 'Menentukan perubahan wujud benda yang terjadi pada peristiwa sehari-hari dan memilih bahan pembuat benda yang paling tepat sesuai fungsi dan sifatnya.',
            },
          ],
          bobot: 'L2 – L3 (20%)',
        },
        {
          no: 4,
          domain: 'Energi, Bumi & Antariksa',
          submateri: [
            {
              text: 'Sumber energi (matahari, listrik, angin, air, makanan); sumber cahaya dan bayang-bayang; benda langit (Matahari, Bulan, bintang); kenampakan alam dan cuaca (cerah, berawan, hujan).',
            },
          ],
          indikator: [
            {
              text: 'Menganalisis perubahan arah dan panjang bayangan benda akibat gerak semu harian Matahari serta mengidentifikasi dampak perubahan cuaca terhadap aktivitas manusia.',
            },
          ],
          bobot: 'L2 – L3 (20%)',
        },
      ],
      questionsSubheading: 'B. Contoh Soal HOTS IPA Kategori A',
      questions: [
        {
          id: 'a-ipa-1',
          titlePrefix: 'Contoh Soal 2.1 — IPA',
          metaBracket:
            '[Pilihan Ganda | Domain: Energi & Bumi | Pendekatan: IB PYP Inquiry]',
          type: 'PG',
          prompt: [
            {
              text: 'Pada pagi hari pukul 07.30, Dito berdiri tegak di tengah halaman sekolah yang cerah. Bayangan tubuh Dito tampak memanjang ke arah barat. Jika Dito berdiri kembali di tempat yang sama pada sore hari pukul 16.30, ke arah manakah bayangan tubuh Dito akan jatuh?',
            },
          ],
          options: [
            {
              letter: 'A',
              text: 'Ke arah barat karena Matahari masih berada di timur.',
            },
            {
              letter: 'B',
              text: 'Tepat di bawah telapak kaki Dito tanpa bayangan samping.',
            },
            {
              letter: 'C',
              text: 'Ke arah timur karena Matahari berada di langit sebelah barat.',
            },
            {
              letter: 'D',
              text: 'Ke arah utara karena angin sore bertiup dari selatan.',
            },
          ],
          correctLetters: ['C'],
          kunciPrefix: 'Kunci: C',
          pembahasan: [
            {
              text: 'Bayangan benda selalu terbentuk pada arah yang berlawanan dengan posisi sumber cahaya. Pada sore hari pukul 16.30, Matahari berada di sebelah barat sehingga bayangan tubuh Dito memanjang ke arah ',
            },
            {text: 'timur', bold: true},
            {text: '.'},
          ],
        },
        {
          id: 'a-ipa-2',
          titlePrefix: 'Contoh Soal 2.2 — IPA',
          metaBracket:
            '[PG Kompleks — Pilih dua jawaban benar | Domain: Benda & Sifatnya | Pendekatan: Cambridge Primary]',
          type: 'PGK',
          prompt: [
            {
              text: 'Ibu meletakkan sebongkah es batu di dalam gelas kaca bening di atas meja ruang tamu. Setelah 15 menit, es batu mengecil dan muncul titik-titik air di dinding luar gelas. Pilihlah ',
            },
            {text: 'DUA', bold: true},
            {text: ' pernyataan ilmiah yang '},
            {text: 'BENAR', bold: true},
            {text: ' mengenai peristiwa tersebut!'},
          ],
          options: [
            {
              letter: 'A',
              text: 'Es batu di dalam gelas mengalami peristiwa mencair karena menyerap panas dari udara sekitar.',
            },
            {
              letter: 'B',
              text: 'Titik-titik air di luar gelas merembes menembus pori-pori kaca gelas dari dalam.',
            },
            {
              letter: 'C',
              text: 'Titik-titik air di dinding luar gelas berasal dari uap air di udara yang mengembun saat menyentuh gelas dingin.',
            },
            {
              letter: 'D',
              text: 'Es batu di dalam gelas mengalami peristiwa menyublim menjadi gas beracun.',
            },
          ],
          correctLetters: ['A', 'C'],
          kunciPrefix: 'Kunci: A, C',
          pembahasan: [
            {text: 'Es batu berubah dari padat menjadi cair ('},
            {text: 'mencair', bold: true},
            {
              text: ', A benar), sedangkan uap air di udara sekitar gelas mendingin saat menyentuh permukaan luar gelas sehingga berubah menjadi titik air (',
            },
            {text: 'mengembun', bold: true},
            {text: ', C benar).'},
          ],
        },
      ],
    },
    {
      key: 'ips',
      shortLabel: 'IPS',
      heading: '3. MATA PELAJARAN ILMU PENGETAHUAN SOSIAL (IPS) — KATEGORI A',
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
          domain: 'Identitas Diri, Keluarga & Sejarah Lokal',
          submateri: [
            {
              text: 'Silsilah keluarga inti dan keluarga besar; dokumen penting keluarga (akta kelahiran, kartu keluarga, foto peristiwa); silsilah peran dan tanggung jawab anggota keluarga; peristiwa penting masa kecil.',
            },
          ],
          indikator: [
            {
              text: 'Menentukan hubungan kekerabatan pada bagan silsilah keluarga dan menganalisis fungsi dokumen kependudukan serta nilai keteladanan peristiwa keluarga.',
            },
          ],
          bobot: 'L1 – L2 (25%)',
        },
        {
          no: 2,
          domain: 'Lingkungan Geografis & Denah',
          submateri: [
            {
              text: 'Arah mata angin (utara, selatan, timur, barat); membaca denah rumah, sekolah, dan lingkungan sekitar; kenampakan alam daratan (gunung, dataran rendah, pantai) dan perairan (sungai, danau, laut) serta kenampakan buatan.',
            },
          ],
          indikator: [
            {
              text: 'Menentukan rute perjalanan terpendek dan posisi suatu bangunan menggunakan petunjuk arah mata angin pada denah lokasi.',
            },
          ],
          bobot: 'L2 – L3 (30%)',
        },
        {
          no: 3,
          domain: 'Keragaman Budaya & Kebinekaan',
          submateri: [
            {
              text: 'Keragaman suku bangsa, bahasa daerah, rumah adat, pakaian adat, tarian tradisional, dan makanan khas Nusantara; sikap toleransi, gotong royong, dan hidup rukun di masyarakat.',
            },
          ],
          indikator: [
            {
              text: 'Memasangkan asal daerah dengan kekayaan budaya Nusantara dan memilih sikap pemecahan masalah yang mencerminkan persatuan dalam keberagaman.',
            },
          ],
          bobot: 'L2 – L3 (25%)',
        },
        {
          no: 4,
          domain: 'Kegiatan Ekonomi & Profesi',
          submateri: [
            {
              text: 'Jenis-jenis pekerjaan masyarakat berdasarkan kondisi geografis (pesisir, pegunungan, perkotaan); kebutuhan pokok dan keinginan; kegiatan jual beli, pasar tradisional vs. modern, serta kebiasaan hemat.',
            },
          ],
          indikator: [
            {
              text: 'Menganalisis keterkaitan antara kondisi bentang alam suatu wilayah dengan mata pencaharian utama penduduk dan membedakan skala prioritas kebutuhan.',
            },
          ],
          bobot: 'L2 – L3 (20%)',
        },
      ],
      questionsSubheading: 'B. Contoh Soal HOTS IPS Kategori A',
      questions: [
        {
          id: 'a-ips-1',
          titlePrefix: 'Contoh Soal 3.1 — IPS',
          metaBracket:
            '[Pilihan Ganda | Domain: Lingkungan Geografis & Denah | Pendekatan: Kurikulum Merdeka]',
          type: 'PG',
          prompt: [
            {text: 'Perhatikan petunjuk arah denah berikut: '},
            {
              text: '“Balai Desa terletak tepat di sebelah utara Lapangan Merdeka. Puskesmas terletak di sebelah timur Lapangan Merdeka, sedangkan Sekolah Dasar berada di sebelah selatan Lapangan Merdeka.”',
              italic: true,
            },
            {
              text: ' Jika Budi berjalan lurus dari Sekolah Dasar menuju Balai Desa melewati Lapangan Merdeka, ke arah manakah Budi berjalan?',
            },
          ],
          options: [
            {letter: 'A', text: 'Ke arah selatan'},
            {letter: 'B', text: 'Ke arah barat'},
            {letter: 'C', text: 'Ke arah utara'},
            {letter: 'D', text: 'Ke arah timur'},
          ],
          correctLetters: ['C'],
          kunciPrefix: 'Kunci: C',
          pembahasan: [
            {
              text: 'Karena Sekolah Dasar berada di selatan Lapangan Merdeka dan Balai Desa berada di utara Lapangan Merdeka, maka perjalanan lurus dari selatan menuju utara mengarah ',
            },
            {text: 'ke utara', bold: true},
            {text: '.'},
          ],
        },
        {
          id: 'a-ips-2',
          titlePrefix: 'Contoh Soal 3.2 — IPS',
          metaBracket:
            '[PG Kompleks — Pilih dua jawaban benar | Domain: Kegiatan Ekonomi & Bentang Alam | Pendekatan: IB PYP]',
          type: 'PGK',
          prompt: [
            {
              text: 'Desa Sukamaju terletak di dataran tinggi pegunungan yang berhawa sejuk dan bertanah vulkanik subur, sedangkan Desa Bahari terletak di pesisir pantai yang landai. Pilihlah ',
            },
            {text: 'DUA', bold: true},
            {text: ' pernyataan yang '},
            {text: 'BENAR', bold: true},
            {text: ' mengenai mata pencaharian penduduk kedua desa tersebut!'},
          ],
          options: [
            {
              letter: 'A',
              text: 'Penduduk Desa Sukamaju banyak bekerja sebagai petani sayuran, teh, atau buah-buahan dataran tinggi.',
            },
            {
              letter: 'B',
              text: 'Penduduk Desa Sukamaju mengandalkan penangkapan ikan tuna laut dalam sebagai pekerjaan utama.',
            },
            {
              letter: 'C',
              text: 'Penduduk Desa Bahari banyak bermata pencaharian sebagai nelayan tangkap, petambak garam, atau pengolah ikan asin.',
            },
            {
              letter: 'D',
              text: 'Penduduk Desa Bahari memanen perkebunan teh pegunungan di tepi dermaga pantai.',
            },
          ],
          correctLetters: ['A', 'C'],
          kunciPrefix: 'Kunci: A, C',
          pembahasan: [
            {
              text: 'Kondisi geografis dataran tinggi sesuai untuk perkebunan teh dan sayuran (A benar), sedangkan wilayah pesisir pantai sesuai untuk perikanan tangkap dan tambak garam (C benar).',
            },
          ],
        },
      ],
    },
    {
      key: 'bahasa-indonesia',
      shortLabel: 'B. Indonesia',
      heading:
        '4. MATA PELAJARAN BAHASA INDONESIA — KATEGORI A (SD / MI KELAS BAWAH)',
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
          domain: 'Ejaan Baku (EYD V) & Tanda Baca',
          submateri: [
            {
              text: 'Penggunaan huruf kapital (awal kalimat, nama orang, nama geografi vs. nama jenis, kata sapaan); penulisan kata depan (',
            },
            {text: 'di, ke, dari', italic: true},
            {
              text: ') vs. imbuhan; tanda titik, koma perincian, tanda tanya, tanda seru, dan tanda petik kalimat langsung.',
            },
          ],
          indikator: [
            {
              text: 'Menyunting kesalahan penulisan huruf kapital pada nama jenis/kata sapaan, membedakan penulisan ',
            },
            {text: 'di', italic: true},
            {
              text: ' terpisah dan dirangkai, serta melengkapi tanda baca kalimat langsung.',
            },
          ],
          bobot: 'L2 – L3 (25%)',
        },
        {
          no: 2,
          domain: 'Morfologi & Semantik Kosakata',
          submateri: [
            {text: 'Awalan '},
            {text: 'meN-', italic: true},
            {text: ' dan peluluhan konsonan awal '},
            {text: 'k, p, t, s', italic: true},
            {text: '; makna awalan '},
            {text: 'ber-', italic: true},
            {text: ' dan '},
            {text: 'ter-', italic: true},
            {
              text: '; kata ulang (reduplikasi); sinonim, antonim, homonim, homograf; hipernim–hiponim; ungkapan idiomatik dan peribahasa populer anak.',
            },
          ],
          indikator: [
            {
              text: 'Menentukan hasil peluluhan kata dasar berimbuhan, membedakan homonim dan homograf dalam konteks kalimat, melengkapi analogi hipernim–hiponim, serta menafsirkan makna idiom/peribahasa.',
            },
          ],
          bobot: 'L2 – L3 (30%)',
        },
        {
          no: 3,
          domain: 'Sintaksis & Kalimat Efektif',
          submateri: [
            {
              text: 'Pola kalimat dasar S–P–O–K; kalimat aktif dan pasif; konjungsi intrakalimat (pertentangan, sebab-akibat, waktu, syarat); kehematan kata; menyusun kata acak dan kalimat petunjuk runtut.',
            },
          ],
          indikator: [
            {
              text: 'Mengidentifikasi fungsi unsur S-P-O-K, menyunting kalimat pleonastis menjadi kalimat efektif, dan mengurutkan langkah teks prosedur sederhana secara logis.',
            },
          ],
          bobot: 'L2 – L3 (20%)',
        },
        {
          no: 4,
          domain: 'Literasi Membaca & Apresiasi Sastra',
          submateri: [
            {
              text: 'Ide pokok dan kalimat utama paragraf; membedakan fakta dan opini sederhana; unsur intrinsik fabel dan cerita anak (tokoh, watak, latar, amanat); pantun nasihat, puisi anak (majas personifikasi), dan teks pengumuman/wawancara.',
            },
          ],
          indikator: [
            {
              text: 'Menyimpulkan watak tokoh dan amanat fabel, menentukan ide pokok teks informasional sains anak, membedakan kalimat fakta dan opini, serta menafsirkan makna kias puisi.',
            },
          ],
          bobot: 'L2 – L3 (25%)',
        },
      ],
      questionsSubheading: 'B. Contoh Soal HOTS Bahasa Indonesia Kategori A',
      questions: [
        {
          id: 'a-bind-1',
          titlePrefix: 'Contoh Soal 4.1 — Bahasa Indonesia',
          metaBracket:
            '[Pilihan Ganda | Domain: EYD V & Morfologi | Pendekatan: Kurikulum Merdeka]',
          type: 'PG',
          prompt: [
            {text: 'Cermati kalimat berikut: '},
            {text: '“Ibu membeli ', italic: true},
            {text: '(1) gula Jawa', bold: true, italic: true},
            {text: ' dan ', italic: true},
            {text: '(2) jeruk bali', bold: true, italic: true},
            {text: ' ', italic: true},
            {text: '(3) dipasar', bold: true, italic: true},
            {text: ' tradisional untuk ', italic: true},
            {text: '(4) menyapu', bold: true, italic: true},
            {
              text: ' bersih rasa rindu pada kampung halaman.”',
              italic: true,
            },
            {text: ' Penulisan kata bercetak tebal yang '},
            {text: 'SUDAH TEPAT', bold: true},
            {
              text: ' sesuai kaidah EYD V dan KBBI ditunjukkan oleh nomor ....',
            },
          ],
          options: [
            {letter: 'A', text: '(1) dan (3)'},
            {letter: 'B', text: '(1) dan (4)'},
            {letter: 'C', text: '(2) dan (4)'},
            {letter: 'D', text: '(2) dan (3)'},
          ],
          correctLetters: ['C'],
          kunciPrefix: 'Kunci: C',
          pembahasan: [
            {
              text: 'Nama diri geografi yang menjadi nama jenis makanan/buah ditulis huruf kecil (',
            },
            {text: 'jeruk bali', bold: true},
            {text: ' benar, sedangkan '},
            {text: 'gula Jawa', italic: true},
            {text: ' salah seharusnya '},
            {text: 'gula jawa', italic: true},
            {text: '). Kata depan '},
            {text: 'di', italic: true},
            {text: ' harus dipisah ('},
            {text: 'di pasar', italic: true},
            {text: '), sedangkan peluluhan '},
            {text: 'meN-', italic: true},
            {text: ' + '},
            {text: 'sapu', italic: true},
            {text: ' menjadi '},
            {text: 'menyapu', bold: true},
            {text: ' sudah tepat.'},
          ],
        },
        {
          id: 'a-bind-2',
          titlePrefix: 'Contoh Soal 4.2 — Bahasa Indonesia',
          metaBracket:
            '[PG Kompleks — Pilih dua jawaban benar | Domain: Literasi Fakta-Opini | Pendekatan: Cambridge International]',
          type: 'PGK',
          prompt: [
            {text: 'Cermati keempat kalimat berikut: '},
            {
              text: '(1) Matahari terbit dari arah timur setiap pagi. (2) Jus mangga adalah minuman yang paling lezat di dunia. (3) Satu minggu terdiri atas tujuh hari. (4) Menurutku, bermain layang-layang lebih seru daripada bermain sepeda.',
              italic: true,
            },
            {text: ' Pilihlah '},
            {text: 'DUA', bold: true},
            {text: ' kalimat yang merupakan pernyataan '},
            {text: 'FAKTA', bold: true},
            {text: '!'},
          ],
          options: [
            {letter: 'A', text: 'Kalimat (1)'},
            {letter: 'B', text: 'Kalimat (2)'},
            {letter: 'C', text: 'Kalimat (3)'},
            {letter: 'D', text: 'Kalimat (4)'},
          ],
          correctLetters: ['A', 'C'],
          kunciPrefix: 'Kunci: A, C',
          pembahasan: [
            {
              text: 'Kalimat (1) dan (3) menyatakan kenyataan objektif yang dapat dibuktikan kebenarannya oleh semua orang (',
            },
            {text: 'fakta', bold: true},
            {
              text: '), sedangkan kalimat (2) dan (4) memuat penilaian subjektif (',
            },
            {text: 'paling lezat, menurutku', italic: true},
            {text: ') yang tergolong opini.'},
          ],
        },
      ],
    },
    {
      key: 'bahasa-inggris',
      shortLabel: 'B. Inggris',
      heading:
        '5. MATA PELAJARAN BAHASA INGGRIS (ENGLISH) — KATEGORI A',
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
          domain: 'Core Vocabulary & Semantic Grouping',
          submateri: [
            {
              text: 'Numbers (1–100), colors, family members, parts of the body, animals & habitats, fruits & vegetables, days & months, weather & seasons, school objects, public places, and daily professions.',
            },
          ],
          indikator: [
            {
              text: 'Mengklasifikasikan kosakata ke dalam kategori semantik (',
            },
            {text: 'odd one out', italic: true},
            {
              text: '), melengkapi deskripsi profesi/hewan dari ciri-cirinya, dan memecahkan teka-teki kosakata kontekstual.',
            },
          ],
          bobot: 'L1 – L2 (30%)',
        },
        {
          no: 2,
          domain: 'Functional Grammar & Sentence Structure',
          submateri: [
            {text: 'To be (am, is, are)', italic: true},
            {text: '; personal & possessive pronouns ('},
            {text: 'I/my, she/her, they/their', italic: true},
            {text: '); articles ('},
            {text: 'a, an, the', italic: true},
            {
              text: '); singular & plural nouns (regular & common irregular: ',
            },
            {text: 'child–children, tooth–teeth', italic: true},
            {text: '); prepositions of place ('},
            {text: 'in, on, under, beside, between', italic: true},
            {
              text: '); Simple Present Tense & Present Continuous Tense; modal ',
            },
            {text: 'can/cannot', italic: true},
            {text: '.'},
          ],
          indikator: [
            {text: 'Memilih bentuk '},
            {text: 'to be', italic: true},
            {
              text: ', kata ganti kepunyaan, preposisi posisi benda berdasarkan deskripsi ruang, dan kata kerja sesuai subjek tunggal/jamak dalam konteks kalimat.',
            },
          ],
          bobot: 'L2 – L3 (30%)',
        },
        {
          no: 3,
          domain: 'Everyday Communicative Expressions',
          submateri: [
            {
              text: 'Greetings & parting, self-introduction, polite requests & gratitude, asking and telling time (',
            },
            {text: 'o’clock, half past', italic: true},
            {
              text: '), expressing likes/dislikes, and classroom instructions.',
            },
          ],
          indikator: [
            {
              text: 'Melengkapi dialog transaksional/interpersonal singkat secara santun dan tepat sesuai situasi komunikasi anak di rumah maupun di sekolah.',
            },
          ],
          bobot: 'L2 (20%)',
        },
        {
          no: 4,
          domain: 'Reading Comprehension & Short Notices',
          submateri: [
            {
              text: 'Short descriptive texts (animals, family, daily routines), school schedules/timetables, warning signs, and simple invitation/announcement cards.',
            },
          ],
          indikator: [
            {
              text: 'Menemukan informasi tersurat maupun tersirat (inferensi sederhana) dari jadwal pelajaran, tanda peringatan, dan teks deskriptif pendek.',
            },
          ],
          bobot: 'L2 – L3 (20%)',
        },
      ],
      questionsSubheading: 'B. Contoh Soal HOTS Bahasa Inggris Kategori A',
      questions: [
        {
          id: 'a-eng-1',
          titlePrefix: 'Contoh Soal 5.1 — Bahasa Inggris',
          metaBracket:
            '[Pilihan Ganda | Domain: Functional Grammar & Prepositions | Pendekatan: Cambridge Starters–Movers]',
          type: 'PG',
          prompt: [
            {text: 'Read the clue carefully: '},
            {
              text: '“Look at the study desk! There is a blue pencil case ______ the notebook and the ruler. Inside the pencil case, there are three ______.”',
              italic: true,
            },
            {text: ' Which pair of words best completes the sentences?'},
          ],
          options: [
            {letter: 'A', text: 'under — eraser'},
            {letter: 'B', text: 'between — eraser'},
            {letter: 'C', text: 'between — erasers'},
            {letter: 'D', text: 'in — erasers'},
          ],
          correctLetters: ['C'],
          kunciPrefix: 'Kunci: C (between — erasers)',
          pembahasan: [
            {text: 'Preposisi posisi di antara dua benda ('},
            {text: 'the notebook and the ruler', italic: true},
            {text: ') adalah '},
            {text: 'between', bold: true},
            {text: ', sedangkan kata benda setelah bilangan jamak '},
            {text: 'three', italic: true},
            {text: ' wajib berbentuk jamak '},
            {text: 'erasers', bold: true},
            {text: '.'},
          ],
        },
        {
          id: 'a-eng-2',
          titlePrefix: 'Contoh Soal 5.2 — Bahasa Inggris',
          metaBracket:
            '[PG Kompleks — Pilih dua jawaban benar | Domain: Reading Comprehension | Pendekatan: Cambridge Primary]',
          type: 'PGK',
          prompt: [
            {text: 'Read the short text: '},
            {
              text: '“Hello! My name is Kevin. Every Tuesday and Thursday afternoon, I go to the town library with my younger sister, Maya. I like reading science books about planets, while Maya enjoys reading animal fables. We always return home before 5 o’clock.”',
              italic: true,
            },
            {text: ' Choose '},
            {text: 'TWO', bold: true},
            {text: ' correct statements based on the text!'},
          ],
          options: [
            {
              letter: 'A',
              text: 'Kevin visits the town library twice a week with his sister.',
            },
            {
              letter: 'B',
              text: 'Kevin and Maya stay at the library until midnight every day.',
            },
            {
              letter: 'C',
              text: 'Kevin prefers science books about planets, whereas Maya likes animal stories.',
            },
            {
              letter: 'D',
              text: 'Maya is Kevin’s older aunt who works as a librarian.',
            },
          ],
          correctLetters: ['A', 'C'],
          kunciPrefix: 'Kunci: A, C',
          pembahasan: [
            {
              text: 'Kevin pergi ke perpustakaan dua kali seminggu (Selasa dan Kamis, A benar), serta Kevin menyukai buku sains planet sementara Maya menyukai fabel hewan (C benar).',
            },
          ],
        },
      ],
    },
  ],
  matrixHeading:
    '6. MATRIKS REKAPITULASI SPESIFIKASI UJIAN OLIMPIADE KATEGORI A',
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
      distribusiKognitif: '25% MOTS / 75% HOTS',
      durasiUjian: '60 Menit',
    },
    {
      mataPelajaran: 'Ilmu Pengetahuan Alam (IPA)',
      jumlahSoal: '20 Soal Acak dari Bank Soal',
      komposisiBentuk: '80% PG + 20% PG Kompleks',
      distribusiKognitif: '30% MOTS / 70% HOTS',
      durasiUjian: '60 Menit',
    },
    {
      mataPelajaran: 'Ilmu Pengetahuan Sosial (IPS)',
      jumlahSoal: '20 Soal Acak dari Bank Soal',
      komposisiBentuk: '80% PG + 20% PG Kompleks',
      distribusiKognitif: '30% MOTS / 70% HOTS',
      durasiUjian: '60 Menit',
    },
    {
      mataPelajaran: 'Bahasa Indonesia',
      jumlahSoal: '20 Soal Acak dari Bank Soal',
      komposisiBentuk: '80% PG + 20% PG Kompleks',
      distribusiKognitif: '25% MOTS / 75% HOTS',
      durasiUjian: '60 Menit',
    },
    {
      mataPelajaran: 'Bahasa Inggris (English)',
      jumlahSoal: '20 Soal Acak dari Bank Soal',
      komposisiBentuk: '80% PG + 20% PG Kompleks',
      distribusiKognitif: '30% MOTS / 70% HOTS',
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
