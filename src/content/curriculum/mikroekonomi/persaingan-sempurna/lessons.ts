import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Mikroekonomi — Chapter 3, five lessons.
 *
 * Perfect competition: the four conditions and the price taker, profit maximisation where price meets
 * marginal cost, the break-even and shutdown prices and the firm's supply curve, entry and exit in the
 * long run, and the two meanings of efficiency. The illustration is a food court at a large station
 * with identical kopi susu kiosks. Each kiosk is the Bab 2 kiosk (same schedule, wage, ingredients,
 * and explicit fixed cost) with the sixth barista of 2.5, plus its owner's implicit cost, so costs here
 * are economic costs. Market demand is fifteen times the campus demand of Pengantar Bab 3. Every
 * constant is in plans/jalur-ekonomi/alat/grafik.py, and plans/jalur-ekonomi/hitung/mikro3.py finds
 * each choice and each market price by trying every staffing level.
 *
 * OpenStax is cited by section title only (planning.md, K18). Real cases come from the BPS release on
 * farm terms of trade and mill rice prices for October 2026, Permentan 13/2024 on the purchase price of
 * smallholder palm fruit, the Dallas Fed Energy Survey of the first quarter of 2026, two EIA articles
 * on U.S. crude oil production, and the Nobel popular explanation for 2002.
 */
