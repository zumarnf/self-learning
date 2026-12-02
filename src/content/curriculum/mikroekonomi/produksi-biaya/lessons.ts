import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Mikroekonomi — Chapter 2, five lessons.
 *
 * Production and cost from the seller's side: explicit and implicit costs and economic profit, the
 * short-run production function, short-run costs, long-run costs and economies of scale, and a worked
 * practice on one outlet. The illustration is Bu Rina's kiosk at the station, the outlet she dreamed
 * of in Pengantar 1.1, with one espresso machine and one to five baristas. Its schedule, wage,
 * ingredient cost, fixed cost, and the three outlet sizes of 2.4 are literals in
 * plans/jalur-ekonomi/alat/grafik.py, and plans/jalur-ekonomi/hitung/mikro2.py derives every cost
 * stated here from them.
 *
 * OpenStax is cited by section title only (planning.md, K18). Real cases come from the BPS releases
 * of 5 November 2026 on the labour force of August 2026 and on GDP for the third quarter of 2026,
 * Permendagri 71/2016 as amended by 21/2020 on how water utilities compute their cost per cubic
 * metre, and the Nobel popular explanation for 2008.
 */
export const lessons: LessonDraft[] = [
  written(
    'biaya-dan-laba-ekonomi',
    'Biaya Eksplisit, Biaya Implisit, dan Laba Ekonomi',
    14,
    'Dua jenis biaya yang harus dihitung pemilik usaha, yaitu biaya yang dibayar dengan uang dan biaya dari sumber daya milik sendiri. Beda laba akuntansi dan laba ekonomi, arti laba normal, kenapa usaha bisa untung di pembukuan tetapi rugi secara ekonomi, dan data BPS tentang jutaan pemilik usaha serta pekerja keluarga yang tidak dibayar.',
    [
      p(
        'Setahun setelah menulis daftar keinginannya, Bu Rina akhirnya membuka gerai kecil Kopi Pagi di stasiun. Modalnya Rp120.000.000 dari tabungan usaha, dipakai untuk mesin espresso, meja saji, kulkas, dan renovasi kios. Gerai itu langsung ramai oleh penumpang kereta pagi. Di akhir bulan pertama, Dimas yang membantu pembukuan menunjukkan angka di layar laptop. "Untung Rp19.500.000, Bu. Lebih besar dari cabang Bogor."',
      ),
      p(
        'Bu Rina tersenyum, tetapi tidak langsung merayakan. Sebelum membuka gerai, ia sempat ditawari pekerjaan sebagai manajer area di jaringan kedai kopi lain. Uang Rp120.000.000 itu juga sebelumnya tersimpan di deposito. "Angkamu benar," katanya, "tetapi belum menjawab pertanyaan saya. Apakah gerai ini lebih baik daripada semua yang saya lepaskan untuk membukanya?"',
      ),
      p(
        'Pertanyaan Bu Rina adalah pertanyaan pertama setiap pembahasan tentang perusahaan. Untuk menjawabnya, ekonom memakai dua daftar biaya dan dua ukuran laba. Bab 1 Mikroekonomi melihat pasar dari sisi pembeli. Bab 2 ini melihatnya dari sisi penjual, mulai dari pertanyaan paling dasar, yaitu berapa sebenarnya biaya menjalankan sebuah usaha.',
      ),
      callout(
        'info',
        'Kelanjutan dari Pengantar Ekonomi',
        'Gerai stasiun adalah gerai yang diimpikan Bu Rina di Pengantar sub-bab 1.1, dan biaya implisit adalah biaya peluang dari Pengantar sub-bab 1.2 yang dilihat dari sisi pemilik usaha. Semua angka Kopi Pagi di bab ini ilustrasi. Data penduduk bekerja berasal dari rilis resmi BPS.',
      ),

      terms(
        {
          term: 'biaya eksplisit (explicit cost)',
          meaning:
            'Biaya yang dibayar dengan uang kepada pihak lain, sehingga tercatat di pembukuan. Contohnya sewa kios Rp9.000.000 sebulan, upah barista, dan bahan kopi susu.',
        },
        {
          term: 'biaya implisit (implicit cost)',
          meaning:
            'Biaya peluang dari sumber daya milik pemilik sendiri yang dipakai usaha, tanpa ada uang yang berpindah tangan. Contohnya gaji Rp10.000.000 sebulan yang dilepas Bu Rina karena mengurus gerai, dan bunga deposito yang hilang karena modalnya dibelikan peralatan.',
        },
        {
          term: 'penyusutan (depreciation)',
          meaning:
            'Penurunan nilai peralatan karena dipakai dan menua, yang dicatat sebagai biaya setiap periode selama masa pakainya. Contohnya peralatan seharga Rp120.000.000 yang dipakai 60 bulan dicatat Rp2.000.000 setiap bulan.',
        },
        {
          term: 'laba akuntansi (accounting profit)',
          meaning:
            'Pendapatan dikurangi biaya eksplisit. Inilah laba yang tertulis di laporan keuangan. Contohnya pendapatan gerai Rp108.000.000 dikurangi biaya eksplisit Rp88.500.000, yaitu Rp19.500.000.',
        },
        {
          term: 'laba ekonomi (economic profit)',
          meaning:
            'Pendapatan dikurangi biaya eksplisit dan biaya implisit. Laba ini mengukur apakah usaha lebih baik daripada pilihan terbaik lain pemiliknya. Contohnya laba akuntansi Rp19.500.000 dikurangi biaya implisit Rp10.500.000, yaitu Rp9.000.000.',
        },
        {
          term: 'laba normal (normal profit)',
          meaning:
            'Laba akuntansi yang tepat sama dengan biaya implisit, sehingga laba ekonominya nol. Pemilik mendapat persis sebesar pilihan terbaik lainnya. Contohnya laba akuntansi gerai sebesar Rp10.500.000 sebulan.',
        },
      ),

      h2('1. Daftar biaya yang dibayar dengan uang'),
      p(
        'Pembukuan Dimas mencatat setiap rupiah yang keluar untuk pihak lain. Bulan itu gerai menjual rata-rata 200 gelas kopi susu sehari selama 30 hari, yaitu 6.000 gelas, seharga Rp18.000 per gelas. Pendapatannya Rp108.000.000. Biaya yang dicatat terlihat di tabel berikut.',
      ),
      table(
        ['Pos biaya', 'Sebulan', 'Asal angka'],
        [
          [
            'Bahan kopi, susu, gula, es, dan gelas',
            'Rp48.000.000',
            '6.000 gelas dengan bahan Rp8.000 per gelas',
          ],
          ['Upah lima barista', 'Rp27.000.000', 'Rp180.000 per orang per hari selama 30 hari'],
          ['Sewa kios stasiun', 'Rp9.000.000', 'Kontrak sewa bulanan'],
          ['Listrik, air, internet, dan aplikasi kasir', 'Rp2.500.000', 'Tagihan bulanan'],
          ['Penyusutan peralatan', 'Rp2.000.000', 'Peralatan Rp120.000.000 dibagi 60 bulan'],
          ['Jumlah biaya eksplisit', 'Rp88.500.000', 'Semua pos di atas'],
        ],
        'Biaya eksplisit gerai stasiun dalam sebulan. Angkanya ilustrasi.',
      ),
      p(
        'Semua pos ini disebut biaya eksplisit, karena ada uang yang berpindah tangan atau ada pembelian yang sungguh dibayar. Penyusutan perlu penjelasan sendiri. Bulan ini Bu Rina tidak membayar apa pun untuk mesin espresso, karena mesinnya sudah dibeli sebelum gerai buka. Tetapi mesin itu aus sedikit demi sedikit dan suatu hari harus diganti. Akuntan membagi harga peralatan ke seluruh masa pakainya, di sini 60 bulan, supaya setiap bulan menanggung bagiannya. Tanpa penyusutan, bulan pembelian akan tampak rugi besar dan 59 bulan sesudahnya tampak lebih untung daripada kenyataannya.',
      ),
      code(
        'text',
        `
        pendapatan      = 6.000 gelas × Rp18.000 = Rp108.000.000
        biaya eksplisit = Rp88.500.000
        laba akuntansi  = Rp108.000.000 - Rp88.500.000 = Rp19.500.000
        `,
        { caption: 'Laba akuntansi gerai stasiun dalam sebulan. Angkanya ilustrasi.' },
      ),
      p(
        'Inilah angka yang dilihat Dimas di layar, yaitu laba akuntansi. Angka ini yang dipakai untuk laporan keuangan, untuk mengajukan pinjaman ke bank, dan untuk menghitung pajak. Angka ini benar. Hanya saja, ia belum memuat semua yang dikorbankan Bu Rina untuk membuka gerai.',
      ),

      h2('2. Biaya yang tidak pernah dibayar'),
      p(
        'Ada dua sumber daya yang dipakai gerai tanpa pernah muncul di pembukuan. Yang pertama waktu dan tenaga Bu Rina sendiri. Ia datang ke gerai setiap pagi, mengatur jadwal barista, memesan bahan, dan menghitung kas. Ia tidak menggaji dirinya sendiri, tetapi seandainya gerai tidak ada, ia bisa menerima tawaran manajer area dengan gaji Rp10.000.000 sebulan. Gaji yang dilepas itulah biaya dari waktunya.',
      ),
      p(
        'Yang kedua uang modal. Rp120.000.000 tadinya tersimpan di deposito dengan bunga, misalnya, 5 persen setahun. Bunga setahunnya Rp6.000.000, atau Rp500.000 sebulan. Begitu uang itu dibelikan peralatan, bunga itu berhenti datang. Supaya hitungannya sederhana, bab ini menghitung bunga dari seluruh modal awal, walaupun nilai peralatan sebenarnya menyusut dari bulan ke bulan.',
      ),
      code(
        'text',
        `
        gaji manajer area yang dilepas = Rp10.000.000 sebulan
        bunga deposito yang dilepas    = 5 persen × Rp120.000.000 ÷ 12 = Rp500.000 sebulan
        biaya implisit                 = Rp10.000.000 + Rp500.000 = Rp10.500.000 sebulan
        `,
        { caption: 'Biaya implisit gerai stasiun. Angkanya ilustrasi.' },
      ),
      p(
        'Biaya seperti ini disebut biaya implisit. Tidak ada uang yang keluar, tidak ada kuitansi, dan akuntan tidak mencatatnya. Tetapi kehilangannya nyata. Bu Rina sungguh tidak menerima gaji Rp10.000.000 dan bunga Rp500.000 setiap bulan karena memilih gerai. Biaya implisit adalah biaya peluang dari Pengantar sub-bab 1.2, dilihat dari sisi pemilik usaha.',
      ),
      p(
        'Seperti biaya peluang, yang dihitung hanya pilihan terbaik berikutnya. Kalau Bu Rina juga bisa mengajar di akademi kuliner dengan honor lebih kecil, honor itu tidak ikut dijumlahkan, karena ia tidak mungkin menjalani pekerjaan manajer area dan mengajar sepenuh waktu sekaligus. Yang dilepas dengan membuka gerai hanyalah satu pilihan, yaitu pilihan terbaiknya.',
      ),

      h2('3. Laba ekonomi'),
      p('Ekonom mengurangkan kedua daftar biaya dari pendapatan. Hasilnya disebut laba ekonomi.'),
      code(
        'text',
        `
        laba akuntansi = pendapatan - biaya eksplisit
        laba ekonomi   = pendapatan - biaya eksplisit - biaya implisit
                       = Rp19.500.000 - Rp10.500.000 = Rp9.000.000
        `,
        { caption: 'Dua ukuran laba gerai stasiun dalam sebulan. Angkanya ilustrasi.' },
      ),
      p(
        'Laba ekonomi Rp9.000.000 menjawab pertanyaan Bu Rina. Setelah memperhitungkan gaji yang dilepas dan bunga yang hilang, gerai stasiun masih memberinya Rp9.000.000 sebulan lebih banyak daripada pilihan terbaik lainnya. Membuka gerai adalah keputusan yang baik, bukan hanya karena pembukuannya untung, tetapi karena untungnya melebihi apa yang dikorbankan.',
      ),
      p(
        'Kedua ukuran laba tidak saling menyalahkan, keduanya menjawab pertanyaan berbeda. Laba akuntansi menjawab berapa uang yang tersisa setelah semua tagihan dibayar. Laba ekonomi menjawab apakah sumber daya pemilik sedang dipakai dengan cara terbaik. Pajak dan laporan untuk bank memakai yang pertama. Keputusan membuka, memperbesar, atau menutup usaha membutuhkan yang kedua.',
      ),

      h2('4. Untung di buku, rugi secara ekonomi'),
      p(
        'Tiga bulan kemudian, renovasi peron membuat sebagian penumpang memakai pintu lain. Penjualan gerai turun menjadi 100 gelas sehari, dan Bu Rina cukup memakai dua barista. Sewa, tagihan bulanan, dan penyusutan tetap sama.',
      ),
      table(
        ['Pos', 'Sebulan pada 100 gelas sehari'],
        [
          ['Pendapatan, 3.000 gelas kali Rp18.000', 'Rp54.000.000'],
          ['Bahan, 3.000 gelas kali Rp8.000', 'Rp24.000.000'],
          ['Upah dua barista', 'Rp10.800.000'],
          ['Sewa, tagihan bulanan, dan penyusutan', 'Rp13.500.000'],
          ['Laba akuntansi', 'Rp5.700.000'],
          ['Biaya implisit', 'Rp10.500.000'],
          ['Laba ekonomi', 'minus Rp4.800.000'],
        ],
        'Bulan yang sepi di gerai stasiun. Angkanya ilustrasi.',
      ),
      p(
        'Pembukuan masih menunjukkan untung Rp5.700.000, dan Dimas lega. Tetapi laba ekonominya minus Rp4.800.000. Artinya, kalau keadaan ini bertahan, Bu Rina akan lebih makmur bekerja sebagai manajer area dan menaruh modalnya di deposito. Usaha seperti ini tidak merugi menurut akuntan, tetapi sedang menahan pemiliknya di pilihan yang lebih buruk.',
      ),
      p(
        'Ini belum berarti gerai harus ditutup besok. Sebagian biaya, seperti renovasi kios, sudah tenggelam dan tidak kembali walaupun gerai ditutup, persis seperti sunk cost menu Kopi Pandan di Pengantar sub-bab 1.3. Kontrak sewa juga mungkin masih berjalan, dan penumpang bisa kembali setelah renovasi peron selesai. Keputusan menutup atau bertahan membutuhkan pembedaan biaya tetap dan biaya variabel dari sub-bab 2.3, dan aturan lengkapnya dibahas di Bab 3.',
      ),

      h2('5. Laba normal'),
      p(
        'Ada satu keadaan di antara keduanya. Bayangkan sebulan dengan laba akuntansi tepat Rp10.500.000. Laba ekonominya nol. Kata nol terdengar seperti gagal, padahal artinya Bu Rina mendapat tepat sebesar pilihan terbaik lainnya. Gaji yang dilepas tergantikan penuh, bunga yang dilepas tergantikan penuh, dan tidak ada sisa.',
      ),
      p(
        'Laba akuntansi sebesar itu disebut laba normal, yaitu laba yang cukup untuk membuat pemilik bertahan di usahanya, tidak lebih dan tidak kurang. Dalam ilmu ekonomi, laba normal dihitung sebagai bagian dari biaya, karena tanpa laba sebesar itu pemilik akan pindah ke pilihan lain. Bab 3 akan menunjukkan bahwa di pasar yang persaingannya ketat, laba ekonomi cenderung terdorong ke nol dalam jangka panjang. Itu bukan tanda pasar gagal, melainkan tanda tidak ada lagi keuntungan berlebih yang menarik pendatang baru.',
      ),

      h2('6. Biaya implisit ada di mana-mana'),
      p(
        'Biaya implisit tidak hanya milik pengusaha kopi. Warung yang berdiri di teras rumah pemiliknya tidak membayar sewa, tetapi teras itu bisa saja disewakan kepada orang lain. Anak yang membantu orang tuanya menjaga toko tanpa upah memakai jam yang bisa dipakai untuk bekerja di tempat lain atau untuk belajar. Petani yang menggarap lahannya sendiri melepas uang sewa yang bisa ia terima kalau lahannya digarap orang lain.',
      ),
      p(
        'Dalam semua contoh ini, pembukuan yang hanya mencatat uang keluar membuat usaha tampak lebih untung daripada kenyataannya. Semakin banyak sumber daya milik sendiri yang dipakai, semakin lebar jarak antara laba akuntansi dan laba ekonomi. Usaha keluarga yang memakai rumah sendiri, modal sendiri, dan tenaga keluarga sendiri adalah contoh paling ekstrem, karena hampir semua biayanya implisit.',
      ),

      h2('Coba sendiri'),
      p(
        'Saat libur semester, Dimas mempertimbangkan berjualan kopi keliling di kawasan kampus selama sebulan. Ia memperkirakan pendapatan Rp12.000.000. Bahan dan gelas Rp5.400.000, sewa gerobak Rp1.200.000, serta izin dan iuran kebersihan Rp400.000. Untuk itu ia harus menolak tawaran magang bergaji Rp4.000.000 sebulan. Hitung laba akuntansi dan laba ekonominya. Bagaimana kalau tawaran magangnya Rp6.000.000?',
      ),
      code(
        'text',
        `
        biaya eksplisit = 5.400.000 + 1.200.000 + 400.000 = Rp7.000.000
        laba akuntansi  = 12.000.000 - 7.000.000 = Rp5.000.000
        laba ekonomi    = 5.000.000 - 4.000.000 = Rp1.000.000
        magang Rp6.000.000: laba ekonomi = 5.000.000 - 6.000.000 = minus Rp1.000.000
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Dengan tawaran magang Rp4.000.000, kopi keliling memberi laba ekonomi Rp1.000.000, jadi berjualan lebih baik. Dengan tawaran Rp6.000.000, laba akuntansinya tetap Rp5.000.000, tetapi laba ekonominya minus Rp1.000.000, dan magang menjadi pilihan yang lebih baik. Pembukuannya sama persis, yang berubah hanya pilihan yang dilepas.',
      ),

      h2('Rangkuman'),
      ul(
        'Biaya eksplisit dibayar dengan uang kepada pihak lain, biaya implisit adalah biaya peluang dari sumber daya milik pemilik sendiri.',
        'Laba akuntansi adalah pendapatan dikurangi biaya eksplisit, laba ekonomi mengurangkan juga biaya implisit.',
        'Laba ekonomi positif berarti usaha lebih baik daripada pilihan terbaik lain pemiliknya, negatif berarti lebih buruk.',
        'Usaha bisa untung di pembukuan tetapi rugi secara ekonomi, seperti gerai stasiun pada 100 gelas sehari.',
        'Laba ekonomi nol disebut laba normal, yaitu pemilik mendapat tepat sebesar pilihan terbaik lainnya.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Survei Angkatan Kerja Nasional Agustus 2026 dari BPS mencatat 147,99 juta penduduk bekerja. Tidak semuanya menerima upah, karena banyak di antara mereka adalah pemilik usahanya sendiri. BPS mengelompokkan penduduk bekerja menurut status pekerjaan, dan tiga kelompok di antaranya adalah pemilik usaha.',
      ),
      table(
        ['Status pekerjaan', 'Juta orang', 'Persen penduduk bekerja'],
        [
          ['Berusaha sendiri', '31,89', '21,55'],
          [
            'Berusaha dibantu buruh tidak tetap, pekerja keluarga, atau pekerja tidak dibayar',
            '20,46',
            '13,82',
          ],
          ['Berusaha dibantu buruh tetap dan dibayar', '5,12', '3,46'],
          ['Pekerja keluarga atau pekerja tidak dibayar', '19,10', '12,91'],
          ['Buruh, karyawan, atau pegawai', '57,14', '38,61'],
        ],
        'Sebagian status pekerjaan penduduk bekerja Agustus 2026. Sumber BPS, Keadaan Ketenagakerjaan Indonesia Agustus 2026, Lampiran 2.',
      ),
      p(
        'Ketiga kelompok pemilik usaha berjumlah sekitar 57,47 juta orang, atau sekitar 38,83 persen penduduk bekerja. Penghasilan mereka bukan upah, melainkan apa yang tersisa dari usahanya, yaitu laba akuntansi. Di dalam angka itu bercampur tiga hal yang dibedakan sub-bab ini, yaitu imbalan untuk waktu pemilik sendiri, imbalan untuk modal yang ia tanamkan, dan laba ekonomi kalau ada.',
      ),
      p(
        'Kelompok keempat lebih mencolok. Ada 19,10 juta orang, 12,91 persen penduduk bekerja, yang berstatus pekerja keluarga atau pekerja tidak dibayar. Mereka membantu usaha keluarga, seperti menjaga warung atau menggarap sawah, tanpa menerima upah. Bagi usaha keluarga itu, jam kerja mereka adalah biaya implisit. Warung yang tampak untung di pembukuan bisa saja hanya sedang membayar tenaga beberapa anggota keluarga dengan cara yang tidak tercatat.',
      ),
      p(
        'Sebagai pembanding kasar nilai waktu seorang pekerja, BPS mencatat rata-rata upah buruh Agustus 2026 sebesar Rp3.415.988 sebulan. Pembanding ini memang kasar, karena biaya implisit setiap orang bergantung pada pilihan terbaik yang benar-benar terbuka baginya, yang berbeda menurut keterampilan, daerah, dan jam kerja. BPS sendiri tidak mengukur biaya implisit. Pembacaan di atas adalah cara memakai konsep sub-bab ini untuk memahami data, bukan angka yang dihitung BPS.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Laba sering dibaca hanya dari pembukuan, padahal pembukuan tidak mencatat semua pengorbanan.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Usaha yang untung di pembukuan pasti layak dilanjutkan"',
            'Angka laba terlihat jelas di buku',
            'Laba akuntansi belum memperhitungkan waktu dan modal pemilik. Pada 100 gelas sehari, gerai untung Rp5.700.000 di buku tetapi rugi Rp4.800.000 secara ekonomi',
          ],
          [
            '"Laba ekonomi nol berarti usaha gagal"',
            'Nol terdengar seperti tidak mendapat apa-apa',
            'Laba ekonomi nol berarti pemilik mendapat tepat sebesar pilihan terbaik lainnya. Laba akuntansinya masih positif, sebesar laba normal',
          ],
          [
            '"Biaya implisit hanyalah angka khayalan"',
            'Tidak ada uang yang keluar dan tidak ada kuitansi',
            'Biaya implisit adalah pendapatan nyata yang dilepas. Gaji Rp10.000.000 yang tidak diterima Bu Rina sama nyatanya dengan sewa yang dibayar',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung laba biasanya terjadi saat kedua daftar biaya tercampur.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengurangkan biaya implisit saat menghitung laba akuntansi',
            'Keduanya sama-sama disebut biaya',
            'Laba akuntansi hanya mengurangkan biaya eksplisit. Biaya implisit baru dikurangkan saat menghitung laba ekonomi',
          ],
          [
            'Tidak mencatat penyusutan',
            'Uangnya sudah keluar sekali saat membeli peralatan',
            'Peralatan Rp120.000.000 dipakai 60 bulan, jadi setiap bulan menanggung Rp2.000.000 dari harganya',
          ],
          [
            'Menjumlahkan semua pilihan yang dilepas sebagai biaya implisit',
            'Semua pilihan itu memang tidak diambil',
            'Biaya implisit hanya pilihan terbaik berikutnya, seperti biaya peluang di Pengantar sub-bab 1.2. Bu Rina tidak bisa sekaligus menjadi manajer area dan mengajar sepenuh waktu',
          ],
          [
            'Membandingkan laba sebulan dengan bunga setahun',
            'Bunga deposito biasanya disebut per tahun',
            'Bunga 5 persen setahun dari Rp120.000.000 adalah Rp500.000 sebulan, bukan Rp6.000.000',
          ],
        ],
      ),

      references(
        {
          label: '7.1 Explicit and Implicit Costs, and Accounting and Economic Profit',
          href: 'https://openstax.org/books/principles-economics-3e/pages/7-1-explicit-and-implicit-costs-and-accounting-and-economic-profit',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang biaya dan laba',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,75 persen : Rata-rata upah buruh sebesar 3,42 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169961/tingkat-pengangguran-terbuka--tpt--sebesar-4-75-persen---rata-rata-upah-buruh-sebesar-3-42-juta-rupiah.html',
          source: 'Badan Pusat Statistik',
          note: 'Berita Resmi Statistik 5 November 2026, Lampiran 2 tentang status pekerjaan dan Lampiran 5 tentang rata-rata upah buruh',
        },
      ),
    ],
  ),

  written(
    'produksi-jangka-pendek',
    'Produksi Jangka Pendek',
    14,
    'Hubungan antara input dan output saat sebagian input tidak bisa diubah. Input tetap dan input variabel, produk total, produk marginal, dan produk rata-rata, hukum hasil yang semakin berkurang, hubungan rata-rata dan marginal, serta data BPS tentang nilai tambah per pekerja di setiap lapangan usaha.',
    [
      p(
        'Senin pukul enam pagi, antrean di gerai stasiun sudah mengular sampai pintu peron. Hari itu hanya satu barista yang datang. Ia menerima pesanan, menggiling kopi, menarik espresso, mengukus susu, lalu menerima pembayaran, satu pelanggan demi satu pelanggan. Sampai gerai tutup, ia membuat 40 gelas.',
      ),
      p(
        'Selasa, Bu Rina menambah satu barista. Satu orang memegang mesin, satu orang menerima pesanan dan menuang susu. Hasilnya bukan 80 gelas, melainkan 100. Sepanjang minggu itu ia mencoba tiga, empat, lalu lima barista. Kios makin sesak, dan tambahan gelas dari setiap orang baru makin kecil. Barista kelima lebih banyak menunggu giliran memakai mesin daripada membuat kopi.',
      ),
      p(
        'Percobaan seminggu Bu Rina adalah gambaran kecil dari salah satu pola paling kokoh dalam ilmu ekonomi. Sub-bab ini menuliskannya dengan angka, dan sub-bab 2.3 mengubah angka itu menjadi rupiah.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Jumlah gelas gerai stasiun adalah ilustrasi, dan dipakai lagi di sub-bab 2.3 sampai 2.5. Nilai tambah dan jumlah penduduk bekerja di studi kasus berasal dari dua Berita Resmi Statistik BPS tanggal 5 November 2026.',
      ),

      terms(
        {
          term: 'fungsi produksi (production function)',
          meaning:
            'Hubungan antara jumlah input yang dipakai dan jumlah output yang dihasilkan. Contohnya satu mesin espresso dan tiga barista menghasilkan 150 gelas sehari di gerai stasiun.',
        },
        {
          term: 'input tetap dan input variabel (fixed and variable inputs)',
          meaning:
            'Input tetap tidak bisa diubah dalam periode yang dibahas, input variabel bisa. Contohnya mesin espresso dan luas kios adalah input tetap selama beberapa bulan, sedangkan jumlah barista bisa diubah setiap hari.',
        },
        {
          term: 'jangka pendek dan jangka panjang (short run and long run)',
          meaning:
            'Jangka pendek adalah periode ketika paling sedikit satu input tetap. Jangka panjang adalah periode yang cukup panjang untuk mengubah semua input. Contohnya menambah barista bisa dilakukan dalam jangka pendek, sedangkan pindah ke kios yang lebih besar dengan mesin kedua butuh jangka panjang.',
        },
        {
          term: 'produk total (total product)',
          meaning:
            'Seluruh output yang dihasilkan dengan sejumlah input variabel. Contohnya produk total tiga barista adalah 150 gelas sehari.',
        },
        {
          term: 'produk marginal (marginal product)',
          meaning:
            'Tambahan output dari satu tambahan input variabel, yaitu selisih produk total sebelum dan sesudahnya. Contohnya barista ketiga menaikkan produksi dari 100 ke 150 gelas, jadi produk marginalnya 50 gelas.',
        },
        {
          term: 'produk rata-rata (average product)',
          meaning:
            'Produk total dibagi jumlah input variabel. Contohnya 150 gelas dibagi tiga barista adalah 50 gelas per barista.',
        },
        {
          term: 'hukum hasil yang semakin berkurang (law of diminishing marginal returns)',
          meaning:
            'Pola bahwa kalau satu input terus ditambah sementara input lain tetap, suatu saat produk marginal input itu akan menurun. Contohnya produk marginal barista turun dari 60 ke 50, 30, lalu 20 gelas karena semuanya berbagi satu mesin.',
        },
      ),

      h2('1. Input tetap dan input variabel'),
      p(
        'Segelas kopi susu di gerai stasiun membutuhkan banyak input, yaitu barista, mesin espresso, ruang kios, biji kopi, susu, dan listrik. Tidak semuanya bisa diubah dengan kecepatan yang sama. Kalau antrean memanjang, Bu Rina bisa memanggil barista tambahan besok pagi. Tetapi ia tidak bisa membeli mesin kedua besok pagi, karena mesin harus dipesan dan dipasang, dan kiosnya pun tidak cukup luas untuk dua mesin.',
      ),
      p(
        'Input yang tidak bisa diubah dalam periode yang dibahas disebut input tetap, dan yang bisa diubah disebut input variabel. Periode ketika paling sedikit satu input tetap disebut jangka pendek. Periode yang cukup panjang untuk mengubah semua input, termasuk pindah kios dan membeli mesin baru, disebut jangka panjang.',
      ),
      p(
        'Jangka pendek bukan ukuran kalender. Pedagang kaki lima bisa pindah lokasi dan membeli gerobak baru dalam seminggu, jadi jangka panjangnya pendek. Pabrik semen butuh bertahun-tahun untuk membangun tanur baru, jadi jangka pendeknya bisa berlangsung bertahun-tahun. Yang menentukan adalah apakah ada input yang belum bisa diubah, bukan berapa hari yang berlalu.',
      ),

      h2('2. Produk total, marginal, dan rata-rata'),
      p(
        'Dengan satu mesin dan kios yang sama, catatan Bu Rina selama seminggu menghasilkan tabel berikut. Produk total adalah seluruh gelas sehari. Produk marginal adalah tambahan gelas karena satu barista tambahan. Produk rata-rata adalah gelas per barista.',
      ),
      table(
        ['Barista', 'Produk total', 'Produk marginal', 'Produk rata-rata'],
        [
          ['1', '40 gelas', '40 gelas', '40 gelas'],
          ['2', '100 gelas', '60 gelas', '50 gelas'],
          ['3', '150 gelas', '50 gelas', '50 gelas'],
          ['4', '180 gelas', '30 gelas', '45 gelas'],
          ['5', '200 gelas', '20 gelas', '40 gelas'],
        ],
        'Produksi gerai stasiun sehari dengan satu mesin espresso. Angkanya ilustrasi.',
      ),
      code(
        'text',
        `
        produk marginal barista ke-3 = 150 - 100 = 50 gelas
        produk rata-rata 3 barista   = 150 ÷ 3   = 50 gelas
        produk rata-rata 4 barista   = 180 ÷ 4   = 45 gelas
        `,
        { caption: 'Cara menghitung produk marginal dan produk rata-rata. Angkanya ilustrasi.' },
      ),
      p(
        'Produk marginal dihitung dari selisih dua baris yang berurutan, sama seperti utilitas marginal di sub-bab 1.1. Produk rata-rata dihitung dengan membagi, bukan mengurangi. Kedua angka sering kebetulan sama, seperti pada barista pertama dan ketiga, tetapi keduanya menjawab pertanyaan berbeda. Produk marginal bertanya apa yang terjadi kalau satu orang ditambah. Produk rata-rata bertanya berapa yang dihasilkan setiap orang kalau hasilnya dibagi rata.',
      ),
      image(
        '/images/ekonomi/produk-barista.png',
        'Diagram dengan jumlah barista 1 sampai 5 di sumbu datar dan gelas per hari di sumbu tegak. Batang biru adalah produk marginal 40, 60, 50, 30, dan 20 gelas. Garis oranye dengan titik adalah produk rata-rata 40, 50, 50, 45, dan 40 gelas, naik sampai barista ketiga lalu turun.',
        640,
        440,
        'Produk marginal naik sampai barista kedua lalu turun, dan produk rata-rata memuncak saat produk marginal memotongnya. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),

      h2('3. Barista kedua menambah paling banyak'),
      p(
        'Barista kedua menambah 60 gelas, lebih banyak daripada 40 gelas yang dibuat barista pertama seorang diri. Ini bukan karena barista kedua lebih cekatan. Barista pertama yang bekerja sendirian terus berpindah tugas, dari kasir ke mesin, dari mesin ke pemanas susu, lalu kembali ke kasir. Setiap perpindahan memakan waktu. Dengan dua orang, satu orang tetap di mesin dan satu orang di kasir, sehingga tidak ada waktu yang hilang untuk berpindah.',
      ),
      p(
        'Inilah spesialisasi dari Pengantar Bab 2, terjadi di dalam satu kios. Selama pembagian kerja masih bisa diperdalam, tambahan pekerja bisa menambah output lebih banyak daripada pekerja sebelumnya. Keadaan ini disebut hasil marginal yang meningkat, dan biasanya hanya terjadi pada beberapa tambahan pertama.',
      ),

      h2('4. Hukum hasil yang semakin berkurang'),
      p(
        'Mulai barista ketiga, polanya berbalik. Produk marginal turun dari 60 ke 50, lalu 30, lalu 20 gelas. Barista ketiga masih berguna, ia menyiapkan susu dan membersihkan alat. Barista keempat sering menunggu karena mesin sedang dipakai. Barista kelima lebih banyak mengantar pesanan dan merapikan meja, pekerjaan yang membantu tetapi tidak menambah banyak gelas.',
      ),
      p(
        'Penyebabnya adalah input tetap. Kelima barista berbagi satu mesin espresso dan satu ruang kios yang sama. Setiap orang tambahan mendapat bagian mesin dan ruang yang makin sempit. Barista kelima sama terampilnya dengan barista pertama, tetapi ia datang ketika mesin sudah hampir selalu sibuk.',
      ),
      p(
        'Pola ini disebut hukum hasil yang semakin berkurang. Kalau satu input terus ditambah sementara input lain tetap, suatu saat produk marginal input itu akan menurun. Polanya muncul hampir di semua tempat yang punya input tetap. Tambahan buruh tani di sawah yang luasnya tetap, tambahan karyawan di laundry yang mesin cucinya hanya tiga, atau tambahan kasir di minimarket yang mesin kasirnya hanya dua. Kalau penambahan diteruskan, produk marginal bahkan bisa mencapai nol atau negatif, ketika pekerja tambahan justru saling menghalangi.',
      ),
      p(
        'Satu hal sering terlewat. Produk marginal yang turun tidak berarti produk total turun. Saat barista kelima masuk, produksi tetap naik dari 180 ke 200 gelas. Yang turun adalah besarnya tambahan, bukan jumlahnya. Ini sejajar dengan utilitas di sub-bab 1.1, ketika utilitas total tetap naik walaupun utilitas marginalnya menurun.',
      ),

      h2('5. Hubungan produk marginal dan produk rata-rata'),
      p(
        'Perhatikan garis produk rata-rata di diagram. Ia naik dari 40 ke 50, bertahan di 50, lalu turun ke 45 dan 40. Arah geraknya selalu ditentukan oleh produk marginal. Kalau produk marginal barista baru lebih besar daripada produk rata-rata sebelumnya, rata-ratanya naik. Kalau lebih kecil, rata-ratanya turun. Kalau sama, rata-ratanya tidak berubah.',
      ),
      table(
        ['Barista baru', 'Produk marginal', 'Rata-rata sebelumnya', 'Rata-rata sesudahnya'],
        [
          ['Ke-2', '60 gelas', '40 gelas', '50 gelas, naik'],
          ['Ke-3', '50 gelas', '50 gelas', '50 gelas, tetap'],
          ['Ke-4', '30 gelas', '50 gelas', '45 gelas, turun'],
          ['Ke-5', '20 gelas', '45 gelas', '40 gelas, turun'],
        ],
        'Produk marginal menarik produk rata-rata. Angkanya ilustrasi.',
      ),
      p(
        'Cara paling mudah mengingatnya adalah nilai rata-rata ulangan. Kalau rata-ratamu 70 dan ulangan berikutnya 90, rata-ratanya naik. Kalau ulangan berikutnya 50, rata-ratanya turun. Analogi ini hanya menjelaskan hubungan angka rata-rata dengan angka tambahan, bukan alasan kenapa tambahannya mengecil. Alasan itu ada di bagian 4, yaitu input tetap.',
      ),
      p(
        'Dari aturan ini keluar satu kesimpulan penting. Produk rata-rata mencapai puncaknya tepat ketika produk marginal memotongnya. Di gerai stasiun, produk marginal barista ketiga 50 gelas, sama dengan rata-rata sebelumnya, sehingga rata-rata bertahan di puncaknya, 50 gelas, pada dua dan tiga barista. Sesudahnya produk marginal di bawah rata-rata, dan rata-rata mulai turun.',
      ),

      h2('6. Dari gelas ke rupiah'),
      p(
        'Setiap barista dibayar sama, Rp180.000 sehari. Tetapi setiap barista menambah jumlah gelas yang berbeda. Kalau upah itu dibagi dengan tambahan gelasnya, terlihat berapa biaya tenaga kerja untuk setiap gelas tambahan.',
      ),
      code(
        'text',
        `
        barista ke-2: Rp180.000 ÷ 60 gelas = Rp3.000 per gelas tambahan
        barista ke-3: Rp180.000 ÷ 50 gelas = Rp3.600 per gelas tambahan
        barista ke-5: Rp180.000 ÷ 20 gelas = Rp9.000 per gelas tambahan
        `,
        { caption: 'Biaya tenaga kerja untuk setiap gelas tambahan. Angkanya ilustrasi.' },
      ),
      p(
        'Begitu produk marginal turun, biaya tenaga kerja untuk setiap gelas tambahan naik. Dengan upah yang sama, gelas dari barista kelima tiga kali lebih mahal daripada gelas dari barista kedua. Inilah jembatan dari produksi ke biaya. Sub-bab 2.3 menambahkan bahan dan biaya tetap, lalu menunjukkan bahwa bentuk kurva biaya adalah cerminan dari bentuk kurva produk di sub-bab ini.',
      ),

      h2('Coba sendiri'),
      p(
        'Di cabang Bogor ada meja roti bakar dengan satu pemanggang. Dengan 1 sampai 5 pekerja, produk totalnya 12, 30, 42, 48, dan 50 porsi sehari. Hitung produk marginal dan produk rata-rata setiap pekerja. Mulai pekerja ke berapa hasil yang semakin berkurang terjadi, dan berapa produk rata-rata tertinggi?',
      ),
      code(
        'text',
        `
        produk marginal  = 12, 18, 12, 6, 2 porsi
        produk rata-rata = 12, 15, 14, 12, 10 porsi
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Produk marginal naik dari 12 ke 18 porsi pada pekerja kedua, lalu turun mulai pekerja ketiga, menjadi 12, 6, dan 2 porsi. Hasil yang semakin berkurang dimulai pada pekerja ketiga. Produk rata-rata tertinggi 15 porsi, dengan dua pekerja. Pekerja ketiga menambah 12 porsi, di bawah rata-rata 15, sehingga rata-ratanya turun menjadi 14 porsi.',
      ),

      h2('Rangkuman'),
      ul(
        'Jangka pendek adalah periode ketika paling sedikit satu input tetap, bukan ukuran kalender.',
        'Produk marginal adalah tambahan output dari satu tambahan input, produk rata-rata adalah output dibagi jumlah input.',
        'Spesialisasi bisa membuat produk marginal naik pada beberapa tambahan pertama.',
        'Hukum hasil yang semakin berkurang terjadi karena input variabel berbagi input tetap, bukan karena pekerja baru kurang terampil.',
        'Produk rata-rata naik saat produk marginal di atasnya, turun saat produk marginal di bawahnya, dan memuncak di titik potongnya.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Produk rata-rata tenaga kerja bisa dihitung untuk seluruh perekonomian dari dua rilis BPS yang terbit pada hari yang sama. Rilis pertumbuhan ekonomi mencatat nilai tambah setiap lapangan usaha pada triwulan III 2026. Rilis ketenagakerjaan mencatat jumlah penduduk bekerja di setiap lapangan usaha pada Agustus 2026, bulan yang termasuk dalam triwulan itu. Membagi yang pertama dengan yang kedua memberi nilai tambah per pekerja.',
      ),
      table(
        [
          'Lapangan usaha',
          'Nilai tambah triwulan III 2026',
          'Penduduk bekerja Agustus 2026',
          'Nilai tambah per pekerja',
        ],
        [
          ['Pertanian, kehutanan, dan perikanan', 'Rp907,6 triliun', '41,73 juta', 'Rp21,75 juta'],
          ['Pertambangan dan penggalian', 'Rp619,3 triliun', '1,75 juta', 'Rp353,89 juta'],
          ['Industri pengolahan', 'Rp1.295,5 triliun', '20,35 juta', 'Rp63,66 juta'],
          ['Penyediaan akomodasi dan makan minum', 'Rp185,4 triliun', '12,00 juta', 'Rp15,45 juta'],
          ['Seluruh perekonomian, PDB', 'Rp6.741,0 triliun', '147,99 juta', 'Rp45,55 juta'],
        ],
        'Nilai tambah atas dasar harga berlaku per pekerja dalam satu triwulan. Sumber BPS, Berita Resmi Statistik 5 November 2026, Tabel 1 rilis PDB dan Lampiran 2 rilis ketenagakerjaan, dihitung untuk materi ini.',
      ),
      p(
        'Angka pertanian paling sering dibicarakan. Lapangan usaha ini menyerap 28,20 persen penduduk bekerja, tetapi hanya menyumbang 13,46 persen PDB. Nilai tambah per pekerjanya Rp21,75 juta dalam satu triwulan, kurang dari separuh rata-rata seluruh perekonomian, Rp45,55 juta. Salah satu penjelasan yang sejalan dengan sub-bab ini adalah hasil yang semakin berkurang. Lahan pertanian tidak bertambah secepat jumlah orang yang menggarapnya, sehingga semakin banyak orang berbagi input tetap yang sama.',
      ),
      p(
        'Tetapi angka ini perlu dibaca hati-hati. Pertama, yang dihitung adalah produk rata-rata, bukan produk marginal, sehingga tidak langsung menunjukkan berapa tambahan hasil dari satu petani tambahan. Kedua, perbedaan antarlapangan usaha juga dipengaruhi modal, teknologi, dan harga. Pertambangan mencatat Rp353,89 juta per pekerja bukan karena penambang bekerja jauh lebih keras, tetapi karena alat beratnya mahal dan bahan tambangnya bernilai tinggi. Ketiga, BPS menghitung seseorang sebagai bekerja kalau ia bekerja paling sedikit satu jam dalam seminggu terakhir, sehingga banyak pekerja pertanian sebenarnya bekerja paruh waktu. Keempat, BPS mencatat bahwa Sakernas Agustus 2026 sudah memakai KBLI 2025, sehingga pengelompokan lapangan usahanya tidak persis sama dengan tabel PDB, dan perbandingannya kasar.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Hasil yang semakin berkurang sering dibaca sebagai cerita tentang orangnya, bukan tentang input tetapnya.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Pekerja yang datang belakangan kurang produktif karena kurang terampil"',
            'Produk marginal pekerja yang datang belakangan memang lebih kecil',
            'Penyebabnya input tetap yang dipakai bersama. Barista kelima sama terampilnya dengan yang pertama, tetapi mesinnya sudah hampir selalu sibuk',
          ],
          [
            '"Produk marginal turun berarti produksi total turun"',
            'Kata turun dipakai untuk keduanya',
            'Produk total tetap naik selama produk marginal positif. Barista kelima masih menaikkan produksi dari 180 ke 200 gelas',
          ],
          [
            '"Petani kurang produktif karena kurang bekerja keras"',
            'Nilai tambah per pekerja pertanian kurang dari separuh rata-rata',
            'Angka per pekerja dipengaruhi lahan, modal, teknologi, harga, dan jam kerja. Pertambangan tinggi karena modal dan bahan tambangnya, bukan karena usaha penambangnya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung produk biasanya terjadi saat selisih dan pembagian tertukar.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membagi produk total dengan jumlah barista untuk mendapat produk marginal',
            'Pembagian terasa seperti cara mencari bagian setiap orang',
            'Pembagian memberi produk rata-rata. Produk marginal barista keempat adalah 180 dikurangi 150, yaitu 30 gelas, bukan 180 dibagi 4',
          ],
          [
            'Menganggap jangka pendek berarti waktu yang singkat',
            'Namanya terdengar seperti ukuran kalender',
            'Jangka pendek ditentukan oleh input yang belum bisa diubah. Pabrik semen bisa berada di jangka pendek selama bertahun-tahun',
          ],
          [
            'Mengira hasil yang semakin berkurang dimulai dari pekerja pertama',
            'Setiap tambahan terasa makin sulit',
            'Di gerai stasiun, barista kedua justru menambah paling banyak, 60 gelas. Hasil yang semakin berkurang baru mulai pada barista ketiga',
          ],
        ],
      ),

      references(
        {
          label: '7.2 Production in the Short Run',
          href: 'https://openstax.org/books/principles-economics-3e/pages/7-2-production-in-the-short-run',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang produksi jangka pendek',
        },
        {
          label: 'Ekonomi Indonesia Triwulan III-2026 Tumbuh 5,47 Persen (Y-on-Y)',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169700/ekonomi-indonesia-triwulan-iii-2026-tumbuh-5-47-persen--y-on-y-.html',
          source: 'Badan Pusat Statistik',
          note: 'Berita Resmi Statistik 5 November 2026, Tabel 1 PDB atas dasar harga berlaku dan Tabel 3 distribusi PDB menurut lapangan usaha',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,75 persen : Rata-rata upah buruh sebesar 3,42 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169961/tingkat-pengangguran-terbuka--tpt--sebesar-4-75-persen---rata-rata-upah-buruh-sebesar-3-42-juta-rupiah.html',
          source: 'Badan Pusat Statistik',
          note: 'Berita Resmi Statistik 5 November 2026, definisi bekerja dan Lampiran 2 tentang penduduk bekerja menurut lapangan usaha',
        },
      ),
    ],
  ),

  written(
    'biaya-jangka-pendek',
    'Biaya Jangka Pendek',
    13,
    'Biaya tetap dan biaya variabel, biaya total, biaya rata-rata, dan biaya marginal, kenapa kurva biaya rata-rata berbentuk huruf U, kenapa biaya marginal memotongnya di titik terendah, dan cara aturan tarif air minum menghitung biaya per meter kubik.',
    [
      p(
        'Bu Rina ingin membuat promosi untuk penumpang kereta pertama, kopi susu Rp15.000 sebelum pukul tujuh pagi. Sebelum memasang spanduk, ia bertanya kepada Dimas, "Sebenarnya berapa biaya segelas kopi susu kita?" Dimas berpikir sebentar, lalu menjawab, "Tergantung berapa gelas yang kita buat hari itu, Bu."',
      ),
      p(
        'Bu Rina mengira Dimas sedang menghindar. Ternyata jawabannya tepat. Sewa kios dibayar sama besar berapa pun gelas yang terjual, sehingga bagiannya untuk setiap gelas mengecil kalau penjualan ramai. Sebaliknya, setiap barista tambahan menambah gelas yang makin sedikit, seperti di sub-bab 2.2. Biaya segelas kopi bukan satu angka, melainkan sederet angka yang berubah dengan jumlah produksi. Sub-bab ini menghitung deret itu.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Biaya gerai stasiun adalah ilustrasi yang melanjutkan sub-bab 2.1 dan 2.2. Supaya mudah diikuti, sub-bab ini memakai biaya eksplisit saja. Aturan tarif air minum di studi kasus berasal dari Permendagri Nomor 71 Tahun 2016 dan perubahannya, Permendagri Nomor 21 Tahun 2020.',
      ),

      terms(
        {
          term: 'biaya tetap (fixed cost)',
          meaning:
            'Biaya yang tidak berubah saat jumlah produksi berubah dalam jangka pendek, dan tetap dibayar walaupun produksinya nol. Contohnya sewa, tagihan bulanan, dan penyusutan gerai stasiun, Rp450.000 sehari.',
        },
        {
          term: 'biaya variabel (variable cost)',
          meaning:
            'Biaya yang naik turun bersama jumlah produksi. Contohnya upah barista Rp180.000 per orang sehari dan bahan Rp8.000 per gelas.',
        },
        {
          term: 'biaya total (total cost)',
          meaning:
            'Biaya tetap ditambah biaya variabel. Contohnya pada 150 gelas sehari, Rp450.000 ditambah Rp1.740.000, yaitu Rp2.190.000.',
        },
        {
          term: 'biaya tetap rata-rata (average fixed cost, AFC)',
          meaning:
            'Biaya tetap dibagi jumlah produksi. Contohnya Rp450.000 dibagi 150 gelas, yaitu Rp3.000 per gelas.',
        },
        {
          term: 'biaya variabel rata-rata (average variable cost, AVC)',
          meaning:
            'Biaya variabel dibagi jumlah produksi. Contohnya Rp1.740.000 dibagi 150 gelas, yaitu Rp11.600 per gelas.',
        },
        {
          term: 'biaya total rata-rata (average total cost, ATC)',
          meaning:
            'Biaya total dibagi jumlah produksi, sama dengan biaya tetap rata-rata ditambah biaya variabel rata-rata. Sehari-hari disebut biaya per unit. Contohnya Rp2.190.000 dibagi 150 gelas, yaitu Rp14.600 per gelas.',
        },
        {
          term: 'biaya marginal (marginal cost, MC)',
          meaning:
            'Tambahan biaya total untuk menghasilkan satu unit tambahan. Contohnya barista ketiga menambah biaya Rp580.000 dan menambah 50 gelas, jadi biaya marginalnya Rp11.600 per gelas.',
        },
      ),

      h2('1. Biaya tetap dan biaya variabel'),
      p(
        'Sub-bab 2.1 memilah biaya menurut siapa yang dibayar. Sub-bab ini memilahnya menurut cara biaya itu berubah. Sebagian biaya gerai stasiun tidak berubah berapa pun gelas yang dibuat hari itu. Sewa kios Rp9.000.000, tagihan listrik dasar, air, internet, dan aplikasi kasir Rp2.500.000, serta penyusutan Rp2.000.000 dibayar sama besar setiap bulan. Jumlahnya Rp13.500.000 sebulan, atau Rp450.000 sehari untuk 30 hari. Inilah biaya tetap.',
      ),
      p(
        'Biaya lain ikut bergerak bersama produksi. Setiap gelas butuh bahan Rp8.000, dan setiap barista yang dipanggil hari itu dibayar Rp180.000. Upah barista termasuk biaya variabel karena Bu Rina bisa memutuskan berapa barista yang dipanggil setiap hari. Biaya tetap ada karena ada input tetap. Begitu kontrak sewa habis dan Bu Rina bebas pindah kios, sewa pun menjadi biaya yang bisa dipilih, dan itulah jangka panjang di sub-bab 2.4.',
      ),
      p(
        'Biaya implisit dari sub-bab 2.1, yaitu gaji manajer area dan bunga deposito yang dilepas Bu Rina, juga tidak berubah dengan jumlah gelas. Kalau dimasukkan, biaya implisit Rp10.500.000 sebulan atau Rp350.000 sehari menambah biaya tetap. Ia menaikkan biaya tetap rata-rata dan biaya total rata-rata, tetapi tidak mengubah biaya variabel dan biaya marginal sedikit pun.',
      ),

      h2('2. Tabel biaya sehari'),
      p(
        'Dengan jadwal produksi dari sub-bab 2.2, biaya gerai stasiun sehari bisa disusun untuk setiap jumlah barista.',
      ),
      table(
        ['Barista', 'Gelas', 'Biaya tetap', 'Biaya variabel', 'Biaya total'],
        [
          ['1', '40', 'Rp450.000', 'Rp500.000', 'Rp950.000'],
          ['2', '100', 'Rp450.000', 'Rp1.160.000', 'Rp1.610.000'],
          ['3', '150', 'Rp450.000', 'Rp1.740.000', 'Rp2.190.000'],
          ['4', '180', 'Rp450.000', 'Rp2.160.000', 'Rp2.610.000'],
          ['5', '200', 'Rp450.000', 'Rp2.500.000', 'Rp2.950.000'],
        ],
        'Biaya gerai stasiun dalam sehari. Angkanya ilustrasi.',
      ),
      code(
        'text',
        `
        biaya variabel 3 barista = 3 × Rp180.000 + 150 gelas × Rp8.000
                                 = Rp540.000 + Rp1.200.000 = Rp1.740.000
        biaya total              = Rp450.000 + Rp1.740.000 = Rp2.190.000
        `,
        { caption: 'Cara menyusun satu baris tabel biaya. Angkanya ilustrasi.' },
      ),
      p(
        'Kolom biaya tetap sama di setiap baris, karena itulah artinya tetap. Kolom biaya variabel naik di setiap baris, dan biaya total adalah jumlah keduanya. Pada 200 gelas sehari biaya totalnya Rp2.950.000, dan kalau dikalikan 30 hari hasilnya Rp88.500.000, sama dengan jumlah biaya eksplisit di sub-bab 2.1.',
      ),

      h2('3. Biaya per gelas'),
      p(
        'Membagi setiap kolom dengan jumlah gelas memberi biaya per gelas. Biaya tetap rata-rata menunjukkan bagian biaya tetap yang ditanggung setiap gelas. Biaya variabel rata-rata menunjukkan biaya bahan dan upah per gelas. Biaya total rata-rata menjumlahkan keduanya.',
      ),
      table(
        ['Gelas', 'Biaya tetap rata-rata', 'Biaya variabel rata-rata', 'Biaya total rata-rata'],
        [
          ['40', 'Rp11.250', 'Rp12.500', 'Rp23.750'],
          ['100', 'Rp4.500', 'Rp11.600', 'Rp16.100'],
          ['150', 'Rp3.000', 'Rp11.600', 'Rp14.600'],
          ['180', 'Rp2.500', 'Rp12.000', 'Rp14.500'],
          ['200', 'Rp2.250', 'Rp12.500', 'Rp14.750'],
        ],
        'Biaya per gelas gerai stasiun. Angkanya ilustrasi.',
      ),
      p(
        'Sekarang jawaban Dimas terlihat jelas. Biaya segelas kopi susu Rp23.750 kalau hanya 40 gelas terjual, tetapi Rp14.500 kalau 180 gelas terjual. Promosi Rp15.000 yang direncanakan Bu Rina di atas biaya per gelas pada penjualan ramai, tetapi di bawahnya pada hari yang sepi.',
      ),

      h2('4. Biaya marginal'),
      p(
        'Biaya rata-rata menjawab berapa biaya setiap gelas kalau semua dibagi rata. Biaya marginal menjawab pertanyaan yang lebih berguna untuk keputusan, yaitu berapa tambahan biaya untuk gelas-gelas tambahan. Karena gerai menambah produksi dengan menambah satu barista, tambahan biayanya dihitung per barista, lalu dibagi dengan tambahan gelasnya.',
      ),
      table(
        ['Barista ke-', 'Tambahan gelas', 'Tambahan biaya', 'Biaya marginal per gelas'],
        [
          ['1', '40', 'Rp500.000', 'Rp12.500'],
          ['2', '60', 'Rp660.000', 'Rp11.000'],
          ['3', '50', 'Rp580.000', 'Rp11.600'],
          ['4', '30', 'Rp420.000', 'Rp14.000'],
          ['5', '20', 'Rp340.000', 'Rp17.000'],
        ],
        'Biaya marginal gerai stasiun. Angkanya ilustrasi.',
      ),
      code(
        'text',
        `
        biaya marginal = tambahan biaya ÷ tambahan gelas
        barista ke-4   = (Rp180.000 + 30 × Rp8.000) ÷ 30 = Rp420.000 ÷ 30 = Rp14.000
                       = Rp180.000 ÷ 30 + Rp8.000 = Rp6.000 + Rp8.000
        `,
        {
          caption:
            'Dua cara menghitung biaya marginal yang memberi hasil sama. Angkanya ilustrasi.',
        },
      ),
      p(
        'Baris kedua rumus itu memperlihatkan asal bentuk biaya marginal. Bagian bahan selalu Rp8.000 per gelas. Bagian upah adalah Rp180.000 dibagi produk marginal barista itu. Ketika produk marginal naik ke 60 gelas, biaya marginal turun ke titik terendahnya, Rp11.000. Ketika produk marginal turun ke 30 lalu 20 gelas, biaya marginal naik ke Rp14.000 lalu Rp17.000. Kurva biaya marginal adalah cerminan terbalik dari kurva produk marginal.',
      ),
      p(
        'Sewa tidak muncul sama sekali dalam biaya marginal. Sewa tidak berubah ketika barista keempat datang, jadi sewa bukan bagian dari tambahan biaya. Ini menyambung pelajaran Pengantar sub-bab 1.3, ketika sewa ruko tidak ikut menentukan apakah jam buka tambahan layak.',
      ),
      image(
        '/images/ekonomi/biaya-kios.png',
        'Diagram dengan jumlah gelas per hari di sumbu datar dan biaya per gelas dalam ribu rupiah di sumbu tegak. Garis putus abu-abu AFC turun terus dari 11,25 ke 2,25. Garis hijau AVC turun ke 11,6 lalu naik ke 12,5. Garis biru ATC turun dari 23,75 ke titik terendah 14,5 pada 180 gelas lalu naik. Garis oranye MC turun ke 11 lalu naik tajam ke 17, memotong AVC dan ATC di titik terendahnya.',
        640,
        440,
        'Empat kurva biaya gerai stasiun. Biaya marginal digambar di tengah setiap langkah tambahan barista, karena ia milik langkah itu, bukan milik satu titik produksi. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),

      h2('5. Kenapa kurvanya berbentuk huruf U'),
      p(
        'Biaya tetap rata-rata selalu turun, dari Rp11.250 ke Rp2.250, karena biaya tetap yang sama dibagi ke lebih banyak gelas. Orang usaha menyebutnya menyebar biaya tetap. Biaya variabel rata-rata turun dulu lalu naik, mengikuti kebalikan produk rata-rata di sub-bab 2.2. Ketika setiap barista rata-rata membuat lebih banyak gelas, upah per gelasnya turun, dan ketika rata-ratanya turun, upah per gelasnya naik.',
      ),
      p(
        'Biaya total rata-rata adalah jumlah keduanya. Pada produksi kecil, biaya tetap rata-rata yang turun tajam lebih kuat, sehingga biaya total rata-rata turun. Pada produksi besar, biaya tetap rata-rata hanya turun sedikit, sementara biaya variabel rata-rata naik, sehingga biaya total rata-rata ikut naik. Hasilnya bentuk huruf U, dengan titik terendah Rp14.500 pada 180 gelas.',
      ),

      h2('6. Biaya marginal memotong di titik terendah'),
      p(
        'Hubungan biaya marginal dan biaya rata-rata sama dengan hubungan produk marginal dan produk rata-rata di sub-bab 2.2. Kalau gelas tambahan lebih murah daripada rata-rata, rata-ratanya turun. Kalau lebih mahal, rata-ratanya naik. Biaya marginal barista keempat Rp14.000, di bawah biaya total rata-rata Rp14.600 pada 150 gelas, sehingga rata-ratanya turun menjadi Rp14.500. Biaya marginal barista kelima Rp17.000, di atas Rp14.500, sehingga rata-ratanya naik menjadi Rp14.750.',
      ),
      p(
        'Jadi kurva biaya marginal selalu memotong kurva biaya total rata-rata tepat di titik terendahnya. Hal yang sama berlaku untuk biaya variabel rata-rata. Biaya variabel rata-rata pada 100 dan 150 gelas sama, Rp11.600, karena biaya marginal di antara keduanya juga Rp11.600. Itulah titik terendahnya. Titik-titik ini akan sangat penting di Bab 3, ketika titik terendah biaya total rata-rata dan biaya variabel rata-rata menjadi batas keputusan untuk tetap berjualan atau berhenti.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan upah barista naik dari Rp180.000 menjadi Rp198.000 sehari, sementara bahan dan biaya tetap tidak berubah. Hitung biaya marginal barista keempat dan biaya total rata-rata pada 180 gelas. Biaya per gelas mana yang tidak berubah?',
      ),
      code(
        'text',
        `
        biaya marginal barista ke-4 = Rp198.000 ÷ 30 + Rp8.000 = Rp6.600 + Rp8.000 = Rp14.600
        biaya variabel rata-rata    = 4 × Rp198.000 ÷ 180 + Rp8.000 = Rp4.400 + Rp8.000 = Rp12.400
        biaya total rata-rata       = Rp2.500 + Rp12.400 = Rp14.900
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Biaya marginal barista keempat naik dari Rp14.000 menjadi Rp14.600, dan biaya total rata-rata pada 180 gelas naik dari Rp14.500 menjadi Rp14.900. Biaya tetap rata-rata tidak berubah, tetap Rp2.500 pada 180 gelas, karena kenaikan upah tidak menyentuh sewa, tagihan bulanan, dan penyusutan.',
      ),

      h2('Rangkuman'),
      ul(
        'Biaya tetap tidak berubah dengan jumlah produksi dalam jangka pendek, biaya variabel bergerak bersamanya.',
        'Biaya tetap rata-rata selalu turun, biaya variabel rata-rata dan biaya total rata-rata berbentuk huruf U.',
        'Biaya marginal adalah tambahan biaya untuk unit tambahan, dan bentuknya cerminan terbalik produk marginal.',
        'Sewa dan biaya tetap lain tidak masuk biaya marginal.',
        'Biaya marginal memotong biaya variabel rata-rata dan biaya total rata-rata tepat di titik terendahnya.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Perusahaan air minum daerah menghitung biaya rata-rata secara resmi setiap tahun. Permendagri Nomor 71 Tahun 2016 tentang perhitungan dan penetapan tarif air minum mengatur bahwa biaya dasar untuk memproduksi setiap meter kubik air minum dihitung atas dasar biaya usaha dibagi dengan volume air terproduksi dikurangi volume kehilangan air dalam periode satu tahun. Dalam bahasa sub-bab ini, biaya dasar adalah biaya total rata-rata per meter kubik air yang sampai ke pelanggan.',
      ),
      p(
        'Biaya usaha itu terdiri atas biaya operasi dan pemeliharaan, biaya depresiasi atau amortisasi, biaya bunga pinjaman, dan biaya lain. Peraturan itu tidak memilah biayanya menjadi tetap dan variabel, tetapi pembaca sub-bab ini bisa melakukannya sendiri. Depresiasi jaringan pipa dan bunga pinjaman tidak berubah walaupun air yang dialirkan bulan ini lebih sedikit, sehingga bersifat tetap. Sebagian biaya operasi, misalnya listrik pompa dan bahan kimia penjernih, naik turun bersama volume air.',
      ),
      p(
        'Penyebutnya juga menarik. Yang dibagi bukan seluruh air yang diproduksi, melainkan air terproduksi dikurangi air yang hilang, misalnya karena pipa bocor. Ilustrasi berikut memakai angka rekaan untuk memperlihatkan akibatnya. Sebuah perusahaan air minum dengan biaya usaha Rp90 miliar setahun memproduksi 50 juta meter kubik. Kalau 40 persen air hilang, biaya dasarnya Rp90 miliar dibagi 30 juta meter kubik, yaitu Rp3.000. Kalau kehilangan air bisa ditekan menjadi 25 persen, biaya dasarnya Rp90 miliar dibagi 37,5 juta meter kubik, yaitu Rp2.400, tanpa memangkas satu rupiah pun biaya usaha.',
      ),
      p(
        'Peraturan ini juga pernah berubah dengan cara yang terkait sub-bab 2.1. Versi 2016 memasukkan keuntungan yang wajar, paling sedikit 10 persen rasio laba terhadap aktiva, sebagai salah satu komponen biaya usaha, mirip cara ekonom memasukkan laba normal ke dalam biaya. Permendagri Nomor 21 Tahun 2020 menghapus komponen itu, mengubah dasar volume kehilangan air menjadi rata-rata hasil audit kinerja, dan menetapkan bahwa pemulihan biaya secara penuh tercapai bila tarif rata-rata sama dengan biaya dasar.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Biaya per unit sering dianggap satu angka yang tetap, padahal ia berubah dengan jumlah produksi.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Biaya per gelas itu pasti, tinggal dihitung sekali"',
            'Biaya per gelas memang hasil satu pembagian',
            'Hasil pembagian itu berubah dengan jumlah gelas, dari Rp23.750 pada 40 gelas ke Rp14.500 pada 180 gelas',
          ],
          [
            '"Biaya gelas tambahan sama dengan biaya rata-rata"',
            'Keduanya sama-sama biaya per gelas',
            'Pada 180 gelas biaya rata-ratanya Rp14.500, tetapi gelas tambahan dari barista kelima berbiaya Rp17.000 per gelas',
          ],
          [
            '"Semakin banyak produksi, semakin murah biaya per gelas"',
            'Biaya tetap memang tersebar ke lebih banyak gelas',
            'Setelah 180 gelas, biaya variabel rata-rata naik lebih cepat daripada turunnya biaya tetap rata-rata, sehingga biaya total rata-rata naik',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung biaya biasanya terjadi saat biaya tetap ikut ke tempat yang salah.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memasukkan sewa ke biaya marginal',
            'Sewa memang biaya menjalankan kios',
            'Sewa tidak berubah saat barista bertambah, jadi tidak termasuk tambahan biaya',
          ],
          [
            'Menyebut tambahan biaya per barista sebagai biaya marginal',
            'Tabel disusun per barista',
            'Tambahan biaya Rp420.000 untuk barista keempat dibagi 30 gelas tambahannya, menjadi Rp14.000 per gelas',
          ],
          [
            'Menjumlahkan biaya marginal ke biaya rata-rata',
            'Keempat kurva ada di diagram yang sama',
            'Biaya total rata-rata adalah biaya tetap rata-rata ditambah biaya variabel rata-rata. Biaya marginal adalah ukuran lain yang tidak dijumlahkan',
          ],
          [
            'Lupa bahan saat menghitung biaya marginal',
            'Upah barista lebih mencolok',
            'Setiap gelas tambahan juga butuh bahan Rp8.000, sehingga biaya marginal barista keempat Rp14.000, bukan Rp6.000',
          ],
        ],
      ),

      references(
        {
          label: '7.3 Costs in the Short Run',
          href: 'https://openstax.org/books/principles-economics-3e/pages/7-3-costs-in-the-short-run',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang biaya jangka pendek',
        },
        {
          label: 'Peraturan Menteri Dalam Negeri Republik Indonesia Nomor 71 Tahun 2016',
          href: 'https://peraturan.go.id/files/bn1400-2016.pdf',
          source: 'peraturan.go.id',
          note: 'Pasal 13 sampai Pasal 17 tentang biaya dasar, biaya usaha, dan volume kehilangan air',
        },
        {
          label: 'Peraturan Menteri Dalam Negeri Republik Indonesia Nomor 21 Tahun 2020',
          href: 'https://peraturan.go.id/files/bn406-2020.pdf',
          source: 'peraturan.go.id',
          note: 'Perubahan Pasal 5, Pasal 14, Pasal 15, dan Pasal 17 tentang pemulihan biaya, keuntungan yang wajar, dan kehilangan air',
        },
      ),
    ],
  ),

  written(
    'biaya-jangka-panjang',
    'Biaya Jangka Panjang dan Skala Ekonomi',
    13,
    'Biaya saat semua input bisa diubah. Kurva biaya rata-rata jangka panjang sebagai batas bawah kurva jangka pendek, skala ekonomi, skala hasil tetap, dan disekonomi skala, skala efisien minimum, serta teori Paul Krugman tentang skala ekonomi, perdagangan, dan kota dari penjelasan Nobel 2008.',
    [
      p(
        'Enam bulan setelah gerai stasiun buka, antrean pagi tidak pernah pendek. Gerai sudah memakai lima barista, dan sub-bab 2.3 menunjukkan bahwa menambah orang di depan satu mesin hanya menambah sedikit gelas dengan biaya yang makin mahal. Kontrak sewa kios hampir habis. Untuk pertama kalinya Bu Rina bisa memilih semuanya dari awal, termasuk ukuran tempat dan jumlah mesin.',
      ),
      p(
        'Pengelola stasiun menawarkan tiga pilihan. Kios yang sekarang dengan satu mesin. Ruang kedai yang lebih luas untuk dua mesin. Atau ruang besar di dekat pintu utama untuk empat mesin, yang butuh seorang manajer sendiri. Pertanyaan Bu Rina berubah. Bukan lagi berapa barista yang dipanggil besok, tetapi ukuran usaha mana yang membuat biaya per gelasnya paling rendah.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Ketiga ukuran gerai dan biayanya adalah ilustrasi yang memakai jadwal produksi sub-bab 2.2. Penjelasan teori Krugman berasal dari penjelasan populer Nobel Ekonomi 2008, dan angka sumbangan Pulau Jawa berasal dari rilis PDB BPS triwulan III 2026.',
      ),

      terms(
        {
          term: 'biaya rata-rata jangka panjang (long-run average cost)',
          meaning:
            'Biaya per unit terendah untuk setiap jumlah produksi ketika ukuran usaha boleh dipilih bebas. Contohnya untuk 360 gelas sehari, ukuran termurah dari ketiga pilihan adalah kedai dua mesin, Rp13.100 per gelas.',
        },
        {
          term: 'skala ekonomi (economies of scale)',
          meaning:
            'Keadaan ketika biaya rata-rata jangka panjang turun saat ukuran usaha membesar. Contohnya biaya per gelas terendah turun dari Rp14.500 di kios satu mesin ke Rp13.100 di kedai dua mesin.',
        },
        {
          term: 'skala hasil tetap (constant returns to scale)',
          meaning:
            'Keadaan ketika biaya rata-rata jangka panjang tidak berubah saat ukuran usaha membesar. Contohnya kedai empat mesin dengan biaya tetap Rp378.000 per mesin juga mencapai Rp13.100 per gelas, sama dengan kedai dua mesin.',
        },
        {
          term: 'disekonomi skala (diseconomies of scale)',
          meaning:
            'Keadaan ketika biaya rata-rata jangka panjang naik saat ukuran usaha membesar, biasanya karena koordinasi makin sulit. Contohnya kedai empat mesin yang butuh manajer berbiaya terendah Rp14.000 per gelas, lebih mahal daripada kedai dua mesin.',
        },
        {
          term: 'skala efisien minimum (minimum efficient scale)',
          meaning:
            'Jumlah produksi terkecil saat biaya rata-rata jangka panjang mencapai titik terendahnya. Contohnya sekitar 360 gelas sehari dalam ilustrasi tiga ukuran gerai ini.',
        },
      ),

      h2('1. Saat semua input bisa diubah'),
      p(
        'Di jangka pendek, mesin dan kios adalah input tetap, dan sub-bab 2.2 menunjukkan akibatnya, yaitu hasil yang semakin berkurang. Di jangka panjang tidak ada lagi input tetap. Bu Rina bisa memilih ukuran kios, jumlah mesin, dan jumlah barista sekaligus. Karena itu jangka panjang sering disebut horizon perencanaan, yaitu masa ketika pemilik usaha masih bebas menentukan bentuk usahanya.',
      ),
      p(
        'Setiap ukuran usaha punya kurva biaya jangka pendeknya sendiri, seperti kurva huruf U di sub-bab 2.3. Kios satu mesin punya satu kurva, kedai dua mesin punya kurva lain. Begitu ukuran dipilih dan kontrak ditandatangani, Bu Rina kembali ke jangka pendek dan bergerak di sepanjang kurva ukuran itu. Pertanyaan jangka panjang adalah kurva mana yang sebaiknya dipilih.',
      ),

      h2('2. Tiga ukuran gerai'),
      p(
        'Untuk membandingkan ketiganya, anggap setiap mesin dijalankan oleh timnya sendiri dengan jadwal produksi yang sama seperti kios sekarang. Kedai dua mesin dengan empat barista per mesin, atau delapan barista, membuat 360 gelas. Yang berbeda antarukuran adalah biaya tetap dan harga bahan.',
      ),
      table(
        [
          'Ukuran',
          'Biaya tetap sehari',
          'Biaya tetap per mesin',
          'Bahan per gelas',
          'Biaya per gelas terendah',
        ],
        [
          ['Kios satu mesin', 'Rp450.000', 'Rp450.000', 'Rp8.000', 'Rp14.500 pada 180 gelas'],
          ['Kedai dua mesin', 'Rp756.000', 'Rp378.000', 'Rp7.000', 'Rp13.100 pada 360 gelas'],
          ['Kedai empat mesin', 'Rp2.160.000', 'Rp540.000', 'Rp7.000', 'Rp14.000 pada 720 gelas'],
        ],
        'Tiga ukuran gerai stasiun. Angkanya ilustrasi.',
      ),
      code(
        'text',
        `
        kedai dua mesin pada 360 gelas, delapan barista
        biaya total rata-rata = Rp756.000 ÷ 360 + 8 × Rp180.000 ÷ 360 + Rp7.000
                              = Rp2.100 + Rp4.000 + Rp7.000 = Rp13.100
        `,
        { caption: 'Biaya per gelas kedai dua mesin pada titik terendahnya. Angkanya ilustrasi.' },
      ),
      p(
        'Kedai dua mesin bisa membuat setiap gelas Rp1.400 lebih murah daripada kios satu mesin di titik terendah masing-masing. Kedai empat mesin lebih besar lagi, tetapi biaya per gelas terendahnya justru naik ke Rp14.000. Dua bagian berikut menjelaskan kenapa biaya turun lalu naik lagi.',
      ),

      h2('3. Kurva jangka panjang sebagai batas bawah'),
      image(
        '/images/ekonomi/biaya-jangka-panjang.png',
        'Diagram dengan jumlah gelas per hari di sumbu datar dan biaya total rata-rata dalam ribu rupiah per gelas di sumbu tegak. Kurva biru kios satu mesin dari 40 sampai 200 gelas dengan titik terendah 14,5 pada 180 gelas. Kurva oranye kedai dua mesin dari 80 sampai 400 gelas dengan titik terendah 13,1 pada 360 gelas. Kurva hijau kedai empat mesin dari 160 sampai 800 gelas dengan titik terendah 14 pada 720 gelas. Pita abu-abu lebar mengikuti bagian terbawah ketiga kurva dan melompat naik di 400 gelas.',
        640,
        440,
        'Kurva biaya rata-rata jangka panjang adalah batas bawah dari kurva jangka pendek setiap ukuran. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),
      p(
        'Untuk setiap jumlah gelas yang ingin dijual, Bu Rina memilih ukuran yang biaya per gelasnya paling rendah pada jumlah itu. Kalau penjualannya kecil, kios satu mesin lebih murah. Kedai dua mesin dengan dua barista hanya membuat 80 gelas dengan biaya Rp20.950 per gelas, karena biaya tetapnya yang besar ditanggung sedikit gelas. Kalau penjualannya 200 gelas, kedai dua mesin sudah lebih murah, Rp14.380 per gelas, dibandingkan Rp14.750 di kios satu mesin yang sudah sesak.',
      ),
      p(
        'Kalau semua pilihan terbaik itu digabung, hasilnya adalah pita abu-abu di diagram, yaitu kurva biaya rata-rata jangka panjang. Kurva ini bukan kurva ukuran tertentu. Ia adalah batas bawah dari semua kurva jangka pendek, sehingga sering disebut kurva amplop. Lompatan di 400 gelas muncul karena ilustrasi ini hanya punya tiga ukuran. Di atas 400 gelas, kedai dua mesin sudah tidak sanggup, dan pilihan yang tersisa hanya kedai empat mesin. Semakin banyak ukuran yang tersedia, semakin halus pita itu.',
      ),

      h2('4. Dari mana skala ekonomi datang'),
      p(
        'Turunnya biaya dari kios satu mesin ke kedai dua mesin disebut skala ekonomi. Dalam ilustrasi ini ada dua sumbernya. Yang pertama biaya tetap yang dibagi. Dua mesin di satu kedai cukup memakai satu kontrak sewa, satu sambungan listrik, satu langganan internet, dan satu aplikasi kasir, sehingga biaya tetap per mesin turun dari Rp450.000 ke Rp378.000. Yang kedua pembelian dalam jumlah besar. Kedai yang memakai susu dan biji kopi dua kali lebih banyak mendapat harga grosir, sehingga bahan per gelas turun dari Rp8.000 ke Rp7.000.',
      ),
      p(
        'Di dunia nyata ada sumber lain. Usaha yang besar bisa membagi pekerjaan lebih rinci, seperti spesialisasi barista di sub-bab 2.2, tetapi di tingkat seluruh usaha. Mesin berkapasitas besar sering lebih murah per unit hasilnya daripada mesin kecil. Biaya merancang menu, membuat aplikasi pemesanan, atau beriklan dibayar sekali dan bisa dipakai oleh berapa pun cabang. Semua sumber ini punya satu kesamaan, yaitu ada biaya yang tidak naik sebanding dengan ukuran usaha.',
      ),

      h2('5. Skala hasil tetap dan disekonomi skala'),
      p(
        'Kalau kedai empat mesin bisa dijalankan dengan biaya tetap per mesin yang sama dengan kedai dua mesin, Rp378.000, biaya tetap sehari Rp1.512.000. Pada 720 gelas, biaya per gelasnya Rp1.512.000 dibagi 720, yaitu Rp2.100, ditambah upah Rp4.000 dan bahan Rp7.000, sehingga Rp13.100. Sama persis dengan kedai dua mesin. Keadaan ketika menggandakan semua input tepat menggandakan output dan biaya per unit tidak berubah disebut skala hasil tetap.',
      ),
      p(
        'Kenyataannya, ruang empat mesin di dekat pintu utama lebih mahal per meter persegi, dan empat tim barista butuh seorang manajer yang mengatur jadwal, stok, dan kas. Biaya tetap per mesin naik ke Rp540.000, dan biaya per gelas terendah naik ke Rp14.000. Keadaan ketika usaha yang lebih besar justru lebih mahal per unit disebut disekonomi skala. Sumbernya biasanya koordinasi. Semakin banyak orang dan bagian, semakin banyak waktu yang habis untuk rapat, laporan, dan memastikan semua bagian berjalan searah.',
      ),
      p(
        'Kurva biaya rata-rata jangka panjang yang turun, mendatar, lalu naik ini sering digambar sebagai huruf U yang lebar. Bentuknya mirip kurva jangka pendek, tetapi alasannya berbeda sama sekali. Kurva jangka pendek berbentuk U karena hasil yang semakin berkurang dari input tetap. Kurva jangka panjang berbentuk U karena skala ekonomi lalu disekonomi skala, padahal tidak ada input tetap sama sekali.',
      ),

      h2('6. Skala efisien minimum dan jumlah penjual'),
      p(
        'Jumlah produksi terkecil saat biaya rata-rata jangka panjang mencapai titik terendahnya disebut skala efisien minimum. Dalam ilustrasi ini sekitar 360 gelas sehari. Usaha yang lebih kecil dari itu menanggung biaya per gelas yang lebih tinggi daripada pesaingnya yang berukuran efisien.',
      ),
      p(
        'Skala efisien minimum membantu menjelaskan kenapa sebagian pasar diisi ribuan penjual kecil dan sebagian lagi hanya beberapa perusahaan. Kalau skala efisien minimumnya kecil dibandingkan seluruh permintaan, seperti kedai kopi di kota besar, banyak usaha bisa sama-sama mencapai biaya terendah. Kalau skala efisien minimumnya sangat besar, seperti jaringan pipa air minum di sebuah kota atau jaringan listrik, satu atau dua perusahaan saja sudah cukup untuk melayani seluruh pasar dengan biaya terendah. Bab 4 membahas keadaan kedua ini sebagai monopoli alamiah.',
      ),

      h2('Coba sendiri'),
      p(
        'Pengelola stasiun menambah pilihan keempat, ruang tiga mesin dengan biaya tetap Rp1.188.000 sehari dan bahan Rp7.000 per gelas. Dengan empat barista per mesin, kedai ini membuat 540 gelas. Hitung biaya per gelasnya pada 540 gelas, lalu bandingkan dengan kedai dua mesin. Di bagian mana kurva jangka panjang mulai naik?',
      ),
      code(
        'text',
        `
        biaya tetap per mesin = Rp1.188.000 ÷ 3 = Rp396.000
        biaya total rata-rata = Rp1.188.000 ÷ 540 + 12 × Rp180.000 ÷ 540 + Rp7.000
                              = Rp2.200 + Rp4.000 + Rp7.000 = Rp13.200
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Kedai tiga mesin berbiaya Rp13.200 per gelas pada 540 gelas, sedikit di atas Rp13.100 di kedai dua mesin. Biaya tetap per mesinnya, Rp396.000, sudah lebih tinggi daripada Rp378.000. Jadi dalam ilustrasi ini kurva jangka panjang mulai naik perlahan setelah ukuran dua mesin, dan naik lebih tajam di empat mesin.',
      ),

      h2('Rangkuman'),
      ul(
        'Di jangka panjang semua input bisa diubah, sehingga pemilik usaha bisa memilih ukuran usahanya.',
        'Kurva biaya rata-rata jangka panjang adalah batas bawah kurva jangka pendek semua ukuran yang tersedia.',
        'Skala ekonomi membuat biaya per unit turun saat usaha membesar, misalnya karena biaya tetap dibagi dan harga grosir.',
        'Skala hasil tetap berarti biaya per unit tidak berubah, disekonomi skala berarti biaya per unit naik karena koordinasi makin sulit.',
        'Skala efisien minimum yang kecil memungkinkan banyak penjual, yang sangat besar cenderung menyisakan sedikit penjual.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Penjelasan populer Nobel Ekonomi 2008 untuk Paul Krugman dibuka dengan pertanyaan yang terdengar sehari-hari. Bagaimana globalisasi memengaruhi kita, dan kenapa semakin banyak orang berbondong-bondong ke kota besar sementara daerah perdesaan ditinggalkan. Krugman menjawabnya dengan skala ekonomi.',
      ),
      p(
        'Teori perdagangan lama, keunggulan komparatif dari Pengantar Bab 2, menjelaskan perdagangan antara negara yang berbeda. Tetapi penjelasan Nobel itu mencatat bahwa perdagangan antara negara-negara kaya yang mirip satu sama lain terus bertambah, dan sebuah negara sering mengekspor sekaligus mengimpor barang yang hampir sama. Contohnya Swedia mengekspor dan mengimpor mobil. Menurut penjelasan itu, sulit membayangkan bahwa membuat mobil Volvo membutuhkan teknologi atau campuran tenaga kerja dan modal yang sama sekali berbeda dari membuat mobil BMW.',
      ),
      p(
        'Teori Krugman yang terbit dalam artikel sepuluh halaman pada 1979 berangkat dari dua asumsi. Pertama, produksi massal menurunkan biaya per unit, yaitu skala ekonomi. Kedua, konsumen menyukai keragaman, sebuah gagasan yang dua tahun sebelumnya dimodelkan oleh Avinash Dixit dan Joseph Stiglitz. Dengan keduanya, negara yang sama persis pun mendapat untung dari berdagang. Setiap negara memusatkan produksinya pada merek tertentu untuk pasar dunia, sehingga bisa memanfaatkan skala ekonomi, dan konsumen di semua negara menikmati harga yang lebih rendah sekaligus pilihan yang lebih beragam.',
      ),
      p(
        'Pada 1991 Krugman memakai gagasan yang sama untuk menjelaskan letak kegiatan ekonomi, yang kemudian disebut model inti dan pinggiran. Perusahaan menimbang antara memanfaatkan skala ekonomi dengan memusatkan produksi di satu tempat dan menghemat ongkos angkut dengan mendekati pembeli. Penjelasan Nobel itu mencatat bahwa ongkos angkut yang menurun bisa dengan mudah mendorong pemusatan dan urbanisasi. Di Indonesia, BPS mencatat kelompok provinsi di Pulau Jawa menyumbang 56,05 persen PDB triwulan III 2026. Pemusatan ini punya banyak sebab lain, seperti sejarah dan sebaran penduduk, jadi angka ini tidak membuktikan model Krugman. Angka itu hanya memperlihatkan jenis pola yang ingin dijelaskan model tersebut.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Skala ekonomi sering dibaca sebagai janji bahwa semakin besar selalu semakin baik.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Usaha yang lebih besar selalu lebih murah per unit"',
            'Contoh pabrik raksasa yang murah mudah diingat',
            'Ada titik ketika koordinasi menambah biaya. Kedai empat mesin berbiaya Rp14.000 per gelas, lebih mahal daripada kedai dua mesin',
          ],
          [
            '"Skala ekonomi hanyalah kebalikan dari hasil yang semakin berkurang"',
            'Keduanya membahas apa yang terjadi saat input ditambah',
            'Hasil yang semakin berkurang terjadi saat satu input tetap, di jangka pendek. Skala ekonomi terjadi saat semua input ditambah bersama, di jangka panjang',
          ],
          [
            '"Biaya yang turun karena teknologi baru adalah skala ekonomi"',
            'Keduanya membuat biaya per unit turun',
            'Teknologi baru menggeser seluruh kurva biaya ke bawah. Skala ekonomi adalah gerak di sepanjang kurva yang sama ketika ukuran usaha berubah',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan membaca biaya jangka panjang biasanya terjadi saat titik terendah dipakai untuk semua keadaan.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memilih ukuran hanya dari biaya per unit terendahnya',
            'Angka terendah setiap ukuran tampak bisa langsung dijejerkan',
            'Pilihan bergantung pada jumlah yang ingin dijual. Kedai dua mesin hanya mencapai Rp13.100 kalau 360 gelas laku setiap hari',
          ],
          [
            'Mengira kurva jangka panjang melewati titik terendah setiap kurva jangka pendek',
            'Titik terendah terasa paling penting',
            'Kurva jangka panjang adalah batas bawah. Pada 200 gelas ia mengikuti kedai dua mesin, Rp14.380, bukan titik terendah kios',
          ],
          [
            'Menjelaskan kurva jangka panjang berbentuk U dengan hasil yang semakin berkurang',
            'Bentuknya mirip kurva jangka pendek',
            'Di jangka panjang tidak ada input tetap. Bentuk U-nya berasal dari skala ekonomi lalu disekonomi skala',
          ],
        ],
      ),

      references(
        {
          label: '7.4 Production in the Long Run',
          href: 'https://openstax.org/books/principles-economics-3e/pages/7-4-production-in-the-long-run',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang produksi jangka panjang',
        },
        {
          label: '7.5 Costs in the Long Run',
          href: 'https://openstax.org/books/principles-economics-3e/pages/7-5-costs-in-the-long-run',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang biaya jangka panjang dan skala ekonomi',
        },
        {
          label: 'The Prize in Economic Sciences 2008, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2008/popular-information/',
          source: 'NobelPrize.org',
          note: 'Penjelasan populer tentang skala ekonomi, perdagangan intra industri, dan model inti dan pinggiran',
        },
        {
          label: 'Ekonomi Indonesia Triwulan III-2026 Tumbuh 5,47 Persen (Y-on-Y)',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169700/ekonomi-indonesia-triwulan-iii-2026-tumbuh-5-47-persen--y-on-y-.html',
          source: 'Badan Pusat Statistik',
          note: 'Berita Resmi Statistik 5 November 2026 tentang sumbangan kelompok provinsi di Pulau Jawa',
        },
      ),
    ],
  ),

  written(
    'praktik-biaya-kopi-pagi',
    'Praktik: Menghitung Biaya Gerai Kopi Pagi',
    12,
    'Latihan memakai seluruh bab pada satu gerai. Memilah pos biaya, menghitung biaya sehari, lalu menjawab tiga pertanyaan pemilik usaha, yaitu sewa naik, harga bahan naik, dan perlu tidaknya barista keenam. Ditutup dengan data BPS tentang lapangan usaha akomodasi dan makan minum.',
    [
      p(
        'Akhir bulan, Bu Rina menyerahkan buku catatan gerai stasiun kepada Dimas bersama tiga pertanyaan yang ditulis di sehelai kertas. Pengelola stasiun mengabarkan sewa akan naik. Pemasok mengabarkan harga susu akan naik. Dan para barista mengusulkan seorang teman untuk menjadi barista keenam, karena antrean pagi masih panjang.',
      ),
      p(
        '"Ketiganya membuat biaya naik," kata Bu Rina, "tetapi saya curiga akibatnya tidak sama. Tolong hitung sebelum saya memutuskan apa pun." Dimas membuka tabel biaya dari sub-bab 2.3 dan mulai dari langkah pertama, yaitu memilah setiap pos biaya.',
      ),
      callout(
        'tip',
        'Cara memakai sub-bab ini',
        'Coba jawab setiap pertanyaan sendiri sebelum membaca hitungan Dimas. Semua angka Kopi Pagi adalah ilustrasi yang sama dengan sub-bab 2.1 sampai 2.3. Data lapangan usaha di studi kasus berasal dari dua Berita Resmi Statistik BPS tanggal 5 November 2026.',
      ),

      terms(
        {
          term: 'pos biaya (cost item)',
          meaning:
            'Satu jenis pengeluaran atau pengorbanan yang dicatat terpisah, supaya bisa dipilah menurut cara ia berubah dan siapa yang dibayar. Contohnya sewa kios, upah barista, dan bahan per gelas adalah tiga pos biaya yang berbeda.',
        },
        {
          term: 'biaya per unit (unit cost)',
          meaning:
            'Sebutan sehari-hari untuk biaya total rata-rata, yaitu biaya total dibagi jumlah produksi. Contohnya biaya per unit gerai stasiun Rp14.500 per gelas pada 180 gelas sehari.',
        },
        {
          term: 'margin kontribusi (contribution margin)',
          meaning:
            'Harga jual dikurangi biaya variabel rata-rata, yaitu bagian harga setiap unit yang tersisa untuk menutup biaya tetap. Contohnya harga Rp18.000 dikurangi biaya variabel rata-rata Rp12.000 pada 180 gelas memberi Rp6.000 per gelas.',
        },
        {
          term: 'rata-rata upah buruh',
          meaning:
            'Ukuran BPS untuk imbalan uang atau barang yang dibayarkan kepada buruh, karyawan, atau pegawai yang bekerja pada orang lain atau perusahaan secara tetap. Contohnya Rp2.592.416 sebulan untuk lapangan usaha akomodasi dan makan minum pada Agustus 2026.',
        },
      ),

      h2('1. Langkah pertama, memilah pos biaya'),
      p(
        'Setiap pos biaya dipilah dua kali. Pemilahan pertama dari sub-bab 2.3, apakah biaya itu berubah dengan jumlah gelas. Pemilahan kedua dari sub-bab 2.1, apakah biaya itu dibayar dengan uang kepada pihak lain.',
      ),
      table(
        ['Pos biaya', 'Besarnya', 'Tetap atau variabel', 'Eksplisit atau implisit'],
        [
          ['Sewa kios', 'Rp9.000.000 sebulan', 'Tetap', 'Eksplisit'],
          [
            'Listrik dasar, air, internet, dan aplikasi kasir',
            'Rp2.500.000 sebulan',
            'Tetap',
            'Eksplisit',
          ],
          ['Penyusutan peralatan', 'Rp2.000.000 sebulan', 'Tetap', 'Eksplisit'],
          ['Upah barista', 'Rp180.000 per orang per hari', 'Variabel', 'Eksplisit'],
          ['Bahan', 'Rp8.000 per gelas', 'Variabel', 'Eksplisit'],
          ['Gaji manajer area yang dilepas Bu Rina', 'Rp10.000.000 sebulan', 'Tetap', 'Implisit'],
          ['Bunga deposito yang dilepas', 'Rp500.000 sebulan', 'Tetap', 'Implisit'],
        ],
        'Pos biaya gerai stasiun dipilah dua kali. Angkanya ilustrasi.',
      ),
      p(
        'Kedua pemilahan tidak saling bergantung. Sewa adalah biaya tetap yang eksplisit, sedangkan gaji yang dilepas Bu Rina adalah biaya tetap yang implisit. Tidak ada biaya variabel yang implisit di gerai ini, tetapi di usaha keluarga yang anggota keluarganya ikut bekerja lebih lama ketika pembeli ramai, jam kerja mereka adalah biaya variabel yang implisit.',
      ),

      h2('2. Langkah kedua, satu hari pada 150 gelas'),
      p(
        'Sebelum menjawab pertanyaan apa pun, Dimas menghitung satu hari biasa dengan tiga barista dan 150 gelas.',
      ),
      code(
        'text',
        `
        biaya tetap            = Rp13.500.000 ÷ 30 = Rp450.000
        biaya variabel         = 3 × Rp180.000 + 150 × Rp8.000 = Rp1.740.000
        biaya total            = Rp450.000 + Rp1.740.000 = Rp2.190.000
        biaya total rata-rata  = Rp2.190.000 ÷ 150 = Rp14.600
        pendapatan             = 150 × Rp18.000 = Rp2.700.000
        laba akuntansi sehari  = Rp2.700.000 - Rp2.190.000 = Rp510.000
        biaya implisit sehari  = Rp10.500.000 ÷ 30 = Rp350.000
        laba ekonomi sehari    = Rp510.000 - Rp350.000 = Rp160.000
        `,
        { caption: 'Satu hari gerai stasiun pada 150 gelas. Angkanya ilustrasi.' },
      ),
      p(
        'Pada 150 gelas gerai masih memberi laba ekonomi Rp160.000 sehari. Hitungan ini menjadi titik awal. Setiap pertanyaan Bu Rina akan mengubah satu pos biaya, dan Dimas akan melihat kurva mana yang ikut berubah.',
      ),

      h2('3. Pertanyaan pertama, sewa naik'),
      p(
        'Pengelola stasiun menaikkan sewa Rp1.620.000 sebulan, dari Rp9.000.000 menjadi Rp10.620.000. Untuk 30 hari, itu Rp54.000 sehari, sehingga biaya tetap naik dari Rp450.000 menjadi Rp504.000.',
      ),
      table(
        ['Gelas', 'Biaya total rata-rata sebelum', 'Biaya total rata-rata sesudah'],
        [
          ['40', 'Rp23.750', 'Rp25.100'],
          ['100', 'Rp16.100', 'Rp16.640'],
          ['150', 'Rp14.600', 'Rp14.960'],
          ['180', 'Rp14.500', 'Rp14.800'],
          ['200', 'Rp14.750', 'Rp15.020'],
        ],
        'Biaya total rata-rata sebelum dan sesudah sewa naik. Angkanya ilustrasi.',
      ),
      p(
        'Biaya total rata-rata naik di setiap jumlah gelas, tetapi naiknya makin kecil pada penjualan yang ramai, dari Rp1.350 pada 40 gelas sampai Rp270 pada 200 gelas, karena kenaikan sewa tersebar ke lebih banyak gelas. Biaya variabel rata-rata tidak berubah. Biaya marginal juga tidak berubah sama sekali, karena sewa tidak ikut dalam tambahan biaya barista mana pun.',
      ),
      p(
        'Akibatnya penting untuk keputusan sehari-hari. Jumlah barista terbaik tidak berubah karena sewa naik, dan titik terendah biaya total rata-rata tetap pada 180 gelas, sekarang Rp14.800. Kenaikan sewa mengurangi laba, tetapi tidak mengubah cara terbaik menjalankan gerai. Pertanyaan yang tepat untuk kenaikan sewa adalah pertanyaan jangka panjang, yaitu apakah gerai masih lebih baik daripada pilihan lain ketika kontrak berikutnya ditandatangani.',
      ),

      h2('4. Pertanyaan kedua, harga susu naik'),
      p(
        'Pemasok menaikkan harga susu, sehingga bahan per gelas naik Rp500, dari Rp8.000 menjadi Rp8.500. Kali ini biaya tetap tidak berubah, tetapi setiap gelas lebih mahal.',
      ),
      table(
        ['Gelas', 'Biaya variabel rata-rata', 'Biaya total rata-rata', 'Biaya marginal'],
        [
          ['40', 'Rp13.000', 'Rp24.250', 'Rp13.000'],
          ['100', 'Rp12.100', 'Rp16.600', 'Rp11.500'],
          ['150', 'Rp12.100', 'Rp15.100', 'Rp12.100'],
          ['180', 'Rp12.500', 'Rp15.000', 'Rp14.500'],
          ['200', 'Rp13.000', 'Rp15.250', 'Rp17.500'],
        ],
        'Biaya per gelas setelah bahan naik Rp500. Biaya marginal di setiap baris milik barista yang menambah produksi sampai jumlah gelas itu. Angkanya ilustrasi.',
      ),
      p(
        'Biaya variabel rata-rata, biaya total rata-rata, dan biaya marginal semuanya naik tepat Rp500 di setiap baris. Biaya tetap rata-rata tidak berubah. Titik terendah biaya total rata-rata tetap pada 180 gelas, sekarang Rp15.000. Berbeda dengan sewa, kenaikan harga bahan mengubah biaya marginal. Di Bab 3 akan terlihat bahwa perubahan biaya marginal inilah yang bisa mengubah jumlah produksi terbaik, karena gelas tambahan kini lebih mahal untuk dibuat.',
      ),

      h2('5. Pertanyaan ketiga, barista keenam'),
      p(
        'Dengan lima barista gerai membuat 200 gelas. Dari pengamatan Bu Rina saat mencoba sehari, barista keenam hanya menambah 10 gelas, menjadi 210, karena mesin sudah hampir tidak pernah berhenti. Apakah ia layak dipekerjakan?',
      ),
      code(
        'text',
        `
        tambahan biaya      = Rp180.000 + 10 × Rp8.000 = Rp260.000
        biaya marginal      = Rp260.000 ÷ 10 = Rp26.000 per gelas
        tambahan pendapatan = 10 × Rp18.000 = Rp180.000
        selisih sehari      = Rp180.000 - Rp260.000 = minus Rp80.000
        `,
        { caption: 'Hitungan barista keenam. Angkanya ilustrasi.' },
      ),
      p(
        'Setiap gelas tambahan dari barista keenam berbiaya Rp26.000, padahal dijual Rp18.000. Mempekerjakannya mengurangi laba Rp80.000 sehari. Perhatikan bahwa biaya total rata-rata pada 200 gelas, Rp14.750, masih jauh di bawah harga jual. Kalau Dimas memakai biaya rata-rata, ia akan keliru menyimpulkan bahwa menambah gelas masih menguntungkan. Keputusan menambah atau mengurangi produksi selalu dibandingkan dengan biaya marginal, bukan dengan biaya rata-rata. Bab 3 merumuskan aturan ini secara lengkap.',
      ),
      p(
        'Antrean pagi tetap masalah nyata, tetapi jawabannya bukan barista keenam di depan mesin yang sama. Jawabannya adalah pertanyaan jangka panjang dari sub-bab 2.4, yaitu pindah ke kedai dua mesin ketika kontrak sewa berikutnya tiba.',
      ),

      h2('6. Ringkasan akibat setiap perubahan'),
      p(
        'Ketiga pertanyaan Bu Rina, ditambah satu dari sub-bab 2.1, bisa diringkas dalam satu tabel.',
      ),
      table(
        [
          'Perubahan',
          'Biaya tetap rata-rata',
          'Biaya variabel rata-rata',
          'Biaya total rata-rata',
          'Biaya marginal',
        ],
        [
          ['Sewa naik', 'Naik', 'Tetap', 'Naik', 'Tetap'],
          ['Harga bahan naik', 'Tetap', 'Naik', 'Naik', 'Naik'],
          ['Upah barista naik', 'Tetap', 'Naik', 'Naik', 'Naik'],
          ['Biaya implisit ikut dihitung', 'Naik', 'Tetap', 'Naik', 'Tetap'],
        ],
        'Kurva mana yang berubah oleh setiap perubahan biaya.',
      ),
      p(
        'Pola tabel ini sederhana. Perubahan biaya tetap hanya menyentuh kurva yang memuat biaya tetap, yaitu biaya tetap rata-rata dan biaya total rata-rata. Perubahan biaya variabel menyentuh semua kurva yang memuat biaya variabel, termasuk biaya marginal. Karena keputusan produksi sehari-hari bergantung pada biaya marginal, hanya perubahan biaya variabel yang bisa mengubah keputusan itu.',
      ),

      h2('Coba sendiri'),
      p(
        'Sebuah gerai baru di seberang stasiun membuat harga kopi susu di sekitar situ turun menjadi Rp14.000. Dengan biaya semula, apakah gerai stasiun menutup biaya totalnya pada 180 gelas sehari? Apakah ia masih menutup biaya variabelnya? Berapa margin kontribusinya per gelas?',
      ),
      code(
        'text',
        `
        pendapatan         = 180 × Rp14.000 = Rp2.520.000
        biaya total        = 180 × Rp14.500 = Rp2.610.000
        laba akuntansi     = Rp2.520.000 - Rp2.610.000 = minus Rp90.000
        biaya variabel     = 180 × Rp12.000 = Rp2.160.000
        margin kontribusi  = Rp14.000 - Rp12.000 = Rp2.000 per gelas
        kalau gerai tutup  = rugi sebesar biaya tetap, Rp450.000
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Pada Rp14.000 gerai tidak menutup biaya totalnya dan rugi Rp90.000 sehari. Tetapi pendapatannya masih di atas biaya variabel, dan setiap gelas menyisakan margin kontribusi Rp2.000 untuk membayar sebagian biaya tetap. Kalau gerai tutup selama kontrak sewa masih berjalan, biaya tetap Rp450.000 tetap harus dibayar, sehingga ruginya jauh lebih besar. Dalam jangka pendek, tetap buka lebih baik. Bab 3 menjadikan perbandingan ini aturan umum tentang kapan usaha sebaiknya berhenti berproduksi.',
      ),

      h2('Rangkuman'),
      ul(
        'Setiap pos biaya dipilah dua kali, tetap atau variabel, dan eksplisit atau implisit.',
        'Kenaikan sewa menaikkan biaya tetap rata-rata dan biaya total rata-rata, tetapi tidak mengubah biaya marginal dan jumlah barista terbaik.',
        'Kenaikan harga bahan menaikkan biaya variabel rata-rata, biaya total rata-rata, dan biaya marginal.',
        'Keputusan menambah produksi dibandingkan dengan biaya marginal, bukan biaya rata-rata, seperti barista keenam yang menambah gelas seharga Rp26.000.',
        'Selama harga di atas biaya variabel rata-rata, setiap unit masih menyumbang untuk membayar biaya tetap.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Gerai kopi seperti milik Bu Rina tergolong dalam lapangan usaha penyediaan akomodasi dan makan minum. Rilis PDB BPS untuk triwulan III 2026 mencatat lapangan usaha ini tumbuh 11,22 persen dibandingkan triwulan III 2025, pertumbuhan tertinggi di antara semua lapangan usaha. Nilai tambahnya Rp185,4 triliun dalam triwulan itu, atau 2,75 persen PDB.',
      ),
      p(
        'Rilis ketenagakerjaan pada hari yang sama mencatat 12,00 juta penduduk bekerja di lapangan usaha ini pada Agustus 2026, atau 8,11 persen seluruh penduduk bekerja. Kalau nilai tambahnya dibagi jumlah pekerjanya, hasilnya Rp15,45 juta per pekerja dalam satu triwulan, jauh di bawah rata-rata seluruh perekonomian, Rp45,55 juta, seperti yang dihitung di sub-bab 2.2. Rata-rata upah buruhnya Rp2.592.416 sebulan, di bawah rata-rata upah buruh nasional, Rp3.415.988.',
      ),
      p(
        'Konsep bab ini membantu membaca angka-angka itu. Skala efisien minimum sebuah warung atau kedai kecil, sehingga sangat banyak usaha kecil yang bisa berdiri berdampingan, dan sub-bab 2.1 menunjukkan bahwa banyak di antaranya dijalankan pemiliknya sendiri dengan bantuan keluarga. Usaha kecil dengan sedikit mesin dan banyak tenaga manusia cenderung punya nilai tambah per pekerja yang rendah. Pertumbuhan yang cepat menunjukkan permintaan yang naik, tetapi tidak dengan sendirinya berarti upah atau laba yang tinggi bagi setiap pelakunya.',
      ),
      p(
        'Upah barista Rp180.000 sehari dalam ilustrasi Kopi Pagi, atau Rp4.680.000 untuk 26 hari kerja, lebih tinggi daripada rata-rata lapangan usaha ini. Angka ilustrasi itu tidak dimaksudkan mewakili upah sebenarnya. Rata-rata BPS mencakup semua jenis usaha akomodasi dan makan minum di seluruh daerah, dari warung kecil sampai hotel, dan upah sebenarnya di sebuah kota juga dibatasi oleh upah minimum di daerah itu.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kenaikan biaya sering dianggap selalu menuntut perubahan cara berproduksi.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Kalau sewa naik, jumlah karyawan harus dikurangi"',
            'Biaya yang naik terasa harus dipangkas di mana saja',
            'Sewa adalah biaya tetap dan tidak mengubah biaya marginal, jadi jumlah barista terbaik tidak berubah. Yang berubah hanya laba',
          ],
          [
            '"Lapangan usaha yang tumbuh paling cepat pasti paling makmur bagi pekerjanya"',
            'Pertumbuhan terdengar seperti kemakmuran',
            'Lapangan usaha akomodasi dan makan minum tumbuh 11,22 persen, tetapi rata-rata upah buruhnya di bawah rata-rata nasional',
          ],
          [
            '"Selama harga di atas biaya rata-rata, menambah produksi pasti untung"',
            'Harga di atas biaya terdengar seperti untung di setiap gelas',
            'Gelas tambahan dari barista keenam berbiaya Rp26.000, di atas harga Rp18.000, walaupun biaya rata-rata pada 200 gelas hanya Rp14.750',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan dalam latihan seperti ini biasanya terjadi saat satuan waktu atau kurva yang berubah tertukar.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menambahkan kenaikan sewa sebulan langsung ke biaya sehari',
            'Kenaikannya tertulis sebagai satu angka',
            'Kenaikan Rp1.620.000 sebulan adalah Rp54.000 sehari untuk 30 hari, sehingga biaya tetap sehari menjadi Rp504.000',
          ],
          [
            'Menaikkan biaya tetap rata-rata ketika harga susu naik',
            'Semua biaya per gelas terasa ikut naik',
            'Harga susu adalah biaya variabel. Biaya tetap rata-rata pada 180 gelas tetap Rp2.500',
          ],
          [
            'Menilai barista keenam dari biaya rata-rata',
            'Biaya rata-rata Rp14.750 terlihat jauh di bawah harga',
            'Yang menentukan adalah biaya marginal gelas tambahannya, Rp26.000 per gelas',
          ],
          [
            'Memakai rata-rata upah BPS sebagai upah yang pasti berlaku di satu kedai',
            'Angka resmi terasa paling bisa dipercaya',
            'Angka BPS adalah rata-rata seluruh lapangan usaha di seluruh daerah. Upah di satu kedai bergantung pada daerah, jam kerja, dan upah minimum setempat',
          ],
        ],
      ),

      references(
        {
          label: '7.3 Costs in the Short Run',
          href: 'https://openstax.org/books/principles-economics-3e/pages/7-3-costs-in-the-short-run',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama untuk mengulang biaya jangka pendek',
        },
        {
          label: 'Ekonomi Indonesia Triwulan III-2026 Tumbuh 5,47 Persen (Y-on-Y)',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169700/ekonomi-indonesia-triwulan-iii-2026-tumbuh-5-47-persen--y-on-y-.html',
          source: 'Badan Pusat Statistik',
          note: 'Berita Resmi Statistik 5 November 2026 tentang pertumbuhan dan nilai tambah lapangan usaha akomodasi dan makan minum',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,75 persen : Rata-rata upah buruh sebesar 3,42 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169961/tingkat-pengangguran-terbuka--tpt--sebesar-4-75-persen---rata-rata-upah-buruh-sebesar-3-42-juta-rupiah.html',
          source: 'Badan Pusat Statistik',
          note: 'Berita Resmi Statistik 5 November 2026, Lampiran 2 tentang penduduk bekerja dan Lampiran 5 tentang rata-rata upah buruh menurut lapangan usaha',
        },
      ),
    ],
  ),
];
