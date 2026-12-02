import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Makroekonomi — Chapter 8, five lessons.
 *
 * What the state budget is and how it is built, deficits and government debt, discretionary policy and automatic
 * stabilizers, crowding out, and how to read a budget report without being misled by it. Official material: the
 * State Finance Law (UU 17/2003) with its explanation of Pasal 12, the 2026 budget law (UU 17/2025) and its JDIH
 * record with the Constitutional Court ruling on Pasal 22, Perppu 1/2020 as enacted by UU 2/2020, the income tax
 * rates of UU 7/2021, the job loss benefit in UU 40/2004 as amended by UU 6/2023, the Ministry of Finance's APBN
 * KiTa presentations of 8 January and 13 November 2026, its financial notes for the 2023 and 2026 draft budgets,
 * its Media Keuangan article on the primary balance, the November 2026 BI-Rate press release, the European
 * Commission's page on launching an excessive deficit procedure, and the Nobel explanations for 1976 and 1999.
 *
 * OpenStax is cited by section title only (planning.md, K18). The Congressional Budget Office was the first choice
 * for crowding out, but cbo.gov answers automated requests with a DataDome challenge and is not cited. EUR-Lex was
 * the first choice for the EU's 3 and 60 percent values, but it now answers with an AWS WAF challenge, so the
 * Commission's own page is cited instead.
 * plans/jalur-ekonomi/hitung/makro8.py recomputes every result and checks every official figure against the dated
 * copies in sumber/.
 */
