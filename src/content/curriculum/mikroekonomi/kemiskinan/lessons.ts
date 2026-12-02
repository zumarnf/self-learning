import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Mikroekonomi — Chapter 8, four lessons.
 *
 * Poverty and inequality, measured the way BPS measures them. One invented hamlet of ten residents,
 * whose monthly expenditure per person is in plans/jalur-ekonomi/alat/grafik.py, carries the whole
 * chapter: 8.1 counts the poor and the depth and severity of their poverty against a poverty line, 8.2
 * draws its Lorenz curve and computes its Gini ratio, and 8.3 spends a fixed transfer budget on it in
 * several ways. 8.4 practises reading the two BPS releases of August 2026. plans/jalur-ekonomi/hitung/
 * mikro8.py recomputes every result and checks the BPS figures against the dated copies in sumber/.
 *
 * OpenStax is cited by section title only (planning.md, K18). Real figures come from BPS BRS No.
 * 80/08/Th. XXIX and No. 81/08/Th. XXIX of 5 August 2026, the Nobel explanations for 2019, Inpres 4/2025
 * on the single social and economic data set, and Permensos 3/2025 on its use for social assistance.
 */
export const lessons: LessonDraft[] = [
  written(
    'garis-kemiskinan',
    'Garis Kemiskinan',
    11,
    'Apa yang dimaksud miskin menurut BPS, garis kemiskinan dari pendekatan kebutuhan dasar, tiga ukuran yaitu persentase penduduk miskin, indeks kedalaman, dan indeks keparahan kemiskinan, kenapa ketiganya bereaksi berbeda terhadap bantuan yang sama, dan angka kemiskinan Indonesia Maret 2026.',
    [
      p(
        'Sari ikut kuliah kerja nyata di sebuah dusun kecil. Tugas pertamanya mendata pengeluaran setiap warga selama sebulan, mulai dari beras, lauk, minyak tanah, sampai ongkos sekolah anak. Setelah semua catatan dijumlahkan dan dibagi dengan jumlah anggota keluarga, ia mendapat pengeluaran per kapita sebulan untuk sepuluh warga yang ia wawancarai, dari Rp360.000 sampai Rp2.250.000.',
      ),
      p(
        'Kepala dusun bertanya, "Jadi berapa warga kami yang miskin, Mbak?" Sari tidak bisa langsung menjawab. Ia butuh batas yang memisahkan miskin dan tidak miskin, dan ia juga ingin tahu seberapa jauh warga yang miskin berada di bawah batas itu. Sub-bab ini membahas cara BPS menjawab kedua pertanyaan itu.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Dusun, kesepuluh warganya, dan garis kemiskinan Rp600.000 khusus dusun itu adalah ilustrasi. Garis kemiskinan resmi berbeda menurut provinsi serta perkotaan dan perdesaan. Angka kemiskinan Indonesia di studi kasus berasal dari Berita Resmi Statistik BPS No. 80/08/Th. XXIX tanggal 5 Agustus 2026.',
      ),

      terms(
        {
          term: 'garis kemiskinan (poverty line)',
          meaning:
            'Batas pengeluaran per kapita per bulan untuk memenuhi kebutuhan dasar makanan dan bukan makanan. Menurut BPS, penduduk dengan pengeluaran per kapita di bawah garis ini disebut penduduk miskin. Contohnya Rp669.235 per kapita per bulan untuk Indonesia pada Maret 2026.',
        },
        {
          term: 'pendekatan kebutuhan dasar (basic needs approach)',
          meaning:
            'Cara BPS memandang kemiskinan sebagai ketidakmampuan dari sisi ekonomi untuk memenuhi kebutuhan dasar makanan dan bukan makanan. Contohnya garis kemiskinan makanan yang disetarakan dengan 2.100 kilokalori per kapita per hari.',
        },
        {
          term: 'persentase penduduk miskin (headcount index, P0)',
          meaning:
            'Bagian penduduk yang pengeluaran per kapitanya di bawah garis kemiskinan. Contohnya 4 dari 10 warga dusun, yaitu 40 persen.',
        },
        {
          term: 'indeks kedalaman kemiskinan (poverty gap index, P1)',
          meaning:
            'Rata-rata jarak pengeluaran penduduk miskin ke garis kemiskinan, dihitung sebagai bagian dari garis dan dirata-ratakan atas seluruh penduduk. Makin besar nilainya, makin jauh rata-rata penduduk miskin dari garis. Contohnya 1,268 untuk Indonesia pada Maret 2026.',
        },
        {
          term: 'indeks keparahan kemiskinan (poverty severity index, P2)',
          meaning:
            'Ukuran yang mirip indeks kedalaman, tetapi jarak setiap orang dikuadratkan, sehingga penduduk yang paling jauh di bawah garis mendapat bobot paling besar. BPS menyebutnya gambaran penyebaran pengeluaran di antara penduduk miskin. Contohnya 0,291 untuk Indonesia pada Maret 2026.',
        },
        {
          term: 'per kapita (per capita)',
          meaning:
            'Per orang, yaitu jumlah untuk seluruh rumah tangga dibagi banyaknya anggota rumah tangga. Contohnya pengeluaran keluarga Rp2.400.000 sebulan dengan empat anggota, yaitu Rp600.000 per kapita.',
        },
      ),

      h2('1. Garis yang memisahkan'),
      p(
        'BPS memakai pendekatan kebutuhan dasar. Seseorang dianggap miskin bila pengeluarannya tidak cukup untuk membeli sekeranjang kebutuhan dasar, yaitu makanan yang setara dengan 2.100 kilokalori per orang per hari ditambah kebutuhan minimum bukan makanan seperti perumahan, sandang, pendidikan, dan kesehatan. Nilai rupiah keranjang itu disebut garis kemiskinan.',
      ),
      p(
        'Ada dua pilihan penting dalam definisi ini. Pertama, yang diukur adalah pengeluaran, bukan pendapatan, karena pengeluaran lebih mudah dicatat dan lebih stabil dari bulan ke bulan, terutama bagi petani dan pekerja yang penghasilannya naik turun. Kedua, ukurannya per kapita, sehingga keluarga besar dengan pengeluaran total yang sama lebih mungkin tergolong miskin daripada keluarga kecil.',
      ),

      h2('2. Berapa yang miskin'),
      p(
        'Misalkan garis kemiskinan untuk dusun ini Rp600.000 per kapita per bulan. Urutkan kesepuluh warga dari pengeluaran terkecil, lalu hitung berapa yang berada di bawah garis.',
      ),
      table(
        ['Warga', 'Pengeluaran per kapita', 'Di bawah garis', 'Jarak ke garis'],
        [
          ['1', 'Rp360.000', 'Ya', 'Rp240.000'],
          ['2', 'Rp450.000', 'Ya', 'Rp150.000'],
          ['3', 'Rp510.000', 'Ya', 'Rp90.000'],
          ['4', 'Rp570.000', 'Ya', 'Rp30.000'],
          ['5', 'Rp640.000', 'Tidak', 'nol'],
          ['6', 'Rp720.000', 'Tidak', 'nol'],
          ['7', 'Rp900.000', 'Tidak', 'nol'],
          ['8', 'Rp1.100.000', 'Tidak', 'nol'],
          ['9', 'Rp1.500.000', 'Tidak', 'nol'],
          ['10', 'Rp2.250.000', 'Tidak', 'nol'],
        ],
        'Pengeluaran per kapita sebulan sepuluh warga dusun dan garis kemiskinan Rp600.000. Angkanya ilustrasi.',
      ),
      code(
        'text',
        `
        persentase penduduk miskin P0 = 4 ÷ 10 × 100 = 40 persen
        `,
        { caption: 'Persentase penduduk miskin dusun. Angkanya ilustrasi.' },
      ),
      image(
        '/images/ekonomi/kesenjangan-kemiskinan.png',
        'Diagram batang pengeluaran per kapita sepuluh warga dusun dalam ribu rupiah, diurutkan dari yang terkecil. Empat batang oranye pertama, 360, 450, 510, dan 570, berada di bawah garis putus kemiskinan pada 600, dan bagian berarsir di atas setiap batang oranye sampai garis adalah kesenjangannya. Enam batang biru berikutnya, 640, 720, 900, 1.100, 1.500, dan 2.250, berada di atas garis.',
        640,
        440,
        'Empat warga berada di bawah garis kemiskinan, dengan jarak yang sangat berbeda. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),

      h2('3. Seberapa jauh di bawah garis'),
      p(
        'Persentase penduduk miskin hanya menghitung kepala. Ia tidak membedakan warga pertama, yang kurang Rp240.000 dari garis, dengan warga keempat, yang hanya kurang Rp30.000. Indeks kedalaman kemiskinan menutup kekurangan itu. Jarak setiap warga miskin dihitung sebagai bagian dari garis, lalu dijumlahkan dan dibagi dengan seluruh penduduk, termasuk yang tidak miskin.',
      ),
      code(
        'text',
        `
        jarak sebagai bagian dari garis: 240 ÷ 600 = 0,40, 150 ÷ 600 = 0,25, 90 ÷ 600 = 0,15, 30 ÷ 600 = 0,05
        jumlah = 0,40 + 0,25 + 0,15 + 0,05 = 0,85
        indeks kedalaman P1 = 0,85 ÷ 10 × 100 = 8,500
        `,
        { caption: 'Indeks kedalaman kemiskinan dusun. Angkanya ilustrasi.' },
      ),
      p(
        'Indeks ini punya arti rupiah yang langsung. Jumlah seluruh jarak ke garis adalah Rp240.000 ditambah Rp150.000 ditambah Rp90.000 ditambah Rp30.000, yaitu Rp510.000 sebulan. Itulah dana paling kecil yang dibutuhkan untuk mengangkat semua warga miskin tepat ke garis, seandainya setiap rupiah sampai ke orang yang tepat dengan jumlah yang tepat. Rumusnya, P1 dibagi 100, dikali jumlah penduduk, dikali garis kemiskinan.',
      ),
      code(
        'text',
        `
        kesenjangan total = 8,500 ÷ 100 × 10 warga × Rp600.000 = Rp510.000 sebulan
        `,
        { caption: 'Dari indeks kedalaman ke rupiah. Angkanya ilustrasi.' },
      ),

      h2('4. Seberapa parah'),
      p(
        'Indeks keparahan kemiskinan mengkuadratkan jarak setiap warga sebelum dijumlahkan. Karena jarak yang besar menjadi jauh lebih besar setelah dikuadratkan, warga yang paling jauh di bawah garis paling menentukan nilai indeks ini.',
      ),
      code(
        'text',
        `
        jarak dikuadratkan: 0,40 × 0,40 = 0,16, 0,25 × 0,25 = 0,0625, 0,15 × 0,15 = 0,0225, 0,05 × 0,05 = 0,0025
        jumlah = 0,2475
        indeks keparahan P2 = 0,2475 ÷ 10 × 100 = 2,475
        `,
        { caption: 'Indeks keparahan kemiskinan dusun. Angkanya ilustrasi.' },
      ),
      p(
        'Warga pertama menyumbang 0,16 dari 0,2475, hampir dua pertiga nilai indeks, padahal ia hanya satu dari empat warga miskin.',
      ),

      h2('5. Tiga ukuran, tiga reaksi'),
      p(
        'Misalkan seorang dermawan memberi bantuan Rp30.000 sebulan kepada satu warga miskin. Kalau bantuan diberikan kepada warga keempat, pengeluarannya naik tepat ke Rp600.000. Karena BPS menyebut miskin hanya bila di bawah garis, ia tidak lagi tergolong miskin. Kalau bantuan yang sama diberikan kepada warga pertama, pengeluarannya naik ke Rp390.000 dan ia tetap miskin.',
      ),
      table(
        ['Bantuan Rp30.000 untuk', 'P0', 'P1', 'P2'],
        [
          ['Tidak ada bantuan', '40 persen', '8,500', '2,475'],
          ['Warga keempat, semula Rp570.000', '30 persen', '8,000', '2,450'],
          ['Warga pertama, semula Rp360.000', '40 persen', '8,000', '2,100'],
        ],
        'Tiga ukuran kemiskinan setelah bantuan yang sama diberikan kepada warga berbeda. Angkanya ilustrasi.',
      ),
      p(
        'Hasilnya berbeda untuk setiap ukuran. Persentase penduduk miskin hanya turun bila bantuan diberikan kepada warga yang paling dekat dengan garis. Indeks kedalaman turun sama besar ke mana pun bantuan diberikan, selama penerimanya miskin. Indeks keparahan turun paling banyak bila bantuan diberikan kepada warga yang paling miskin.',
      ),
      p(
        'Perbedaan ini punya akibat kebijakan. Pemerintah yang hanya mengejar penurunan persentase penduduk miskin punya godaan untuk membantu orang yang hampir keluar dari kemiskinan, karena itulah cara termurah menurunkan angka itu, sementara orang yang paling miskin terlewat. Karena itu BPS selalu melaporkan ketiga ukuran bersama-sama.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan garis kemiskinan dusun dinaikkan menjadi Rp650.000 karena harga beras naik. Hitung persentase penduduk miskin, indeks kedalaman, dan indeks keparahan yang baru.',
      ),
      code(
        'text',
        `
        warga di bawah Rp650.000: Rp360.000, Rp450.000, Rp510.000, Rp570.000, Rp640.000
        P0 = 5 ÷ 10 × 100 = 50 persen
        jarak: 290, 200, 140, 80, dan 10 ribu rupiah, jumlahnya 720 ribu rupiah
        P1 = 720 ÷ 650 ÷ 10 × 100 = 11,077
        jarak dikuadratkan dibagi 650 × 650, jumlahnya 0,3555
        P2 = 0,3555 ÷ 10 × 100 = 3,555
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Warga kelima, yang tadinya Rp40.000 di atas garis, kini tergolong miskin walaupun pengeluarannya tidak berubah. Banyak orang berada tidak jauh di atas garis kemiskinan, sehingga kenaikan harga kebutuhan pokok bisa menambah penduduk miskin dengan cepat.',
      ),

      h2('Rangkuman'),
      ul(
        'BPS memakai pendekatan kebutuhan dasar, dan garis kemiskinan adalah nilai rupiah kebutuhan dasar makanan dan bukan makanan per kapita per bulan.',
        'Persentase penduduk miskin menghitung berapa bagian penduduk di bawah garis.',
        'Indeks kedalaman kemiskinan mengukur rata-rata jarak ke garis, dan bisa diterjemahkan menjadi dana minimum untuk menutup seluruh kesenjangan.',
        'Indeks keparahan kemiskinan mengkuadratkan jarak, sehingga penduduk yang paling miskin paling menentukan.',
        'Ketiga ukuran bereaksi berbeda terhadap bantuan yang sama, sehingga perlu dibaca bersama-sama.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Menurut Berita Resmi Statistik BPS tentang Profil Kemiskinan di Indonesia Maret 2026, persentase penduduk miskin pada Maret 2026 sebesar 8,07 persen, atau 22,93 juta orang. Di perkotaan persentasenya 6,34 persen, sedangkan di perdesaan 10,67 persen. Garis kemiskinan tercatat Rp669.235 per kapita per bulan, terdiri dari garis kemiskinan makanan Rp499.886, atau 74,70 persen, dan garis kemiskinan bukan makanan Rp169.349, atau 25,30 persen.',
      ),
      p(
        'Bagian penjelasan teknis rilis itu menyebut garis kemiskinan makanan disetarakan dengan 2.100 kilokalori per kapita per hari dan diwakili oleh 52 jenis komoditas, sedangkan garis bukan makanan diwakili oleh 51 jenis komoditas di perkotaan dan 47 jenis di perdesaan. Penghitungannya dilakukan terpisah untuk perkotaan dan perdesaan. Dari semua komoditas itu, beras memberi sumbangan terbesar pada garis kemiskinan, 20,52 persen di perkotaan dan 24,60 persen di perdesaan. Sumbangan terbesar kedua adalah rokok kretek filter, 10,83 persen di perkotaan dan 10,18 persen di perdesaan, lebih besar daripada telur dan daging ayam ras.',
      ),
      p(
        'Rilis yang sama melaporkan indeks kedalaman kemiskinan 1,268 dan indeks keparahan 0,291 pada Maret 2026, keduanya turun dibanding September 2025 yang masing-masing 1,290 dan 0,303. Di perdesaan kedua indeks lebih tinggi daripada di perkotaan, yaitu 1,744 dibanding 0,951 untuk kedalaman dan 0,414 dibanding 0,209 untuk keparahan. Jadi penduduk miskin di desa bukan hanya lebih banyak, tetapi juga rata-rata lebih jauh di bawah garis.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Angka kemiskinan sering dibaca seolah hanya ada satu angka yang penting.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Orang di atas garis kemiskinan pasti sudah sejahtera"',
            'Mereka tidak tergolong miskin',
            'Warga kelima hanya Rp40.000 di atas garis, dan kenaikan garis ke Rp650.000 membuatnya tergolong miskin tanpa perubahan apa pun pada hidupnya',
          ],
          [
            '"Kalau persentase penduduk miskin turun, semua warga miskin membaik"',
            'Angka yang turun terdengar seperti kemajuan untuk semua',
            'Bantuan kepada warga yang paling dekat dengan garis menurunkan P0 dari 40 ke 30 persen, sementara warga yang paling miskin tidak berubah sama sekali',
          ],
          [
            '"Garis kemiskinan sama untuk seluruh Indonesia"',
            'Yang sering diberitakan hanya satu angka nasional',
            'BPS menghitung garis kemiskinan terpisah untuk perkotaan dan perdesaan, dan rilisnya juga memuat garis per provinsi',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung ukuran kemiskinan biasanya terjadi karena penyebutnya salah.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan pengeluaran seluruh rumah tangga dengan garis kemiskinan per kapita',
            'Pengeluaran rumah tangga yang paling mudah ditanyakan',
            'Garis BPS per kapita, Rp669.235. Untuk rumah tangga miskin, BPS menghitung garis Rp3.091.866 sebulan dengan rata-rata 4,62 anggota',
          ],
          [
            'Membagi jumlah jarak hanya dengan banyaknya penduduk miskin',
            'Yang punya jarak memang hanya penduduk miskin',
            'Indeks kedalaman dibagi seluruh penduduk. Membagi dengan 4 warga miskin memberi 21,250, bukan 8,500',
          ],
          [
            'Menganggap warga yang tepat berada di garis termasuk miskin',
            'Ia belum melewati garis',
            'BPS menyebut miskin penduduk yang pengeluaran per kapitanya di bawah garis. Warga dengan tepat Rp600.000 tidak termasuk',
          ],
        ],
      ),

      references(
        {
          label: '15.1 Drawing the Poverty Line',
          href: 'https://openstax.org/books/principles-economics-3e/pages/15-1-drawing-the-poverty-line',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang garis kemiskinan',
        },
        {
          label: 'Persentase Penduduk Miskin Maret 2026 turun menjadi 8,07 persen.',
          href: 'https://www.bps.go.id/id/pressrelease/2026/08/05/167857/persentase-penduduk-miskin-maret-2026-turun-menjadi-8-07-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Garis kemiskinan, persentase penduduk miskin, indeks kedalaman dan keparahan, dan penjelasan teknis, Maret 2026',
        },
      ),
    ],
  ),

  written(
    'rasio-gini-dan-kurva-lorenz',
    'Rasio Gini dan Kurva Lorenz',
    10,
    'Mengukur ketimpangan, bukan hanya kemiskinan. Cara menyusun kurva Lorenz dari data pengeluaran, menghitung rasio Gini, ukuran bagian 40 persen terbawah, kenapa Gini dari data berkelompok terlalu rendah, dan ketimpangan pengeluaran Indonesia Maret 2026 menurut BPS.',
    [
      p(
        'Setelah menghitung kemiskinan dusun, Sari mendapat pertanyaan lain dari dosennya. "Dusun itu timpang tidak?" Pertanyaan ini berbeda. Kemiskinan bertanya berapa orang yang berada di bawah sebuah garis. Ketimpangan bertanya bagaimana seluruh pengeluaran dusun terbagi di antara semua warganya, yang miskin maupun yang tidak.',
      ),
      p(
        'Sebuah dusun bisa tidak punya penduduk miskin tetapi sangat timpang, misalnya bila satu keluarga kaya raya dan sisanya hidup pas-pasan di atas garis. Dusun lain bisa banyak penduduk miskinnya tetapi merata, karena semua orang sama-sama kekurangan. Sub-bab ini membahas dua alat yang dipakai BPS untuk mengukurnya.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Pengeluaran sepuluh warga dusun sama dengan sub-bab 8.1 dan merupakan ilustrasi. Rasio Gini dan distribusi pengeluaran Indonesia berasal dari Berita Resmi Statistik BPS No. 81/08/Th. XXIX tanggal 5 Agustus 2026.',
      ),

      terms(
        {
          term: 'ketimpangan (inequality)',
          meaning:
            'Seberapa tidak merata pendapatan, pengeluaran, atau kekayaan terbagi di antara penduduk. Contohnya 20 persen penduduk Indonesia teratas memegang 45,34 persen seluruh pengeluaran pada Maret 2026.',
        },
        {
          term: 'kurva Lorenz (Lorenz curve)',
          meaning:
            'Kurva yang menunjukkan berapa persen seluruh pengeluaran dipegang oleh sekian persen penduduk termiskin. Contohnya titik pada 40 persen penduduk dan 21 persen pengeluaran di dusun ilustrasi.',
        },
        {
          term: 'garis pemerataan sempurna (line of perfect equality)',
          meaning:
            'Garis diagonal pada diagram Lorenz, tempat setiap persen penduduk memegang persen pengeluaran yang sama. Contohnya 40 persen penduduk memegang tepat 40 persen pengeluaran.',
        },
        {
          term: 'rasio Gini (Gini ratio)',
          meaning:
            'Ukuran ketimpangan dari 0 sampai 1, yaitu luas daerah di antara garis pemerataan dan kurva Lorenz dibagi seluruh luas di bawah garis pemerataan. Menurut BPS, nilai 0 berarti merata sempurna dan nilai 1 berarti timpang sempurna. Contohnya 0,368 untuk pengeluaran penduduk Indonesia Maret 2026.',
        },
        {
          term: 'ukuran 40 persen terbawah',
          meaning:
            'Persentase pengeluaran yang dipegang kelompok 40 persen penduduk termiskin, yang oleh BPS disebut ukuran ketimpangan Bank Dunia. Contohnya 19,22 persen untuk Indonesia pada Maret 2026.',
        },
      ),

      h2('1. Mengurutkan dan menjumlahkan'),
      p(
        'Kurva Lorenz dibuat dalam dua langkah. Pertama, urutkan warga dari pengeluaran terkecil. Kedua, jumlahkan pengeluaran mereka satu per satu dan nyatakan sebagai persen dari seluruh pengeluaran dusun, yaitu Rp9.000.000.',
      ),
      table(
        ['Warga', 'Pengeluaran', 'Persen penduduk kumulatif', 'Persen pengeluaran kumulatif'],
        [
          ['1', 'Rp360.000', '10', '4,00'],
          ['2', 'Rp450.000', '20', '9,00'],
          ['3', 'Rp510.000', '30', '14,67'],
          ['4', 'Rp570.000', '40', '21,00'],
          ['5', 'Rp640.000', '50', '28,11'],
          ['6', 'Rp720.000', '60', '36,11'],
          ['7', 'Rp900.000', '70', '46,11'],
          ['8', 'Rp1.100.000', '80', '58,33'],
          ['9', 'Rp1.500.000', '90', '75,00'],
          ['10', 'Rp2.250.000', '100', '100,00'],
        ],
        'Persen kumulatif penduduk dan pengeluaran dusun. Angkanya ilustrasi.',
      ),
      p(
        'Baris keempat dibaca begini. Empat warga termiskin, yaitu 40 persen penduduk dusun, bersama-sama hanya memegang 21 persen pengeluaran. Kalau pengeluaran terbagi rata, mereka akan memegang 40 persen.',
      ),

      h2('2. Kurva Lorenz'),
      p(
        'Gambarkan kedua kolom terakhir sebagai titik, dengan persen penduduk di sumbu datar dan persen pengeluaran di sumbu tegak. Hasilnya kurva Lorenz. Kalau semua warga mengeluarkan jumlah yang sama, kurvanya jatuh tepat di garis diagonal. Makin timpang, makin jauh kurva melengkung ke bawah dari diagonal.',
      ),
      image(
        '/images/ekonomi/kurva-lorenz.png',
        'Diagram dengan persen penduduk dari yang termiskin di sumbu datar dan persen pengeluaran kumulatif di sumbu tegak, keduanya dari 0 sampai 100. Garis putus hitam diagonal adalah pemerataan sempurna. Kurva biru dengan sepuluh titik adalah dusun ilustrasi dengan Gini 0,315, melewati 21 persen pada 40 persen penduduk. Kurva oranye dengan tiga titik adalah Indonesia Maret 2026 menurut tiga kelompok BPS, melewati 19,22 persen pada 40 persen penduduk dan 54,66 persen pada 80 persen penduduk. Daerah biru muda di antara diagonal dan kurva dusun menentukan Gini.',
        640,
        440,
        'Makin jauh kurva Lorenz dari diagonal, makin timpang pembagiannya. Diagram digambar dengan matplotlib dari tabel di atas dan Tabel 1 BRS BPS.',
      ),

      h2('3. Rasio Gini'),
      p(
        'Rasio Gini meringkas kurva Lorenz menjadi satu angka. Ia sama dengan luas daerah di antara diagonal dan kurva, dibagi seluruh luas segitiga di bawah diagonal. Untuk sepuluh warga yang masing-masing mewakili bagian penduduk yang sama, luas di bawah kurva bisa dihitung sebagai sepuluh trapesium. Caranya, jumlahkan setiap pasangan persen kumulatif yang berurutan, mulai dari 0 dan 4,00 sampai 75,00 dan 100,00.',
      ),
      code(
        'text',
        `
        jumlah pasangan = (0 + 4,00) + (4,00 + 9,00) + (9,00 + 14,67) + ... + (75,00 + 100,00) = 684,67
        Gini = 1 - 684,67 ÷ 100 ÷ 10 = 1 - 0,685 = 0,315
        `,
        {
          caption:
            'Rasio Gini dusun dari sepuluh trapesium di bawah kurva Lorenz. Angkanya ilustrasi.',
        },
      ),
      p(
        'Gini dusun 0,315. Angka ini bukan persen penduduk atau persen pengeluaran. Ia hanya bermakna sebagai perbandingan, misalnya dengan dusun lain, dengan tahun lalu, atau dengan Gini nasional.',
      ),

      h2('4. Ukuran 40 persen terbawah'),
      p(
        'Ukuran kedua lebih mudah dijelaskan kepada orang awam. Bagi penduduk menjadi tiga kelompok, 40 persen terbawah, 40 persen menengah, dan 20 persen teratas, lalu hitung bagian pengeluaran setiap kelompok.',
      ),
      code(
        'text',
        `
        40 persen terbawah = (360 + 450 + 510 + 570) ribu ÷ 9.000 ribu = 1.890 ÷ 9.000 = 21,00 persen
        40 persen menengah = (640 + 720 + 900 + 1.100) ribu ÷ 9.000 ribu = 3.360 ÷ 9.000 = 37,33 persen
        20 persen teratas  = (1.500 + 2.250) ribu ÷ 9.000 ribu = 3.750 ÷ 9.000 = 41,67 persen
        `,
        { caption: 'Distribusi pengeluaran dusun menurut tiga kelompok. Angkanya ilustrasi.' },
      ),
      p(
        'Dua warga terkaya memegang 41,67 persen pengeluaran dusun, hampir dua kali lipat bagian empat warga termiskin.',
      ),

      h2('5. Batas setiap ukuran'),
      p(
        'Kedua ukuran punya keterbatasan. Rasio Gini yang sama bisa datang dari kurva Lorenz yang bentuknya berbeda, misalnya satu dusun timpang karena satu orang sangat kaya dan dusun lain karena banyak orang sangat miskin. Ukuran 40 persen terbawah tidak melihat apa yang terjadi di dalam kelompok 20 persen teratas.',
      ),
      p(
        'Ada juga jebakan perhitungan. Kalau Gini dihitung hanya dari tiga kelompok tadi, ketimpangan di dalam setiap kelompok hilang, karena semua orang di satu kelompok dianggap sama. Hasilnya terlalu rendah.',
      ),
      code(
        'text',
        `
        Gini dusun dari tiga kelompok = 1 - (0,40 × 0,21 + 0,40 × (0,21 + 0,5833) + 0,20 × (0,5833 + 1)) = 0,282
        Gini dusun dari sepuluh warga = 0,315
        `,
        {
          caption:
            'Gini dari data berkelompok lebih rendah daripada Gini dari data per orang. Angkanya ilustrasi.',
        },
      ),
      p(
        'Terakhir, Gini BPS dihitung dari pengeluaran, sebagaimana judul rilisnya, tingkat ketimpangan pengeluaran penduduk. Gini dari pendapatan atau dari kekayaan mengukur hal yang berbeda, sehingga ketiganya tidak boleh dibandingkan begitu saja.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan warga terkaya menyumbangkan Rp150.000 sebulan kepada warga termiskin, sehingga pengeluaran mereka menjadi Rp2.100.000 dan Rp510.000. Hitung rasio Gini yang baru. Apakah persentase penduduk miskin di sub-bab 8.1 ikut berubah?',
      ),
      code(
        'text',
        `
        urutan baru: 450, 510, 510, 570, 640, 720, 900, 1.100, 1.500, 2.100 ribu, jumlahnya tetap 9.000 ribu
        Gini baru = 0,287, turun dari 0,315
        warga di bawah Rp600.000 tetap empat orang, jadi P0 tetap 40 persen
        P1 turun dari 8,500 ke 6,000 dan P2 dari 2,475 ke 1,100
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Ketimpangan turun cukup banyak, tetapi persentase penduduk miskin tidak berubah karena warga termiskin masih di bawah garis. Yang berubah adalah kedalaman dan keparahannya. Ketimpangan dan kemiskinan adalah dua hal berbeda yang perlu diukur sendiri-sendiri.',
      ),

      h2('Rangkuman'),
      ul(
        'Ketimpangan mengukur bagaimana seluruh pengeluaran terbagi, sedangkan kemiskinan mengukur siapa yang berada di bawah garis.',
        'Kurva Lorenz dibuat dengan mengurutkan penduduk dari yang termiskin lalu menjumlahkan bagian pengeluaran mereka.',
        'Rasio Gini adalah luas di antara diagonal dan kurva Lorenz dibagi luas di bawah diagonal, dengan nilai dari 0 sampai 1.',
        'Ukuran 40 persen terbawah menunjukkan bagian pengeluaran yang dipegang kelompok termiskin.',
        'Gini dari data berkelompok terlalu rendah, dan Gini pengeluaran tidak sama dengan Gini pendapatan atau kekayaan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Menurut Berita Resmi Statistik BPS tentang Tingkat Ketimpangan Pengeluaran Penduduk Indonesia Maret 2026, rasio Gini Indonesia pada Maret 2026 sebesar 0,368, naik 0,005 poin dibanding September 2025 yang sebesar 0,363 dan turun 0,007 poin dibanding Maret 2025 yang sebesar 0,375. Gini di perkotaan 0,387, jauh lebih tinggi daripada di perdesaan yang 0,296.',
      ),
      table(
        ['Daerah, Maret 2026', '40 persen terbawah', '40 persen menengah', '20 persen teratas'],
        [
          ['Perkotaan', '18,31', '34,62', '47,07'],
          ['Perdesaan', '22,24', '38,82', '38,94'],
          ['Perkotaan dan perdesaan', '19,22', '35,44', '45,34'],
        ],
        'Distribusi pengeluaran penduduk Indonesia dalam persen, Maret 2026, dari Tabel 1 BRS BPS No. 81/08/Th. XXIX.',
      ),
      p(
        'Di tingkat nasional, 40 persen penduduk terbawah memegang 19,22 persen pengeluaran, sedangkan 20 persen teratas memegang 45,34 persen. Menurut provinsi, Gini tertinggi tercatat di DKI Jakarta, 0,435, dan terendah di Kepulauan Bangka Belitung, 0,214. Kurva Lorenz Indonesia di diagram bagian 2 digambar dari tabel di atas, dan sub-bab 8.4 menunjukkan bahwa Gini yang dihitung dari tiga kelompok itu saja jauh di bawah 0,368, sama seperti dusun ilustrasi.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Rasio Gini sering dibaca seperti persentase.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Gini 0,368 berarti 36,8 persen penduduk hidup timpang"',
            'Angka di bawah 1 terlihat seperti persentase',
            'Gini adalah perbandingan luas di diagram Lorenz, dari 0 untuk merata sempurna sampai 1 untuk timpang sempurna, bukan bagian penduduk',
          ],
          [
            '"Kalau Gini turun, kemiskinan pasti ikut turun"',
            'Keduanya terdengar sama-sama soal kesejahteraan',
            'Di Coba sendiri, Gini dusun turun dari 0,315 ke 0,287, tetapi persentase penduduk miskin tetap 40 persen',
          ],
          [
            '"Desa lebih merata, jadi desa lebih sejahtera"',
            'Merata terdengar seperti baik',
            'Pada Maret 2026, Gini perdesaan 0,296 lebih rendah daripada perkotaan 0,387, tetapi persentase penduduk miskin perdesaan 10,67 persen, lebih tinggi daripada perkotaan 6,34 persen',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menyusun kurva Lorenz biasanya terjadi di langkah pertama.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjumlahkan pengeluaran tanpa mengurutkannya lebih dulu',
            'Data sudah tersedia dalam urutan wawancara',
            'Kurva Lorenz selalu dimulai dari penduduk termiskin. Tanpa diurutkan, kurvanya bisa naik di atas diagonal dan Gini yang dihitung keliru',
          ],
          [
            'Membandingkan Gini dari tiga kelompok dengan Gini resmi',
            'Data tiga kelompok yang paling mudah ditemukan di rilis',
            'Gini dari kelompok kehilangan ketimpangan di dalam kelompok. Untuk dusun, hasilnya 0,282, padahal Gini dari sepuluh warga 0,315',
          ],
          [
            'Membandingkan Gini pengeluaran dengan Gini pendapatan dari sumber lain',
            'Keduanya sama-sama disebut Gini',
            'Gini BPS dihitung dari pengeluaran, sebagaimana judul rilisnya. Gini pendapatan atau kekayaan mengukur pembagian yang berbeda',
          ],
        ],
      ),

      references(
        {
          label: '15.4 Income Inequality: Measurement and Causes',
          href: 'https://openstax.org/books/principles-economics-3e/pages/15-4-income-inequality-measurement-and-causes',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang kurva Lorenz dan ukuran ketimpangan',
        },
        {
          label: 'Gini ratio Maret 2026 tercatat sebesar 0,368.',
          href: 'https://www.bps.go.id/id/pressrelease/2026/08/05/167934/gini-ratio-maret-2026-tercatat-sebesar-0-368-.html',
          source: 'Badan Pusat Statistik',
          note: 'Rasio Gini nasional, perkotaan, perdesaan, dan provinsi, serta distribusi pengeluaran, Maret 2026',
        },
      ),
    ],
  ),

  written(
    'redistribusi-dan-bantuan-sosial',
    'Redistribusi dan Bantuan Sosial',
    14,
    'Membagi dana bantuan yang sama dengan beberapa cara dan melihat akibatnya pada kemiskinan dan ketimpangan, kesalahan inklusi dan eksklusi, welfare cliff dan pengurangan bertahap, bantuan tunai dan barang, temuan eksperimen lapangan peraih Nobel Ekonomi 2019, dan Data Tunggal Sosial dan Ekonomi Nasional sebagai dasar bantuan sosial di Indonesia.',
    [
      p(
        'Kepala dusun menyimak hasil hitungan Sari. Kesenjangan total warga miskin terhadap garis kemiskinan Rp510.000 sebulan. Kebetulan seorang perantau yang sukses di kota menawarkan dana tepat sebesar itu setiap bulan untuk dusun asalnya. "Kalau begitu kemiskinan di dusun kita bisa hilang, Mbak?"',
      ),
      p(
        'Jawaban Sari, bisa, tetapi hanya dengan satu cara membagi, dan cara itu paling sulit dijalankan. Pertanyaan kecil ini sama dengan pertanyaan yang dihadapi pemerintah setiap tahun ketika menyalurkan bantuan sosial kepada jutaan keluarga. Siapa yang menerima, berapa banyak, dan bagaimana bila datanya keliru.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Dusun, dana Rp510.000, dan aturan bantuannya adalah ilustrasi. Temuan eksperimen berasal dari penjelasan Komite Nobel untuk Hadiah Ekonomi 2019. Data bantuan sosial Indonesia berasal dari BRS BPS No. 80/08/Th. XXIX, Instruksi Presiden Nomor 4 Tahun 2025, dan Peraturan Menteri Sosial Nomor 3 Tahun 2025.',
      ),

      terms(
        {
          term: 'redistribusi (redistribution)',
          meaning:
            'Pemindahan sebagian pendapatan atau pengeluaran dari satu kelompok penduduk ke kelompok lain, biasanya lewat pajak dan bantuan pemerintah. Contohnya dana Rp510.000 dari perantau yang dibagikan kepada warga dusun.',
        },
        {
          term: 'bantuan sosial (social assistance)',
          meaning:
            'Bantuan berupa uang, barang, atau jasa kepada keluarga miskin dan rentan. Contohnya Program Keluarga Harapan dan bantuan sembako yang disebut dalam rilis kemiskinan BPS.',
        },
        {
          term: 'penargetan (targeting)',
          meaning:
            'Cara menentukan siapa yang berhak menerima bantuan. Contohnya bantuan hanya untuk warga dengan pengeluaran per kapita di bawah garis kemiskinan.',
        },
        {
          term: 'kesalahan inklusi (inclusion error)',
          meaning:
            'Bantuan diterima orang yang sebenarnya tidak berhak. Contohnya warga kelima dengan pengeluaran Rp640.000 ikut menerima bantuan untuk warga miskin.',
        },
        {
          term: 'kesalahan eksklusi (exclusion error)',
          meaning:
            'Orang yang berhak tidak menerima bantuan. Contohnya warga keempat dengan pengeluaran Rp570.000 tidak tercatat sebagai penerima.',
        },
        {
          term: 'welfare cliff',
          meaning:
            'Batas kelayakan yang membuat penerima kehilangan seluruh bantuan begitu penghasilannya naik sedikit melewati batas, sehingga tambahan penghasilan justru membuatnya lebih miskin. Contohnya warga yang kehilangan bantuan Rp127.500 karena penghasilannya naik Rp40.000.',
        },
        {
          term: 'pengurangan bertahap (phase-out)',
          meaning:
            'Aturan yang mengurangi bantuan sedikit demi sedikit ketika penghasilan naik, bukan menghapusnya sekaligus. Contohnya bantuan berkurang Rp50 untuk setiap Rp100 pengeluaran di atas garis kemiskinan.',
        },
        {
          term: 'eksperimen lapangan (field experiment)',
          meaning:
            'Uji coba kebijakan di kehidupan nyata dengan membagi peserta secara acak menjadi kelompok yang menerima program dan kelompok yang tidak, lalu membandingkan hasilnya. Contohnya desa yang dipilih acak untuk mendapat klinik imunisasi keliling dalam penelitian peraih Nobel Ekonomi 2019.',
        },
      ),

      h2('1. Dana yang sama, empat cara membagi'),
      p(
        'Dana Rp510.000 sama persis dengan kesenjangan total di sub-bab 8.1. Bandingkan empat cara membaginya dengan ukuran kemiskinan dari sub-bab 8.1 dan rasio Gini dari sub-bab 8.2.',
      ),
      table(
        ['Cara membagi Rp510.000', 'P0', 'P1', 'P2', 'Gini'],
        [
          ['Belum ada bantuan', '40 persen', '8,500', '2,475', '0,315'],
          ['Rp51.000 untuk setiap warga', '30 persen', '5,450', '1,307', '0,298'],
          ['Rp127.500 untuk setiap warga miskin', '20 persen', '2,250', '0,366', '0,267'],
          [
            'Tepat sebesar jarak setiap warga miskin ke garis',
            '0 persen',
            '0,000',
            '0,000',
            '0,259',
          ],
          [
            'Rp127.500 untuk warga 1, 2, 3, dan 5 karena data keliru',
            '30 persen',
            '2,750',
            '0,391',
            '0,272',
          ],
        ],
        'Akibat empat cara membagi dana yang sama pada kemiskinan dan ketimpangan dusun. Angkanya ilustrasi.',
      ),
      p(
        'Cara pertama, bantuan universal, membagi rata kepada semua warga, termasuk dua warga terkaya. Hanya Rp204.000 dari Rp510.000, atau 40 persen, yang sampai ke warga miskin, karena hanya empat dari sepuluh penerima yang miskin. Warga keempat naik ke Rp621.000 dan keluar dari kemiskinan, sedangkan tiga warga lainnya tetap miskin.',
      ),
      p(
        'Cara kedua memberi Rp127.500 kepada setiap warga miskin. Warga ketiga naik ke Rp637.500 dan warga keempat ke Rp697.500, sehingga keduanya keluar dari kemiskinan. Warga pertama dan kedua hanya naik ke Rp487.500 dan Rp577.500, masih di bawah garis. Warga keempat bahkan menerima Rp97.500 lebih banyak dari yang ia perlukan untuk mencapai garis.',
      ),
      p(
        'Cara ketiga memberi setiap warga miskin tepat sebesar jaraknya, Rp240.000 untuk warga pertama sampai Rp30.000 untuk warga keempat. Kemiskinan hilang sepenuhnya. Tetapi cara ini butuh informasi yang hampir mustahil dimiliki pemerintah, yaitu pengeluaran setiap orang sampai ke rupiahnya. Cara ini juga punya efek samping. Kalau warga pertama menambah penghasilan Rp10.000, bantuannya ikut berkurang Rp10.000, sehingga bekerja lebih banyak tidak menambah apa pun baginya.',
      ),
      p(
        'Cara keempat adalah cara kedua yang dijalankan dengan data keliru. Hasilnya lebih buruk daripada cara kedua untuk ketiga ukuran kemiskinan, walaupun dananya sama.',
      ),

      h2('2. Kesalahan inklusi dan eksklusi'),
      p(
        'Di cara keempat, dua kesalahan terjadi sekaligus. Warga kelima, yang pengeluarannya Rp640.000, menerima Rp127.500 padahal tidak miskin. Itu kesalahan inklusi, dan seperempat dana, Rp127.500 dari Rp510.000, jatuh ke warga yang tidak miskin. Warga keempat, Rp570.000, tidak menerima apa pun padahal miskin. Itu kesalahan eksklusi.',
      ),
      p(
        'Akibat kedua kesalahan itu tidak sama. Kesalahan inklusi memboroskan dana. Kesalahan eksklusi meninggalkan orang miskin tanpa bantuan, dan orang itu sering tidak tahu cara melapor. Usaha menekan satu kesalahan biasanya menaikkan kesalahan lainnya. Syarat yang sangat ketat mengurangi dana yang salah sasaran, tetapi menambah orang miskin yang terlewat. Syarat yang longgar melakukan sebaliknya.',
      ),
      p(
        'Karena itu data penerima perlu diperbarui terus, dan warga perlu punya jalan untuk mengusulkan perbaikan. Studi kasus di akhir sub-bab ini membahas bagaimana aturan Indonesia mengatur keduanya.',
      ),

      h2('3. Welfare cliff'),
      p(
        'Misalkan dusun memakai aturan sederhana. Setiap warga yang pengeluaran sebelum bantuannya di bawah Rp600.000 menerima Rp127.500, dan warga lain tidak menerima apa pun. Warga keempat, Rp570.000, lalu mendapat kerja sampingan yang menambah penghasilannya Rp40.000 sebulan, dan seluruhnya ia belanjakan.',
      ),
      code(
        'text',
        `
        sebelum kerja sampingan: Rp570.000 + bantuan Rp127.500 = Rp697.500
        sesudah kerja sampingan: Rp610.000, di atas garis, bantuan hilang, jadi Rp610.000
        akibat bekerja lebih banyak: Rp610.000 - Rp697.500 = rugi Rp87.500
        `,
        {
          caption: 'Welfare cliff pada aturan bantuan yang dicabut sekaligus. Angkanya ilustrasi.',
        },
      ),
      p(
        'Bekerja lebih banyak membuatnya rugi Rp87.500 sebulan. Inilah welfare cliff. Tambahan penghasilan Rp40.000 membuatnya kehilangan bantuan Rp127.500, lebih dari tiga rupiah bantuan untuk setiap rupiah penghasilan. Warga yang berhitung dengan cermat akan menolak kerja sampingan itu, bukan karena malas, tetapi karena aturannya menghukum usaha.',
      ),
      p(
        'Jalan keluarnya pengurangan bertahap. Bantuan tidak dicabut sekaligus, tetapi berkurang sedikit demi sedikit ketika pengeluaran naik di atas batas. Harganya, warga yang berada sedikit di atas garis ikut menerima sebagian bantuan, sehingga dana yang dibutuhkan lebih besar. Coba sendiri di akhir sub-bab menghitung keduanya.',
      ),

      h2('4. Tunai atau barang'),
      p(
        'Bantuan bisa diberikan dalam bentuk uang atau barang. Uang memberi keleluasaan, karena setiap keluarga paling tahu kebutuhannya sendiri, misalnya ongkos sekolah atau obat. Barang, misalnya beras dan telur, memastikan bantuan dipakai untuk makanan, tetapi biaya penyalurannya lebih besar dan isinya belum tentu cocok dengan kebutuhan setiap keluarga.',
      ),
      p(
        'Mana yang lebih baik tidak bisa diputuskan hanya dengan berdebat di atas kertas. Di situlah sumbangan para peraih Nobel Ekonomi 2019, Abhijit Banerjee, Esther Duflo, dan Michael Kremer. Menurut penjelasan Komite Nobel, mereka memecah pertanyaan besar tentang kemiskinan menjadi pertanyaan yang lebih kecil dan lebih tepat, lalu menjawab masing-masing dengan eksperimen lapangan. Beberapa temuan yang dirangkum Komite Nobel adalah sebagai berikut.',
      ),
      ul(
        'Obat cacing. Kremer dan rekannya menemukan 75 persen orang tua memberikan obat cacing kepada anaknya ketika obat itu gratis, tetapi hanya 18 persen ketika harganya kurang dari satu dolar Amerika. Keluarga miskin sangat peka terhadap harga untuk kesehatan pencegahan.',
        'Imunisasi. Banerjee, Duflo, dan rekan mereka menemukan cakupan imunisasi naik tiga kali lipat, dari 6 persen menjadi 18 persen, di desa yang dipilih acak untuk mendapat klinik keliling yang petugasnya selalu ada. Cakupannya naik lagi menjadi 39 persen bila keluarga mendapat sekantong kacang lentil saat anaknya diimunisasi, dan biaya per imunisasi justru turun separuh.',
        'Pupuk. Duflo, Kremer, dan rekan mereka menemukan subsidi pupuk yang sementara jauh lebih mendorong pemakaian pupuk daripada subsidi permanen. Penjelasannya present bias, yaitu kecenderungan memberi bobot sangat besar pada keadaan saat ini, sehingga tawaran yang hanya berlaku sekarang mengurangi godaan untuk menunda.',
        'Kredit mikro. Banerjee, Duflo, dan rekan mereka menemukan program kredit mikro di Hyderabad, India, hanya memberi efek positif kecil pada investasi usaha kecil yang sudah ada, tanpa efek pada konsumsi atau ukuran pembangunan lain, baik setelah 18 maupun 36 bulan.',
      ),
      p(
        'Pelajarannya, rincian rancangan program seperti harga, jarak, dan insentif kecil bisa menentukan berhasil tidaknya bantuan, dan efeknya perlu diuji, bukan diduga.',
      ),

      h2('Coba sendiri'),
      p(
        'Ubah aturan bantuan di bagian 3 menjadi pengurangan bertahap. Bantuan penuh Rp127.500 untuk pengeluaran sebelum bantuan sampai Rp600.000, lalu berkurang Rp50 untuk setiap Rp100 di atas Rp600.000. Hitung total pengeluaran warga keempat setelah kerja sampingan, lalu hitung dana yang dibutuhkan seluruh dusun sebelum ada kerja sampingan.',
      ),
      code(
        'text',
        `
        warga keempat: Rp610.000, yaitu Rp10.000 di atas batas
        bantuan = Rp127.500 - 10.000 × 50 ÷ 100 = Rp127.500 - Rp5.000 = Rp122.500
        total = Rp610.000 + Rp122.500 = Rp732.500, untung Rp35.000 dibanding Rp697.500

        dana sebelum ada kerja sampingan:
        warga 1 sampai 4: 4 × Rp127.500 = Rp510.000
        warga 5, Rp640.000: Rp127.500 - 40.000 × 50 ÷ 100 = Rp107.500
        warga 6, Rp720.000: Rp127.500 - 120.000 × 50 ÷ 100 = Rp67.500
        warga 7, Rp900.000: bantuan habis pada Rp855.000, jadi nol
        jumlah = Rp510.000 + Rp107.500 + Rp67.500 = Rp685.000
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Welfare cliff hilang, karena setiap tambahan Rp100 penghasilan kini hanya mengurangi bantuan Rp50. Warga keempat untung Rp35.000 dari kerja sampingannya. Tetapi dananya Rp175.000 lebih besar dari anggaran Rp510.000, karena warga kelima dan keenam ikut menerima. Pembuat kebijakan harus memilih di antara tiga hal yang tidak bisa didapat sekaligus, yaitu bantuan penuh yang besar, pengurangan yang lambat, dan anggaran yang kecil.',
      ),

      h2('Rangkuman'),
      ul(
        'Dana yang sama bisa memberi hasil sangat berbeda, tergantung siapa yang menerima dan berapa banyak.',
        'Penargetan sempurna menghapus kemiskinan dengan dana paling kecil, tetapi butuh informasi yang hampir mustahil dimiliki.',
        'Kesalahan inklusi memboroskan dana dan kesalahan eksklusi meninggalkan orang miskin, dan menekan satu biasanya menaikkan yang lain.',
        'Bantuan yang dicabut sekaligus menciptakan welfare cliff, dan pengurangan bertahap menghilangkannya dengan biaya yang lebih besar.',
        'Peraih Nobel Ekonomi 2019 menunjukkan bahwa efek rincian rancangan program perlu diuji dengan eksperimen lapangan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Penargetan bantuan sosial di Indonesia kini memakai Data Tunggal Sosial dan Ekonomi Nasional, atau DTSEN. Instruksi Presiden Nomor 4 Tahun 2025 memerintahkan kementerian dan lembaga menyampaikan data yang mencakup informasi menurut nama dan alamat kepada BPS, lalu BPS mengintegrasikannya menjadi data tunggal sebagai rujukan utama kementerian, lembaga, dan pemerintah daerah. Inpres yang sama meminta data itu dipakai sebagai sumber data utama dalam perencanaan, pelaksanaan, dan evaluasi kebijakan sosial dan ekonomi, supaya program pemerintah terlaksana tepat sasaran.',
      ),
      p(
        'Peraturan Menteri Sosial Nomor 3 Tahun 2025 mengatur pemakaiannya untuk bantuan sosial. Pasal 1 mendefinisikan DTSEN sebagai basis data tunggal individu dan atau keluarga yang mencakup kondisi sosial, ekonomi, dan peringkat kesejahteraan keluarga. Data itu dibentuk dari penggabungan data registrasi sosial dan ekonomi, data terpadu kesejahteraan sosial, dan data pensasaran percepatan penghapusan kemiskinan ekstrem, dipadankan dengan data kependudukan, dan dikelola lembaga pemerintah di bidang kegiatan statistik. Menurut pasal yang sama, peringkat kesejahteraan keluarga disusun dari variabel sosial ekonomi dengan metode statistik. Pemerintah tidak bisa mendata pengeluaran setiap keluarga seperti Sari mendata dusunnya, sehingga peringkat inilah yang dipakai untuk memperkirakan siapa yang paling membutuhkan.',
      ),
      p(
        'Peraturan itu juga menyediakan jalan untuk memperbaiki kedua kesalahan di bagian 2. Menurut Pasal 3, pemutakhiran DTSEN dilakukan lewat sinkronisasi data yang diajukan pemerintah daerah kabupaten dan kota, Kementerian Sosial, atau masyarakat. Pasal 10 mengatur usulan dari masyarakat lewat aplikasi Kementerian Sosial, yang diverifikasi dan divalidasi antara lain lewat musyawarah desa atau kelurahan. Pasal 17 mengatur bahwa unit kerja menyaring data sesuai kriteria program, lalu menyesuaikannya dengan kuota penerima yang tersedia. Jadi, sama seperti dana Rp510.000 di dusun, jumlah penerima juga dibatasi anggaran.',
      ),
      p(
        'Di bagian faktor yang berpengaruh terhadap tingkat kemiskinan Maret 2026, BRS BPS mencatat realisasi penyaluran PKH sampai triwulan I 2026 sebesar 97,10 persen atau 9,70 juta keluarga penerima manfaat, dan bantuan sembako 95,99 persen atau 17,51 juta keluarga, dengan sumber Kemenko PM. Angka realisasi menunjukkan berapa bantuan yang tersalurkan, bukan berapa yang tepat sasaran dan bukan berapa penurunan kemiskinan yang disebabkannya.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Perdebatan tentang bantuan sosial sering berangkat dari dugaan yang belum diuji.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Bantuan untuk semua orang paling adil karena tidak ada yang terlewat"',
            'Tidak butuh data rinci dan tidak ada yang merasa dibedakan',
            'Bantuan universal memang tanpa kesalahan eksklusi dan tanpa welfare cliff, tetapi dengan dana Rp510.000 hanya 40 persen yang sampai ke warga miskin dan tiga warga tetap miskin',
          ],
          [
            '"Bantuan sosial membuat orang malas bekerja"',
            'Ada penerima yang menolak pekerjaan tambahan',
            'Yang membuat bekerja tidak menguntungkan sering kali aturannya. Dengan welfare cliff warga keempat rugi Rp87.500 bila bekerja lebih banyak, dengan pengurangan bertahap ia untung Rp35.000',
          ],
          [
            '"Orang miskin tetap membeli kebutuhan penting walaupun harganya naik sedikit"',
            'Kesehatan anak terdengar terlalu penting untuk ditunda',
            'Dalam eksperimen Kremer dan rekannya, pemakaian obat cacing turun dari 75 persen saat gratis menjadi 18 persen saat harganya kurang dari satu dolar Amerika',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menilai program bantuan biasanya terjadi karena hanya satu angka yang dilihat.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menilai program hanya dari berapa orang yang keluar dari kemiskinan',
            'Angka itu yang paling sering diberitakan',
            'Cara kedua menurunkan P0 ke 20 persen, tetapi warga pertama masih Rp112.500 di bawah garis. P1 dan P2 menunjukkan siapa yang tertinggal',
          ],
          [
            'Menganggap semua dana bantuan sampai ke orang miskin',
            'Dananya disalurkan atas nama bantuan untuk orang miskin',
            'Di cara keempat, Rp127.500 dari Rp510.000, atau 25 persen, diterima warga kelima yang tidak miskin',
          ],
          [
            'Membaca realisasi penyaluran sebagai bukti dampak',
            'Realisasi 97,10 persen terdengar seperti keberhasilan',
            'Realisasi hanya mengukur bantuan yang tersalurkan. Dampaknya pada kemiskinan perlu diukur terpisah, misalnya dengan eksperimen lapangan',
          ],
        ],
      ),

      references(
        {
          label: '15.3 The Safety Net',
          href: 'https://openstax.org/books/principles-economics-3e/pages/15-3-the-safety-net',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang program bantuan bagi penduduk miskin',
        },
        {
          label: '15.2 The Poverty Trap',
          href: 'https://openstax.org/books/principles-economics-3e/pages/15-2-the-poverty-trap',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang bantuan yang berkurang ketika penghasilan naik',
        },
        {
          label: '15.5 Government Policies to Reduce Income Inequality',
          href: 'https://openstax.org/books/principles-economics-3e/pages/15-5-government-policies-to-reduce-income-inequality',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang kebijakan redistribusi',
        },
        {
          label: 'The Prize in Economic Sciences 2019, Popular science background',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2019/popular-information/',
          source: 'NobelPrize.org',
          note: 'Eksperimen lapangan Banerjee, Duflo, dan Kremer tentang obat cacing, imunisasi, pupuk, dan kredit mikro',
        },
        {
          label: 'Inpres No. 4 Tahun 2025 tentang Data Tunggal Sosial dan Ekonomi Nasional',
          href: 'https://peraturan.bpk.go.id/Details/314649/inpres-no-4-tahun-2025-data-tunggal-sosial-dan-ekonomi-nasional',
          source: 'JDIH BPK',
          note: 'Instruksi menyampaikan data menurut nama dan alamat kepada BPS dan memakai DTSEN sebagai sumber data utama',
        },
        {
          label:
            'Permensos No. 3 Tahun 2025 tentang Pemutakhiran dan Penggunaan Data Tunggal Sosial dan Ekonomi Nasional untuk Bantuan Sosial, Pemberdayaan Sosial, dan Program Penyelenggaraan Kesejahteraan Sosial',
          href: 'https://peraturan.bpk.go.id/Details/323075/permensos-no-3-tahun-2025',
          source: 'JDIH BPK',
          note: 'Pasal 1 tentang definisi DTSEN, Pasal 3 dan Pasal 10 tentang usulan data, Pasal 17 tentang penyaringan dan kuota penerima',
        },
        {
          label: 'Persentase Penduduk Miskin Maret 2026 turun menjadi 8,07 persen.',
          href: 'https://www.bps.go.id/id/pressrelease/2026/08/05/167857/persentase-penduduk-miskin-maret-2026-turun-menjadi-8-07-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Realisasi penyaluran PKH dan bantuan sembako di bagian faktor yang berpengaruh',
        },
      ),
    ],
  ),

  written(
    'praktik-membaca-data-kemiskinan',
    'Praktik Membaca Data Kemiskinan',
    10,
    'Latihan membaca rilis kemiskinan dan ketimpangan BPS seperti seorang pemeriksa. Mencocokkan jumlah, membedakan persen poin dan persen, garis per kapita dan per rumah tangga, menerjemahkan indeks kedalaman menjadi rupiah, memperhatikan waktu survei, membedakan persentase dan jumlah, dan menghitung Gini dari tabel kelompok.',
    [
      p(
        'Misalkan sebuah unggahan di media sosial menulis, "Kemiskinan turun 0,18 persen, dan sekarang rumah tangga cukup punya Rp669 ribu sebulan supaya tidak miskin." Kalimat itu terdengar meyakinkan karena kedua angkanya memang ada di rilis BPS. Tetapi kedua bagiannya keliru.',
      ),
      p(
        'Sub-bab ini melatih cara membaca dua rilis BPS tanggal 5 Agustus 2026 dengan teliti, langkah demi langkah, supaya kesalahan seperti itu bisa ditemukan sendiri sebelum ikut disebarkan.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Semua angka berasal dari BRS BPS No. 80/08/Th. XXIX tentang profil kemiskinan dan No. 81/08/Th. XXIX tentang ketimpangan pengeluaran, Maret 2026. Hitungan turunan, seperti jumlah penduduk dan kesenjangan dalam rupiah, adalah perkiraan dan ditandai demikian. Unggahan media sosial di atas adalah ilustrasi.',
      ),

      terms(
        {
          term: 'Berita Resmi Statistik (BRS)',
          meaning:
            'Rilis resmi BPS yang memuat angka statistik terbaru beserta tabel dan penjelasan teknisnya. Contohnya BRS tentang profil kemiskinan di Indonesia Maret 2026.',
        },
        {
          term: 'Survei Sosial Ekonomi Nasional (Susenas)',
          meaning:
            'Survei rumah tangga BPS yang mencatat konsumsi dan pengeluaran, sumber data utama angka kemiskinan dan rasio Gini. Contohnya Susenas Maret 2026, yang pendataannya dilakukan pada Februari 2026.',
        },
        {
          term: 'persen poin (percentage point)',
          meaning:
            'Selisih langsung antara dua angka persen. Contohnya 8,25 persen menjadi 8,07 persen adalah turun 0,18 persen poin.',
        },
        {
          term: 'perubahan relatif (relative change)',
          meaning:
            'Selisih dibagi angka awal, dinyatakan dalam persen. Contohnya turun 0,18 dari 8,25 adalah turun 2,18 persen.',
        },
        {
          term: 'garis kemiskinan per rumah tangga miskin',
          meaning:
            'Garis kemiskinan per kapita dikalikan rata-rata banyaknya anggota rumah tangga pada rumah tangga miskin. Contohnya Rp669.235 dikali 4,62, yaitu Rp3.091.866 sebulan pada Maret 2026.',
        },
      ),

      h2('1. Cocokkan jumlahnya dulu'),
      p('Pemeriksaan pertama paling sederhana. Bagian-bagian harus menjumlah menjadi keseluruhan.'),
      code(
        'text',
        `
        penduduk miskin perkotaan + perdesaan = 10,83 + 12,10 = 22,93 juta orang
        garis makanan + bukan makanan = Rp499.886 + Rp169.349 = Rp669.235
        distribusi pengeluaran = 19,22 + 35,44 + 45,34 = 100,00 persen
        penduduk miskin Pulau Jawa = 7,30 + 4,72 = 12,02 juta orang
        `,
        { caption: 'Empat pemeriksaan jumlah dari BRS BPS Maret 2026.' },
      ),
      p(
        'Kalau jumlahnya tidak cocok, kemungkinan ada salah salin, atau salah satu angka berasal dari tabel lain. Persentase tidak bisa diperlakukan sama. Persentase penduduk miskin perkotaan 6,34 dan perdesaan 10,67 tidak menghasilkan 8,07 bila dijumlahkan atau dirata-ratakan begitu saja, karena angka nasional adalah rata-rata yang ditimbang menurut jumlah penduduk setiap daerah.',
      ),
      code(
        'text',
        `
        bagian penduduk perkotaan = (10,67 - 8,07) ÷ (10,67 - 6,34) = 2,60 ÷ 4,33 ≈ 0,60
        `,
        { caption: 'Bobot perkotaan yang tersirat dari tiga persentase. Hasilnya perkiraan.' },
      ),
      p(
        'Hasilnya, sekitar 60 persen penduduk tinggal di perkotaan. Angka itu cocok dengan pemeriksaan lain, yaitu 10,83 juta dibagi 6,34 persen, sekitar 170,8 juta penduduk perkotaan, dan 12,10 juta dibagi 10,67 persen, sekitar 113,4 juta penduduk perdesaan.',
      ),

      h2('2. Persen poin atau persen'),
      code(
        'text',
        `
        persentase penduduk miskin September 2025 ke Maret 2026: 8,25 menjadi 8,07
        turun 8,25 - 8,07 = 0,18 persen poin
        turun 0,18 ÷ 8,25 × 100 = 2,18 persen

        perkotaan: 6,60 menjadi 6,34, turun 0,26 persen poin atau 3,94 persen
        `,
        { caption: 'Perubahan persentase penduduk miskin dalam dua satuan, dari Tabel 1 BRS BPS.' },
      ),
      p(
        'BPS menulis turun 0,18 persen poin. Menulis turun 0,18 persen keliru, karena perubahan relatifnya 2,18 persen, sekitar dua belas kali lebih besar. Kedua satuan sah dipakai, asalkan disebut dengan jelas.',
      ),
      p(
        'Di perkotaan, penurunannya 0,26 persen poin, dan jumlah penduduk miskinnya turun 0,35 juta orang, dari 11,18 juta menjadi 10,83 juta. Coba sendiri di akhir sub-bab menghitung hal yang sama untuk perdesaan.',
      ),

      h2('3. Per kapita atau per rumah tangga'),
      p(
        'Garis kemiskinan Rp669.235 berlaku per orang. Untuk rumah tangga, BPS mengalikannya dengan rata-rata banyaknya anggota rumah tangga miskin, 4,62 orang, sehingga garisnya Rp3.091.866 sebulan. Itulah kekeliruan kedua unggahan tadi. Rp669 ribu adalah batas per orang, bukan per rumah tangga.',
      ),
      p(
        'Ada hal menarik ketika keduanya dibandingkan dengan September 2025. Garis per kapita naik 4,33 persen dari Rp641.443, tetapi garis rumah tangga hanya naik 1,26 persen dari Rp3.053.269. Penyebabnya, rata-rata anggota rumah tangga miskin turun 2,94 persen, dari 4,76 menjadi 4,62 orang.',
      ),
      code(
        'text',
        `
        garis rumah tangga = garis per kapita × rata-rata anggota
        1,0433 × (1 - 0,0294) = 1,0433 × 0,9706 = 1,0126, jadi naik 1,26 persen
        `,
        {
          caption:
            'Kenapa garis rumah tangga naik lebih lambat daripada garis per kapita. Angka dari Tabel 5 BRS BPS.',
        },
      ),
      p(
        'Kenaikan garis rumah tangga yang kecil bukan berarti biaya hidup hampir tidak naik. Yang berubah adalah ukuran rata-rata rumah tangga miskin.',
      ),

      h2('4. Dari indeks kedalaman ke rupiah'),
      p(
        'Di sub-bab 8.1, indeks kedalaman dusun diterjemahkan menjadi Rp510.000. Cara yang sama bisa dipakai untuk Indonesia sebagai perkiraan kasar. Jumlah seluruh penduduk tidak dimuat di rilis ini, tetapi bisa diperkirakan dari jumlah dan persentase penduduk miskin.',
      ),
      code(
        'text',
        `
        penduduk ≈ 22,93 juta ÷ 0,0807 ≈ 284,1 juta orang
        kesenjangan ≈ 1,268 ÷ 100 × 284,1 juta × Rp669.235 ≈ Rp2,41 triliun sebulan
        setahun ≈ 12 × Rp2,41 triliun ≈ Rp28,9 triliun
        `,
        {
          caption:
            'Perkiraan kasar kesenjangan kemiskinan Indonesia dalam rupiah, dari BRS BPS Maret 2026.',
        },
      ),
      p(
        'Ada tiga alasan angka ini hanya perkiraan. Pertama, garis kemiskinan sebenarnya berbeda menurut provinsi serta perkotaan dan perdesaan, misalnya Rp723.149 per kapita di Kalimantan Tengah pada Maret 2026. Kedua, persentase yang dipakai sudah dibulatkan. Ketiga, angka ini adalah dana paling kecil dengan penargetan sempurna, sedangkan sub-bab 8.3 menunjukkan penargetan nyata selalu punya kesalahan inklusi dan eksklusi.',
      ),

      h2('5. Kapan datanya dikumpulkan'),
      p(
        'Judul rilisnya Maret 2026, tetapi penjelasan teknisnya menyebut pendataan Susenas Maret 2026 dilakukan pada Februari 2026, karena Maret 2026 bertepatan dengan bulan Ramadhan dan Hari Raya Idul Fitri yang dapat memengaruhi pola konsumsi rumah tangga. Jadi keadaan yang paling tepat dibandingkan dengan angka kemiskinan ini adalah keadaan Februari 2026.',
      ),
      p(
        'Bagian faktor yang berpengaruh di rilis yang sama memang memakai data sekitar waktu itu, misalnya tingkat pengangguran terbuka Februari 2026 sebesar 4,68 persen dan produksi padi Februari 2026 sebesar 5,05 juta ton gabah kering giling. BPS menulisnya sebagai beberapa faktor yang berpengaruh, antara lain. Daftar itu menyebut keadaan yang menyertai, bukan perhitungan berapa besar sumbangan setiap faktor terhadap perubahan kemiskinan.',
      ),

      h2('6. Gini dari tabel kelompok'),
      p(
        'Sub-bab 8.2 menjanjikan perhitungan Gini Indonesia dari tiga kelompok distribusi pengeluaran. Caranya sama dengan Gini dusun dari tiga kelompok.',
      ),
      code(
        'text',
        `
        Gini dari tiga kelompok = 1 - (0,40 × 0,1922 + 0,40 × (0,1922 + 0,5466) + 0,20 × (0,5466 + 1)) = 0,318
        Gini resmi BPS = 0,368
        `,
        { caption: 'Gini dari Tabel 1 BRS BPS No. 81/08/Th. XXIX dibanding Gini resmi.' },
      ),
      p(
        'Menurut rilisnya, Gini resmi diolah dari data Susenas. Tiga angka kelompok di Tabel 1 hanyalah ringkasan dari data yang sama, sehingga Gini yang dihitung dari ringkasan itu kehilangan ketimpangan di dalam setiap kelompok dan hasilnya 0,05 lebih rendah. Pola yang sama terlihat di dusun, 0,282 dibanding 0,315.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung perubahan persentase penduduk miskin perdesaan dari September 2025 ke Maret 2026 dalam persen poin dan dalam persen. Lalu hitung garis kemiskinan rumah tangga September 2025 dari garis per kapita Rp641.443 dan rata-rata 4,76 anggota, dan cocokkan dengan Tabel 5.',
      ),
      code(
        'text',
        `
        perdesaan: 10,72 - 10,67 = 0,05 persen poin
        0,05 ÷ 10,72 × 100 ≈ 0,47 persen
        garis rumah tangga September 2025 = Rp641.443 × 4,76 = Rp3.053.268,68
        dibulatkan Rp3.053.269, sama dengan Tabel 5
        `,
        { caption: 'Jawaban Coba sendiri, dari Tabel 1 dan Tabel 5 BRS BPS.' },
      ),
      p(
        'Persentase penduduk miskin perdesaan hampir tidak berubah, dan jumlahnya hanya turun 0,08 juta orang, dari 12,18 juta menjadi 12,10 juta. Penurunan kemiskinan selama semester itu terutama terjadi di perkotaan.',
      ),

      h2('Rangkuman'),
      ul(
        'Cocokkan dulu bagian dengan keseluruhan, dan ingat bahwa persentase daerah tidak bisa dijumlahkan atau dirata-ratakan begitu saja.',
        'Bedakan persen poin dari perubahan relatif dalam persen.',
        'Garis kemiskinan per kapita berbeda dari garis per rumah tangga, dan ukuran rumah tangga ikut menentukan garis rumah tangga.',
        'Indeks kedalaman bisa diterjemahkan menjadi rupiah, tetapi hasilnya perkiraan kasar dan merupakan batas bawah.',
        'Perhatikan waktu pendataan dan bedakan faktor yang menyertai dari penyebab yang dihitung.',
        'Gini dari tabel kelompok selalu lebih rendah daripada Gini dari data per rumah tangga.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Gambar 1 BRS kemiskinan memperlihatkan perkembangan Maret 2015 sampai Maret 2026. Tingkat kemiskinan tertinggi pada periode itu tercatat pada Maret 2015, yaitu 28,59 juta orang atau 11,22 persen. BPS menjelaskan bahwa kenaikan pada Maret dan September 2020 disebabkan oleh pandemi Covid-19, dan kenaikan pada September 2022 terjadi akibat kenaikan harga bahan bakar minyak. Ini contoh rilis yang menghubungkan perubahan dengan peristiwa sebagai penjelasan, tanpa menghitung berapa sumbangan setiap peristiwa.',
      ),
      p(
        'Tabel 2 rilis yang sama memberi pelajaran tentang persentase dan jumlah. Persentase penduduk miskin tertinggi tercatat di wilayah Pulau Maluku dan Papua, 18,06 persen, dan terendah di Pulau Kalimantan, 4,94 persen. Tetapi dari sisi jumlah, penduduk miskin terbanyak berada di Pulau Jawa, 12,02 juta orang, dengan persentase hanya 7,60 persen, karena penduduk Jawa jauh lebih banyak. Program yang mengejar persentase tertinggi dan program yang mengejar jumlah terbanyak akan memilih daerah yang berbeda.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Angka kemiskinan sering dikutip ulang tanpa satuannya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Kemiskinan turun 0,18 persen"',
            'Angka 0,18 memang tertulis di rilis',
            'BPS menulis turun 0,18 persen poin. Perubahan relatifnya 2,18 persen',
          ],
          [
            '"Daerah dengan persentase penduduk miskin tertinggi pasti punya penduduk miskin terbanyak"',
            'Persentase dan jumlah terdengar seperti dua cara menyebut hal yang sama',
            'Maluku dan Papua punya persentase tertinggi, 18,06 persen, tetapi penduduk miskin terbanyak ada di Pulau Jawa, 12,02 juta orang dengan persentase 7,60 persen',
          ],
          [
            '"Faktor yang disebut di rilis adalah penyebab turunnya kemiskinan"',
            'Daftar faktor ditulis tepat sesudah angka kemiskinan',
            'BPS menyebutnya beberapa faktor yang berpengaruh, antara lain, tanpa menghitung sumbangan setiap faktor',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca rilis biasanya terjadi karena satuan dan cakupannya terlewat.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Merata-ratakan persentase perkotaan dan perdesaan untuk mendapat angka nasional',
            'Rata-rata sederhana terasa wajar',
            'Rata-rata sederhana 6,34 dan 10,67 adalah 8,505, bukan 8,07, karena sekitar 60 persen penduduk tinggal di perkotaan',
          ],
          [
            'Memakai garis rumah tangga Rp3.091.866 untuk keluarga dua orang',
            'Garis rumah tangga terdengar seperti batas untuk setiap keluarga',
            'Garis itu memakai rata-rata 4,62 anggota. Untuk keluarga mana pun, bagi pengeluarannya dengan banyaknya anggota, lalu bandingkan dengan garis per kapita',
          ],
          [
            'Memakai garis kemiskinan nasional untuk satu provinsi',
            'Angka nasional paling mudah ditemukan',
            'Garis kemiskinan Kalimantan Tengah Maret 2026 Rp723.149 per kapita, lebih tinggi daripada garis nasional Rp669.235',
          ],
        ],
      ),

      references(
        {
          label: 'Persentase Penduduk Miskin Maret 2026 turun menjadi 8,07 persen.',
          href: 'https://www.bps.go.id/id/pressrelease/2026/08/05/167857/persentase-penduduk-miskin-maret-2026-turun-menjadi-8-07-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Tabel 1, Tabel 2, Tabel 5, dan Tabel 9, Gambar 1, faktor yang berpengaruh, dan penjelasan teknis tentang waktu pendataan',
        },
        {
          label: 'Gini ratio Maret 2026 tercatat sebesar 0,368.',
          href: 'https://www.bps.go.id/id/pressrelease/2026/08/05/167934/gini-ratio-maret-2026-tercatat-sebesar-0-368-.html',
          source: 'Badan Pusat Statistik',
          note: 'Tabel 1 distribusi pengeluaran dan Gini ratio resmi Maret 2026',
        },
      ),
    ],
  ),
];