export const lessons: LessonDraft[] = [
  written(
    'ciri-persaingan-sempurna',
    'Ciri Pasar Persaingan Sempurna',
    12,
    'Empat ciri pasar persaingan sempurna, kenapa setiap penjual di pasar seperti ini menjadi penerima harga, permintaan pasar yang menurun dan permintaan satu penjual yang mendatar, pendapatan total, rata-rata, dan marginal, serta data BPS tentang harga beras di penggilingan.',
    [
      p(
        'Dua tahun setelah gerai stasiun buka, sebuah stasiun besar di pusat kota membuka pujasera baru. Di sepanjang lorongnya berjajar 30 kios kopi susu. Semuanya memakai mesin espresso yang sama, menjual kopi susu ukuran sama, dan memasang harga yang sama, Rp18.000 per gelas. Bu Rina dan Dimas berjalan dari ujung ke ujung lorong sambil mencatat, karena Bu Rina sedang menimbang untuk ikut membuka kios di sana.',
      ),
      p(
        'Di kios ketujuh mereka berhenti. Pemiliknya, Pak Hendra, mantan barista yang kini punya kios sendiri, bercerita bahwa minggu lalu ia mencoba menaikkan harga menjadi Rp19.000. Dalam satu jam, antrean di kiosnya pindah ke kios sebelah. "Tidak ada yang mau membayar seribu lebih untuk kopi yang sama persis," katanya. Ia juga tidak mau menurunkan harga, karena dengan Rp18.000 pun semua kopi yang ia buat sudah habis terjual.',
      ),
      p(
        'Pak Hendra tidak bisa memilih harga. Ia hanya bisa memilih berapa gelas yang dibuat. Bab 3 membahas pasar seperti ini, yang disebut persaingan sempurna, dan memakai biaya kios dari Bab 2 untuk menjawab tiga pertanyaan. Berapa gelas yang sebaiknya dibuat, kapan kios sebaiknya tutup, dan ke mana harga bergerak dalam jangka panjang.',
      ),
      callout(
        'info',
        'Model, bukan potret',
        'Pujasera stasiun dan Pak Hendra adalah ilustrasi rekaan. Kedai kopi sungguhan biasanya tidak persis sama satu sama lain, dan keadaan itu dibahas di Bab 5 sebagai persaingan monopolistik. Bab ini sengaja memakai versi yang disederhanakan supaya logika persaingan sempurna terlihat jelas. Data harga beras di penggilingan berasal dari Berita Resmi Statistik BPS.',
      ),

      terms(
        {
          term: 'persaingan sempurna (perfect competition)',
          meaning:
            'Bentuk pasar dengan sangat banyak penjual dan pembeli yang masing-masing kecil, barang yang sama, informasi harga yang terbuka, dan kebebasan masuk serta keluar. Contohnya 30 kios kopi susu yang sama persis di pujasera stasiun dalam ilustrasi bab ini.',
        },
        {
          term: 'penerima harga (price taker)',
          meaning:
            'Penjual yang harus menerima harga pasar karena terlalu kecil untuk memengaruhinya. Lawannya penentu harga, yang dibahas di Bab 4. Contohnya Pak Hendra kehilangan semua pembeli saat menaikkan harga ke Rp19.000.',
        },
        {
          term: 'barang homogen (homogeneous product)',
          meaning:
            'Barang yang dianggap sama persis oleh pembeli, dari penjual mana pun ia membelinya. Contohnya kopi susu ukuran sama yang dibuat dengan mesin dan resep yang sama di setiap kios pujasera.',
        },
        {
          term: 'pendapatan total (total revenue)',
          meaning:
            'Harga dikali jumlah yang terjual. Contohnya 200 gelas kali Rp18.000, yaitu Rp3.600.000 sehari.',
        },
        {
          term: 'pendapatan rata-rata (average revenue)',
          meaning:
            'Pendapatan total dibagi jumlah yang terjual. Bagi penerima harga, angkanya selalu sama dengan harga. Contohnya Rp3.600.000 dibagi 200 gelas, yaitu Rp18.000.',
        },
        {
          term: 'pendapatan marginal (marginal revenue)',
          meaning:
            'Tambahan pendapatan total dari satu unit tambahan yang terjual. Bagi penerima harga, angkanya juga sama dengan harga. Contohnya setiap gelas tambahan menambah pendapatan Pak Hendra Rp18.000.',
        },
      ),

      h2('1. Satu harga untuk semua kios'),
      p(
        'Kenapa semua kios memasang harga yang sama? Karena pembeli melihat semua harga dalam sekali lewat. Kalau satu kios menjual lebih murah, antrean pindah ke sana. Kalau satu kios menjual lebih mahal, tidak ada yang membeli di situ. Setelah beberapa hari, hanya satu harga yang bisa bertahan di sepanjang lorong.',
      ),
      p(
        'Harga Rp18.000 itu tidak dipilih oleh kios mana pun. Ia muncul dari pertemuan permintaan semua pembeli dengan penawaran semua kios, persis seperti keseimbangan di Pengantar Bab 3. Satu kios hanyalah satu titik kecil di antara puluhan penjual, sehingga apa pun yang dilakukannya tidak menggeser harga itu.',
      ),

      h2('2. Empat ciri persaingan sempurna'),
      p('Ekonom menyebut sebuah pasar persaingan sempurna bila empat ciri berikut ada sekaligus.'),
      table(
        ['Ciri', 'Artinya', 'Di pujasera stasiun'],
        [
          [
            'Banyak penjual dan pembeli',
            'Setiap pelaku terlalu kecil untuk menggeser harga',
            '30 kios, dan satu kios hanya menjual 200 dari 6.000 gelas sehari',
          ],
          [
            'Barang homogen',
            'Pembeli tidak peduli dari siapa ia membeli',
            'Kopi susu ukuran sama dari mesin dan resep yang sama',
          ],
          [
            'Informasi terbuka',
            'Pembeli dan penjual tahu harga yang berlaku',
            'Semua harga terpampang di papan menu sepanjang lorong',
          ],
          [
            'Bebas masuk dan keluar',
            'Tidak ada izin khusus atau biaya besar untuk mulai atau berhenti',
            'Kios kosong bisa disewa siapa saja dengan kontrak bulanan',
          ],
        ],
        'Empat ciri persaingan sempurna di pujasera stasiun. Pujasera ini ilustrasi.',
      ),
      p(
        'Satu kios hanya menjual sekitar 3,33 persen dari 6.000 gelas yang terjual di kawasan itu setiap hari. Keempat ciri bersama-sama membuat setiap penjual menjadi penerima harga. Kalau satu ciri hilang, hasilnya berubah. Seandainya kopi Pak Hendra punya rasa khas yang disukai pelanggan, ia bisa menaikkan harga sedikit tanpa kehilangan semua pembeli, dan pasarnya tidak lagi persaingan sempurna.',
      ),

      h2('3. Penerima harga'),
      p(
        'Menjadi penerima harga tidak berarti tidak bisa memutuskan apa-apa. Pak Hendra tetap memutuskan berapa barista yang dipanggil setiap hari, dan karena itu berapa gelas yang dibuat. Yang tidak bisa ia putuskan hanya harganya.',
      ),
      p(
        'Ia juga tidak punya alasan untuk menurunkan harga. Pada Rp18.000, setiap gelas yang ia buat sudah laku. Menurunkan harga ke Rp17.500 tidak menambah pembeli yang bisa ia layani, karena kapasitas kiosnya terbatas, dan hanya mengurangi pendapatan dari setiap gelas. Persaingan di pasar seperti ini tidak terjadi lewat perang harga antarkios, melainkan lewat masuk dan keluarnya penjual, yang dibahas di sub-bab 3.4.',
      ),

      h2('4. Permintaan pasar menurun, permintaan satu kios mendatar'),
      p(
        'Permintaan kopi susu di kawasan stasiun mengikuti persamaan `Qd = 16.800 - 600P`, dengan P dalam ribu rupiah dan Qd dalam gelas per hari. Persamaan ini tepat 15 kali permintaan di sekitar kampus pada Pengantar Bab 3, karena penumpang yang lewat stasiun jauh lebih banyak. Seperti semua permintaan pasar, kurvanya menurun.',
      ),
      code(
        'text',
        `
        Qd pada Rp18.000 = 16.800 - 600 × 18 = 6.000 gelas
        Qd pada Rp19.000 = 16.800 - 600 × 19 = 5.400 gelas
        `,
        { caption: 'Permintaan pasar kopi susu kawasan stasiun. Angkanya ilustrasi.' },
      ),
      p(
        'Permintaan yang dihadapi satu kios berbeda. Pada Rp19.000 ia tidak menjual apa pun, dan pada Rp18.000 ia bisa menjual sebanyak yang sanggup ia buat. Kalau digambar, permintaan satu kios adalah garis mendatar pada harga pasar. Dalam bahasa Pengantar Bab 4, permintaan yang dihadapi satu kios elastis sempurna, karena kenaikan harga sekecil apa pun membuat jumlah yang dibeli darinya jatuh ke nol.',
      ),
      p(
        'Kedua hal ini tidak bertentangan. Bayangkan seember air dan satu gelas yang diambil dari ember itu. Mengambil satu gelas tidak membuat permukaan air di ember terlihat turun, walaupun air yang tersisa memang berkurang. Analogi ini hanya untuk ukuran, bukan untuk alasannya. Alasannya adalah keempat ciri di bagian 2.',
      ),

      h2('5. Pendapatan total, rata-rata, dan marginal'),
      p(
        'Karena harganya tetap, pendapatan Pak Hendra naik sebanding dengan jumlah gelas yang terjual.',
      ),
      table(
        ['Gelas', 'Pendapatan total', 'Pendapatan rata-rata', 'Pendapatan marginal per gelas'],
        [
          ['100', 'Rp1.800.000', 'Rp18.000', 'Rp18.000'],
          ['150', 'Rp2.700.000', 'Rp18.000', 'Rp18.000'],
          ['180', 'Rp3.240.000', 'Rp18.000', 'Rp18.000'],
          ['200', 'Rp3.600.000', 'Rp18.000', 'Rp18.000'],
        ],
        'Pendapatan kios Pak Hendra sehari pada harga Rp18.000. Angkanya ilustrasi.',
      ),
      code(
        'text',
        `
        pendapatan marginal 150 ke 180 gelas = (Rp3.240.000 - Rp2.700.000) ÷ 30 = Rp18.000
        `,
        { caption: 'Pendapatan marginal penerima harga sama dengan harga. Angkanya ilustrasi.' },
      ),
      p(
        'Bagi penerima harga, harga, pendapatan rata-rata, dan pendapatan marginal adalah angka yang sama. Kesamaan ini khusus untuk persaingan sempurna. Di Bab 4, penjual tunggal yang ingin menjual lebih banyak harus menurunkan harga untuk semua pembelinya, sehingga pendapatan marginalnya lebih kecil daripada harga. Sub-bab 3.2 memakai kesamaan ini untuk menemukan jumlah gelas yang memberi laba terbesar.',
      ),

      h2('6. Kenapa model yang sederhana ini berguna'),
      p(
        'Hampir tidak ada pasar yang memenuhi keempat ciri dengan sempurna. Yang paling dekat biasanya pasar komoditas, seperti gabah, beras, dan buah sawit, serta pasar keuangan dengan sangat banyak pembeli dan penjual, seperti pasar saham dan valuta asing. Kedai kopi sungguhan, toko pakaian, dan restoran lebih dekat ke bentuk pasar lain yang dibahas di Bab 4 dan Bab 5.',
      ),
      p(
        'Lalu kenapa dipelajari? Karena persaingan sempurna adalah patokan. Fisikawan belajar gerak tanpa gesekan bukan karena gesekan tidak ada, tetapi karena gerak tanpa gesekan memperlihatkan hukumnya dengan jelas, lalu gesekan ditambahkan belakangan. Sub-bab 3.5 menunjukkan bahwa persaingan sempurna menghasilkan keadaan yang efisien, dan Bab 4 memakai keadaan itu sebagai pembanding untuk mengukur kerugian akibat monopoli.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan harga pasar kopi susu di pujasera turun menjadi Rp16.500. Hitung pendapatan total kios Pak Hendra pada 150 dan 180 gelas, lalu pendapatan marginal per gelas di antara keduanya.',
      ),
      code(
        'text',
        `
        pendapatan total 150 gelas = 150 × Rp16.500 = Rp2.475.000
        pendapatan total 180 gelas = 180 × Rp16.500 = Rp2.970.000
        pendapatan marginal        = (Rp2.970.000 - Rp2.475.000) ÷ 30 = Rp16.500
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Pendapatan total Rp2.475.000 pada 150 gelas dan Rp2.970.000 pada 180 gelas. Pendapatan marginalnya Rp16.500 per gelas, tepat sama dengan harga pasar yang baru. Harga berubah, tetapi kesamaan antara harga dan pendapatan marginal tetap berlaku bagi penerima harga.',
      ),

      h2('Rangkuman'),
      ul(
        'Persaingan sempurna punya empat ciri, yaitu banyak penjual dan pembeli kecil, barang homogen, informasi terbuka, dan bebas masuk serta keluar.',
        'Setiap penjual menjadi penerima harga, yang hanya memilih jumlah produksi, bukan harga.',
        'Permintaan pasar tetap menurun, tetapi permintaan yang dihadapi satu penjual mendatar pada harga pasar.',
        'Bagi penerima harga, harga sama dengan pendapatan rata-rata dan pendapatan marginal.',
        'Model ini jarang terpenuhi sempurna, tetapi menjadi patokan untuk menilai bentuk pasar lain.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Penggilingan padi adalah salah satu pasar di Indonesia yang cukup dekat dengan persaingan sempurna, dan BPS mencatat harganya setiap bulan. Berita Resmi Statistik tentang Nilai Tukar Petani Oktober 2026 menyebut bahwa mulai 2026 data harga beras di penggilingan dikumpulkan lewat Survei Harga Produsen, dengan cakupan tetap di 33 provinsi.',
      ),
      table(
        ['Kualitas', 'Persentase observasi', 'Harga terendah', 'Harga tertinggi', 'Rata-rata'],
        [
          ['Premium', '29,77', 'Rp11.000 di NTT', 'Rp25.000 di Kalimantan Selatan', 'Rp15.186'],
          ['Medium', '64,82', 'Rp10.000 di NTT', 'Rp20.800 di Kalimantan Selatan', 'Rp14.067'],
          ['Lainnya', '5,41', 'Rp9.000 di Jawa Timur', 'Rp15.500 di Kalimantan Timur', 'Rp13.427'],
        ],
        'Harga beras di penggilingan per kg menurut kualitas, Oktober 2026. Sumber BPS, Berita Resmi Statistik 2 November 2026, Tabel 6.',
      ),
      p(
        'Beberapa ciri persaingan sempurna terlihat jelas. Penggilingannya sangat banyak, dan berasnya dikelompokkan menurut kualitas, sehingga di dalam satu kelompok beras dari penggilingan yang berbeda bisa dianggap hampir sama. Harga juga bergerak bersama-sama. BPS mencatat rata-rata harga beras premium di penggilingan naik 11,32 persen dan beras medium naik 5,57 persen dibandingkan Oktober 2025. Satu penggilingan tidak bisa menahan diri dari gerakan seperti itu.',
      ),
      p(
        'Tetapi tidak ada satu harga untuk seluruh Indonesia. Beras medium dijual dari Rp10.000 sampai Rp20.800 per kg tergantung provinsinya. Ongkos angkut antarpulau dan pasar setempat membuat setiap daerah punya harganya sendiri, dan pembeli di Kalimantan Selatan tidak bisa begitu saja membeli dari penggilingan di Nusa Tenggara Timur. Jadi penggilingan beras paling tepat dibaca sebagai banyak pasar yang mendekati persaingan sempurna, satu untuk setiap daerah dan kelompok kualitas, bukan satu pasar nasional.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Kata persaingan sering dibayangkan sebagai perang harga, padahal di pasar ini harga tidak dipilih penjual.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Di persaingan sempurna penjual saling banting harga"',
            'Kata persaingan terdengar seperti perang harga',
            'Penerima harga tidak punya alasan menurunkan harga, karena pada harga pasar semua yang dibuatnya sudah laku. Persaingannya terjadi lewat masuk dan keluarnya penjual',
          ],
          [
            '"Kalau permintaan satu kios mendatar, permintaan pasar juga mendatar"',
            'Keduanya sama-sama disebut permintaan',
            'Permintaan pasar tetap menurun, 6.000 gelas pada Rp18.000 dan 5.400 gelas pada Rp19.000. Yang mendatar hanya permintaan yang dihadapi satu kios',
          ],
          [
            '"Pasar dengan banyak penjual pasti persaingan sempurna"',
            'Banyak penjual memang ciri pertama',
            'Ketiga ciri lain juga harus ada. Kedai kopi di kota besar sangat banyak, tetapi rasanya berbeda-beda, sehingga lebih dekat ke persaingan monopolistik di Bab 5',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan membaca persaingan sempurna biasanya terjadi saat harga dan jumlah tertukar perannya.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap penerima harga tidak memutuskan apa pun',
            'Harganya sudah ditentukan pasar',
            'Penerima harga tetap memutuskan jumlah produksi. Sub-bab 3.2 membahas cara memutuskannya',
          ],
          [
            'Menghitung pendapatan marginal dengan membagi pendapatan total dengan jumlah gelas',
            'Hasilnya kebetulan sama-sama Rp18.000',
            'Pembagian itu memberi pendapatan rata-rata. Pendapatan marginal adalah tambahan pendapatan dari unit tambahan, dan di Bab 4 keduanya berbeda',
          ],
          [
            'Mengira Rp18.000 dipilih oleh setiap kios',
            'Harga tertulis di papan menu setiap kios',
            'Harga itu hasil pertemuan permintaan dan penawaran semua kios. Kios yang memasang harga lain kehilangan pembeli atau kehilangan pendapatan',
          ],
        ],
      ),

      references(
        {
          label: '8.1 Perfect Competition and Why It Matters',
          href: 'https://openstax.org/books/principles-economics-3e/pages/8-1-perfect-competition-and-why-it-matters',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang ciri persaingan sempurna',
        },
        {
          label: 'Nilai Tukar Petani (NTP) Oktober 2026 sebesar 132,60 atau naik 1,13 persen.',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/02/171130/nilai-tukar-petani--ntp--oktober-2026-sebesar-132-60-atau-naik-1-13-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Berita Resmi Statistik 2 November 2026, bagian Harga Produsen Beras di Penggilingan, Tabel 6 dan Tabel 7',
        },
      ),
    ],
  ),

  written(
    'laba-maksimum',
    'Laba Maksimum Saat Harga Sama dengan Biaya Marginal',
    12,
    'Cara penerima harga memilih jumlah produksi. Biaya ekonomi satu kios, laba total pada setiap jumlah gelas, aturan menambah produksi selama biaya marginal tidak melebihi harga, membaca laba di diagram, kenapa laba per unit terbesar bukan laba total terbesar, dan harga tandan buah segar kelapa sawit yang diterima pekebun.',
    [
      p(
        'Setiap malam Pak Hendra memutuskan berapa barista yang dipanggil besok pagi. Dulu ia memakai satu pegangan, yaitu biaya per gelas serendah mungkin. Dari buku catatannya ia tahu biaya per gelas paling rendah dicapai dengan empat barista dan 180 gelas, jadi selama berbulan-bulan ia selalu memanggil empat orang.',
      ),
      p(
        'Dimas membaca catatan itu dan mengajukan pertanyaan lain. "Pak, yang Bapak cari biaya per gelas terendah atau laba terbesar?" Pak Hendra menjawab tentu saja laba terbesar. "Kalau begitu," kata Dimas, "kita perlu melihat barista kelima dengan cara yang berbeda." Sub-bab ini mengikuti hitungan Dimas.',
      ),
      callout(
        'info',
        'Biaya kios Pak Hendra',
        'Kios Pak Hendra memakai jadwal produksi, upah barista Rp180.000, bahan Rp8.000 per gelas, dan biaya tetap eksplisit Rp450.000 sehari yang sama dengan kios di Bab 2, ditambah barista keenam dari sub-bab 2.5 yang menambah 10 gelas. Biaya implisit Pak Hendra Rp270.000 sehari, yaitu gaji barista kepala yang ia lepas Rp240.000 dan bunga modal Rp30.000. Semua angka ini ilustrasi.',
      ),

      terms(
        {
          term: 'maksimisasi laba (profit maximization)',
          meaning:
            'Memilih jumlah produksi yang memberi laba total terbesar. Contohnya Pak Hendra memilih 200 gelas dengan laba ekonomi Rp380.000 pada harga Rp18.000.',
        },
        {
          term: 'biaya ekonomi (economic cost)',
          meaning:
            'Biaya eksplisit ditambah biaya implisit, sehingga laba yang dihitung darinya adalah laba ekonomi. Contohnya biaya tetap ekonomi kios Pak Hendra Rp450.000 ditambah Rp270.000, yaitu Rp720.000 sehari.',
        },
        {
          term: 'aturan harga sama dengan biaya marginal',
          meaning:
            'Aturan bahwa penerima harga menambah produksi selama biaya marginal unit tambahan tidak melebihi harga, dan berhenti sebelum unit yang biaya marginalnya di atas harga. Dalam kurva yang mulus, produksi berhenti tepat ketika harga sama dengan biaya marginal. Contohnya barista kelima berbiaya marginal Rp17.000, di bawah Rp18.000, sedangkan barista keenam Rp26.000.',
        },
        {
          term: 'laba per unit (profit per unit)',
          meaning:
            'Harga dikurangi biaya total rata-rata. Contohnya Rp18.000 dikurangi Rp16.100 pada 200 gelas, yaitu Rp1.900 per gelas.',
        },
        {
          term: 'tandan buah segar (TBS)',
          meaning:
            'Menurut Permentan Nomor 13 Tahun 2024, tandan buah segar kelapa sawit, termasuk buah yang telah lepas dari tandannya, yang dihasilkan pekebun dan sejak dipanen tidak lebih dari 24 jam harus diterima pabrik pengolahan. Contohnya buah sawit yang dijual pekebun mitra kepada pabrik kelapa sawit.',
        },
        {
          term: 'indeks K',
          meaning:
            'Menurut peraturan yang sama, indeks proporsi dalam persen yang menunjukkan bagian yang diterima pekebun. Indeks ini dipakai dalam rumus harga pembelian TBS.',
        },
      ),

      h2('1. Biaya kios Pak Hendra'),
      p(
        'Karena bab ini menghitung laba ekonomi, biaya implisit Pak Hendra dimasukkan sebagai bagian dari biaya tetap. Biaya variabel dan biaya marginal tidak berubah dibandingkan Bab 2, karena biaya implisit tidak bergantung pada jumlah gelas. Yang berubah hanya biaya total dan biaya total rata-rata.',
      ),
      table(
        [
          'Barista',
          'Gelas',
          'Biaya total ekonomi',
          'Biaya total rata-rata',
          'Biaya marginal per gelas',
        ],
        [
          ['1', '40', 'Rp1.220.000', 'Rp30.500', 'Rp12.500'],
          ['2', '100', 'Rp1.880.000', 'Rp18.800', 'Rp11.000'],
          ['3', '150', 'Rp2.460.000', 'Rp16.400', 'Rp11.600'],
          ['4', '180', 'Rp2.880.000', 'Rp16.000', 'Rp14.000'],
          ['5', '200', 'Rp3.220.000', 'Rp16.100', 'Rp17.000'],
          ['6', '210', 'Rp3.480.000', 'sekitar Rp16.571', 'Rp26.000'],
        ],
        'Biaya ekonomi kios Pak Hendra sehari. Angkanya ilustrasi.',
      ),
      code(
        'text',
        `
        biaya tetap ekonomi    = Rp450.000 + Rp270.000 = Rp720.000
        biaya total 5 barista  = Rp720.000 + 5 × Rp180.000 + 200 × Rp8.000 = Rp3.220.000
        biaya marginal ke-6    = (Rp180.000 + 10 × Rp8.000) ÷ 10 = Rp26.000
        `,
        { caption: 'Cara menyusun biaya ekonomi kios Pak Hendra. Angkanya ilustrasi.' },
      ),

      h2('2. Laba pada setiap jumlah gelas'),
      p(
        'Dengan harga Rp18.000, laba ekonomi untuk setiap jumlah barista bisa dihitung langsung, yaitu pendapatan total dikurangi biaya total ekonomi.',
      ),
      table(
        ['Barista', 'Gelas', 'Pendapatan total', 'Biaya total', 'Laba ekonomi'],
        [
          ['1', '40', 'Rp720.000', 'Rp1.220.000', 'minus Rp500.000'],
          ['2', '100', 'Rp1.800.000', 'Rp1.880.000', 'minus Rp80.000'],
          ['3', '150', 'Rp2.700.000', 'Rp2.460.000', 'Rp240.000'],
          ['4', '180', 'Rp3.240.000', 'Rp2.880.000', 'Rp360.000'],
          ['5', '200', 'Rp3.600.000', 'Rp3.220.000', 'Rp380.000'],
          ['6', '210', 'Rp3.780.000', 'Rp3.480.000', 'Rp300.000'],
        ],
        'Laba ekonomi kios Pak Hendra sehari pada harga Rp18.000. Angkanya ilustrasi.',
      ),
      p(
        'Laba terbesar Rp380.000, dengan lima barista dan 200 gelas. Empat barista yang selama ini dipakai Pak Hendra memberi Rp360.000, dan barista keenam justru menurunkan laba ke Rp300.000. Mencoba semua kemungkinan seperti tabel ini selalu memberi jawaban yang benar, tetapi ada cara yang lebih cepat dan lebih berguna, yaitu menimbang satu barista demi satu barista.',
      ),

      h2('3. Menambah barista selama labanya naik'),
      p(
        'Setiap barista tambahan membawa tambahan pendapatan, yaitu tambahan gelasnya kali Rp18.000, dan tambahan biaya, yaitu upahnya ditambah bahan untuk gelas-gelas tambahan itu.',
      ),
      table(
        ['Barista ke-', 'Tambahan pendapatan', 'Tambahan biaya', 'Perubahan laba'],
        [
          ['1', 'Rp720.000', 'Rp500.000', 'naik Rp220.000'],
          ['2', 'Rp1.080.000', 'Rp660.000', 'naik Rp420.000'],
          ['3', 'Rp900.000', 'Rp580.000', 'naik Rp320.000'],
          ['4', 'Rp540.000', 'Rp420.000', 'naik Rp120.000'],
          ['5', 'Rp360.000', 'Rp340.000', 'naik Rp20.000'],
          ['6', 'Rp180.000', 'Rp260.000', 'turun Rp80.000'],
        ],
        'Tambahan pendapatan dan tambahan biaya setiap barista pada harga Rp18.000. Angkanya ilustrasi.',
      ),
      p(
        'Selama tambahan pendapatan lebih besar daripada tambahan biaya, barista itu menaikkan laba dan layak dipanggil. Barista kelima masih menaikkan laba Rp20.000. Barista keenam menurunkan laba Rp80.000, jadi Pak Hendra berhenti di lima. Baris pertama dibandingkan dengan keadaan kios tutup, ketika laba ekonominya minus Rp720.000 karena biaya tetap tetap harus ditanggung. Sub-bab 3.3 membahas keadaan itu.',
      ),

      h2('4. Harga sama dengan biaya marginal'),
      p(
        'Tabel di bagian 3 bisa dibaca per gelas. Tambahan pendapatan per gelas selalu Rp18.000, yaitu pendapatan marginal, yang bagi penerima harga sama dengan harga. Tambahan biaya per gelas adalah biaya marginal dari Bab 2, yaitu Rp12.500, Rp11.000, Rp11.600, Rp14.000, Rp17.000, lalu Rp26.000. Aturannya menjadi sederhana. Tambah barista selama biaya marginal per gelasnya tidak melebihi harga.',
      ),
      p(
        'Dalam buku teks, kurva biaya biasanya digambar mulus, dan aturan ini ditulis sebagai produksi sampai harga sama dengan biaya marginal. Di kios Pak Hendra, barista hanya bisa ditambah satu per satu, sehingga harga Rp18.000 jatuh di antara biaya marginal barista terakhir yang dipanggil, Rp17.000, dan barista berikutnya, Rp26.000. Maknanya sama. Gelas terakhir yang dibuat tidak lebih mahal daripada harganya, dan gelas berikutnya sudah lebih mahal.',
      ),
      p(
        'Ada satu hal yang perlu diwaspadai. Biaya marginal barista pertama, Rp12.500, lebih tinggi daripada barista kedua, Rp11.000, karena produk marginal naik dulu sebelum turun, seperti di sub-bab 2.2. Karena itu aturan ini dipakai dari bawah ke atas sampai biaya marginal melewati harga untuk terakhir kalinya, dan hasilnya selalu dicek dengan laba total seperti tabel di bagian 2.',
      ),

      h2('5. Membaca laba di diagram'),
      image(
        '/images/ekonomi/laba-kios.png',
        'Diagram dengan jumlah gelas per hari di sumbu datar dan rupiah per gelas dalam ribu di sumbu tegak. Garis putus hitam mendatar pada 18 adalah harga pasar. Kurva biru biaya total rata-rata turun dari 30,5 ke 16 pada 180 gelas lalu naik ke 16,1 pada 200 gelas. Kurva hijau biaya variabel rata-rata dan kurva oranye biaya marginal yang naik tajam ke 26. Persegi panjang biru muda antara 16,1 dan 18 dari nol sampai 200 gelas diberi tulisan laba ekonomi Rp380.000.',
        640,
        440,
        'Laba ekonomi adalah persegi panjang antara harga dan biaya total rata-rata sepanjang jumlah gelas yang dijual. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),
      p(
        'Diagram ini memperlihatkan laba dengan cara lain. Tinggi persegi panjang adalah laba per gelas, yaitu harga dikurangi biaya total rata-rata pada 200 gelas. Lebarnya adalah jumlah gelas. Luasnya adalah laba total.',
      ),
      code(
        'text',
        `
        laba = (harga - biaya total rata-rata) × gelas
             = (Rp18.000 - Rp16.100) × 200 = Rp1.900 × 200 = Rp380.000
        `,
        { caption: 'Laba ekonomi sebagai luas persegi panjang. Angkanya ilustrasi.' },
      ),

      h2('6. Laba per gelas terbesar bukan laba total terbesar'),
      p(
        'Kembali ke pegangan lama Pak Hendra. Pada 180 gelas biaya per gelasnya memang paling rendah, Rp16.000, sehingga laba per gelasnya paling besar, Rp2.000. Tetapi laba totalnya Rp2.000 kali 180, yaitu Rp360.000. Pada 200 gelas laba per gelasnya lebih kecil, Rp1.900, tetapi dikalikan 200 gelas hasilnya Rp380.000.',
      ),
      p(
        'Selisih Rp20.000 itu adalah sumbangan barista kelima. Ia membuat 20 gelas tambahan, masing-masing dijual Rp18.000 dan berbiaya marginal Rp17.000, sehingga setiap gelas menambah laba Rp1.000. Gelas-gelas itu memang sedikit menaikkan biaya rata-rata, tetapi tetap menambah laba. Yang dikejar usaha adalah laba total, dan laba total ditentukan di margin, bukan di titik biaya rata-rata terendah.',
      ),
      p(
        'Satu catatan tentang angka. Laba Rp380.000 adalah laba ekonomi. Laba akuntansinya, yang tidak mengurangkan biaya implisit, adalah Rp3.600.000 dikurangi biaya eksplisit Rp2.950.000, yaitu Rp650.000, tepat Rp270.000 lebih besar. Laba ekonomi Rp380.000 berarti kios memberi Pak Hendra Rp380.000 sehari lebih banyak daripada menjadi barista kepala dan menaruh modalnya di bank.',
      ),

      h2('Coba sendiri'),
      p(
        'Saat libur panjang, penumpang membanjiri stasiun dan harga kopi susu di pujasera naik menjadi Rp27.000. Berapa barista yang sebaiknya dipanggil Pak Hendra, dan berapa laba ekonominya? Bandingkan dengan laba bila ia tetap memakai lima barista.',
      ),
      code(
        'text',
        `
        biaya marginal barista ke-6 = Rp26.000, di bawah harga Rp27.000
        laba 6 barista = 210 × Rp27.000 - Rp3.480.000 = Rp5.670.000 - Rp3.480.000 = Rp2.190.000
        laba 5 barista = 200 × Rp27.000 - Rp3.220.000 = Rp5.400.000 - Rp3.220.000 = Rp2.180.000
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Pada Rp27.000 barista keenam layak dipanggil, karena biaya marginalnya Rp26.000 sudah di bawah harga. Laba ekonominya Rp2.190.000, Rp10.000 lebih besar daripada dengan lima barista. Selisih itu sama dengan 10 gelas tambahan kali Rp1.000, yaitu selisih harga dan biaya marginalnya. Harga yang lebih tinggi membuat penerima harga memproduksi lebih banyak, dan inilah asal kurva penawaran yang menanjak.',
      ),

      h2('Rangkuman'),
      ul(
        'Penerima harga memaksimalkan laba dengan memilih jumlah produksi, karena harganya sudah ditentukan pasar.',
        'Tambah produksi selama tambahan pendapatan tidak kurang dari tambahan biaya, yaitu selama biaya marginal tidak melebihi harga.',
        'Dalam kurva yang mulus, aturan ini menjadi produksi sampai harga sama dengan biaya marginal.',
        'Laba ekonomi adalah persegi panjang antara harga dan biaya total rata-rata, dikalikan jumlah yang dijual.',
        'Laba per unit terbesar bukan laba total terbesar, karena unit tambahan masih menambah laba selama biaya marginalnya di bawah harga.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Pekebun kelapa sawit yang bermitra dengan pabrik adalah contoh nyata penerima harga di Indonesia. Permentan Nomor 13 Tahun 2024 tentang pembelian tandan buah segar kelapa sawit produksi pekebun mitra mengatur bahwa harga pembelian TBS pekebun mitra ditetapkan oleh kepala dinas provinsi atas nama gubernur. Penetapannya didasarkan pada indeks K, rendemen minyak sawit kasar dan inti sawit, serta harga penjualan minyak sawit kasar dan inti sawit.',
      ),
      p(
        'Peraturan itu juga mengatur bahwa tim penetapan harga, yang terdiri atas unsur dinas, pabrik kelapa sawit, dan kelembagaan pekebun, melakukan rapat penetapan harga paling sedikit satu kali setiap dua pekan, sedangkan indeks K ditetapkan satu kali setiap bulan. Harga minyak sawit kasar dalam rumus adalah harga rata-rata tertimbang realisasi penjualan ekspor dan lokal perusahaan, sehingga harga dunia ikut menentukan harga yang diterima pekebun.',
      ),
      code(
        'text',
        `
        rumus dalam lampiran peraturan
        HTBS = K × ((HCPO × RCPO) + (HPK × RPK))

        contoh dengan angka rekaan, bukan harga sungguhan
        HTBS = 90 persen × ((Rp13.000 × 20 persen) + (Rp7.000 × 5 persen))
             = 0,9 × (Rp2.600 + Rp350) = 0,9 × Rp2.950 = Rp2.655 per kg
        `,
        {
          caption:
            'Rumus harga pembelian TBS pekebun mitra plasma dari Lampiran Permentan 13 Tahun 2024. Angka di contoh rekaan.',
        },
      ),
      p(
        'Seorang pekebun tidak bisa mengubah satu pun angka dalam rumus itu dengan menjual lebih banyak atau lebih sedikit. Yang bisa ia putuskan adalah jumlahnya, misalnya seberapa sering kebun dipanen, berapa pupuk yang diberikan, dan apakah blok kebun yang jauh dari jalan layak dipanen periode ini. Logika sub-bab ini berlaku langsung. Kalau ongkos tambahan untuk memanen dan mengangkut sekilogram TBS dari blok yang jauh lebih tinggi daripada harga TBS periode itu, blok itu tidak layak dipanen, walaupun blok lain tetap menguntungkan.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Keputusan produksi sering dibuat dengan pegangan yang terasa masuk akal tetapi keliru.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Usaha yang baik selalu berproduksi di biaya per unit terendah"',
            'Biaya per unit terendah terdengar paling efisien',
            'Laba total Pak Hendra terbesar pada 200 gelas, Rp380.000, bukan pada 180 gelas tempat biaya per gelasnya terendah, Rp360.000',
          ],
          [
            '"Selama harga di atas biaya rata-rata, tambah saja produksinya"',
            'Harga di atas biaya terdengar seperti untung di setiap gelas',
            'Pada 210 gelas biaya rata-ratanya sekitar Rp16.571, di bawah harga, tetapi biaya marginal barista keenam Rp26.000 sehingga laba turun Rp80.000',
          ],
          [
            '"Penerima harga tidak bisa berbuat apa-apa saat harga berubah"',
            'Harga memang di luar kendalinya',
            'Ia mengubah jumlah produksi. Pada Rp27.000 Pak Hendra memanggil barista keenam',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menghitung laba maksimum biasanya terjadi karena satuan atau jenis biaya tertukar.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan harga per gelas dengan tambahan biaya per barista',
            'Keduanya angka dari tabel yang sama',
            'Satuannya harus sama. Tambahan biaya barista kelima Rp340.000 dibagi 20 gelas adalah Rp17.000 per gelas, baru dibandingkan dengan Rp18.000',
          ],
          [
            'Lupa memasukkan biaya implisit saat menghitung laba ekonomi',
            'Biaya implisit tidak dibayar dengan uang',
            'Tanpa biaya implisit yang dihitung adalah laba akuntansi, Rp650.000, bukan laba ekonomi Rp380.000',
          ],
          [
            'Berhenti di barista pertama karena biaya marginalnya lebih tinggi daripada barista kedua',
            'Aturannya terdengar seperti berhenti begitu biaya marginal naik',
            'Biaya marginal turun dulu baru naik. Tambah barista sampai biaya marginal melewati harga untuk terakhir kalinya, lalu cek laba totalnya',
          ],
        ],
      ),

      references(
        {
          label: '8.2 How Perfectly Competitive Firms Make Output Decisions',
          href: 'https://openstax.org/books/principles-economics-3e/pages/8-2-how-perfectly-competitive-firms-make-output-decisions',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang keputusan produksi penerima harga',
        },
        {
          label:
            'Permentan No. 13 Tahun 2024 tentang Pembelian Tandan Buah Segar Kelapa Sawit Produksi Pekebun Mitra',
          href: 'https://peraturan.bpk.go.id/Details/311731/permentan-no-13-tahun-2024',
          source: 'JDIH BPK',
          note: 'Pasal 1, Pasal 9, Pasal 11, Pasal 12, dan Lampiran tentang rumus harga pembelian TBS',
        },
      ),
    ],
  ),

  written(
    'titik-impas-dan-titik-tutup',
    'Titik Impas dan Titik Tutup Usaha',
    12,
    'Apa yang dilakukan penerima harga saat harga turun. Titik impas di biaya total rata-rata terendah, titik tutup di biaya variabel rata-rata terendah, kenapa usaha yang rugi tetap buka dalam jangka pendek, kurva penawaran satu kios, dan survei Federal Reserve Bank of Dallas tentang harga minyak yang dibutuhkan produsen.',
    [
      p(
        'Tiga bulan kemudian, jalur kereta baru membuat sebagian penumpang berganti kereta di stasiun lain. Lorong pujasera tidak lagi seramai dulu, dan harga kopi susu di semua kios turun menjadi Rp15.000. Malam itu Pak Hendra menghitung ulang. Dengan harga baru, kiosnya rugi setiap hari.',
      ),
      p(
        '"Kalau rugi, lebih baik tutup saja sampai keadaan membaik," katanya kepada Dimas. Dimas menggeleng. "Kalau tutup, sewa tetap jalan, Pak. Pertanyaannya bukan rugi atau tidak, tetapi rugi mana yang lebih kecil." Sub-bab ini menjawab pertanyaan itu, dan menemukan dua harga penting bagi setiap penjual, yaitu titik impas dan titik tutup usaha.',
      ),
      callout(
        'info',
        'Satu anggapan dalam sub-bab ini',
        'Biaya tetap kios Pak Hendra Rp720.000 sehari, terdiri atas biaya tetap eksplisit Rp450.000 dan biaya implisit Rp270.000. Sub-bab ini menganggap keduanya tetap ditanggung walaupun kios tutup sementara, karena kontrak sewa masih berjalan dan modalnya tetap tertanam di kios. Semua angka kios adalah ilustrasi.',
      ),

      terms(
        {
          term: 'titik impas (break-even point)',
          meaning:
            'Harga ketika laba ekonomi tepat nol, yaitu ketika harga sama dengan biaya total rata-rata terendah. Contohnya titik impas kios Pak Hendra Rp16.000, dengan 180 gelas.',
        },
        {
          term: 'titik tutup usaha (shutdown point)',
          meaning:
            'Harga terendah ketika tetap berproduksi masih tidak lebih buruk daripada berhenti sementara, yaitu biaya variabel rata-rata terendah. Contohnya titik tutup kios Pak Hendra Rp11.600.',
        },
        {
          term: 'berhenti sementara (shutdown)',
          meaning:
            'Tidak berproduksi dalam jangka pendek sambil tetap menanggung biaya tetap. Contohnya kios ditutup beberapa hari, tetapi sewa bulan itu tetap dibayar.',
        },
        {
          term: 'keluar pasar (exit)',
          meaning:
            'Meninggalkan pasar dalam jangka panjang, sehingga biaya tetap pun berhenti. Contohnya tidak memperpanjang kontrak sewa kios dan menjual mesinnya.',
        },
        {
          term: 'kurva penawaran perusahaan (firm supply curve)',
          meaning:
            'Jumlah yang dijual satu penjual pada setiap harga. Bagi penerima harga, kurva ini mengikuti biaya marginal di atas titik tutup. Contohnya kios Pak Hendra menjual 150 gelas pada Rp12.000, 180 gelas pada Rp15.000, dan 200 gelas pada Rp18.000.',
        },
        {
          term: 'biaya operasi (operating expenses)',
          meaning:
            'Biaya yang terus dikeluarkan untuk menjalankan aset yang sudah ada, tanpa biaya membangunnya. Contohnya biaya menjalankan sumur minyak yang sudah dibor, yang dipakai dalam survei Federal Reserve Bank of Dallas di studi kasus.',
        },
      ),

      h2('1. Saat harga turun ke Rp15.000'),
      p(
        'Dengan aturan sub-bab 3.2, Pak Hendra memanggil barista selama biaya marginalnya tidak melebihi Rp15.000. Barista keempat berbiaya marginal Rp14.000, jadi masih layak. Barista kelima Rp17.000, sudah terlalu mahal. Jumlah terbaiknya empat barista dan 180 gelas.',
      ),
      code(
        'text',
        `
        buka dengan 4 barista = 180 × Rp15.000 - Rp2.880.000 = Rp2.700.000 - Rp2.880.000 = minus Rp180.000
        tutup sementara       = minus biaya tetap = minus Rp720.000
        `,
        { caption: 'Rugi kios Pak Hendra sehari pada harga Rp15.000. Angkanya ilustrasi.' },
      ),
      p(
        'Kios tetap rugi, tetapi ruginya Rp180.000, jauh lebih kecil daripada Rp720.000 kalau kios ditutup. Alasannya terlihat bila pendapatan dipisahkan. Pendapatan Rp2.700.000 menutup seluruh biaya variabel Rp2.160.000, dan sisanya, Rp540.000, ikut membayar sebagian biaya tetap. Kalau kios tutup, sisa itu hilang dan seluruh biaya tetap harus ditanggung sendiri.',
      ),

      h2('2. Titik impas'),
      p(
        'Harga berapa yang membuat Pak Hendra tidak untung dan tidak rugi? Laba ekonomi nol tercapai ketika harga sama dengan biaya total rata-rata. Karena Pak Hendra memilih jumlah yang terbaik, harga terendah yang masih membuatnya tidak rugi adalah biaya total rata-rata terendah, yaitu Rp16.000 pada 180 gelas.',
      ),
      code(
        'text',
        `
        laba pada Rp16.000 = 180 × Rp16.000 - Rp2.880.000 = Rp2.880.000 - Rp2.880.000 = 0
        `,
        { caption: 'Titik impas kios Pak Hendra. Angkanya ilustrasi.' },
      ),
      p(
        'Laba ekonomi nol pada titik impas bukan berarti Pak Hendra tidak mendapat apa-apa. Biaya implisit Rp270.000 sudah termasuk di dalam biaya, sehingga ia tetap mendapat penghasilan sebesar pilihan terbaik lainnya. Inilah laba normal dari sub-bab 2.1.',
      ),

      h2('3. Titik tutup usaha'),
      p(
        'Seberapa jauh harga boleh turun sebelum tutup sementara menjadi pilihan yang lebih baik? Selama pendapatan masih menutup biaya variabel, membuka kios masih lebih baik atau sama baiknya dengan menutupnya. Batasnya adalah biaya variabel rata-rata terendah, yaitu Rp11.600 pada 100 dan 150 gelas.',
      ),
      code(
        'text',
        `
        pada Rp11.600 dengan 150 gelas = 150 × Rp11.600 - Rp2.460.000 = Rp1.740.000 - Rp2.460.000 = minus Rp720.000
        pada Rp11.600 dengan 100 gelas = 100 × Rp11.600 - Rp1.880.000 = Rp1.160.000 - Rp1.880.000 = minus Rp720.000
        tutup sementara                = minus Rp720.000
        `,
        { caption: 'Pada titik tutup, buka dan tutup sama ruginya. Angkanya ilustrasi.' },
      ),
      p(
        'Pada Rp11.600 pendapatan tepat sama dengan biaya variabel, sehingga membuka kios rugi persis sebesar biaya tetap, sama dengan menutupnya. Di bawah harga itu, setiap gelas yang dibuat menambah rugi. Pada Rp11.000 misalnya, pilihan buka terbaik masih rugi Rp780.000, lebih besar daripada rugi Rp720.000 kalau kios tutup.',
      ),

      h2('4. Tiga wilayah harga'),
      p(
        'Kedua titik itu membagi semua harga menjadi tiga wilayah. Tabel berikut mencari jumlah terbaik pada beberapa harga dengan mencoba setiap jumlah barista, termasuk pilihan tutup.',
      ),
      table(
        ['Harga', 'Gelas terbaik', 'Laba ekonomi', 'Keputusan'],
        [
          ['Rp11.000', '0', 'minus Rp720.000', 'Tutup sementara'],
          ['Rp12.000', '150', 'minus Rp660.000', 'Buka, rugi lebih kecil daripada biaya tetap'],
          ['Rp15.000', '180', 'minus Rp180.000', 'Buka, rugi lebih kecil daripada biaya tetap'],
          ['Rp16.000', '180', 'nol', 'Buka, tepat di titik impas'],
          ['Rp18.000', '200', 'Rp380.000', 'Buka dengan laba ekonomi'],
          ['Rp27.000', '210', 'Rp2.190.000', 'Buka dengan laba ekonomi'],
        ],
        'Keputusan kios Pak Hendra pada berbagai harga. Angkanya ilustrasi.',
      ),
      p(
        'Di atas titik impas, kios untung secara ekonomi. Di antara titik tutup dan titik impas, kios rugi tetapi tetap buka, karena ruginya lebih kecil daripada biaya tetap. Di bawah titik tutup, kios lebih baik berhenti sementara.',
      ),

      h2('5. Kurva penawaran satu kios'),
      image(
        '/images/ekonomi/penawaran-kios.png',
        'Diagram dengan jumlah gelas per hari di sumbu datar dan harga pasar dalam ribu rupiah di sumbu tegak. Garis biru berbentuk tangga berada di nol gelas di bawah 11,6, lalu 150 gelas dari 11,6 sampai 14, 180 gelas dari 14 sampai 17, 200 gelas dari 17 sampai 26, dan 210 gelas di atas 26. Dua garis putus mendatar menandai titik tutup Rp11.600 dan titik impas Rp16.000.',
        640,
        440,
        'Penawaran satu kios mengikuti biaya marginal di atas titik tutup, dan nol di bawahnya. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),
      p(
        'Kalau tabel di bagian 4 dilanjutkan untuk semua harga, hasilnya adalah kurva penawaran kios Pak Hendra. Di bawah Rp11.600 ia tidak menjual apa pun. Dari Rp11.600 sampai di bawah Rp14.000 ia menjual 150 gelas, dari Rp14.000 sampai di bawah Rp17.000 menjual 180 gelas, dari Rp17.000 sampai di bawah Rp26.000 menjual 200 gelas, dan mulai Rp26.000 menjual 210 gelas.',
      ),
      p(
        'Setiap anak tangga dimulai tepat di biaya marginal barista berikutnya, yaitu Rp14.000, Rp17.000, dan Rp26.000. Inilah yang dimaksud kurva penawaran penerima harga adalah kurva biaya marginalnya di atas titik tutup. Kurva penawaran pasar di Pengantar Bab 3 adalah penjumlahan mendatar kurva seperti ini dari semua penjual.',
      ),

      h2('6. Tutup sementara bukan keluar pasar'),
      p(
        'Titik tutup adalah keputusan jangka pendek, ketika biaya tetap tidak bisa dihindari. Dalam jangka panjang, kontrak sewa habis dan mesin bisa dijual, sehingga tidak ada lagi biaya tetap. Pertanyaannya berubah menjadi apakah harga yang diharapkan di masa depan cukup untuk menutup seluruh biaya, termasuk biaya implisit.',
      ),
      p(
        'Kalau harga bertahan di Rp15.000, Pak Hendra tetap buka bulan ini, tetapi tidak akan memperpanjang kontraknya, karena harga itu di bawah titik impas Rp16.000. Jadi titik tutup menjawab apakah kios buka besok, sedangkan titik impas menjawab apakah kios masih ada tahun depan. Sub-bab 3.4 membahas apa yang terjadi pada harga ketika banyak pemilik kios mengambil keputusan jangka panjang yang sama.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan harga turun menjadi Rp13.000. Berapa barista yang sebaiknya dipanggil Pak Hendra, berapa laba atau ruginya, dan apakah kiosnya sebaiknya tetap buka?',
      ),
      code(
        'text',
        `
        biaya marginal barista ke-3 = Rp11.600, ke-4 = Rp14.000, jadi berhenti di 3 barista
        laba 150 gelas = 150 × Rp13.000 - Rp2.460.000 = Rp1.950.000 - Rp2.460.000 = minus Rp510.000
        pembanding     = 100 gelas minus Rp580.000, 180 gelas minus Rp540.000, tutup minus Rp720.000
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Pada Rp13.000 Pak Hendra sebaiknya memanggil tiga barista dan membuat 150 gelas. Kiosnya rugi Rp510.000, tetapi itu rugi terkecil dari semua pilihan, termasuk tutup yang rugi Rp720.000. Harga Rp13.000 berada di antara titik tutup Rp11.600 dan titik impas Rp16.000, jadi kios tetap buka.',
      ),

      h2('Rangkuman'),
      ul(
        'Titik impas adalah biaya total rata-rata terendah, harga ketika laba ekonomi tepat nol.',
        'Titik tutup usaha adalah biaya variabel rata-rata terendah, harga terendah ketika berproduksi masih tidak lebih buruk daripada berhenti sementara.',
        'Di antara kedua titik itu usaha rugi tetapi tetap buka, karena pendapatannya menutup biaya variabel dan sebagian biaya tetap.',
        'Kurva penawaran penerima harga adalah kurva biaya marginalnya di atas titik tutup.',
        'Titik tutup menjawab keputusan jangka pendek, titik impas menjawab keputusan bertahan dalam jangka panjang.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Federal Reserve Bank of Dallas, salah satu bank cadangan federal daerah di Amerika Serikat, setiap triwulan menyurvei perusahaan minyak dan gas. Dalam survei triwulan pertama 2026, perusahaan eksplorasi dan produksi ditanya dua hal yang hampir persis sama dengan dua titik di sub-bab ini.',
      ),
      table(
        ['Pertanyaan survei', 'Rata-rata', 'Perusahaan besar', 'Perusahaan kecil'],
        [
          [
            'Harga minyak untuk menutup biaya operasi sumur yang sudah ada',
            '43 dolar AS per barel',
            '32 dolar AS per barel',
            '46 dolar AS per barel',
          ],
          [
            'Harga minyak untuk mengebor sumur baru dengan untung',
            '66 dolar AS per barel',
            '59 dolar AS per barel',
            '68 dolar AS per barel',
          ],
        ],
        'Harga minyak WTI yang dibutuhkan produsen. Sumber Dallas Fed Energy Survey triwulan pertama 2026. Perusahaan besar memproduksi paling sedikit 10.000 barel sehari.',
      ),
      p(
        'Sumur yang sudah dibor mirip kios yang sudah disewa. Biaya mengebornya sudah tenggelam, sehingga yang perlu ditutup hanya biaya operasinya. Angka 43 dolar AS berperan seperti titik tutup. Sumur baru belum dibor, sehingga seluruh biayanya, termasuk biaya pengeboran, masih bisa dihindari. Angka 66 dolar AS berperan seperti titik impas untuk keputusan menambah sumur. Survei itu juga mencatat rata-rata harga minyak WTI 94,65 dolar AS per barel selama masa pengumpulan data, dan menyebut semua responden bisa menutup biaya operasi sumur yang sudah ada pada harga saat itu.',
      ),
      p(
        'Kedua titik itu pernah terlihat bekerja bersamaan. Menurut U.S. Energy Information Administration, produksi minyak mentah Amerika Serikat pada 2020 rata-rata 11,3 juta barel per hari, turun 8 persen dan menjadi penurunan tahunan terbesar dalam catatan lembaga itu. EIA menyebut bahwa harga yang turun setelah permintaan anjlok karena pandemi membuat para operator menutup sementara sumur-sumurnya dan membatasi jumlah sumur baru yang mulai berproduksi. Menutup sumur adalah keputusan titik tutup, dan menunda sumur baru adalah keputusan titik impas. Produksi bulanan terendahnya, 10,0 juta barel per hari, tercapai pada Mei 2020.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Rugi sering langsung dibaca sebagai alasan untuk berhenti.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Usaha yang rugi sebaiknya langsung tutup"',
            'Rugi terdengar seperti tanda harus berhenti',
            'Selama harga di atas biaya variabel rata-rata terendah, tetap buka merugi lebih kecil. Pada Rp15.000 Pak Hendra rugi Rp180.000, sedangkan kalau tutup Rp720.000',
          ],
          [
            '"Usaha hanya bisa bertahan di atas titik impas"',
            'Di bawah titik impas usaha merugi',
            'Dalam jangka pendek usaha tetap buka sampai titik tutup. Titik impas baru menentukan apakah usaha bertahan dalam jangka panjang',
          ],
          [
            '"Produsen minyak berhenti begitu harga di bawah biaya mengebor sumur baru"',
            'Biaya mengebor terdengar seperti biaya produksi minyak',
            'Survei Dallas Fed menunjukkan sumur lama cukup menutup 43 dolar AS, sedangkan sumur baru butuh 66 dolar AS. Di antara keduanya sumur lama tetap berproduksi tetapi sumur baru tidak dibor',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menentukan titik tutup biasanya terjadi karena biaya tetap ikut ke tempat yang salah.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai biaya total rata-rata untuk memutuskan tutup sementara',
            'Biaya total terasa lebih lengkap',
            'Biaya tetap tetap dibayar walaupun tutup, jadi yang dibandingkan dengan harga adalah biaya variabel rata-rata',
          ],
          [
            'Mengira rugi saat tutup sama dengan nol',
            'Tidak ada penjualan dan tidak ada barista',
            'Rugi saat tutup sama dengan biaya tetap, Rp720.000 sehari, karena sewa dan biaya implisit tetap ditanggung',
          ],
          [
            'Menganggap titik tutup hanya pada satu jumlah gelas',
            'Biasanya titik terendah sebuah kurva hanya satu',
            'Biaya variabel rata-rata kios ini sama-sama Rp11.600 pada 100 dan 150 gelas, jadi pada titik tutup kedua jumlah itu sama ruginya',
          ],
        ],
      ),

      references(
        {
          label: '8.2 How Perfectly Competitive Firms Make Output Decisions',
          href: 'https://openstax.org/books/principles-economics-3e/pages/8-2-how-perfectly-competitive-firms-make-output-decisions',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang titik impas dan titik tutup',
        },
        {
          label: 'Oil and gas activity rises amid elevated uncertainty',
          href: 'https://www.dallasfed.org/research/surveys/des/2026/2601',
          source: 'Federal Reserve Bank of Dallas',
          note: 'Dallas Fed Energy Survey triwulan pertama 2026, pertanyaan khusus tentang harga untuk menutup biaya operasi dan untuk mengebor sumur baru',
        },
        {
          label:
            'U.S. crude oil production fell by 8% in 2020, the largest annual decrease on record',
          href: 'https://www.eia.gov/todayinenergy/detail.php?id=50621',
          source: 'U.S. Energy Information Administration',
          note: 'Produksi minyak mentah Amerika Serikat 2020 dan sumur yang ditutup sementara saat harga turun',
        },
      ),
    ],
  ),

  written(
    'masuk-dan-keluar-pasar',
    'Masuk dan Keluar Pasar dalam Jangka Panjang',
    12,
    'Bagaimana laba ekonomi menarik pendatang baru dan rugi mendorong penjual keluar, kenapa harga jangka panjang kembali ke biaya total rata-rata terendah, kurva penawaran jangka panjang, kapan seseorang sebaiknya tidak ikut masuk walaupun pasar sedang untung, dan sejarah produksi minyak Amerika Serikat dari data EIA.',
    [
      p(
        'Kabar cepat menyebar di pujasera. Ketika harga masih Rp18.000, kios seperti milik Pak Hendra memberi laba ekonomi Rp380.000 sehari, lebih banyak daripada yang bisa didapat pemiliknya dari pekerjaan dan tabungan terbaik mereka. Dalam beberapa bulan, kios-kios yang tadinya kosong di ujung lorong disewa orang baru, lengkap dengan mesin espresso dan papan menu yang sama.',
      ),
      p(
        'Bu Rina mengamati semua itu dengan saksama, karena ia sendiri sedang menimbang untuk ikut masuk. "Kalau semua orang masuk karena laba hari ini," tanya Dimas, "apakah labanya masih ada saat kita selesai merenovasi kios?" Sub-bab ini menjawab pertanyaan Dimas dengan melihat pasar dalam jangka panjang, ketika penjual bebas masuk dan keluar.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Permintaan pasar `Qd = 16.800 - 600P` dan biaya setiap kios sama dengan sub-bab 3.1 sampai 3.3. Semua kios baru dianggap sama dengan kios Pak Hendra, dan harga sewa serta upah tidak berubah walaupun kios bertambah. Data produksi minyak Amerika Serikat di studi kasus berasal dari U.S. Energy Information Administration.',
      ),

      terms(
        {
          term: 'masuk pasar (entry)',
          meaning:
            'Bergabungnya penjual baru ke sebuah pasar, biasanya karena penjual yang ada mendapat laba ekonomi. Contohnya kios-kios kosong di pujasera disewa pendatang baru ketika laba ekonomi masih Rp380.000 sehari.',
        },
        {
          term: 'keseimbangan jangka panjang (long-run equilibrium)',
          meaning:
            'Keadaan ketika tidak ada lagi penjual yang ingin masuk atau keluar, karena laba ekonomi setiap penjual nol dan harga sama dengan biaya total rata-rata terendah. Contohnya 40 kios dengan harga Rp16.000.',
        },
        {
          term: 'penawaran jangka panjang (long-run supply)',
          meaning:
            'Hubungan antara harga dan jumlah yang ditawarkan seluruh pasar setelah jumlah penjual sempat menyesuaikan diri. Contohnya di pujasera, penawaran jangka panjangnya mendatar pada Rp16.000.',
        },
        {
          term: 'industri berbiaya tetap (constant-cost industry)',
          meaning:
            'Industri yang harga inputnya tidak berubah ketika jumlah penjual bertambah atau berkurang, sehingga penawaran jangka panjangnya mendatar. Contohnya pujasera dalam ilustrasi, ketika sewa kios dan upah barista tetap sama berapa pun jumlah kiosnya.',
        },
      ),

      h2('1. Laba yang menarik pendatang'),
      p(
        'Sub-bab 2.1 menjelaskan bahwa laba ekonomi positif berarti usaha itu lebih baik daripada pilihan terbaik lain pemiliknya. Kalau keadaan itu terlihat oleh orang lain, dan masuk ke pasar mudah, orang lain pun ingin mendapatkannya. Barista yang bekerja untuk orang lain, pemilik warung di dekat stasiun, atau Bu Rina sendiri mulai menghitung apakah menyewa kios di pujasera itu layak.',
      ),
      p(
        'Setiap kios baru menambah penawaran pasar. Dengan permintaan yang sama, penawaran yang bertambah menurunkan harga keseimbangan, seperti pergeseran penawaran di Pengantar Bab 3. Harga yang turun mengurangi laba setiap kios, termasuk kios-kios yang sudah lama ada.',
      ),

      h2('2. Harga turun saat kios bertambah'),
      p(
        'Untuk setiap jumlah kios, harga keseimbangan bisa dicari dengan mencocokkan permintaan pasar dengan jumlah yang dipilih semua kios pada harga itu, memakai kurva penawaran satu kios dari sub-bab 3.3.',
      ),
      table(
        ['Jumlah kios', 'Harga keseimbangan', 'Gelas per kios', 'Laba ekonomi per kios'],
        [
          ['30', 'Rp18.000', '200', 'Rp380.000'],
          ['35', 'Rp17.000', '180 atau 200', 'Rp180.000'],
          ['40', 'Rp16.000', '180', 'nol'],
        ],
        'Harga dan laba di pujasera saat kios bertambah. Angkanya ilustrasi.',
      ),
      code(
        'text',
        `
        30 kios: 30 × 200 = 6.000 gelas, dan Qd = 16.800 - 600 × 18 = 6.000
        40 kios: 40 × 180 = 7.200 gelas, dan Qd = 16.800 - 600 × 16 = 7.200
        `,
        { caption: 'Pemeriksaan keseimbangan dengan 30 dan 40 kios. Angkanya ilustrasi.' },
      ),
      p(
        'Baris 35 kios perlu penjelasan. Pada Rp17.000, setiap kios mendapat laba yang sama, Rp180.000, baik dengan 180 maupun 200 gelas, karena biaya marginal barista kelima tepat Rp17.000. Permintaan pada harga itu 6.600 gelas, sehingga 15 kios membuat 200 gelas dan 20 kios membuat 180 gelas. Laba Rp180.000 masih positif, jadi kios terus bertambah.',
      ),

      h2('3. Berhenti di laba ekonomi nol'),
      p(
        'Kios berhenti bertambah ketika harga mencapai Rp16.000, yaitu titik impas dari sub-bab 3.3. Pada harga itu setiap kios membuat 180 gelas di biaya total rata-rata terendahnya, dan laba ekonominya nol. Tidak ada lagi alasan bagi orang luar untuk masuk, karena pendatang baru hanya akan mendapat sebesar pilihan terbaik lainnya.',
      ),
      p(
        'Kios ke-41 justru akan merugikan dirinya sendiri. Dengan 41 kios yang masing-masing membuat 180 gelas, penawaran menjadi 7.380 gelas, dan harga harus turun ke Rp15.700 supaya semuanya terbeli. Pada harga itu setiap kios rugi Rp54.000 sehari. Karena itu jumlah kios bertahan di 40. Inilah keseimbangan jangka panjang. Harga sama dengan biaya total rata-rata terendah, setiap penjual berproduksi di titik terendah biayanya, dan laba ekonominya nol.',
      ),
      p(
        'Laba ekonomi nol bukan kabar buruk bagi Pak Hendra. Seperti di sub-bab 2.1, ia tetap mendapat penghasilan sebesar gaji barista kepala dan bunga modal yang ia lepas. Yang hilang hanya kelebihan di atas itu, yang dulu menarik pendatang baru.',
      ),

      h2('4. Penawaran jangka panjang mendatar'),
      image(
        '/images/ekonomi/pasar-stasiun.png',
        'Diagram dengan jumlah gelas per hari di sumbu datar dan harga dalam ribu rupiah di sumbu tegak. Garis biru menurun adalah permintaan pasar dari 28 di sumbu tegak. Garis tangga oranye adalah penawaran 30 kios dan garis tangga hijau penawaran 40 kios. Garis putus hitam mendatar pada 16 adalah penawaran jangka panjang. Titik hitam pada 6.000 gelas dan Rp18.000 diberi tulisan 30 kios, dan titik hitam pada 7.200 gelas dan Rp16.000 diberi tulisan 40 kios.',
        640,
        440,
        'Masuknya kios baru menggeser penawaran jangka pendek ke kanan sampai harga turun ke titik impas. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),
      p(
        'Diagram memperlihatkan dua jenis penawaran. Penawaran jangka pendek berbentuk tangga, karena jumlah kiosnya tetap dan setiap kios mengikuti kurva penawarannya sendiri. Penawaran jangka panjang mendatar pada Rp16.000, karena berapa pun jumlah yang diminta, kios akan masuk atau keluar sampai harga kembali ke titik impas.',
      ),
      p(
        'Bentuk mendatar ini bergantung pada satu anggapan, yaitu harga input tidak berubah ketika kios bertambah. Industri seperti ini disebut industri berbiaya tetap. Kalau kios yang makin banyak membuat pengelola stasiun menaikkan sewa, atau membuat barista berpengalaman makin sulit dicari, biaya setiap kios naik ketika pasar membesar, dan penawaran jangka panjangnya menanjak.',
      ),

      h2('5. Saat permintaan naik'),
      p(
        'Setahun kemudian, kereta bandara mulai berhenti di stasiun itu, dan permintaan kopi susu naik 540 gelas pada setiap harga. Persamaannya menjadi `Qd = 17.340 - 600P`. Dalam jangka pendek jumlah kios masih 40.',
      ),
      code(
        'text',
        `
        jangka pendek, 40 kios × 180 gelas = 7.200 = 17.340 - 600P, jadi P = 16,9
        laba per kios = 180 × Rp16.900 - Rp2.880.000 = Rp162.000
        jangka panjang, harga kembali Rp16.000, Qd = 17.340 - 600 × 16 = 7.740 = 43 × 180
        `,
        { caption: 'Penyesuaian pasar setelah permintaan naik. Angkanya ilustrasi.' },
      ),
      p(
        'Harga naik menjadi Rp16.900 dan setiap kios mendapat laba ekonomi Rp162.000. Laba itu menarik pendatang baru lagi. Tiga kios baru masuk, dan harga kembali ke Rp16.000 dengan 43 kios. Dalam industri berbiaya tetap, kenaikan permintaan tidak menaikkan harga secara permanen. Yang bertambah dalam jangka panjang adalah jumlah penjual.',
      ),

      h2('6. Haruskah Bu Rina ikut masuk?'),
      p(
        'Kembali ke pertanyaan Dimas. Waktu Bu Rina sudah habis untuk gerai stasiun dan cabang-cabangnya, jadi untuk kios pujasera ia harus mengangkat seorang pengelola dengan gaji Rp350.000 sehari. Biaya tetapnya menjadi Rp450.000 ditambah Rp350.000, yaitu Rp800.000 sehari, lebih tinggi daripada Rp720.000 milik pemilik kios yang mengelola sendiri seperti Pak Hendra.',
      ),
      code(
        'text',
        `
        pada harga hari ini Rp18.000 = 200 × Rp18.000 - (Rp800.000 + Rp2.500.000) = Rp300.000
        pada harga jangka panjang Rp16.000 = 180 × Rp16.000 - (Rp800.000 + Rp2.160.000) = minus Rp80.000
        `,
        { caption: 'Laba ekonomi kios Bu Rina di pujasera. Angkanya ilustrasi.' },
      ),
      p(
        'Hari ini kios Bu Rina akan untung Rp300.000 sehari, dan itu terlihat menggoda. Tetapi harga Rp18.000 tidak akan bertahan, karena pendatang lain juga melihatnya. Begitu harga turun ke titik impas pemilik kios biasa, Rp16.000, kios Bu Rina rugi Rp80.000 sehari. Pelajarannya, rencana masuk pasar dinilai dengan harga jangka panjang, yaitu biaya total rata-rata terendah para pendatang, bukan dengan laba hari ini. Bu Rina memutuskan tidak ikut.',
      ),

      h2('Coba sendiri'),
      p(
        'Kembali ke 40 kios dengan permintaan `Qd = 16.800 - 600P`. Misalkan sebuah pusat perbelanjaan baru menarik sebagian penumpang, dan permintaan turun 540 gelas pada setiap harga. Berapa harga dan laba per kios dalam jangka pendek, apakah kios tetap buka, dan berapa kios yang tersisa dalam jangka panjang?',
      ),
      code(
        'text',
        `
        permintaan baru  Qd = 16.260 - 600P
        jangka pendek    40 × 180 = 7.200 = 16.260 - 600P, jadi P = 15,1
        laba per kios    = 180 × Rp15.100 - Rp2.880.000 = minus Rp162.000
        jangka panjang   Qd = 16.260 - 600 × 16 = 6.660 = 37 × 180
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Harga turun ke Rp15.100 dan setiap kios rugi Rp162.000 sehari. Harga itu masih di atas titik tutup Rp11.600, jadi semua kios tetap buka dalam jangka pendek. Tetapi harga di bawah titik impas membuat sebagian pemilik tidak memperpanjang kontraknya. Tiga kios keluar, dan harga kembali ke Rp16.000 dengan 37 kios.',
      ),

      h2('Rangkuman'),
      ul(
        'Laba ekonomi positif menarik pendatang baru, dan rugi ekonomi mendorong penjual keluar.',
        'Masuk dan keluarnya penjual menggeser penawaran sampai harga sama dengan biaya total rata-rata terendah.',
        'Dalam keseimbangan jangka panjang laba ekonomi nol, dan setiap penjual berproduksi di titik terendah biayanya.',
        'Di industri berbiaya tetap, penawaran jangka panjang mendatar, sehingga kenaikan permintaan akhirnya menambah jumlah penjual, bukan harga.',
        'Rencana masuk pasar dinilai dengan harga jangka panjang, bukan dengan laba hari ini.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Produksi minyak mentah Amerika Serikat dalam setengah abad terakhir memperlihatkan masuk dan keluarnya produsen dalam skala besar. Menurut U.S. Energy Information Administration, produksi tahunannya memuncak 9,6 juta barel per hari pada 1970, lalu mendatar dan umumnya menurun selama puluhan tahun sampai titik terendah 5,0 juta barel per hari pada 2008.',
      ),
      p(
        'Mulai 2009 produksi naik lagi, karena produsen makin banyak memakai teknik rekahan hidrolik dan pengeboran mendatar. Dalam bahasa bab ini, teknik baru menurunkan biaya mengambil minyak dari lapisan batuan yang sebelumnya terlalu mahal, sehingga banyak sumur baru yang tadinya di bawah titik impas menjadi layak dibor. Pada 2023 produksi Amerika Serikat rata-rata 12,9 juta barel per hari, rekor bagi Amerika Serikat sekaligus rekor dunia menurut EIA, dan produksi bulanan Desember 2023 melampaui 13,3 juta barel per hari.',
      ),
      p(
        'EIA juga mencatat bahwa satu-satunya pengecualian dari pertumbuhan itu sejak 2009 terjadi pada 2020 dan 2021, ketika permintaan dan harga turun akibat pandemi. Itulah sisi keluar dari cerita ini, yang dibahas di sub-bab 3.3. Satu catatan penting, pasar minyak dunia bukan persaingan sempurna. Artikel EIA yang sama menyebut pemangkasan produksi oleh kelompok OPEC plus, yang merupakan contoh perilaku oligopoli di Bab 5. Bagi satu perusahaan minyak di Amerika Serikat, harga dunia lebih mirip harga pasar yang harus diterima, sehingga keputusannya mengebor atau berhenti paling mudah dibaca dengan konsep sub-bab ini, sementara harga dunia itu sendiri juga dipengaruhi keputusan kelompok seperti OPEC plus.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Laba yang besar hari ini sering dianggap akan bertahan selamanya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Pasar yang sedang untung besar akan terus untung besar"',
            'Laba hari ini terlihat nyata dan mudah dihitung',
            'Laba ekonomi menarik pendatang. Di pujasera, laba Rp380.000 hilang setelah kios bertambah dari 30 menjadi 40',
          ],
          [
            '"Laba ekonomi nol berarti penjualnya akan bangkrut"',
            'Nol terdengar seperti tidak mendapat apa-apa',
            'Laba ekonomi nol adalah laba normal. Pak Hendra tetap mendapat penghasilan sebesar gaji dan bunga yang ia lepas',
          ],
          [
            '"Kalau permintaan naik, harga naik untuk seterusnya"',
            'Dalam jangka pendek harga memang naik',
            'Di industri berbiaya tetap, harga kembali ke Rp16.000. Yang bertambah adalah jumlah kios, dari 40 menjadi 43',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca jangka panjang biasanya terjadi saat keadaan hari ini dianggap tetap.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menilai rencana masuk pasar dari laba hari ini',
            'Laba hari ini satu-satunya angka yang terlihat',
            'Kios Bu Rina untung Rp300.000 pada harga hari ini, tetapi rugi Rp80.000 pada harga jangka panjang Rp16.000',
          ],
          [
            'Menyamakan keluar pasar dengan tutup sementara',
            'Keduanya berarti tidak berjualan',
            'Tutup sementara tetap menanggung biaya tetap dan diputuskan dengan titik tutup. Keluar pasar menghentikan kontrak dan diputuskan dengan titik impas',
          ],
          [
            'Menganggap penawaran jangka panjang selalu mendatar',
            'Contoh di bab ini mendatar',
            'Penawaran jangka panjang mendatar hanya bila harga input tidak berubah. Kalau sewa naik karena peminat kios banyak, penawaran jangka panjangnya menanjak',
          ],
        ],
      ),

      references(
        {
          label: '8.3 Entry and Exit Decisions in the Long Run',
          href: 'https://openstax.org/books/principles-economics-3e/pages/8-3-entry-and-exit-decisions-in-the-long-run',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang masuk dan keluar pasar',
        },
        {
          label: 'United States produces more crude oil than any country, ever',
          href: 'https://www.eia.gov/todayinenergy/detail.php?id=61545',
          source: 'U.S. Energy Information Administration',
          note: 'Produksi minyak mentah Amerika Serikat dari puncak 1970 sampai rekor 2023',
        },
      ),
    ],
  ),

  written(
    'efisiensi-persaingan-sempurna',
    'Efisiensi Pasar Persaingan Sempurna',
    10,
    'Dua arti efisiensi. Efisiensi produktif saat setiap penjual berproduksi di biaya rata-rata terendah, efisiensi alokatif saat harga mencerminkan biaya marginal, surplus konsumen di keseimbangan jangka panjang, batas-batas efisiensi pasar, dan percobaan pasar Vernon Smith dari penjelasan Nobel 2002.',
    [
      p(
        'Setelah pujasera tenang dengan 40 kios, Dimas mengajukan pertanyaan yang terdengar cerdas. "Bukankah 40 kios itu boros? Kalau hanya 36 kios dan masing-masing membuat 200 gelas, jumlah kopinya sama, 7.200 gelas, tetapi sewanya lebih sedikit."',
      ),
      p(
        'Bu Rina tidak langsung menjawab. Ia mengambil kalkulator dan menghitung biaya kedua cara itu. Hasilnya mengejutkan Dimas. Pasar yang dibiarkan bekerja sendiri justru memilih cara yang paling murah. Sub-bab ini menjelaskan kenapa, dan memisahkan dua arti efisiensi yang sering tercampur.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Pujasera dengan 40 kios dan harga Rp16.000 adalah keseimbangan jangka panjang dari sub-bab 3.4. Biaya setiap kios adalah biaya ekonomi kios Pak Hendra. Percobaan Vernon Smith di studi kasus berasal dari penjelasan populer Nobel Ekonomi 2002.',
      ),

      terms(
        {
          term: 'efisiensi produktif (productive efficiency)',
          meaning:
            'Keadaan ketika barang dibuat dengan biaya serendah mungkin, yaitu setiap penjual berproduksi di titik terendah biaya total rata-ratanya. Contohnya 7.200 gelas dibuat oleh 40 kios yang masing-masing membuat 180 gelas dengan biaya Rp16.000 per gelas.',
        },
        {
          term: 'efisiensi alokatif (allocative efficiency)',
          meaning:
            'Keadaan ketika jumlah barang yang dibuat sesuai dengan nilainya bagi pembeli, yaitu setiap unit yang nilainya bagi pembeli lebih tinggi daripada biaya marginalnya dibuat, dan tidak ada unit yang biayanya melebihi nilainya. Dalam persaingan sempurna ditandai oleh harga yang sama dengan biaya marginal.',
        },
        {
          term: 'surplus konsumen (consumer surplus)',
          meaning:
            'Selisih antara kesediaan membayar dan harga yang dibayar, dijumlahkan untuk semua pembeli, seperti di Pengantar sub-bab 5.1. Contohnya Rp43.200.000 sehari bagi pembeli kopi susu di pujasera pada harga Rp16.000.',
        },
        {
          term: 'metode nilai yang diinduksi (induced-value method)',
          meaning:
            'Teknik percobaan ekonomi yang dikembangkan Vernon Smith untuk memberi peserta insentif uang supaya mereka bertindak sesuai peran pembeli atau penjual yang diberikan, bukan sesuai selera pribadinya. Contohnya peserta yang berperan penjual diberi harga jual terendah yang masih ia terima.',
        },
      ),

      h2('1. Dua pertanyaan efisiensi'),
      p(
        'Dalam ilmu ekonomi, efisiensi berarti tidak ada pemborosan, dan pemborosan bisa terjadi dengan dua cara. Cara pertama, barang dibuat dengan biaya lebih tinggi daripada yang sebenarnya perlu. Cara kedua, barang yang dibuat terlalu banyak atau terlalu sedikit dibandingkan nilainya bagi pembeli. Pertanyaan pertama adalah soal efisiensi produktif, pertanyaan kedua soal efisiensi alokatif.',
      ),

      h2('2. Efisiensi produktif'),
      p(
        'Pertanyaan Dimas adalah pertanyaan efisiensi produktif. Ada beberapa cara membuat 7.200 gelas sehari, dengan jumlah kios yang berbeda. Biaya totalnya dihitung dengan biaya ekonomi setiap kios dari sub-bab 3.2.',
      ),
      table(
        [
          'Cara membuat 7.200 gelas',
          'Biaya per kios sehari',
          'Biaya total sehari',
          'Biaya per gelas',
        ],
        [
          ['36 kios, masing-masing 200 gelas', 'Rp3.220.000', 'Rp115.920.000', 'Rp16.100'],
          ['40 kios, masing-masing 180 gelas', 'Rp2.880.000', 'Rp115.200.000', 'Rp16.000'],
          ['48 kios, masing-masing 150 gelas', 'Rp2.460.000', 'Rp118.080.000', 'Rp16.400'],
        ],
        'Biaya membuat 7.200 gelas dengan jumlah kios yang berbeda. Angkanya ilustrasi.',
      ),
      p(
        'Cara yang diusulkan Dimas, 36 kios, justru Rp720.000 sehari lebih mahal daripada 40 kios. Sewa memang lebih sedikit, tetapi setiap kios harus memakai barista kelima yang biaya marginalnya Rp17.000, lebih mahal daripada biaya rata-rata terendahnya. Cara dengan 48 kios lebih mahal lagi, karena terlalu banyak sewa dan biaya tetap yang ditanggung sedikit gelas.',
      ),
      p(
        'Tidak ada yang mengatur supaya pujasera berakhir dengan 40 kios. Hasil itu muncul sendiri dari keputusan banyak orang. Masuk dan keluarnya kios mendorong harga ke biaya total rata-rata terendah, dan pada harga itu setiap kios memilih berproduksi tepat di titik terendah biayanya. Itulah efisiensi produktif dalam keseimbangan jangka panjang persaingan sempurna.',
      ),

      h2('3. Efisiensi alokatif'),
      p(
        'Harga Rp16.000 juga menunjukkan nilai gelas terakhir bagi pembeli, karena pembeli terakhir yang membeli bersedia membayar tepat sebesar itu. Di sisi penjual, biaya marginal langkah terakhir setiap kios, dari 150 ke 180 gelas, adalah Rp14.000, sedangkan langkah berikutnya, dari 180 ke 200 gelas, berbiaya Rp17.000.',
      ),
      p(
        'Artinya, setiap gelas yang dibuat bernilai bagi pembeli paling sedikit Rp16.000 dan berbiaya paling banyak Rp14.000, jadi layak dibuat. Gelas-gelas berikutnya berbiaya Rp17.000, padahal pembeli hanya mau membelinya bila harganya turun di bawah Rp16.000. Kalau semua kios tetap memaksa membuat 200 gelas, 800 gelas tambahan itu hanya akan laku bila harganya turun ke sekitar Rp14.667, jauh di bawah biayanya. Itu pemborosan. Dalam persaingan sempurna, harga yang sama dengan biaya marginal menghentikan produksi tepat sebelum pemborosan seperti itu terjadi.',
      ),
      code(
        'text',
        `
        harga agar 8.000 gelas terbeli: 8.000 = 16.800 - 600P, jadi P = 14,667
        `,
        { caption: 'Harga yang diperlukan untuk menjual 800 gelas tambahan. Angkanya ilustrasi.' },
      ),

      h2('4. Surplus di keseimbangan jangka panjang'),
      p(
        'Surplus konsumen dari Pengantar sub-bab 5.1 menunjukkan siapa yang menikmati hasil pasar ini. Permintaan `Qd = 16.800 - 600P` mencapai nol pada harga Rp28.000. Pada harga Rp16.000 dan 7.200 gelas, surplus konsumen adalah luas segitiga di bawah permintaan dan di atas harga.',
      ),
      code(
        'text',
        `
        surplus konsumen = 1/2 × 7.200 × (Rp28.000 - Rp16.000) = Rp43.200.000 sehari
        `,
        {
          caption: 'Surplus konsumen pujasera di keseimbangan jangka panjang. Angkanya ilustrasi.',
        },
      ),
      p(
        'Di sisi penjual, laba ekonomi setiap kios nol. Pendapatan semua kios di atas biaya variabelnya, 40 kali Rp720.000, yaitu Rp28.800.000 sehari, tepat habis untuk membayar biaya tetap termasuk biaya implisit para pemiliknya. Dalam jangka panjang, seluruh keuntungan dari biaya yang terus ditekan dan harga yang turun mengalir ke pembeli, sedangkan penjual mendapat laba normal.',
      ),

      h2('5. Batas efisiensi pasar'),
      p(
        'Efisiensi adalah ukuran tentang pemborosan, bukan tentang keadilan. Pasar yang efisien bisa saja menghasilkan pembagian yang dianggap tidak adil oleh banyak orang, misalnya bila sebagian orang tidak mampu membeli barang yang sangat mereka perlukan. Pertanyaan tentang pembagian itu dibahas di Bab 8 tentang kemiskinan dan ketimpangan.',
      ),
      p(
        'Efisiensi dalam sub-bab ini juga hanya memperhitungkan biaya yang ditanggung kios dan nilai yang dirasakan pembeli. Gelas plastik yang dibuang setiap hari menimbulkan biaya bagi orang lain, seperti petugas kebersihan dan warga sekitar tempat pembuangan, yang tidak masuk ke biaya kios. Kalau biaya seperti itu ada, pasar bisa membuat terlalu banyak, dan Bab 7 membahasnya sebagai eksternalitas. Ciri informasi terbuka dan bebas masuk juga harus benar-benar ada. Begitu satu penjual bisa menghalangi pendatang, hasilnya berubah menjadi monopoli di Bab 4.',
      ),

      h2('6. Patokan untuk bentuk pasar lain'),
      p(
        'Karena persaingan sempurna menghasilkan efisiensi produktif dan alokatif sekaligus, keadaan ini menjadi patokan untuk menilai bentuk pasar lain. Bab 4 akan menunjukkan bahwa monopoli membuat lebih sedikit dan menjual lebih mahal daripada pujasera ini, dan selisihnya bisa diukur sebagai deadweight loss, seperti pajak di Pengantar sub-bab 5.4. Bab 5 menunjukkan bentuk-bentuk di antara keduanya.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan sebuah aturan pujasera mewajibkan setiap kios hanya memakai dua barista, sehingga dibutuhkan 72 kios masing-masing 100 gelas untuk membuat 7.200 gelas. Hitung biaya total sehari dan biaya per gelasnya, lalu bandingkan dengan 40 kios.',
      ),
      code(
        'text',
        `
        biaya total = 72 × Rp1.880.000 = Rp135.360.000 sehari
        per gelas   = Rp135.360.000 ÷ 7.200 = Rp18.800
        selisih     = Rp135.360.000 - Rp115.200.000 = Rp20.160.000 sehari
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Dengan 72 kios kecil, biaya membuat 7.200 gelas naik menjadi Rp135.360.000 sehari, atau Rp18.800 per gelas, Rp20.160.000 lebih mahal daripada 40 kios. Aturan yang membatasi cara berproduksi memaksa pasar meninggalkan titik terendah biaya, dan pembeli akhirnya membayar lebih mahal untuk jumlah kopi yang sama.',
      ),

      h2('Rangkuman'),
      ul(
        'Efisiensi produktif berarti barang dibuat dengan biaya serendah mungkin, efisiensi alokatif berarti jumlahnya sesuai dengan nilainya bagi pembeli.',
        'Dalam keseimbangan jangka panjang persaingan sempurna, setiap penjual berproduksi di biaya total rata-rata terendah.',
        'Harga yang sama dengan biaya marginal memastikan setiap unit yang lebih bernilai daripada biayanya dibuat, dan tidak lebih.',
        'Dalam jangka panjang, penjual mendapat laba normal dan keuntungan dari biaya yang rendah mengalir ke pembeli.',
        'Efisiensi bukan keadilan, dan hanya berlaku bila semua biaya ditanggung penjual serta ciri pasarnya benar-benar ada.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Apakah pasar sungguhan benar-benar menemukan harga keseimbangan tanpa ada yang menghitungnya? Penjelasan populer Nobel Ekonomi 2002 menceritakan percobaan yang menguji pertanyaan itu. Hadiah tahun itu diberikan kepada Daniel Kahneman dan Vernon Smith, dan bagian tentang Smith dibuka dengan percobaan pasar pertamanya.',
      ),
      p(
        'Menurut penjelasan itu, percobaan ekonomi yang pertama ditujukan untuk menguji hasil yang mungkin paling mendasar dalam teori ekonomi, yaitu bahwa dalam persaingan sempurna harga pasar membentuk keseimbangan antara permintaan dan penawaran pada tingkat ketika nilai barang bagi pembeli marginal setinggi nilai bagi penjual marginal. Dalam percobaan Smith, peserta secara acak diberi peran sebagai pembeli atau penjual dengan penilaian yang berbeda-beda, yaitu harga jual terendah yang masih diterima penjual dan harga beli tertinggi yang masih diterima pembeli. Dari sebaran harga itu Smith bisa menghitung harga keseimbangan teoretisnya.',
      ),
      p(
        'Pada 1962, ketika menerbitkan hasil percobaan pertamanya, Smith menemukan dengan terkejut bahwa harga yang terbentuk di laboratorium sangat dekat dengan nilai teoretisnya, padahal para peserta tidak punya informasi yang diperlukan untuk menghitung harga keseimbangan. Penelitian berikutnya oleh Smith dan peneliti lain, di antaranya Charles Plott, secara umum menguatkan hasil itu. Mereka juga menemukan bahwa hasilnya bergantung pada rancangan persis mekanisme pasarnya.',
      ),
      p(
        'Temuan terakhir itu penting bagi sub-bab ini. Efisiensi pasar tidak muncul dari mana saja, melainkan dari aturan main yang memungkinkan penjual dan pembeli saling menawar dengan bebas. Penjelasan Nobel itu mencatat Smith memakai percobaan sebagai terowongan angin untuk menguji rancangan mekanisme sebelum dipakai, misalnya untuk membagi jadwal penerbangan di bandara dan menata pasar energi di Australia dan Selandia Baru, dan hasilnya memengaruhi rancangan pasar sungguhan.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Efisiensi sering dicampur dengan keadilan atau dengan jumlah penjual.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Pasar yang efisien pasti adil"',
            'Efisien terdengar seperti baik dalam segala hal',
            'Efisiensi hanya berarti tidak ada pemborosan. Pembagian hasil adalah pertanyaan lain, yang dibahas di Bab 8',
          ],
          [
            '"Lebih sedikit penjual berarti lebih hemat"',
            'Sewa dan biaya tetap yang dibayar lebih sedikit',
            '36 kios lebih mahal Rp720.000 sehari daripada 40 kios untuk 7.200 gelas yang sama, karena setiap kios terpaksa memakai barista kelima yang mahal',
          ],
          [
            '"Percobaan Vernon Smith membuktikan semua pasar selalu efisien"',
            'Harga di laboratorium memang sangat dekat dengan keseimbangan',
            'Penjelasan Nobel menekankan bahwa hasilnya bergantung pada rancangan mekanisme pasar, sehingga aturan main tetap penting',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca efisiensi biasanya terjadi saat kedua artinya tertukar.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyamakan efisiensi produktif dengan efisiensi alokatif',
            'Keduanya disebut efisiensi',
            'Efisiensi produktif soal biaya membuat barang, efisiensi alokatif soal jumlah yang dibuat dibandingkan nilainya bagi pembeli',
          ],
          [
            'Menilai efisiensi dari biaya satu kios saja',
            'Biaya per kios mudah dilihat',
            'Biaya per kios 36 kios lebih tinggi, Rp3.220.000, dan biaya per kios 48 kios lebih rendah, Rp2.460.000, tetapi yang dibandingkan adalah biaya total untuk jumlah gelas yang sama',
          ],
          [
            'Menyimpulkan pasar efisien padahal ada biaya yang ditanggung orang lain',
            'Hitungan biaya kios sudah lengkap',
            'Efisiensi dalam model ini hanya memperhitungkan biaya kios. Biaya seperti sampah gelas plastik yang ditanggung orang lain dibahas di Bab 7',
          ],
        ],
      ),

      references(
        {
          label: '8.4 Efficiency in Perfectly Competitive Markets',
          href: 'https://openstax.org/books/principles-economics-3e/pages/8-4-efficiency-in-perfectly-competitive-markets',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang efisiensi persaingan sempurna',
        },
        {
          label: 'The 2002 Prize in Economic Sciences - Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2002/popular-information/',
          source: 'NobelPrize.org',
          note: 'Penjelasan populer tentang percobaan pasar Vernon Smith dan metode nilai yang diinduksi',
        },
      ),
    ],
  ),
];