export const lessons: LessonDraft[] = [
  written(
    'apbn-dan-strukturnya',
    'APBN dan Strukturnya',
    8,
    'APBN sebagai undang-undang yang ditetapkan setiap tahun, tiga bagiannya yaitu pendapatan, belanja, dan pembiayaan, tiga fungsi ekonominya yaitu alokasi, distribusi, dan stabilisasi, postur APBN 2026 menurut Undang-Undang Nomor 17 Tahun 2025, pembagian belanja antara pusat dan daerah, serta anggaran pendidikan 20 persen yang diuji di Mahkamah Konstitusi.',
    [
      p(
        'Pada 22 Oktober 2025, Undang-Undang Nomor 17 Tahun 2025 ditetapkan. Isinya rencana belanja negara Rp3.842,7 triliun untuk tahun 2026, atau rata-rata sekitar Rp10,53 triliun setiap hari. Uang sebanyak itu datang dari mana, dibelanjakan untuk apa, dan kenapa rencana keuangan pemerintah harus berbentuk undang-undang yang disetujui DPR?',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Angka APBN 2026 berasal dari Undang-Undang Nomor 17 Tahun 2025 dan tabel paparan APBN KiTa Kementerian Keuangan 13 November 2026, yang memuat angka APBN yang sama. Pasal tentang APBN berasal dari Undang-Undang Nomor 17 Tahun 2003 tentang Keuangan Negara. Putusan Mahkamah Konstitusi berasal dari halaman JDIH BPK untuk Undang-Undang Nomor 17 Tahun 2025.',
      ),

      terms(
        {
          term: 'APBN (Anggaran Pendapatan dan Belanja Negara, state budget)',
          meaning:
            'Menurut Undang-Undang Nomor 17 Tahun 2025, rencana keuangan tahunan pemerintahan negara yang disetujui DPR. Contohnya APBN 2026 dengan belanja Rp3.842,7 triliun.',
        },
        {
          term: 'pendapatan negara (government revenue)',
          meaning:
            'Uang yang diterima pemerintah pusat, terdiri atas penerimaan perpajakan, penerimaan negara bukan pajak, dan hibah. Contohnya Rp3.153,6 triliun dalam APBN 2026.',
        },
        {
          term: 'PNBP (penerimaan negara bukan pajak, non-tax revenue)',
          meaning:
            'Pendapatan negara selain pajak. Menurut Pasal 5 Undang-Undang Nomor 17 Tahun 2025, terdiri atas pendapatan sumber daya alam, pendapatan dari kekayaan negara yang dipisahkan, PNBP lainnya, dan pendapatan Badan Layanan Umum. Contohnya Rp459,2 triliun dalam APBN 2026.',
        },
        {
          term: 'belanja negara (government spending)',
          meaning:
            'Pengeluaran pemerintah pusat, terdiri atas belanja pemerintah pusat dan transfer ke daerah. Contohnya Rp3.842,7 triliun dalam APBN 2026.',
        },
        {
          term: 'transfer ke daerah (TKD)',
          meaning:
            'Bagian belanja negara yang disalurkan kepada daerah untuk dikelola daerah sesuai kewenangannya. Contohnya Rp693,0 triliun dalam APBN 2026.',
        },
        {
          term: 'pembiayaan anggaran (budget financing)',
          meaning:
            'Uang yang dipakai untuk menutup defisit, terutama dari penerbitan surat utang dan pinjaman. Contohnya Rp689,1 triliun dalam APBN 2026, sama dengan defisitnya.',
        },
        {
          term: 'fungsi stabilisasi (stabilization function)',
          meaning:
            'Menurut penjelasan Undang-Undang Keuangan Negara, peran anggaran pemerintah sebagai alat untuk memelihara dan mengupayakan keseimbangan fundamental perekonomian. Contohnya belanja yang ditambah saat ekonomi melambat.',
        },
      ),

      h2('1. APBN adalah undang-undang'),
      p(
        'Pasal 11 Undang-Undang Nomor 17 Tahun 2003 tentang Keuangan Negara menyatakan APBN merupakan wujud pengelolaan keuangan negara yang ditetapkan setiap tahun dengan undang-undang. APBN terdiri atas anggaran pendapatan, anggaran belanja, dan pembiayaan. Pendapatan negara terdiri atas penerimaan pajak, penerimaan bukan pajak, dan hibah. Belanja negara dipakai untuk penyelenggaraan tugas pemerintah pusat dan untuk perimbangan keuangan antara pusat dan daerah.',
      ),
      p(
        'Karena berbentuk undang-undang, APBN dibahas dan disetujui bersama DPR. Halaman JDIH BPK mencatat Undang-Undang Nomor 17 Tahun 2025 dibentuk untuk melaksanakan Pasal 23 ayat (1) UUD 1945, ditetapkan dan diundangkan pada 22 Oktober 2025, dan mulai berlaku 1 Januari 2026. Menurut Pasal 1 undang-undang itu, tahun anggaran 2026 berlangsung dari 1 Januari sampai 31 Desember 2026.',
      ),

      h2('2. Tiga fungsi ekonomi'),
      p(
        'Pasal 3 ayat (4) Undang-Undang Keuangan Negara menyebut enam fungsi APBN, yaitu otorisasi, perencanaan, pengawasan, alokasi, distribusi, dan stabilisasi. Tiga yang terakhir adalah fungsi ekonomi, dan penjelasan pasal itu mengartikannya sebagai berikut.',
      ),
      table(
        ['Fungsi', 'Arti menurut penjelasan Pasal 3 ayat (4)', 'Contoh'],
        [
          [
            'Alokasi',
            'Anggaran diarahkan untuk mengurangi pengangguran dan pemborosan sumber daya serta meningkatkan efisiensi dan efektivitas perekonomian',
            'Membangun jalan yang menghubungkan daerah terpencil dengan pasar',
          ],
          [
            'Distribusi',
            'Kebijakan anggaran memperhatikan rasa keadilan dan kepatutan',
            'Bantuan sosial bagi rumah tangga miskin',
          ],
          [
            'Stabilisasi',
            'Anggaran menjadi alat untuk memelihara dan mengupayakan keseimbangan fundamental perekonomian',
            'Belanja yang ditambah saat ekonomi melambat',
          ],
        ],
        'Fungsi ekonomi APBN, dari penjelasan Pasal 3 ayat (4) Undang-Undang Nomor 17 Tahun 2003. Contohnya ilustrasi.',
      ),
      p(
        'Fungsi stabilisasi adalah inti bab ini. Bab 5 menunjukkan bahwa belanja pemerintah adalah salah satu komponen permintaan agregat, dan Bab 7 membahas alat stabilisasi milik Bank Indonesia. APBN adalah alat stabilisasi milik pemerintah.',
      ),

      h2('3. Postur APBN 2026'),
      image(
        '/images/ekonomi/postur-apbn-2026.png',
        'Diagram dua batang bertumpuk dalam triliun rupiah. Batang pendapatan negara setinggi 3.153,6 terdiri atas penerimaan pajak 2.357,7, kepabeanan dan cukai 336,0, PNBP 459,2, dan hibah 0,7 yang terlalu tipis untuk terlihat. Batang belanja negara setinggi 3.842,7 terdiri atas belanja kementerian dan lembaga 1.510,5, belanja non kementerian dan lembaga 1.639,2, dan transfer ke daerah 693,0. Panah di antara kedua batang menandai defisit 689,1.',
        640,
        440,
        'Belanja lebih tinggi daripada pendapatan, dan selisihnya adalah defisit. Diagram digambar dengan matplotlib dari Undang-Undang Nomor 17 Tahun 2025.',
      ),
      table(
        ['Pos', 'Triliun rupiah', 'Porsi'],
        [
          ['Penerimaan perpajakan', '2.693,7', '85,42 persen dari pendapatan'],
          ['Penerimaan negara bukan pajak', '459,2', '14,56 persen dari pendapatan'],
          ['Hibah', '0,7', '0,02 persen dari pendapatan'],
          ['Belanja kementerian dan lembaga', '1.510,5', '39,31 persen dari belanja'],
          ['Belanja non kementerian dan lembaga', '1.639,2', '42,66 persen dari belanja'],
          ['Transfer ke daerah', '693,0', '18,03 persen dari belanja'],
        ],
        'Postur APBN 2026, dari Undang-Undang Nomor 17 Tahun 2025. Porsi dihitung sendiri.',
      ),
      code(
        'text',
        `
        pendapatan = 2.693,7 + 459,2 + 0,7         = 3.153,6 triliun rupiah
        belanja    = 1.510,5 + 1.639,2 + 693,0     = 3.842,7 triliun rupiah
        defisit    = 3.153,6 - 3.842,7             = -689,1 triliun rupiah
        `,
        {
          caption:
            'Postur APBN 2026 menjumlah tepat. Undang-Undang Nomor 17 Tahun 2025 menulis defisitnya Rp689.147.902.608.000.',
        },
      ),
      p(
        'Penerimaan perpajakan sendiri terdiri atas penerimaan pajak Rp2.357,7 triliun serta kepabeanan dan cukai Rp336,0 triliun. Jadi sekitar 85 dari setiap 100 rupiah pendapatan negara berasal dari perpajakan. Di sisi belanja, belanja non kementerian dan lembaga ternyata lebih besar daripada belanja seluruh kementerian dan lembaga.',
      ),

      h2('4. Pusat dan daerah'),
      p(
        'Transfer ke daerah dalam APBN 2026 sebesar Rp693,0 triliun, sedangkan dalam APBN 2025 Rp919,9 triliun menurut tabel yang sama. Targetnya turun Rp226,9 triliun, atau sekitar 24,67 persen. Sampai 31 Oktober 2026, transfer ke daerah sudah tersalur Rp653,6 triliun atau 94,3 persen dari targetnya, lebih cepat daripada belanja negara secara keseluruhan.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung porsi penerimaan pajak saja, tanpa kepabeanan dan cukai, dalam pendapatan negara 2026. Lalu hitung rata-rata belanja negara per hari.',
      ),
      code(
        'text',
        `
        porsi pajak       = 2.357,7 ÷ 3.153,6 × 100 ≈ 74,76 persen
        belanja per hari  = 3.842,7 ÷ 365           ≈ 10,53 triliun rupiah
        `,
        { caption: 'Jawaban Coba sendiri, dari angka APBN 2026.' },
      ),

      h2('Rangkuman'),
      ul(
        'APBN ditetapkan setiap tahun dengan undang-undang yang disetujui DPR.',
        'APBN terdiri atas pendapatan, belanja, dan pembiayaan, sedangkan pendapatan terdiri atas pajak, penerimaan bukan pajak, dan hibah.',
        'Tiga fungsi ekonomi APBN adalah alokasi, distribusi, dan stabilisasi.',
        'APBN 2026 merencanakan pendapatan Rp3.153,6 triliun dan belanja Rp3.842,7 triliun, sehingga defisitnya Rp689,1 triliun.',
        'Sekitar 85 persen pendapatan negara 2026 berasal dari perpajakan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Pasal 22 Undang-Undang Nomor 17 Tahun 2025 menetapkan anggaran pendidikan Rp769,09 triliun, atau 20,0 persen dari belanja negara. Penjelasan ayat (3) pasal itu menyebut pendanaan operasional penyelenggaraan pendidikan termasuk program makan bergizi pada lembaga yang berkaitan dengan pendidikan.',
      ),
      p(
        'Penjelasan itu diuji di Mahkamah Konstitusi. Menurut halaman JDIH BPK, Putusan Nomor 40/PUU-XXIV/2026 menyatakan penjelasan itu konstitusional secara bersyarat, yaitu hanya berlaku untuk APBN 2026. Untuk APBN tahun berikutnya, anggaran program makan bergizi yang bukan komponen utama pendidikan harus dipisah dari anggaran operasional pendidikan, paling lambat dalam APBN 2028. Kasus ini menunjukkan bahwa membaca APBN tidak cukup dengan melihat besar angkanya. Cara sebuah pos digolongkan juga diatur undang-undang, dan bisa diuji di Mahkamah Konstitusi.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('APBN sering dibayangkan seperti dompet pemerintah pusat saja.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"APBN hanya untuk pemerintah pusat"',
            'Namanya anggaran negara',
            'Belanja negara 2026 mencakup transfer ke daerah Rp693,0 triliun, sekitar 18 persen dari seluruh belanja',
          ],
          [
            '"Pendapatan negara sama dengan pajak"',
            'Pajak bagian terbesar',
            'Penerimaan negara bukan pajak 2026 direncanakan Rp459,2 triliun, sekitar 14,56 persen dari pendapatan',
          ],
          [
            '"APBN cukup ditetapkan pemerintah"',
            'Pemerintah yang menyusun dan menjalankannya',
            'Menurut Pasal 11 Undang-Undang Keuangan Negara, APBN ditetapkan setiap tahun dengan undang-undang, sehingga harus disetujui DPR',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca postur APBN biasanya terjadi pada cara menjumlah dan membandingkan.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung pembiayaan sebagai bagian dari pendapatan',
            'Keduanya sama-sama uang yang masuk ke kas negara',
            'Pembiayaan adalah bagian tersendiri untuk menutup defisit. Pendapatan hanya pajak, penerimaan bukan pajak, dan hibah',
          ],
          [
            'Membandingkan belanja kementerian dan lembaga dengan seluruh belanja negara',
            'Kementerian terasa sebagai pembelanja utama',
            'Belanja non kementerian dan lembaga 2026 justru lebih besar, Rp1.639,2 triliun dibanding Rp1.510,5 triliun',
          ],
          [
            'Mengira target transfer ke daerah 2026 naik karena realisasinya cepat',
            'Persentase realisasinya tinggi, 94,3 persen',
            'Persentase itu dihitung dari target yang sudah turun dari Rp919,9 triliun menjadi Rp693,0 triliun',
          ],
        ],
      ),

      references(
        {
          label: '30.1 Government Spending',
          href: 'https://openstax.org/books/principles-economics-3e/pages/30-1-government-spending',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang belanja pemerintah',
        },
        {
          label: 'UU No. 17 Tahun 2003 tentang Keuangan Negara',
          href: 'https://peraturan.bpk.go.id/Details/43017/uu-no-17-tahun-2003',
          source: 'JDIH BPK',
          note: 'Pasal 3 dan Pasal 11 tentang fungsi dan susunan APBN',
        },
        {
          label:
            'UU No. 17 Tahun 2025 tentang Anggaran Pendapatan dan Belanja Negara Tahun Anggaran 2026',
          href: 'https://peraturan.bpk.go.id/Details/338666/uu-no-17-tahun-2025',
          source: 'JDIH BPK',
          note: 'Postur APBN 2026, Pasal 22 tentang anggaran pendidikan, dan Putusan MK Nomor 40/PUU-XXIV/2026',
        },
        {
          label: 'Konferensi Pers, Kinerja APBN s.d. Oktober 2026',
          href: 'https://media.kemenkeu.go.id/getmedia/e15f6400-fc1e-4c21-aa7f-903cc971721d/Publikasi-Web-Konpers-APBN-KITA-Nov-2026.pdf?ext=.pdf',
          source: 'Kementerian Keuangan, APBN KiTa 13 November 2026',
          note: 'Tabel APBN 2025 dan 2026 serta realisasi s.d. 31 Oktober',
        },
      ),
    ],
  ),

  written(
    'defisit-dan-utang-pemerintah',
    'Defisit dan Utang Pemerintah',
    10,
    'Defisit anggaran dan pembiayaannya, keseimbangan primer, batas defisit 3 persen dan utang 60 persen PDB dalam Undang-Undang Keuangan Negara yang sama dengan nilai acuan Uni Eropa, pelonggaran batas defisit lewat Perppu Nomor 1 Tahun 2020, perjalanan defisit 2018 sampai 2026, dan rasio utang Indonesia dibanding negara sekawasan.',
    [
      p(
        'Pada 2020, defisit APBN mencapai Rp947,7 triliun atau 6,14 persen PDB, lebih dari dua kali batas 3 persen yang tertulis dalam Undang-Undang Keuangan Negara. Bagaimana batas yang tertulis dalam undang-undang bisa dilampaui, dan bagaimana defisit itu kembali di bawah 3 persen dua tahun kemudian?',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Defisit 2018 sampai 2020 berasal dari Nota Keuangan RAPBN 2023, defisit 2021 sampai 2024 dan rasio utang dari Nota Keuangan RAPBN 2026, dan defisit 2025 dari paparan realisasi sementara APBN 2025 tanggal 8 Januari 2026. Ketiganya terbitan Kementerian Keuangan. Batas defisit dan utang berasal dari Undang-Undang Nomor 17 Tahun 2003 dan Perppu Nomor 1 Tahun 2020.',
      ),

      terms(
        {
          term: 'defisit anggaran (budget deficit)',
          meaning:
            'Selisih ketika belanja negara lebih besar daripada pendapatan negara dalam satu tahun anggaran. Contohnya Rp689,1 triliun dalam APBN 2026.',
        },
        {
          term: 'keseimbangan primer (primary balance)',
          meaning:
            'Menurut Media Keuangan Kementerian Keuangan, total pendapatan negara dikurangi belanja negara di luar pembayaran bunga utang. Contohnya minus Rp89,7 triliun dalam APBN 2026.',
        },
        {
          term: 'utang pemerintah (government debt)',
          meaning:
            'Kewajiban pemerintah yang menumpuk dari defisit tahun-tahun sebelumnya. Contohnya surat berharga negara yang beredar dan pinjaman yang belum lunas.',
        },
        {
          term: 'rasio utang terhadap PDB (debt to GDP ratio)',
          meaning:
            'Utang pemerintah dibagi PDB setahun, dalam persen. Contohnya 39,8 persen untuk Indonesia pada 2024 menurut Nota Keuangan RAPBN 2026.',
        },
        {
          term: 'surat berharga negara (SBN, government securities)',
          meaning:
            'Surat utang yang diterbitkan pemerintah, berupa surat utang negara dan sukuk negara. Contohnya SBN Rp586,1 triliun neto yang diterbitkan sampai Oktober 2026.',
        },
        {
          term: 'konsolidasi fiskal (fiscal consolidation)',
          meaning:
            'Upaya menurunkan defisit secara bertahap. Contohnya defisit yang turun dari 6,14 persen PDB pada 2020 menjadi 2,35 persen pada 2022.',
        },
      ),

      h2('1. Defisit dan pembiayaannya'),
      p(
        'Pasal 12 ayat (3) Undang-Undang Keuangan Negara menyatakan bahwa bila anggaran diperkirakan defisit, sumber pembiayaan untuk menutupnya ditetapkan dalam undang-undang APBN. Untuk 2026, Pasal 23 Undang-Undang Nomor 17 Tahun 2025 mencatat bahwa pendapatan lebih kecil daripada belanja sehingga terdapat defisit Rp689,1 triliun, dan Pasal 23 ayat (2) menetapkan pembiayaan anggarannya sebesar itu juga.',
      ),
      code(
        'text',
        `
        pembiayaan utang        =  832,2 triliun rupiah
        pembiayaan investasi    = -203,1 triliun rupiah
        pemberian pinjaman      =   -0,4 triliun rupiah
        pembiayaan lainnya      =   60,4 triliun rupiah
        pembiayaan anggaran     =  832,2 - 203,1 - 0,4 + 60,4 = 689,1 triliun rupiah
        `,
        {
          caption:
            'Rincian pembiayaan APBN 2026, Pasal 23 ayat (2) Undang-Undang Nomor 17 Tahun 2025.',
        },
      ),
      p(
        'Utang baru yang direncanakan, Rp832,2 triliun, lebih besar daripada defisitnya. Selisihnya dipakai antara lain untuk pembiayaan investasi yang bertanda negatif karena merupakan pengeluaran, misalnya investasi pemerintah untuk dana abadi pendidikan yang disebut Pasal 22 ayat (4).',
      ),
      p(
        'Defisit satu tahun menambah utang. Utang hari ini harus dibayar bunganya setiap tahun, dan bunga itu ikut menjadi belanja. Karena itu ada ukuran kedua yang memisahkan bunga dari belanja lainnya.',
      ),

      h2('2. Keseimbangan primer'),
      p(
        'Menurut Media Keuangan Kementerian Keuangan, keseimbangan primer adalah total pendapatan negara dikurangi belanja negara di luar pembayaran bunga utang. Bila positif, pendapatan cukup untuk membiayai seluruh belanja selain bunga. Bila negatif, sebagian belanja selain bunga pun harus dibiayai utang baru.',
      ),
      code(
        'text',
        `
        defisit            = pendapatan - belanja                   = -689,1 triliun rupiah
        keseimbangan primer = pendapatan - (belanja - bunga utang)  = -89,7 triliun rupiah
        bunga utang        = -89,7 - (-689,1)                       = 599,4 triliun rupiah
        `,
        {
          caption:
            'Pembayaran bunga utang APBN 2026 dihitung sendiri dari selisih keseimbangan primer dan defisit dalam tabel APBN KiTa.',
        },
      ),
      p(
        'Jadi sekitar Rp599,4 triliun belanja 2026 direncanakan untuk bunga utang. Angka ini hampir sebesar seluruh defisitnya. Sampai 31 Oktober 2026, keseimbangan primer justru surplus Rp114,8 triliun, sedangkan defisitnya Rp379,3 triliun, sehingga bunga yang sudah dibayar sekitar Rp494,1 triliun.',
      ),

      h2('3. Batas 3 persen dan 60 persen'),
      p(
        'Penjelasan Pasal 12 ayat (3) Undang-Undang Keuangan Negara membatasi defisit anggaran maksimal 3 persen dari PDB dan jumlah pinjaman maksimal 60 persen dari PDB. Angka yang sama dipakai Uni Eropa. Menurut Komisi Eropa, prosedur defisit berlebihan dimulai bila sebuah negara anggota melampaui atau berisiko melampaui ambang defisit 3 persen PDB, atau punya utang pemerintah di atas 60 persen PDB yang tidak turun dengan cukup cepat.',
      ),

      h2('4. Pelonggaran 2020 sampai 2022'),
      p(
        'Pada 31 Maret 2020 terbit Perppu Nomor 1 Tahun 2020, yang kemudian ditetapkan menjadi Undang-Undang Nomor 2 Tahun 2020. Pasal 2 ayat (1) huruf a memberi pemerintah wewenang menetapkan defisit melampaui 3 persen PDB selama penanganan pandemi paling lama sampai berakhirnya tahun anggaran 2022. Sejak tahun anggaran 2023 defisit kembali paling tinggi 3 persen PDB, dan penyesuaiannya dilakukan bertahap. Jumlah pinjaman untuk pelebaran defisit itu tetap dibatasi maksimal 60 persen PDB.',
      ),
      image(
        '/images/ekonomi/defisit-apbn-2018-2026.png',
        'Diagram batang defisit APBN dalam persen PDB dari 2018 sampai 2026 dengan garis putus-putus pada 3 persen. Batang 2018 1,82 dan 2019 2,20 berwarna biru. Batang 2020 6,14, 2021 4,57, dan 2022 2,35 berwarna oranye sebagai tahun yang boleh melampaui 3 persen. Batang 2023 1,61 dan 2024 2,30 berwarna biru. Batang 2025 2,92 sebagai angka sementara dan 2026 2,68 sebagai target APBN berwarna biru muda berarsir.',
        640,
        440,
        'Defisit melonjak pada 2020, kembali di bawah 3 persen pada 2022, dan mendekati batas lagi pada 2025. Diagram digambar dengan matplotlib dari Nota Keuangan RAPBN 2023 dan 2026 serta paparan APBN KiTa Januari dan November 2026.',
      ),
      p(
        'Defisit 2022 sudah turun menjadi 2,35 persen, setahun sebelum batas waktu yang diberikan Perppu. Nota Keuangan RAPBN 2026 menyebutnya konsolidasi fiskal yang lebih cepat, dan mencatat defisit 2023 sebesar 1,61 persen PDB sebagai yang terendah dalam sepuluh tahun terakhir.',
      ),

      h2('5. Rasio utang'),
      p(
        'Nota Keuangan RAPBN 2026 mencatat rasio utang Indonesia naik dari 24,7 persen PDB pada 2014 menjadi 39,8 persen pada 2024, naik 15,1 poin dalam sepuluh tahun. Nota yang sama menyebut kenaikan itu akibat kebijakan fiskal ekspansif untuk pembangunan infrastruktur dan untuk menanggapi pandemi, dan membandingkannya dengan negara sekawasan.',
      ),
      image(
        '/images/ekonomi/rasio-utang-sekawasan-2024.png',
        'Diagram batang mendatar rasio utang pemerintah terhadap PDB pada 2024, diurutkan dari terbesar, dengan garis putus-putus pada 60 persen. Argentina 83,2, Brasil 76,5, Malaysia 70,4, Thailand 63,7, Filipina 60,7, Indonesia 39,8 berwarna oranye, dan Vietnam 32,9.',
        640,
        440,
        'Lima dari tujuh negara pembanding berada di atas 60 persen PDB. Diagram digambar dengan matplotlib dari Tabel 5.3 Nota Keuangan RAPBN 2026.',
      ),

      h2('Coba sendiri'),
      p(
        'Sampai 31 Oktober 2026, keseimbangan primer surplus Rp114,8 triliun dan defisit Rp379,3 triliun. Berapa bunga utang yang sudah dibayar? Berapa kali lipat defisit 2020 dibanding batas 3 persen?',
      ),
      code(
        'text',
        `
        bunga utang  = 114,8 - (-379,3) = 494,1 triliun rupiah
        defisit 2020 = 6,14 ÷ 3         ≈ 2,05 kali batas
        `,
        {
          caption:
            'Jawaban Coba sendiri, dari paparan APBN KiTa November 2026 dan Nota Keuangan RAPBN 2023.',
        },
      ),

      h2('Rangkuman'),
      ul(
        'Defisit adalah belanja yang melebihi pendapatan, dan pembiayaannya ditetapkan dalam undang-undang APBN.',
        'Keseimbangan primer mengeluarkan bunga utang dari belanja, sehingga menunjukkan apakah pendapatan cukup untuk belanja selain bunga.',
        'Undang-Undang Keuangan Negara membatasi defisit 3 persen PDB dan pinjaman 60 persen PDB, angka yang sama dengan ambang Uni Eropa.',
        'Perppu Nomor 1 Tahun 2020 mengizinkan defisit di atas 3 persen sampai 2022, dan defisit sudah 2,35 persen pada 2022.',
        'Rasio utang Indonesia 39,8 persen PDB pada 2024, lebih rendah daripada sebagian besar negara pembanding.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Menurut paparan realisasi sementara APBN 2025 tanggal 8 Januari 2026, defisit 2025 sebesar Rp695,1 triliun atau 2,92 persen PDB. Angka ini lebih besar daripada target APBN 2025 sebesar 2,53 persen dan perkiraan semester sebesar 2,78 persen, dan hanya 0,08 poin di bawah batas 3 persen.',
      ),
      p(
        'Penyebabnya terlihat di tabel yang sama. Pendapatan negara 2025 hanya Rp2.756,3 triliun atau 91,72 persen dari target, sedangkan belanja Rp3.451,4 triliun atau 95,31 persen dari target. Pendapatan yang jauh di bawah target menaikkan defisit menjadi 112,8 persen dari targetnya. Batas 3 persen tidak hanya ditentukan rencana belanja, tetapi juga oleh pendapatan yang benar-benar masuk.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Defisit dan utang sering dibicarakan seolah-olah sama.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Defisit dan utang itu sama"',
            'Keduanya berarti pemerintah kekurangan uang',
            'Defisit adalah kekurangan dalam satu tahun, sedangkan utang adalah tumpukan kewajiban dari tahun-tahun sebelumnya',
          ],
          [
            '"Keseimbangan primer surplus berarti APBN surplus"',
            'Kata surplus terdengar sama',
            'Sampai Oktober 2026 keseimbangan primer surplus Rp114,8 triliun, tetapi APBN tetap defisit Rp379,3 triliun karena bunga utang',
          ],
          [
            '"Batas 3 persen tidak pernah boleh dilampaui"',
            'Batas itu tertulis dalam undang-undang',
            'Perppu Nomor 1 Tahun 2020 mengizinkan defisit di atas 3 persen sampai tahun anggaran 2022, lalu wajib kembali paling tinggi 3 persen sejak 2023',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca defisit biasanya terjadi pada satuan dan pembandingnya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan defisit beberapa tahun dalam rupiah saja',
            'Rupiah adalah satuan yang dibelanjakan',
            'PDB tumbuh setiap tahun. Defisit 2025 Rp695,1 triliun lebih kecil daripada defisit 2021 Rp775,1 triliun, tetapi sebagai persen PDB 2,92 dibanding 4,57',
          ],
          [
            'Menghitung bunga utang dari tabel yang tidak memuatnya',
            'Bunga terasa harus dicari di tempat lain',
            'Bunga bisa diturunkan dari selisih keseimbangan primer dan defisit, misalnya Rp599,4 triliun dalam APBN 2026',
          ],
          [
            'Menyebut rasio utang Indonesia 60 persen',
            'Angka 60 sering terdengar bersama utang',
            'Angka 60 persen adalah batas dalam undang-undang. Rasio utang Indonesia 39,8 persen PDB pada 2024',
          ],
        ],
      ),

      references(
        {
          label: '30.3 Federal Deficits and the National Debt',
          href: 'https://openstax.org/books/principles-economics-3e/pages/30-3-federal-deficits-and-the-national-debt',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang defisit dan utang',
        },
        {
          label: 'UU No. 17 Tahun 2003 tentang Keuangan Negara',
          href: 'https://peraturan.bpk.go.id/Details/43017/uu-no-17-tahun-2003',
          source: 'JDIH BPK',
          note: 'Penjelasan Pasal 12 ayat (3) tentang batas defisit dan pinjaman',
        },
        {
          label:
            'UU No. 2 Tahun 2020 tentang Penetapan Peraturan Pemerintah Pengganti Undang-Undang Nomor 1 Tahun 2020',
          href: 'https://peraturan.bpk.go.id/Details/137323/uu-no-2-tahun-2020',
          source: 'JDIH BPK',
          note: 'Pasal 2 Perppu Nomor 1 Tahun 2020 tentang pelonggaran batas defisit',
        },
        {
          label: 'Surplus Pertama Kali Sejak 2012, Apa Arti Keseimbangan Primer?',
          href: 'https://mediakeuangan.kemenkeu.go.id/article/show/keseimbangan-primer-surplus-pertama-kali-sejak-2012-artinya',
          source: 'Media Keuangan, Kementerian Keuangan',
          note: 'Definisi keseimbangan primer',
        },
        {
          label:
            'Nota Keuangan beserta Rancangan Anggaran Pendapatan dan Belanja Negara Tahun Anggaran 2026',
          href: 'https://media.kemenkeu.go.id/getmedia/0d55974c-45ad-48f4-8db3-3804b37d195e/Buku-II-Nota-Keuangan-RAPBN-TA-2026.pdf?ext=.pdf',
          source: 'Kementerian Keuangan',
          note: 'Tabel 5.1 defisit 2021 sampai 2024 dan Tabel 5.3 rasio utang sekawasan',
        },
        {
          label: 'Nota Keuangan beserta Rancangan Anggaran Pendapatan dan Belanja Negara, 2023',
          href: 'https://media.kemenkeu.go.id/getmedia/3493c1ac-704c-4514-beb9-47728a5e6cdb/Buku-II-Nota-Keuangan-beserta-RAPBN-TA-2023.pdf?ext=.pdf',
          source: 'Kementerian Keuangan, RAPBN Tahun Anggaran 2023',
          note: 'Tabel 5.1 defisit 2018 sampai 2020',
        },
        {
          label: 'Konferensi Pers, Realisasi Sementara APBN 2025',
          href: 'https://media.kemenkeu.go.id/getmedia/b7f00cc5-15ad-4d8d-9bb5-42e18e8494a8/Publikasi-Web-Konpers-APBN-Kita-(Januari-2026).pdf?ext=.pdf',
          source: 'Kementerian Keuangan, 8 Januari 2026',
          note: 'Defisit sementara 2025 sebesar 2,92 persen PDB',
        },
        {
          label: 'Launching an Excessive Deficit Procedure',
          href: 'https://economy-finance.ec.europa.eu/economic-governance-framework/stability-and-growth-pact/corrective-arm-excessive-deficit-procedure/launching-excessive-deficit-procedure_en',
          source: 'Komisi Eropa, Economy and Finance',
          note: 'Ambang defisit 3 persen dan utang 60 persen PDB',
        },
      ),
    ],
  ),

  written(
    'diskresioner-dan-stabilisator-otomatis',
    'Kebijakan Diskresioner dan Stabilisator Otomatis',
    9,
    'Kebijakan fiskal ekspansif dan kontraktif, perbedaan kebijakan diskresioner yang harus diputuskan dengan stabilisator otomatis yang bekerja sendiri, contoh pajak penghasilan progresif dan jaminan kehilangan pekerjaan, wewenang darurat dalam Pasal 29 Undang-Undang APBN 2026, serta efek tunda yang membedakan keduanya.',
    [
      p(
        'Bayangkan seorang karyawan yang penghasilan kena pajaknya turun dari Rp300 juta menjadi Rp200 juta setahun karena bonusnya hilang. Tanpa satu pun keputusan baru dari pemerintah, pajak penghasilannya turun lebih banyak daripada penghasilannya, dan hal itu terjadi pada jutaan orang sekaligus ketika ekonomi melambat. Begitulah stabilisator otomatis bekerja.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Pengertian kebijakan diskresioner dan stabilisator otomatis berasal dari Nota Keuangan RAPBN 2026. Tarif pajak berasal dari Pasal 17 Undang-Undang Pajak Penghasilan sebagaimana diubah Undang-Undang Nomor 7 Tahun 2021. Penghasilan karyawan dalam sub-bab ini ilustrasi.',
      ),

      terms(
        {
          term: 'kebijakan fiskal ekspansif (expansionary fiscal policy)',
          meaning:
            'Menurut Nota Keuangan RAPBN 2026, meningkatkan belanja atau menurunkan pajak untuk mendorong kegiatan ekonomi saat melambat. Contohnya tambahan belanja perlindungan sosial saat pandemi.',
        },
        {
          term: 'kebijakan fiskal kontraktif (contractionary fiscal policy)',
          meaning:
            'Menurut Nota Keuangan RAPBN 2026, mengurangi belanja atau menaikkan pajak untuk mencegah ekonomi tumbuh terlalu cepat dan inflasi berlebihan. Contohnya menahan belanja ketika permintaan sudah melampaui kapasitas produksi.',
        },
        {
          term: 'kebijakan diskresioner (discretionary policy)',
          meaning:
            'Menurut Nota Keuangan RAPBN 2026, tindakan aktif pemerintah menanggapi krisis atau perlambatan, misalnya menambah belanja atau memberi insentif pajak. Contohnya langkah-langkah pada masa pandemi Covid-19.',
        },
        {
          term: 'stabilisator otomatis (automatic stabilizer)',
          meaning:
            'Menurut Nota Keuangan RAPBN 2026, mekanisme yang bekerja dengan sendirinya, misalnya pajak penghasilan yang menyesuaikan dengan kemampuan ekonomi masyarakat. Contohnya pajak yang turun ketika penghasilan turun.',
        },
        {
          term: 'tarif progresif (progressive tax rate)',
          meaning:
            'Tarif pajak yang makin tinggi untuk lapisan penghasilan yang makin tinggi. Contohnya tarif 5 sampai 35 persen untuk wajib pajak orang pribadi dalam negeri.',
        },
        {
          term: 'penghasilan kena pajak (taxable income)',
          meaning:
            'Penghasilan yang menjadi dasar penghitungan pajak setelah pengurangan yang diizinkan. Contohnya penghasilan kena pajak Rp300 juta setahun dalam ilustrasi sub-bab ini.',
        },
      ),

      h2('1. Ekspansif dan kontraktif'),
      p(
        'Nota Keuangan RAPBN 2026 menjelaskan bahwa untuk menjalankan fungsi stabilisasi, pemerintah bisa menerapkan kebijakan fiskal ekspansif atau kontraktif. Kebijakan ekspansif menambah belanja atau menurunkan pajak saat ekonomi melambat. Kebijakan kontraktif mengurangi belanja atau menaikkan pajak untuk mencegah ekonomi tumbuh terlalu cepat dan menghindari inflasi yang berlebihan. Dalam bahasa Bab 5, keduanya menggeser kurva AD, dan pengganda dari sub-bab 5.4 menentukan seberapa jauh pergeserannya.',
      ),

      h2('2. Dua jalur'),
      p(
        'Nota yang sama menyebut fungsi stabilisasi dijalankan lewat dua jalur. Kebijakan diskresioner adalah tindakan aktif pemerintah menanggapi krisis atau perlambatan, seperti menambah belanja atau memberi insentif pajak pada masa pandemi Covid-19. Stabilisator otomatis bekerja dengan sendirinya, misalnya lewat pajak penghasilan yang menyesuaikan dengan kemampuan ekonomi masyarakat, sehingga ketika pendapatan turun, beban pajak juga turun dan daya beli tetap terjaga.',
      ),
      table(
        ['', 'Kebijakan diskresioner', 'Stabilisator otomatis'],
        [
          [
            'Perlu keputusan baru',
            'Ya, misalnya peraturan atau perubahan anggaran',
            'Tidak, aturannya sudah ada sebelum krisis',
          ],
          [
            'Contoh di Indonesia',
            'Pelebaran defisit lewat Perppu Nomor 1 Tahun 2020',
            'Pajak penghasilan bertarif progresif dan jaminan kehilangan pekerjaan',
          ],
          [
            'Kapan bekerja',
            'Setelah masalah terlihat dan keputusan diambil',
            'Segera, mengikuti naik turunnya penghasilan dan pekerjaan',
          ],
          [
            'Ukurannya',
            'Bisa besar dan diarahkan ke sasaran tertentu',
            'Terbatas pada aturan yang sudah ada',
          ],
        ],
        'Perbandingan dua jalur fungsi stabilisasi APBN, diringkas dari Nota Keuangan RAPBN 2026 dan contoh dalam sub-bab ini.',
      ),

      h2('3. Pajak progresif sebagai peredam'),
      p(
        'Pasal 17 Undang-Undang Pajak Penghasilan, sebagaimana diubah Undang-Undang Nomor 7 Tahun 2021, menetapkan tarif bagi wajib pajak orang pribadi dalam negeri sebagai berikut. Undang-Undang Nomor 6 Tahun 2023 memang mengubah Undang-Undang Pajak Penghasilan lagi, tetapi hanya Pasal 2 dan Pasal 26, bukan tarif ini.',
      ),
      table(
        ['Lapisan penghasilan kena pajak setahun', 'Tarif'],
        [
          ['Sampai dengan Rp60 juta', '5 persen'],
          ['Di atas Rp60 juta sampai Rp250 juta', '15 persen'],
          ['Di atas Rp250 juta sampai Rp500 juta', '25 persen'],
          ['Di atas Rp500 juta sampai Rp5 miliar', '30 persen'],
          ['Di atas Rp5 miliar', '35 persen'],
        ],
        'Tarif pajak penghasilan orang pribadi dalam negeri, Pasal 17 ayat (1) huruf a Undang-Undang Pajak Penghasilan sebagaimana diubah Undang-Undang Nomor 7 Tahun 2021.',
      ),
      p(
        'Sekarang hitung pajak karyawan dalam pembuka sub-bab ini, sebelum dan sesudah penghasilannya turun.',
      ),
      code(
        'text',
        `
        penghasilan kena pajak 300 juta
          60 juta × 5 persen   =  3,0 juta
          190 juta × 15 persen = 28,5 juta
          50 juta × 25 persen  = 12,5 juta
          pajak                = 44,0 juta, penghasilan setelah pajak 256 juta

        penghasilan kena pajak 200 juta
          60 juta × 5 persen   =  3,0 juta
          140 juta × 15 persen = 21,0 juta
          pajak                = 24,0 juta, penghasilan setelah pajak 176 juta

        penghasilan turun 100 juta     = 33,33 persen
        pajak turun 20 juta            = 45,45 persen
        setelah pajak turun 80 juta    = 31,25 persen
        `,
        { caption: 'Pajak penghasilan ilustrasi dengan tarif Pasal 17. Penghasilannya ilustrasi.' },
      ),
      p(
        'Penghasilan turun 100 juta, tetapi penghasilan yang bisa dibelanjakan hanya turun 80 juta, karena pajaknya turun 20 juta tanpa keputusan baru siapa pun. Persentase penurunan pajak, 45,45 persen, lebih besar daripada persentase penurunan penghasilan, 33,33 persen, karena sebagian penghasilan yang hilang berasal dari lapisan bertarif 25 persen. Bila jutaan wajib pajak mengalami hal yang sama, penurunan belanja rumah tangga teredam, dan penurunan permintaan agregat ikut teredam.',
      ),

      h2('4. Jaminan kehilangan pekerjaan'),
      p(
        'Stabilisator otomatis juga bekerja di sisi belanja. Pasal 46A Undang-Undang Nomor 40 Tahun 2004 tentang Sistem Jaminan Sosial Nasional, sebagaimana diubah Undang-Undang Nomor 6 Tahun 2023, menyatakan pekerja yang mengalami pemutusan hubungan kerja berhak mendapatkan jaminan kehilangan pekerjaan, yang dibahas di sub-bab 3.2. Ketika pengangguran naik, jumlah penerima manfaat ikut naik tanpa harus menunggu kebijakan baru.',
      ),

      h2('5. Wewenang darurat dan efek tunda'),
      p(
        'Kebijakan diskresioner butuh dasar hukum. Pasal 29 Undang-Undang Nomor 17 Tahun 2025 memberi pemerintah wewenang menempuh langkah kebijakan yang berkaitan dengan pendapatan, belanja, dan pembiayaan untuk menghadapi ancaman yang membahayakan perekonomian nasional atau stabilitas sistem keuangan, dengan kewajiban melaporkannya dalam laporan keuangan pemerintah pusat 2026.',
      ),
      p(
        'Bab 7 membahas tiga efek tunda yang diperkenalkan Milton Friedman, yaitu observation lag, decision lag, dan effect lag. Siaran pers Nobel 1976 menyebut kajian tentang efek tunda itu berlaku di semua bidang kebijakan ekonomi. Stabilisator otomatis memotong decision lag, karena aturannya sudah berlaku sebelum krisis datang. Kebijakan diskresioner harus menunggu masalah terlihat, lalu menunggu keputusan diambil, baru kemudian bekerja.',
      ),

      h2('Coba sendiri'),
      p(
        'Seorang wajib pajak memiliki penghasilan kena pajak Rp600 juta setahun, lalu turun menjadi Rp500 juta. Berapa pajaknya sebelum dan sesudah, dan berapa penurunannya?',
      ),
      code(
        'text',
        `
        600 juta : 3 + 28,5 + 62,5 + 100 × 30 persen = 3 + 28,5 + 62,5 + 30 = 124 juta
        500 juta : 3 + 28,5 + 62,5                                          =  94 juta
        pajak turun 30 juta dari penghasilan yang turun 100 juta
        `,
        {
          caption:
            'Jawaban Coba sendiri. Lapisan 250 juta sampai 500 juta dikenai 25 persen, yaitu 62,5 juta.',
        },
      ),
      p(
        'Karena seluruh penghasilan yang hilang berada di lapisan 30 persen, pajaknya turun 30 juta, sehingga penghasilan setelah pajak hanya turun 70 juta.',
      ),

      h2('Rangkuman'),
      ul(
        'Kebijakan fiskal ekspansif menambah belanja atau menurunkan pajak, sedangkan kebijakan kontraktif melakukan sebaliknya.',
        'Kebijakan diskresioner harus diputuskan lebih dulu, sedangkan stabilisator otomatis bekerja dengan aturan yang sudah ada.',
        'Pajak penghasilan bertarif progresif turun lebih cepat daripada penghasilan, sehingga daya beli teredam saat ekonomi melambat.',
        'Jaminan kehilangan pekerjaan menambah belanja secara otomatis ketika pemutusan hubungan kerja meningkat.',
        'Stabilisator otomatis tidak terkena decision lag, sedangkan kebijakan diskresioner terkena ketiga efek tunda.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Pada 2020 ekonomi Indonesia menyusut 2,07 persen, seperti dibahas di Bab 5. Penjelasan Perppu Nomor 1 Tahun 2020 menyebut pandemi berdampak pada perlambatan pertumbuhan ekonomi, penurunan penerimaan negara, serta peningkatan belanja dan pembiayaan, sehingga pemerintah perlu segera mengambil langkah luar biasa. Pendapatan negara 2020 hanya Rp1.647,8 triliun, turun dari Rp1.960,6 triliun pada 2019, sedangkan belanja naik dari Rp2.309,3 triliun menjadi Rp2.595,5 triliun.',
      ),
      p(
        'Kedua jalur terlihat di sana. Penurunan pendapatan sebagian adalah stabilisator otomatis, karena pajak ikut turun ketika kegiatan ekonomi turun. Kenaikan belanja dan pelebaran defisit sampai 6,14 persen PDB adalah kebijakan diskresioner yang harus diputuskan lewat Perppu lebih dulu.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Peran APBN dalam krisis sering hanya dilihat dari program baru.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Pemerintah baru membantu ekonomi kalau ada program baru"',
            'Program baru yang paling sering diberitakan',
            'Stabilisator otomatis seperti pajak progresif dan jaminan kehilangan pekerjaan bekerja tanpa program baru',
          ],
          [
            '"Pajak turun saat krisis berarti pemerintah gagal memungut pajak"',
            'Penerimaan di bawah target terdengar buruk',
            'Sebagian penurunan pajak saat ekonomi melemah adalah stabilisator otomatis yang menjaga daya beli',
          ],
          [
            '"Tarif progresif berarti seluruh penghasilan dikenai tarif tertinggi"',
            'Tarif tertinggi yang paling diingat',
            'Setiap lapisan dikenai tarifnya sendiri. Penghasilan kena pajak Rp300 juta membayar 44 juta, sekitar 14,67 persen, bukan 25 persen',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung pajak progresif biasanya terjadi pada lapisannya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengalikan seluruh penghasilan dengan tarif lapisan teratas',
            'Penghasilan itu masuk lapisan 25 persen',
            'Hanya bagian di atas Rp250 juta yang dikenai 25 persen. Penghasilan kena pajak Rp300 juta membayar 44 juta, bukan 75 juta',
          ],
          [
            'Menganggap batas lapisan Rp60 juta sebagai penghasilan kotor',
            'Gaji yang dikenal orang adalah gaji kotor',
            'Lapisan dalam Pasal 17 berlaku untuk penghasilan kena pajak, setelah pengurangan yang diizinkan',
          ],
          [
            'Menyebut semua tambahan belanja saat krisis sebagai stabilisator otomatis',
            'Keduanya sama-sama terjadi saat krisis',
            'Belanja yang perlu keputusan baru, seperti pelebaran defisit lewat Perppu, adalah kebijakan diskresioner',
          ],
        ],
      ),

      references(
        {
          label: '30.5 Automatic Stabilizers',
          href: 'https://openstax.org/books/principles-economics-3e/pages/30-5-automatic-stabilizers',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang stabilisator otomatis',
        },
        {
          label:
            'Nota Keuangan beserta Rancangan Anggaran Pendapatan dan Belanja Negara Tahun Anggaran 2026',
          href: 'https://media.kemenkeu.go.id/getmedia/0d55974c-45ad-48f4-8db3-3804b37d195e/Buku-II-Nota-Keuangan-RAPBN-TA-2026.pdf?ext=.pdf',
          source: 'Kementerian Keuangan',
          note: 'Kebijakan diskresioner, automatic stabilizer, ekspansif, dan kontraktif',
        },
        {
          label: 'UU No. 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan',
          href: 'https://peraturan.bpk.go.id/Details/185162/uu-no-7-tahun-2021',
          source: 'JDIH BPK',
          note: 'Tarif Pasal 17 Undang-Undang Pajak Penghasilan',
        },
        {
          label:
            'UU No. 17 Tahun 2025 tentang Anggaran Pendapatan dan Belanja Negara Tahun Anggaran 2026',
          href: 'https://peraturan.bpk.go.id/Details/338666/uu-no-17-tahun-2025',
          source: 'JDIH BPK',
          note: 'Pasal 29 tentang langkah kebijakan menghadapi ancaman perekonomian',
        },
        {
          label:
            'UU No. 2 Tahun 2020 tentang Penetapan Peraturan Pemerintah Pengganti Undang-Undang Nomor 1 Tahun 2020',
          href: 'https://peraturan.bpk.go.id/Details/137323/uu-no-2-tahun-2020',
          source: 'JDIH BPK',
          note: 'Penjelasan tentang dampak pandemi pada penerimaan dan belanja',
        },
        {
          label: 'The Prize in Economics 1976, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1976/press-release/',
          source: 'The Nobel Prize',
          note: 'Efek tunda di semua bidang kebijakan ekonomi',
        },
      ),
    ],
  ),

  written(
    'crowding-out',
    'Crowding Out',
    8,
    'Cara pinjaman pemerintah bersaing dengan peminjam swasta di pasar dana pinjaman, ilustrasi angka yang menunjukkan kenaikan suku bunga dan investasi swasta yang terdesak, alasan Kementerian Keuangan menerbitkan sebagian SBN dalam valuta asing, peran imbal hasil SBN sebagai acuan obligasi korporasi, dan versi perekonomian terbuka menurut Robert Mundell.',
    [
      p(
        'Sampai Oktober 2026, pemerintah menerbitkan SBN neto Rp586,1 triliun. Rupiah yang dipakai investor untuk membeli SBN tidak bisa sekaligus dipinjamkan kepada perusahaan yang ingin membangun pabrik. Apakah utang pemerintah mendesak investasi swasta keluar dari pasar?',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Pasar dana pinjaman dengan tabungan dan investasi berbentuk garis lurus adalah ilustrasi. Penerbitan SBN berasal dari paparan APBN KiTa November 2026, alasan penerbitan SBN valuta asing dari Nota Keuangan RAPBN 2023, peran SBN sebagai acuan dari Nota Keuangan RAPBN 2026, dan hasil Mundell dari siaran pers Nobel Ekonomi 1999.',
      ),

      terms(
        {
          term: 'crowding out effect',
          meaning:
            'Berkurangnya belanja atau investasi swasta karena pinjaman atau belanja pemerintah bertambah. Contohnya perusahaan yang menunda membangun pabrik karena bunga pinjaman naik.',
        },
        {
          term: 'pasar dana pinjaman (loanable funds market)',
          meaning:
            'Model pertemuan antara tabungan yang siap dipinjamkan dan permintaan pinjaman dari perusahaan dan pemerintah, dengan suku bunga sebagai harganya. Contohnya tabungan rumah tangga yang dipakai membeli obligasi.',
        },
        {
          term: 'imbal hasil (yield)',
          meaning:
            'Tingkat pengembalian yang diterima pemegang surat utang, dalam persen per tahun. Contohnya imbal hasil SBN tenor 10 tahun.',
        },
        {
          term: 'acuan (benchmark)',
          meaning:
            'Angka pembanding yang dipakai pasar untuk menentukan harga lain. Contohnya imbal hasil SBN yang dipakai sebagai acuan imbal hasil obligasi korporasi bertenor sama.',
        },
        {
          term: 'obligasi korporasi (corporate bond)',
          meaning:
            'Surat utang yang diterbitkan perusahaan, termasuk BUMN. Contohnya obligasi atau sukuk yang diterbitkan perusahaan untuk membiayai proyek.',
        },
        {
          term: 'mobilitas modal (capital mobility)',
          meaning:
            'Kemudahan modal berpindah antarnegara. Contohnya investor asing yang membeli SBN rupiah ketika imbal hasilnya menarik.',
        },
      ),

      h2('1. Persaingan memperebutkan tabungan'),
      p(
        'Uang yang bisa dipinjamkan berasal dari tabungan. Perusahaan meminjam untuk investasi, dan pemerintah meminjam untuk menutup defisit. Ketika pemerintah menambah pinjaman sementara tabungan tidak bertambah sebanyak itu, kedua peminjam bersaing, dan suku bunga naik. Pada suku bunga yang lebih tinggi, sebagian proyek swasta tidak lagi menguntungkan dan dibatalkan.',
      ),

      h2('2. Ilustrasi dengan angka'),
      p(
        'Misalkan tabungan yang tersedia sama dengan 100 ditambah 50 kali suku bunga dalam persen, dan permintaan investasi swasta sama dengan 700 dikurangi 50 kali suku bunga, semuanya dalam triliun rupiah. Lalu pemerintah meminjam 100 triliun rupiah.',
      ),
      code(
        'text',
        `
        sebelum pemerintah meminjam
          100 + 50 r = 700 - 50 r          r = 6 persen, dana 400 triliun
        pemerintah meminjam 100
          100 + 50 r = 700 + 100 - 50 r    r = 7 persen, dana 450 triliun
          investasi swasta = 700 - 50 × 7 = 350 triliun
        investasi swasta terdesak   = 400 - 350 = 50 triliun
        tabungan bertambah          = 450 - 400 = 50 triliun
        `,
        {
          caption:
            'Pasar dana pinjaman ilustrasi. Angka dan bentuk garisnya ilustrasi, bukan data Indonesia.',
        },
      ),
      image(
        '/images/ekonomi/crowding-out.png',
        'Diagram pasar dana pinjaman dengan dana dalam triliun rupiah di sumbu mendatar dan suku bunga dalam persen di sumbu tegak. Garis tabungan biru menanjak, garis investasi swasta oranye menurun, dan garis putus-putus investasi swasta ditambah pinjaman pemerintah berada 100 di kanan garis oranye. Titik keseimbangan awal 400 pada 6 persen, titik keseimbangan baru 450 pada 7 persen, dan pada 7 persen investasi swasta tinggal 350.',
        640,
        440,
        'Pinjaman pemerintah 100 menaikkan suku bunga dari 6 menjadi 7 persen. Separuhnya dipenuhi tabungan baru, separuhnya mendesak investasi swasta. Diagram digambar dengan matplotlib dari ilustrasi sub-bab ini.',
      ),
      p(
        'Dari pinjaman pemerintah 100, sebanyak 50 dipenuhi tabungan yang bertambah karena suku bunga naik, dan 50 lagi diambil dari investasi swasta. Seberapa besar desakannya bergantung pada kemiringan kedua garis. Bila tabungan hampir tidak menanggapi suku bunga, hampir seluruh pinjaman pemerintah mendesak investasi swasta.',
      ),

      h2('3. Yang dilakukan Kementerian Keuangan'),
      p(
        'Kementerian Keuangan memperhitungkan efek ini. Nota Keuangan RAPBN 2023 menyebut sebagian SBN diterbitkan dalam mata uang asing di pasar internasional, antara lain untuk menghindari potensi crowding out effect di pasar keuangan dalam negeri. Nota yang sama menyebut sumber utang dari luar negeri sebagai pelengkap untuk menghindari crowding out effect.',
      ),
      p(
        'Nota Keuangan RAPBN 2026 menunjukkan jalurnya. SBN menjadi acuan bagi penerbitan obligasi atau sukuk korporasi oleh swasta termasuk BUMN, yang mengacu pada imbal hasil SBN bertenor sama untuk menentukan imbal hasil yang wajar. Bila imbal hasil SBN naik karena pemerintah meminjam lebih banyak, biaya pinjaman perusahaan ikut naik.',
      ),

      h2('4. Perekonomian terbuka'),
      p(
        'Siaran pers Nobel Ekonomi 1999 menjelaskan hasil Robert Mundell untuk perekonomian dengan kurs mengambang dan mobilitas modal yang tinggi. Dengan kebijakan moneter yang tidak berubah, tambahan belanja pemerintah menaikkan permintaan uang dan mendorong suku bunga naik. Modal asing masuk, kurs menguat, dan ekspor neto turun sampai seluruh dampak ekspansif belanja pemerintah hilang. Dalam keadaan itu kebijakan fiskal tidak berdaya, sedangkan dengan kurs tetap hasilnya sebaliknya.',
      ),
      p(
        'Di sini yang terdesak bukan hanya investasi, tetapi juga ekspor neto. Hasil itu berlaku dalam syarat yang disebut siaran pers tersebut, yaitu kurs mengambang, mobilitas modal yang tinggi, dan kebijakan moneter yang tidak berubah.',
      ),

      h2('Coba sendiri'),
      p(
        'Dengan garis yang sama, misalkan pemerintah meminjam 200 triliun rupiah. Berapa suku bunga, total dana, dan investasi swasta yang terdesak?',
      ),
      code(
        'text',
        `
        100 + 50 r = 700 + 200 - 50 r      r = 8 persen, dana 500 triliun
        investasi swasta = 700 - 50 × 8 = 300 triliun
        investasi swasta terdesak = 400 - 300 = 100 triliun
        `,
        { caption: 'Jawaban Coba sendiri, dari pasar dana pinjaman ilustrasi.' },
      ),

      h2('Rangkuman'),
      ul(
        'Pemerintah dan perusahaan bersaing memperebutkan tabungan yang sama.',
        'Pinjaman pemerintah menaikkan suku bunga, sehingga sebagian investasi swasta terdesak.',
        'Dalam ilustrasi, pinjaman 100 menaikkan suku bunga 1 poin dan mendesak investasi swasta 50.',
        'Kementerian Keuangan menerbitkan sebagian SBN dalam valuta asing antara lain untuk menghindari crowding out di dalam negeri.',
        'Menurut Mundell, dengan kurs mengambang dan modal bebas berpindah, desakan juga terjadi lewat kurs yang menguat dan ekspor neto yang turun.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Siaran pers Bank Indonesia tanggal 18 November 2026 mencatat imbal hasil US Treasury tetap tinggi sejalan dengan ekspektasi naiknya Fed Funds Rate serta besarnya defisit fiskal pemerintah Amerika Serikat. Ini mekanisme crowding out yang dilihat dari luar negeri. Pemerintah yang meminjam besar ikut menahan imbal hasil surat utangnya tetap tinggi.',
      ),
      p(
        'Imbal hasil yang tinggi di Amerika Serikat lalu sampai ke Indonesia lewat jalur yang dibahas di sub-bab 7.4, yaitu selisih suku bunga dan aliran modal. Desakan dari pinjaman satu pemerintah bisa terasa di pasar keuangan negara lain.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Crowding out sering dibayangkan sebagai kepastian yang selalu penuh.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Setiap rupiah utang pemerintah mengurangi satu rupiah investasi swasta"',
            'Tabungan terasa tetap jumlahnya',
            'Dalam ilustrasi, separuh pinjaman pemerintah dipenuhi tabungan baru karena suku bunga naik. Besarnya desakan bergantung pada kemiringan garis',
          ],
          [
            '"Crowding out hanya urusan suku bunga"',
            'Model dasarnya memakai suku bunga',
            'Menurut hasil Mundell, dalam perekonomian terbuka dengan kurs mengambang desakan juga terjadi lewat kurs yang menguat dan ekspor neto yang turun',
          ],
          [
            '"Pemerintah tidak peduli dampak utang pada swasta"',
            'Utang terus diterbitkan',
            'Nota Keuangan RAPBN 2023 menyebut penerbitan SBN valuta asing antara lain untuk menghindari crowding out di pasar dalam negeri',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca model ini biasanya terjadi pada arah pergeseran.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menggeser garis tabungan ketika pemerintah meminjam',
            'Pemerintah terasa mengambil tabungan',
            'Pinjaman pemerintah menambah permintaan dana, jadi yang bergeser ke kanan adalah garis permintaan',
          ],
          [
            'Membaca titik baru 450 sebagai investasi swasta',
            'Titik itu adalah keseimbangan baru',
            'Total dana 450 terdiri atas pinjaman pemerintah 100 dan investasi swasta 350',
          ],
          [
            'Menyamakan ilustrasi dengan besarnya desakan di Indonesia',
            'Angkanya terlihat seperti data',
            'Garis dalam sub-bab ini ilustrasi. Besarnya desakan di dunia nyata harus diperkirakan dari data',
          ],
        ],
      ),

      references(
        {
          label: '31.1 How Government Borrowing Affects Investment and the Trade Balance',
          href: 'https://openstax.org/books/principles-economics-3e/pages/31-1-how-government-borrowing-affects-investment-and-the-trade-balance',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pinjaman pemerintah dan investasi',
        },
        {
          label: 'Nota Keuangan beserta Rancangan Anggaran Pendapatan dan Belanja Negara, 2023',
          href: 'https://media.kemenkeu.go.id/getmedia/3493c1ac-704c-4514-beb9-47728a5e6cdb/Buku-II-Nota-Keuangan-beserta-RAPBN-TA-2023.pdf?ext=.pdf',
          source: 'Kementerian Keuangan, RAPBN Tahun Anggaran 2023',
          note: 'Penerbitan SBN valuta asing untuk menghindari crowding out effect',
        },
        {
          label:
            'Nota Keuangan beserta Rancangan Anggaran Pendapatan dan Belanja Negara Tahun Anggaran 2026',
          href: 'https://media.kemenkeu.go.id/getmedia/0d55974c-45ad-48f4-8db3-3804b37d195e/Buku-II-Nota-Keuangan-RAPBN-TA-2026.pdf?ext=.pdf',
          source: 'Kementerian Keuangan',
          note: 'SBN sebagai acuan imbal hasil obligasi korporasi',
        },
        {
          label: 'Konferensi Pers, Kinerja APBN s.d. Oktober 2026',
          href: 'https://media.kemenkeu.go.id/getmedia/e15f6400-fc1e-4c21-aa7f-903cc971721d/Publikasi-Web-Konpers-APBN-KITA-Nov-2026.pdf?ext=.pdf',
          source: 'Kementerian Keuangan, APBN KiTa 13 November 2026',
          note: 'Penerbitan SBN neto sampai Oktober 2026',
        },
        {
          label: 'The Prize in Economic Sciences 1999, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1999/press-release/',
          source: 'The Nobel Prize',
          note: 'Kebijakan fiskal dengan kurs mengambang dan mobilitas modal tinggi',
        },
        {
          label:
            'BI-Rate Naik 25 bps menjadi 6,00%: Memperkuat Stabilitas, Mendorong Pertumbuhan Ekonomi',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2825426.aspx',
          source: 'Bank Indonesia',
          note: 'Imbal hasil US Treasury dan defisit fiskal Amerika Serikat',
        },
      ),
    ],
  ),

  written(
    'membaca-apbn',
    'Membaca APBN',
    8,
    'Cara membaca laporan realisasi APBN tanpa tertipu, yaitu membandingkan realisasi kumulatif dengan waktu yang sudah berjalan, membedakan persen terhadap target dan pertumbuhan tahunan, memahami pembiayaan yang bisa melebihi defisit, membedakan angka rancangan, angka undang-undang, angka sementara, dan angka audit, serta latihan membaca paparan APBN KiTa November 2026.',
    [
      p(
        'Pertengahan November 2026, Kementerian Keuangan melaporkan defisit APBN baru 1,47 persen PDB, padahal targetnya 2,68 persen. Apakah itu berarti APBN 2026 jauh lebih sehat daripada rencananya? Jawabannya bergantung pada cara membaca angkanya.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Realisasi s.d. 31 Oktober 2026 berasal dari paparan APBN KiTa Kementerian Keuangan 13 November 2026, dan angka sementara 2025 serta audit 2024 dari paparan 8 Januari 2026. Angka RAPBN 2026, kelebihan pembiayaan, dan angka 2023 dan 2024 berasal dari Nota Keuangan RAPBN 2026. Keseimbangan primer 2023 yang dilaporkan Februari 2024 berasal dari Media Keuangan.',
      ),

      terms(
        {
          term: 'realisasi (actual outturn)',
          meaning:
            'Pendapatan atau belanja yang benar-benar terjadi sampai tanggal tertentu. Contohnya belanja negara Rp2.997,2 triliun sampai 31 Oktober 2026.',
        },
        {
          term: 'pagu (budget ceiling)',
          meaning:
            'Batas tertinggi belanja yang ditetapkan dalam APBN. Contohnya pagu belanja negara 2026 sebesar Rp3.842,7 triliun.',
        },
        {
          term: 'year on year (yoy)',
          meaning:
            'Perbandingan dengan periode yang sama tahun sebelumnya. Contohnya pendapatan Januari sampai Oktober 2026 yang tumbuh 23,9 persen dibanding Januari sampai Oktober 2025.',
        },
        {
          term: 'kelebihan pembiayaan (excess financing)',
          meaning:
            'Pembiayaan yang lebih besar daripada defisit. Nota Keuangan RAPBN 2026 mencatatnya dalam baris tersendiri. Contohnya Rp45,7 triliun pada 2024.',
        },
        {
          term: 'RAPBN (rancangan APBN, draft budget)',
          meaning:
            'Usulan APBN yang diajukan pemerintah kepada DPR sebelum dibahas dan disetujui. Contohnya RAPBN 2026 dengan defisit 2,48 persen PDB.',
        },
        {
          term: 'angka audit (audited figures)',
          meaning:
            'Angka dalam laporan keuangan pemerintah pusat yang sudah diaudit. Contohnya kolom LKPP Audited 2024 dalam paparan realisasi sementara APBN 2025.',
        },
      ),

      h2('1. Realisasi kumulatif dan waktu yang berjalan'),
      p(
        'Laporan bulanan APBN bersifat kumulatif, yaitu jumlah sejak 1 Januari sampai tanggal laporan. Sampai 31 Oktober, 10 dari 12 bulan sudah berjalan, atau sekitar 83,33 persen tahun anggaran. Realisasi di bawah angka itu berarti lebih lambat dari rata-rata, dan di atasnya berarti lebih cepat.',
      ),
      image(
        '/images/ekonomi/realisasi-apbn-oktober-2026.png',
        'Diagram batang mendatar realisasi APBN sampai 31 Oktober 2026 dalam persen dari target setahun, dengan garis putus-putus pada 83,3 persen yang menandai 10 dari 12 bulan berjalan. Pendapatan negara 83,0 persen, belanja negara 78,0 persen, penerimaan pajak 76,2 persen, PNBP 120,2 persen berwarna oranye, dan transfer ke daerah 94,3 persen.',
        640,
        440,
        'Pendapatan berjalan sesuai waktu, belanja tertinggal, dan PNBP sudah melampaui targetnya. Diagram digambar dengan matplotlib dari paparan APBN KiTa 13 November 2026.',
      ),
      p(
        'Defisit 1,47 persen PDB sampai Oktober bukan pembanding yang adil bagi target setahun 2,68 persen. Belanja baru 78,0 persen dari pagu, dan dua bulan terakhir tahun anggaran masih tersisa. Belanja yang tertinggal di akhir tahun akan menaikkan defisit.',
      ),

      h2('2. Persen dari target dan pertumbuhan tahunan'),
      p(
        'Pendapatan negara sampai Oktober 2026 tumbuh 23,9 persen year on year. Angka ini terdengar sangat kuat, tetapi tabel yang sama menunjukkan pendapatan Januari sampai Oktober 2025 justru turun 6,0 persen. Pertumbuhan yang tinggi sebagian datang dari pembanding tahun lalu yang rendah. Persen dari target menjawab pertanyaan lain, yaitu seberapa jauh rencana tahun ini sudah tercapai.',
      ),
      code(
        'text',
        `
        pertumbuhan pendapatan = 2.618,0 ÷ 2.113,5 - 1 ≈ 23,87 persen, ditulis 23,9
        persen dari target     = 2.618,0 ÷ 3.153,6     ≈ 83,02 persen, ditulis 83,0
        `,
        {
          caption:
            'Dua cara membaca angka pendapatan yang sama, dari paparan APBN KiTa November 2026.',
        },
      ),

      h2('3. Pembiayaan bisa melebihi defisit'),
      p(
        'Sampai Oktober 2026, defisitnya Rp379,3 triliun, tetapi pembiayaan anggaran sudah Rp595,2 triliun, selisih Rp215,9 triliun. Angka ini tidak salah hitung. Paparan yang sama menyebut pengadaan utang disesuaikan dengan kebutuhan kas dan dinamika pasar. Untuk satu tahun penuh, Nota Keuangan RAPBN 2026 mencatat selisih seperti ini dalam baris kelebihan pembiayaan, misalnya Rp96,7 triliun pada 2021 dan Rp45,7 triliun pada 2024.',
      ),

      h2('4. Rancangan, undang-undang, sementara, dan audit'),
      p(
        'Satu tahun anggaran punya beberapa angka resmi yang berbeda, dan masing-masing benar untuk saatnya.',
      ),
      table(
        ['Jenis angka', 'Contoh', 'Yang perlu diingat'],
        [
          [
            'Rancangan',
            'RAPBN 2026, defisit Rp638,8 triliun atau 2,48 persen PDB',
            'Usulan pemerintah sebelum dibahas DPR',
          ],
          [
            'Undang-undang',
            'APBN 2026, defisit Rp689,1 triliun atau 2,68 persen PDB',
            'Bisa berbeda dari rancangan setelah pembahasan',
          ],
          [
            'Sementara',
            'Realisasi sementara APBN 2025, defisit 2,92 persen PDB, dilaporkan 8 Januari 2026',
            'Dilaporkan sebelum laporan keuangannya diaudit',
          ],
          [
            'Audit',
            'LKPP Audited 2024, defisit 2,30 persen PDB, kolom dalam paparan yang sama',
            'Angka yang sudah diaudit, cocok untuk perbandingan antartahun',
          ],
        ],
        'Jenis angka APBN, dari Nota Keuangan RAPBN 2026 dan paparan APBN KiTa Januari 2026.',
      ),
      p(
        'Angka yang dilaporkan lebih awal juga bisa berubah. Media Keuangan tanggal 16 Februari 2024 menulis surplus keseimbangan primer 2023 sebesar Rp92,2 triliun, sedangkan Nota Keuangan RAPBN 2026 mencatatnya Rp102,6 triliun. Dari rancangan ke undang-undang, belanja 2026 naik Rp56,2 triliun, sedangkan pendapatan hanya naik Rp5,9 triliun, sehingga defisit bertambah Rp50,3 triliun. Bahkan dalam satu dokumen pun angkanya bisa berbeda karena pembulatan. Nota Keuangan RAPBN 2026 menulis defisit 2024 sebesar 2,30 persen PDB di Tabel 5.1, tetapi 2,29 persen di Bab 6.',
      ),

      h2('Coba sendiri'),
      p(
        'Sampai 31 Oktober 2026, penerimaan pajak Rp1.796,8 triliun dari target Rp2.357,7 triliun, dan PNBP Rp551,8 triliun dari target Rp459,2 triliun. Hitung persen dari target masing-masing dan bandingkan dengan 83,33 persen waktu yang sudah berjalan.',
      ),
      code(
        'text',
        `
        pajak = 1.796,8 ÷ 2.357,7 × 100 ≈ 76,21 persen, di bawah 83,33
        PNBP  = 551,8 ÷ 459,2 × 100     ≈ 120,17 persen, sudah melampaui target setahun
        `,
        { caption: 'Jawaban Coba sendiri. Paparan APBN KiTa menulisnya 76,2 dan 120,2 persen.' },
      ),

      h2('Rangkuman'),
      ul(
        'Realisasi APBN bulanan bersifat kumulatif, jadi bandingkan dengan bagian tahun yang sudah berjalan.',
        'Pertumbuhan year on year bisa tinggi karena pembanding tahun lalu rendah, sedangkan persen dari target mengukur capaian rencana.',
        'Pembiayaan bisa melebihi defisit, dan selisihnya dicatat sebagai kelebihan pembiayaan.',
        'Satu tahun anggaran punya angka rancangan, undang-undang, sementara, dan audit yang berbeda.',
        'Sebutkan selalu jenis angka dan tanggalnya ketika mengutip APBN.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Paparan APBN KiTa 13 November 2026 menyebut defisit dijaga dalam batas aman dan terkendali. Angka sampai Oktober mendukung bagian pertama kalimat itu, karena 1,47 persen masih jauh di bawah 3 persen. Tetapi untuk menilai tahun penuh, pembaca perlu melihat bahwa belanja baru 78,0 persen dari pagu sedangkan penerimaan pajak baru 76,2 persen dari target.',
      ),
      p(
        'Tahun sebelumnya memberi pelajaran. Sampai Oktober 2025 defisitnya 2,01 persen PDB menurut tabel yang sama, tetapi realisasi sementara akhir tahunnya 2,92 persen, seperti dibahas di sub-bab 8.2. Dua bulan terakhir tahun anggaran sering mengubah gambaran.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Judul berita APBN sering dibaca tanpa pembandingnya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Defisit Oktober 1,47 persen berarti defisit setahun 1,47 persen"',
            'Angka itu angka terbaru',
            'Angka bulanan bersifat kumulatif. Sampai Oktober 2025 defisitnya 2,01 persen, tetapi akhir tahunnya 2,92 persen',
          ],
          [
            '"Pendapatan tumbuh 23,9 persen berarti target pasti tercapai"',
            'Pertumbuhannya tinggi',
            'Pertumbuhan dibanding tahun lalu yang turun 6,0 persen. Sampai Oktober pendapatan baru 83,0 persen dari target',
          ],
          [
            '"Angka APBN yang berbeda di dua dokumen berarti salah satunya bohong"',
            'Angka resmi terasa harus satu',
            'Angka rancangan, undang-undang, sementara, dan audit memang berbeda, dan pembulatan pun bisa berbeda dalam satu dokumen',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca laporan APBN biasanya terjadi pada pembanding dan jenis angkanya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan realisasi sampai Oktober dengan target setahun tanpa memperhitungkan waktu',
            'Target tertulis untuk tahun itu',
            'Sampai Oktober baru 83,33 persen tahun berjalan, jadi realisasi 78,0 persen belum tentu tertinggal jauh',
          ],
          [
            'Menghitung kekurangan dana dari selisih pembiayaan dan defisit',
            'Pembiayaan seharusnya sama dengan defisit',
            'Pembiayaan sampai Oktober melebihi defisit Rp215,9 triliun karena pengadaan utang mengikuti kebutuhan kas',
          ],
          [
            'Mencampur angka sementara dan angka audit dalam satu deret',
            'Keduanya terbitan Kementerian Keuangan',
            'Keseimbangan primer 2023 tertulis Rp92,2 triliun pada Februari 2024 dan Rp102,6 triliun dalam Nota Keuangan RAPBN 2026. Pakai satu jenis angka untuk satu deret',
          ],
        ],
      ),

      references(
        {
          label: '30.7 The Question of a Balanced Budget',
          href: 'https://openstax.org/books/principles-economics-3e/pages/30-7-the-question-of-a-balanced-budget',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang anggaran berimbang',
        },
        {
          label: 'Konferensi Pers, Kinerja APBN s.d. Oktober 2026',
          href: 'https://media.kemenkeu.go.id/getmedia/e15f6400-fc1e-4c21-aa7f-903cc971721d/Publikasi-Web-Konpers-APBN-KITA-Nov-2026.pdf?ext=.pdf',
          source: 'Kementerian Keuangan, APBN KiTa 13 November 2026',
          note: 'Realisasi APBN sampai 31 Oktober 2025 dan 2026',
        },
        {
          label:
            'Nota Keuangan beserta Rancangan Anggaran Pendapatan dan Belanja Negara Tahun Anggaran 2026',
          href: 'https://media.kemenkeu.go.id/getmedia/0d55974c-45ad-48f4-8db3-3804b37d195e/Buku-II-Nota-Keuangan-RAPBN-TA-2026.pdf?ext=.pdf',
          source: 'Kementerian Keuangan',
          note: 'RAPBN 2026, kelebihan pembiayaan, dan angka 2023 dan 2024',
        },
        {
          label: 'Surplus Pertama Kali Sejak 2012, Apa Arti Keseimbangan Primer?',
          href: 'https://mediakeuangan.kemenkeu.go.id/article/show/keseimbangan-primer-surplus-pertama-kali-sejak-2012-artinya',
          source: 'Media Keuangan, Kementerian Keuangan',
          note: 'Keseimbangan primer 2023 yang dilaporkan Februari 2024',
        },
        {
          label: 'Konferensi Pers, Realisasi Sementara APBN 2025',
          href: 'https://media.kemenkeu.go.id/getmedia/b7f00cc5-15ad-4d8d-9bb5-42e18e8494a8/Publikasi-Web-Konpers-APBN-Kita-(Januari-2026).pdf?ext=.pdf',
          source: 'Kementerian Keuangan, 8 Januari 2026',
          note: 'Kolom LKPP Audited 2024 dan realisasi sementara 2025',
        },
      ),
    ],
  ),
];
