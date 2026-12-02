import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Teori dan Aliran Pemikiran Ekonomi — Chapter 8, three lessons.
 *
 * Behavioural and institutional economics as a line of thought: Veblen and the old institutionalism, transaction costs
 * and the new institutionalism of Coase, North, and Williamson, and bounded rationality from Simon to Kahneman. Veblen is
 * in the public domain and is quoted from the PGLAF mirror (eBooks 833 and 39949, each downloaded twice with matching
 * md5). The Nobel laureates are read through their press releases, popular information, and facts pages (K11).
 *
 * Several pieces already live elsewhere and are referred to, not retold: Coase's bargaining theorem and Ostrom's commons
 * in Mikroekonomi lessons 7.3 and 7.4, Thaler's three traits and nudges in Mikroekonomi lesson 1.5, and institutions and
 * prosperity (Nobel 2024) in Makroekonomi lesson 2.4.
 *
 * Indonesian links: the BPS table of urban and rural spending by expenditure class in 2025 for ceremonial spending, the
 * Bank Indonesia heritage book on Kediri for colonial sugar land leases and the rules on smallholder cane, and the joint
 * OJK, LPS, and BPS release of SNLIK 2026 for the gap between using and understanding financial products.
 * plans/jalur-ekonomi/hitung/teori8.py recomputes every result and checks every quotation.
 */
export const lessons: LessonDraft[] = [
  written(
    'veblen-dan-institusionalisme-lama',
    'Veblen dan Institusionalisme Lama',
    12,
    'Gugatan Thorstein Veblen tahun 1898 terhadap gambaran manusia sebagai kalkulator kilat kenikmatan, institusi sebagai kebiasaan berpikir yang berlaku umum, kelas santai dan konsumsi mencolok dalam The Theory of the Leisure Class, warisan Veblen lewat Wesley Mitchell sampai ke Milton Friedman, serta belanja pesta dan upacara rumah tangga Indonesia menurut golongan pengeluaran pada 2025.',
    [
      p(
        'Pada 2025, menurut BPS, penduduk perkotaan Indonesia dari golongan pengeluaran tertinggi membelanjakan rata-rata Rp71.596 per orang setiap bulan untuk keperluan pesta dan upacara. Golongan Rp200.000 sampai Rp299.999 hanya membelanjakan Rp420. Total belanja golongan tertinggi sekitar 11 kali golongan itu, tetapi belanja pestanya sekitar 170 kali. Jauh sebelumnya, Thorstein Veblen sudah menulis bahwa pesta dan hadiah mahal adalah cara orang berada memamerkan kekayaannya.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Kata-kata Veblen diambil dari dua bukunya yang sudah menjadi domain publik di mirror resmi Project Gutenberg, yaitu The Theory of the Leisure Class dan kumpulan esai The Place of Science in Modern Civilisation. Kaitannya dengan Friedman berasal dari riwayat hidup dan kuliah Nobel Friedman di NobelPrize.org. Data belanja berasal dari tabel BPS rata-rata pengeluaran per kapita sebulan menurut kelompok barang dan golongan pengeluaran, 2013 sampai 2025, untuk perkotaan dan perdesaan.',
      ),

      terms(
        {
          term: 'ekonomi institusional (institutional economics)',
          meaning:
            'Aliran yang menjelaskan perilaku ekonomi lewat kebiasaan, aturan, dan lembaga yang berlaku di masyarakat, bukan hanya lewat pilihan orang yang menghitung untung rugi. Contohnya penjelasan bahwa orang menggelar pesta mahal karena kebiasaan di lingkungannya.',
        },
        {
          term: 'institusi (institution)',
          meaning:
            'Menurut Veblen, pada dasarnya kebiasaan berpikir yang berlaku umum tentang hubungan dan peran tertentu dalam masyarakat. Contohnya anggapan bahwa keluarga terpandang wajib menjamu tamu secara besar-besaran.',
        },
        {
          term: 'konsumsi mencolok (conspicuous consumption)',
          meaning:
            'Belanja yang tujuannya memperlihatkan kemampuan dan kedudukan, bukan hanya memenuhi kebutuhan. Veblen membahasnya dalam Bab Empat The Theory of the Leisure Class. Contohnya pesta dan hadiah mahal yang menurut Veblen menjadi sarana mendapat nama baik.',
        },
        {
          term: 'kelas santai (leisure class)',
          meaning:
            'Menurut Veblen, kelas atas yang menurut adat dibebaskan dari pekerjaan produktif dan disediakan untuk pekerjaan terhormat seperti perang dan keagamaan. Contohnya bangsawan dalam masyarakat feodal Eropa atau Jepang yang ia sebut.',
        },
        {
          term: 'manusia hedonis (hedonistic man)',
          meaning:
            'Gambaran yang dikritik Veblen, yaitu manusia sebagai penghitung kenikmatan dan kesusahan yang pasif dan tidak berubah oleh pengalamannya. Contohnya konsumen dalam teori utilitas marginal di sub-bab 4.1 yang dianggap selalu menimbang kepuasan tambahan.',
        },
      ),

      h2('1. Gugatan Veblen tahun 1898'),
      p(
        'Pada Juli 1898, dalam Quarterly Journal of Economics volume 12, Veblen menerbitkan esai berjudul Why is Economics not an Evolutionary Science. Salah satu yang ia kritik adalah mazhab Austria di sub-bab 4.1. Menurut Veblen, kegagalan mazhab Austria terletak pada gambaran yang keliru tentang sifat manusia, dan kekeliruan itu dimiliki semua rumusan teori ekonomi yang berlaku, baik di Inggris maupun di daratan Eropa.',
      ),
      code(
        'text',
        `
        "The hedonistic conception of man is that of a lightning calculator
        of pleasures and pains, who oscillates like a homogeneous globule of
        desire of happiness under the impulse of stimuli that shift him about
        the area, but leave him intact."

        Terjemahan penulis:
        "Gambaran hedonis tentang manusia adalah kalkulator kilat kenikmatan
        dan kesusahan, yang terombang-ambing seperti gumpalan keinginan akan
        kebahagiaan yang seragam, didorong rangsangan yang menggesernya ke
        sana kemari tetapi membiarkannya tetap utuh."
        `,
        {
          caption:
            'Esai Why is Economics not an Evolutionary Science, Veblen 1898, dalam The Place of Science in Modern Civilisation, Project Gutenberg eBook 39949. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Menurut Veblen, manusia seperti itu tidak punya masa lalu dan tidak punya akibat. Psikologi yang lebih baru memberi gambaran berbeda, yaitu manusia sebagai susunan kecenderungan dan kebiasaan yang mencari wujud dalam kegiatan. Keinginan seseorang adalah hasil dari sifat bawaannya dan pengalamannya sampai saat itu. Jadi ekonomi, menurut Veblen, harus mempelajari bagaimana kebiasaan dan keinginan itu terbentuk dan berubah, seperti ilmu-ilmu yang mempelajari evolusi.',
      ),

      h2('2. Institusi sebagai kebiasaan berpikir'),
      p(
        'Dalam The Theory of the Leisure Class, Veblen menjelaskan apa yang ia maksud dengan institusi. Institusi harus berubah bersama keadaan, karena sifatnya adalah cara yang sudah menjadi kebiasaan untuk menanggapi rangsangan dari keadaan itu. Perkembangan institusi adalah perkembangan masyarakat.',
      ),
      code(
        'text',
        `
        "The institutions are, in substance, prevalent habits of thought with
        respect to particular relations and particular functions of the
        individual and of the community"

        Terjemahan penulis:
        "Institusi pada dasarnya adalah kebiasaan berpikir yang berlaku umum
        tentang hubungan tertentu dan peran tertentu dari individu dan dari
        komunitas"
        `,
        {
          caption:
            'Bab Delapan The Theory of the Leisure Class, Veblen, Project Gutenberg eBook 833. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Veblen menambahkan bahwa keadaan hari ini membentuk institusi hari esok lewat proses yang menyaring dan memaksa, dengan bekerja pada cara pandang orang yang sudah menjadi kebiasaan. Karena institusi adalah hasil proses masa lalu dan disesuaikan dengan keadaan masa lalu, menurut Veblen institusi tidak pernah sepenuhnya cocok dengan kebutuhan masa kini. Pandangan ini berbeda dari pembeli dan penjual dalam pasar di sub-bab 4.2, yang keinginannya dianggap sudah tetap sejak awal.',
      ),

      h2('3. Kelas santai dan konsumsi mencolok'),
      p(
        'Buku itu dibuka dengan kelas santai, yang menurut Veblen paling berkembang pada tahap tinggi kebudayaan barbar, misalnya Eropa dan Jepang feodal. Di sana pembedaan antarkelas dijaga sangat ketat, dan ciri ekonominya yang paling penting adalah pembagian pekerjaan. Kelas atas menurut adat dibebaskan dari pekerjaan produktif dan disediakan untuk pekerjaan terhormat, terutama perang, lalu keagamaan.',
      ),
      code(
        'text',
        `
        "Conspicuous consumption of valuable goods is a means of reputability
        to the gentleman of leisure."

        Terjemahan penulis:
        "Konsumsi mencolok atas barang berharga adalah sarana bagi kaum santai
        untuk memperoleh nama baik."
        `,
        {
          caption:
            'Bab Empat The Theory of the Leisure Class, Conspicuous Consumption. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Menurut Veblen, ketika kekayaan menumpuk, usaha sendiri tidak lagi cukup untuk memamerkannya, sehingga teman dan pesaing dilibatkan lewat hadiah mahal, pesta, dan jamuan. Ia menyebut pesta besar seperti potlatch atau pesta dansa sangat cocok untuk tujuan itu. Veblen juga menulis bahwa kebiasaan ini menurun sampai ke lapisan bawah. Tidak ada kelas dalam masyarakat, bahkan yang paling miskin, yang meninggalkan semua konsumsi mencolok yang sudah menjadi adat, dan barang terakhir dari jenis ini baru dilepas dalam keadaan paling terdesak.',
      ),

      h2('4. Dari Veblen ke Mitchell dan Friedman'),
      p(
        'Kumpulan esai Veblen yang dikutip di atas dipilih oleh Leon Ardzrooni, Wesley C. Mitchell, dan Walter W. Stewart, menurut catatan penerbitnya. Mitchell kemudian menjadi guru penting bagi Milton Friedman dari Bab 6. Dalam riwayat hidupnya untuk Nobel, Friedman menulis bahwa di Columbia, Wesley C. Mitchell, John M. Clark, dan yang lain memperkenalkannya pada pendekatan institusional dan empiris, dengan pandangan tentang teori ekonomi yang sangat berbeda dari pandangan Chicago. Dalam kuliah Nobelnya, Friedman menyebut Mitchell salah satu gurunya yang hebat.',
      ),
      p(
        'Jadi pendekatan yang oleh Friedman sendiri disebut sangat berbeda dari pandangan Chicago ikut membentuknya. Sub-bab 8.2 membahas institusionalisme baru, yang menurut siaran pers Nobel 1991 menjelaskan institusi dengan memperluas teori mikroekonomi, berbeda dari Veblen yang menggugat dasar teori itu.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung porsi belanja pesta dan upacara dalam total belanja untuk golongan perkotaan Rp200.000 sampai Rp299.999 dan golongan di atas Rp1.500.000 pada 2025, lalu bandingkan kelipatan belanja pesta dengan kelipatan total belanjanya.',
      ),
      code(
        'text',
        `
        Golongan 200.000 sampai 299.999    420 ÷ 274.328 × 100 = 0,15 persen
        Golongan di atas 1.500.000      71.596 ÷ 3.027.725 × 100 = 2,36 persen

        Kelipatan belanja pesta       71.596 ÷ 420 = 170,47 kali
        Kelipatan total belanja    3.027.725 ÷ 274.328 = 11,04 kali
        `,
        { caption: 'Jawaban Coba sendiri, dalam rupiah per kapita sebulan dari tabel BPS 2025.' },
      ),
      p(
        'Belanja pesta naik jauh lebih cepat daripada total belanja. Hukum Engel di sub-bab 4.4 Pengantar Ekonomi menunjukkan porsi makanan turun ketika pendapatan naik. Belanja pesta bergerak ke arah sebaliknya.',
      ),

      h2('Rangkuman'),
      ul(
        'Pada 1898 Veblen mengkritik gambaran manusia sebagai kalkulator kilat kenikmatan dan kesusahan yang pasif, dan meminta ekonomi mempelajari bagaimana kebiasaan dan keinginan berubah.',
        'Menurut Veblen, institusi pada dasarnya adalah kebiasaan berpikir yang berlaku umum, yang berubah bersama keadaan tetapi tidak pernah sepenuhnya cocok dengan kebutuhan masa kini.',
        'Konsumsi mencolok adalah sarana memperoleh nama baik, misalnya lewat pesta dan hadiah mahal, dan menurut Veblen tidak ada kelas yang meninggalkannya sama sekali.',
        'Mitchell, salah satu pemilih esai Veblen, memperkenalkan Friedman pada pendekatan institusional dan empiris di Columbia.',
        'Di Indonesia pada 2025, porsi belanja pesta dan upacara naik dari 0,15 persen pada golongan perkotaan Rp200.000 sampai Rp299.999 menjadi 2,36 persen pada golongan tertinggi.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Tabel BPS memisahkan belanja keperluan pesta dan upacara dari kelompok bukan makanan lainnya. Tabel berikut menghitung porsinya dalam total belanja setiap golongan pada 2025. Dua golongan terbawah di perkotaan dan golongan terbawah di perdesaan tidak berisi angka dalam tabel BPS.',
      ),
      table(
        [
          'Golongan pengeluaran per kapita sebulan',
          'Perkotaan, rupiah',
          'Perkotaan, persen',
          'Perdesaan, rupiah',
          'Perdesaan, persen',
        ],
        [
          ['150.000 sampai 199.999', 'tidak ada', 'tidak ada', '26', '0,01'],
          ['200.000 sampai 299.999', '420', '0,15', '348', '0,13'],
          ['300.000 sampai 499.999', '766', '0,17', '1.347', '0,31'],
          ['500.000 sampai 749.999', '2.137', '0,33', '2.391', '0,37'],
          ['750.000 sampai 999.999', '3.376', '0,39', '4.208', '0,48'],
          ['1.000.000 sampai 1.499.999', '6.889', '0,56', '9.320', '0,76'],
          ['Di atas 1.500.000', '71.596', '2,36', '66.975', '3,02'],
          ['Rata-rata', '32.183', '1,78', '20.044', '1,65'],
        ],
        'Belanja keperluan pesta dan upacara per kapita sebulan dan porsinya dalam total belanja, 2025. Tabel BPS rata-rata pengeluaran per kapita sebulan menurut kelompok barang dan golongan pengeluaran, dihitung penulis materi ini.',
      ),
      image(
        '/images/ekonomi/belanja-pesta-golongan.png',
        'Diagram batang berkelompok porsi belanja pesta dan upacara dalam total belanja menurut golongan pengeluaran 2025. Batang biru perkotaan naik dari 0,15 persen pada golongan 200.000 sampai 299.999 ke 0,56 persen pada golongan 1.000.000 sampai 1.499.999, lalu melompat ke 2,36 persen pada golongan di atas 1.500.000. Batang oranye perdesaan naik dari 0,01 persen pada golongan 150.000 sampai 199.999 ke 3,02 persen pada golongan tertinggi.',
        640,
        440,
        'Porsi belanja pesta dan upacara naik di setiap golongan, dan melompat pada golongan tertinggi. Data BPS 2025, digambar dengan matplotlib.',
      ),
      p(
        'Pola ini sejalan dengan Veblen dalam dua hal. Porsi belanja pesta naik tajam bersama kemampuan, dan bahkan golongan terbawah yang tercatat di perdesaan masih membelanjakan Rp26 per orang sebulan. Namun data ini tidak membuktikan motif yang dibayangkan Veblen. BPS mencatat jumlah belanja, bukan alasannya, dan keperluan pesta dan upacara di Indonesia juga mencakup kewajiban agama dan adat yang tidak bisa disamakan dengan pamer. Golongan teratas juga sangat lebar, dari Rp1.500.000 ke atas, sehingga sebagian lonjakannya bisa datang dari beberapa rumah tangga dengan belanja sangat besar.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Veblen sering diringkas menjadi sindiran terhadap orang kaya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Konsumsi mencolok hanya dilakukan orang kaya"',
            'Contoh yang paling terlihat adalah pesta orang kaya',
            'Veblen menulis tidak ada kelas, bahkan yang paling miskin, yang meninggalkan semua konsumsi mencolok yang sudah menjadi adat',
          ],
          [
            '"Veblen hanya penulis sindiran, bukan ekonom"',
            'Gaya tulisannya tajam',
            'Esainya terbit di Quarterly Journal of Economics, dan kumpulan esainya dipilih Wesley Mitchell, yang kemudian membentuk pendekatan empiris Friedman',
          ],
          [
            '"Institusi berarti gedung atau lembaga resmi"',
            'Kata itu sehari-hari dipakai untuk kantor',
            'Bagi Veblen, institusi pada dasarnya adalah kebiasaan berpikir yang berlaku umum',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat membaca tabel golongan pengeluaran biasanya terjadi pada perbandingan.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan rupiah belanja pesta tanpa melihat total belanja',
            'Rupiahnya langsung tersedia',
            'Porsi dalam total belanja menunjukkan prioritas. Golongan tertinggi membelanjakan 170,47 kali lebih banyak, tetapi total belanjanya juga 11,04 kali lebih besar',
          ],
          [
            'Menyimpulkan motif pamer dari angka belanja',
            'Polanya mirip cerita Veblen',
            'BPS mencatat jumlah belanja, bukan alasannya. Pesta dan upacara juga mencakup kewajiban agama dan adat',
          ],
          [
            'Membandingkan golongan pengeluaran antartahun dengan batas yang sama',
            'Namanya mirip',
            'Batas golongan BPS berubah antartahun, misalnya golongan tertinggi 2025 dimulai dari Rp1.500.000',
          ],
        ],
      ),

      references(
        {
          label: 'The Theory of the Leisure Class',
          href: 'https://gutenberg.pglaf.org/8/3/833/833-8.txt',
          source: 'Thorstein Veblen, Project Gutenberg eBook 833, mirror PGLAF',
          note: 'Bab Satu, Bab Empat tentang konsumsi mencolok, dan Bab Delapan tentang institusi',
        },
        {
          label: 'The Place of Science in Modern Civilisation and Other Essays',
          href: 'https://gutenberg.pglaf.org/3/9/9/4/39949/39949-8.txt',
          source: 'Thorstein Veblen, Project Gutenberg eBook 39949, mirror PGLAF',
          note: 'Esai Why is Economics not an Evolutionary Science dan catatan penerbit',
        },
        {
          label: 'Milton Friedman, Biographical',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1976/friedman/biographical/',
          source: 'NobelPrize.org, riwayat hidup yang ditulis Friedman',
          note: 'Wesley C. Mitchell dan pendekatan institusional di Columbia',
        },
        {
          label: 'Inflation and Unemployment',
          href: 'https://www.nobelprize.org/uploads/2018/06/friedman-lecture-1.pdf',
          source: 'Milton Friedman, kuliah Nobel 13 Desember 1976, NobelPrize.org',
          note: 'Mitchell sebagai guru Friedman',
        },
        {
          label:
            'Rata-Rata Pengeluaran per Kapita Sebulan di Daerah Perkotaan Menurut Kelompok Barang dan Golongan Pengeluaran, 2013-2025',
          href: 'https://www.bps.go.id/id/statistics-table/1/OTQyIzE=/rata-rata-pengeluaran-per-kapita-sebulan-di-daerah-perkotaan-menurut-kelompok-barang-dan-golongan-pengeluaran-2013-2025.html',
          source: 'Badan Pusat Statistik',
          note: 'Keperluan pesta dan upacara di perkotaan, 2025',
        },
        {
          label:
            'Rata-Rata Pengeluaran per Kapita Sebulan di Daerah Perdesaan Menurut Kelompok Barang dan Golongan Pengeluaran, 2013-2025',
          href: 'https://www.bps.go.id/id/statistics-table/1/OTYyIzE=/rata-rata-pengeluaran-per-kapita-sebulan-di-daerah-perdesaan-menurut-kelompok-barang-dan-golongan-pengeluaran-2013-2025.html',
          source: 'Badan Pusat Statistik',
          note: 'Keperluan pesta dan upacara di perdesaan, 2025',
        },
      ),
    ],
  ),

  written(
    'biaya-transaksi-dan-institusi',
    'Biaya Transaksi dan Institusi',
    11,
    'Pertanyaan Ronald Coase tentang kenapa perusahaan ada dan biaya transaksi menurut siaran pers Nobel 1991, institusi sebagai aturan main dan sejarah ekonomi Douglass North menurut siaran pers Nobel 1993, pasar dan hierarki sebagai struktur tata kelola menurut Oliver Williamson dalam siaran pers Nobel 2009, serta sewa sawah oleh pabrik gula kolonial dan aturan tebu rakyat di Kediri menurut buku sejarah Bank Indonesia.',
    [
      p(
        'Di Distrik Pare, Kediri, pada masa kolonial, pabrik gula menyewa sekitar 2.500 akre sawah dari petani setiap tahun lewat perantaraan kepala desa. Pabrik bisa saja membeli tebu dari petani di pasar. Pabrik juga bisa memiliki sendiri seluruh kebunnya. Ternyata yang dipilih adalah cara ketiga, yaitu menyewa tanah dan menanam sendiri, dan pemerintah kolonial membatasi petani yang ingin menanam tebu sendiri. Kenapa satu kegiatan diatur lewat pasar dan kegiatan lain lewat perusahaan? Ekonom yang pertama menjawabnya dengan tegas adalah Ronald Coase.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Coase, Douglass North, dan Oliver Williamson dibaca lewat siaran pers Nobel Ekonomi 1991, 1993, dan 2009, serta halaman fakta masing-masing di NobelPrize.org. Teorema Coase tentang perundingan sudah dibahas di sub-bab 7.3 Mikroekonomi, dan penelitian Elinor Ostrom yang berbagi Nobel 2009 dengan Williamson di sub-bab 7.4 Mikroekonomi. Kisah Kediri berasal dari buku Seri Sejarah dan Heritage terbitan Bank Indonesia Institute tahun 2022.',
      ),

      terms(
        {
          term: 'biaya transaksi (transaction costs)',
          meaning:
            'Menurut siaran pers Nobel 1991, biaya membuat dan menjalankan kontrak serta mengelola organisasi, di luar biaya produksi dan pengangkutan. Contohnya waktu dan ongkos mencari penjual, menawar harga, dan memeriksa apakah barang yang dikirim sesuai pesanan.',
        },
        {
          term: 'hak milik (property rights)',
          meaning:
            'Menurut siaran pers yang sama, hak memakai barang dan faktor produksi, dari kepemilikan penuh sampai hak pakai atau hak memutuskan yang terbatas, yang ditetapkan hukum, isi kontrak, atau aturan organisasi. Contohnya hak pabrik gula menanam tebu di sawah sewaan selama dua setengah tahun.',
        },
        {
          term: 'kontrak terbuka (open contract)',
          meaning:
            'Kontrak yang sengaja tidak merinci semua kewajiban dan memberi ruang bagi satu pihak untuk memutuskan. Menurut siaran pers Nobel 1991, contohnya kontrak kerja yang memberi ruang untuk memberi perintah.',
        },
        {
          term: 'institusionalisme baru (new institutional economics)',
          meaning:
            'Menurut siaran pers Nobel 1993, aliran yang Douglass North ikut rintis, yang menjelaskan institusi termasuk hak milik dengan teori ekonomi. Contohnya penjelasan kenapa aturan baru muncul ketika ada keuntungan yang tidak bisa diraih di bawah aturan lama.',
        },
        {
          term: 'kekhususan aset (asset specificity)',
          meaning:
            'Sejauh mana sebuah aset hanya bernilai dalam hubungan dengan mitra tertentu. Siaran pers Nobel 2009 menyebutnya ciri aset yang khusus untuk sebuah hubungan. Contohnya pabrik gula yang tidak berguna tanpa tebu dari lahan di sekitarnya.',
        },
      ),

      h2('1. Kenapa perusahaan ada'),
      p(
        'Menurut halaman fakta Nobel, Coase lahir di pinggiran London pada 1910, meraih gelar sarjana perdagangan dari London School of Economics pada 1932, dan bekerja di berbagai universitas di Inggris dan Amerika. Siaran pers Nobel 1991 menulis bahwa sebelumnya analisis ekonomi menganggap struktur kelembagaan sebagai sesuatu yang sudah ada. Keberadaan perusahaan dianggap jelas dengan sendirinya, dan hukum dianggap latar dari luar.',
      ),
      p(
        'Dalam kajian besar pertamanya, The Nature of the Firm, Coase mengajukan dua pertanyaan. Kenapa ada organisasi seperti perusahaan, dan kenapa setiap perusahaan punya ukuran tertentu? Teori harga menunjukkan bahwa pasar bisa mengoordinasikan sumber daya, tetapi sebagian besar sumber daya justru sengaja tidak dikoordinasikan lewat harga, melainkan diatur di dalam perusahaan.',
      ),
      code(
        'text',
        `
        "If transaction costs were zero, no firms would arise. All allocation
        would take place through simple contracts between individuals."

        Terjemahan penulis:
        "Bila biaya transaksi nol, tidak akan ada perusahaan. Semua pembagian
        sumber daya akan berlangsung lewat kontrak sederhana antarindividu."
        `,
        { caption: 'Siaran pers Nobel Ekonomi 1991. Terjemahan ditulis penulis materi ini.' },
      ),
      p(
        'Menurut siaran pers itu, perusahaan muncul ketika sebuah kegiatan lebih murah dilakukan di dalam perusahaan, dihitung dari biaya produksi, kontrak, dan administrasi, daripada lewat jual beli di pasar. Perusahaan membesar sampai titik ketika satu kegiatan tambahan lebih mahal dilakukan di dalam daripada lewat kontrak di pasar. Perusahaan sendiri, dalam pandangan Coase, adalah kumpulan kontrak terbuka seperti kontrak kerja, yang terhubung ke dunia luar lewat kontrak yang rinci untuk membeli bahan, menjual hasil, dan meminjam uang.',
      ),

      h2('2. Institusi sebagai aturan main'),
      p(
        'Siaran pers Nobel 1993 memberi hadiah kepada Robert Fogel dan Douglass North karena memperbarui penelitian sejarah ekonomi dengan teori ekonomi dan metode kuantitatif untuk menjelaskan perubahan ekonomi dan kelembagaan. Menurut halaman fakta Nobel, North lahir di Cambridge, Massachusetts, pada 1920 dan menyelesaikan doktor di University of California pada 1952.',
      ),
      p(
        'Menurut siaran pers itu, kajian North tahun 1968 tentang produktivitas pelayaran samudra menunjukkan bahwa perubahan organisasi berperan lebih besar daripada perubahan teknik. Dalam buku-bukunya tahun 1971, 1973, dan 1981 North menunjukkan peran institusi, termasuk hak milik. Intinya, institusi baru muncul ketika kelompok dalam masyarakat melihat peluang keuntungan yang tidak mungkin diraih di bawah institusi yang berlaku.',
      ),
      code(
        'text',
        `
        "Institutions provide the basic structure by which human beings
        throughout history have created order and attempted to reduce
        uncertainty in exchange."

        Terjemahan penulis:
        "Institusi menyediakan struktur dasar yang dipakai manusia sepanjang
        sejarah untuk menciptakan keteraturan dan berusaha mengurangi
        ketidakpastian dalam pertukaran."
        `,
        {
          caption:
            'Kalimat North dari bukunya tahun 1990, dikutip siaran pers Nobel Ekonomi 1993. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Menurut siaran pers yang sama, bersama teknologi, institusi menentukan biaya transaksi dan biaya produksi, sehingga menentukan apakah sebuah kegiatan ekonomi menguntungkan dan bisa dijalankan. Perubahan institusi yang besar berjalan pelan karena institusi lahir dari perubahan sejarah yang membentuk perilaku orang. Makin besar ketidakpastian kelembagaan, makin besar biaya transaksi. Pertanyaan North tentang kenapa sebagian negara kaya dan yang lain miskin dilanjutkan para peraih Nobel 2024 di sub-bab 2.4 Makroekonomi.',
      ),

      h2('3. Pasar, hierarki, dan kekhususan aset'),
      p(
        'Menurut siaran pers Nobel 2009, Oliver Williamson lahir pada 1932 di Superior, Wisconsin, dan meraih doktor ekonomi dari Carnegie Mellon University pada 1963. Ia berpendapat bahwa pasar dan organisasi hierarkis seperti perusahaan adalah dua struktur tata kelola yang berbeda dalam menyelesaikan konflik kepentingan. Kelemahan pasar adalah tawar-menawar dan perselisihan. Kelemahan perusahaan adalah wewenang, yang meredam pertengkaran, bisa disalahgunakan.',
      ),
      p(
        'Pasar yang bersaing bekerja cukup baik karena pembeli dan penjual bisa beralih ke mitra lain bila berselisih. Ketika persaingan terbatas, perusahaan lebih cocok menyelesaikan konflik daripada pasar.',
      ),
      code(
        'text',
        `
        "A key prediction of Williamson's theory, which has also been
        supported empirically, is therefore that the propensity of economic
        agents to conduct their transactions inside the boundaries of a firm
        increases along with the relationship-specific features of their
        assets."

        Terjemahan penulis:
        "Karena itu, ramalan penting teori Williamson, yang juga didukung bukti
        empiris, adalah bahwa kecenderungan pelaku ekonomi menjalankan
        transaksinya di dalam batas perusahaan meningkat seiring makin
        khususnya aset mereka bagi hubungan tertentu."
        `,
        { caption: 'Siaran pers Nobel Ekonomi 2009. Terjemahan ditulis penulis materi ini.' },
      ),

      h2('Coba sendiri'),
      p(
        'Sebuah pabrik butuh 1.000 ton bahan per musim. Di pasar harganya Rp500.000 per ton, ditambah biaya mencari penjual, menawar, dan memeriksa mutu Rp80.000 per ton. Bila dibuat sendiri, biaya produksinya Rp520.000 per ton ditambah biaya mengawasi pekerja Rp40.000 per ton. Mana yang lebih murah menurut logika Coase, dan pada biaya transaksi pasar berapa keduanya sama?',
      ),
      code(
        'text',
        `
        Beli di pasar     (500.000 + 80.000) × 1.000 = 580.000.000 rupiah
        Buat sendiri      (520.000 + 40.000) × 1.000 = 560.000.000 rupiah

        Buat sendiri lebih murah 20.000.000 rupiah
        Keduanya sama bila biaya transaksi pasar 560.000 − 500.000 = 60.000 per ton
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi penulis materi ini.' },
      ),
      p(
        'Biaya produksi di pasar lebih murah, tetapi setelah biaya transaksi dihitung, membuat sendiri yang menang. Bila biaya transaksi pasar turun di bawah Rp60.000 per ton, misalnya karena ada pemasok tetap yang terpercaya, keputusannya berbalik.',
      ),

      h2('Rangkuman'),
      ul(
        'Coase menunjukkan bahwa teori lama hanya menghitung biaya produksi dan pengangkutan, padahal membuat dan menjalankan kontrak serta mengelola organisasi juga berbiaya.',
        'Perusahaan muncul ketika kegiatan lebih murah diatur di dalam daripada lewat pasar, dan bila biaya transaksi nol tidak akan ada perusahaan.',
        'Menurut North, institusi menyediakan struktur dasar untuk menciptakan keteraturan dan mengurangi ketidakpastian, berubah pelan, dan bersama teknologi menentukan biaya transaksi.',
        'Williamson menunjukkan bahwa pasar dan perusahaan adalah dua cara menyelesaikan konflik, dan transaksi makin sering dilakukan di dalam perusahaan bila asetnya makin khusus.',
        'Pabrik gula Kediri menyewa sawah dan menanam sendiri, dan aturan kolonial membatasi tebu rakyat sampai aturan itu dihapus sesudah kemerdekaan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Buku sejarah Bank Indonesia tentang Kediri mencatat bagaimana pabrik gula memperoleh tebunya. Tabel 1.5 buku itu, dari kajian William O’Malley, menunjukkan pabrik gula yang bekerja untuk pemerintah pada 1870 sampai 1890.',
      ),
      table(
        [
          'Tahun',
          'Jumlah pabrik',
          'Area yang diatur pemerintah',
          'Tanah rakyat yang ditanami tebu',
          'Tanah sewaan perkebunan',
        ],
        [
          ['1870', '6', '1.348', 'tidak ada', 'tidak ada'],
          ['1875', '4', '1.348', '50', '6'],
          ['1880', '6', '1.244', '23', '197'],
          ['1885', '6', '724', '153', '1.072'],
          ['1890', '6', '206', '168', '1.980'],
        ],
        'Area dalam hektar. Tabel 1.5 buku Bank Indonesia Institute tentang Kediri, 2022.',
      ),
      p(
        'Dalam dua dasawarsa, area yang diatur pemerintah menyusut dari 1.348 menjadi 206 hektar, sementara tanah sewaan perkebunan naik dari tidak tercatat pada 1870 dan 6 hektar pada 1875 menjadi 1.980 hektar. Menurut buku itu, perkebunan swasta memperoleh tanah dengan dua cara, yaitu hak erfpacht berjangka 75 tahun dari pemerintah, dan sewa dari petani. Di Distrik Pare, setiap 18 bulan sepertiga sawah desa diserahkan kepada pabrik untuk ditanami tebu. Pabrik gula tidak berguna tanpa tebu dari sekitarnya, aset yang sangat khusus dalam bahasa Williamson, dan pabrik memilih menguasai penanamannya sendiri daripada membeli tebu dari petani di pasar.',
      ),
      p(
        'Buku yang sama mencatat apa yang terjadi ketika aturan berubah. Luas tebu rakyat di Jawa Timur, dengan Kediri sebagai daerah terpenting, mencapai 11.216 hektar pada akhir 1950, 15.699 hektar pada akhir 1951, dan diperkirakan 20.000 hektar pada 1952. Jadi luasnya naik 39,97 persen dalam setahun. Menurut buku itu, salah satu alasannya adalah dihapusnya aturan masa Hindia Belanda yang mewajibkan izin tanam dan giling, melarang tebu rakyat di dekat tebu milik pabrik, dan melarang mesin penggiling di atas 10 pk. Ini contoh yang dibayangkan North, yaitu kegiatan baru tumbuh ketika aturan yang menghalanginya dicabut. Buku itu juga menyebut bimbingan teknis dan alasan lain, jadi kenaikan itu tidak bisa disebut hasil satu aturan saja.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Teori biaya transaksi sering dianggap sekadar soal ongkos administrasi.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Perusahaan ada karena produksi besar-besaran lebih murah"',
            'Pabrik besar memang efisien',
            'Coase bertanya kenapa produksi besar itu diatur di dalam satu perusahaan, bukan lewat kontrak di pasar. Jawabannya biaya transaksi',
          ],
          [
            '"Institusi hanya undang-undang"',
            'Undang-undang paling mudah dilihat',
            'Menurut siaran pers Nobel 1993, North juga menekankan faktor ideologis dan nonekonomi, dan institusi berubah pelan karena membentuk perilaku orang',
          ],
          [
            '"Pasar selalu lebih baik daripada perusahaan"',
            'Pasar bersaing efisien',
            'Menurut Williamson keduanya punya kelemahan. Pasar menimbulkan tawar-menawar, perusahaan menimbulkan penyalahgunaan wewenang, dan pilihannya bergantung pada kekhususan aset',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat memakai logika Coase biasanya terjadi pada biaya yang dihitung.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan harga pasar dengan biaya produksi sendiri saja',
            'Itu biaya yang tercatat',
            'Biaya transaksi pasar dan biaya mengelola di dalam perusahaan harus ikut dihitung. Dalam contoh, harga pasar lebih murah tetapi membuat sendiri lebih hemat Rp20.000.000',
          ],
          [
            'Menjumlahkan perkiraan 1952 sebagai data pasti',
            'Angkanya ada di buku',
            'Buku Bank Indonesia menulis 20.000 hektar sebagai perkiraan, jadi kenaikan yang pasti hanya 1950 ke 1951',
          ],
          [
            'Menganggap tanah sewaan berarti tanah milik pabrik',
            'Pabrik yang menanam',
            'Hak milik bisa berupa hak pakai terbatas. Di Pare sawah disewa untuk jangka dua setengah tahun',
          ],
        ],
      ),

      references(
        {
          label: 'The Prize in Economics 1991, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1991/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1991',
          note: 'The Nature of the Firm, biaya transaksi, dan hak milik',
        },
        {
          label: 'Ronald H. Coase, Facts',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1991/coase/facts/',
          source: 'NobelPrize.org',
          note: 'Riwayat singkat Coase',
        },
        {
          label: 'The Prize in Economics 1993, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1993/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1993',
          note: 'North dan institusionalisme baru',
        },
        {
          label: 'Douglass C. North, Facts',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1993/north/facts/',
          source: 'NobelPrize.org',
          note: 'Riwayat singkat North',
        },
        {
          label: 'The Prize in Economic Sciences 2009, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2009/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 2009',
          note: 'Williamson, pasar dan hierarki, dan kekhususan aset',
        },
        {
          label:
            'Membangun Kemakmuran di Pedalaman, Bank Indonesia dalam Perkembangan Ekonomi Kediri',
          href: 'https://www.bi.go.id/id/bi-institute/publikasi/Documents/Buku_Seri_Sejarah_Heritage_KPw_BI_Kediri.pdf',
          source: 'Bank Indonesia Institute, Seri Buku Sejarah dan Heritage, 2022',
          note: 'Tabel 1.5, sewa sawah di Pare, dan tebu rakyat 1950 sampai 1952',
        },
      ),
    ],
  ),

  written(
    'rasionalitas-terbatas-dan-ekonomi-perilaku',
    'Rasionalitas Terbatas dan Ekonomi Perilaku',
    11,
    'Herbert Simon dan pengambil keputusan yang mencari pilihan memuaskan menurut siaran pers Nobel 1978, jalan pintas berpikir dan hukum bilangan kecil menurut penjelasan Nobel 2002, teori prospek Kahneman dan Tversky dengan titik acuan dan keengganan rugi, kaitannya dengan Thaler dan Veblen, serta jarak antara memakai dan memahami produk keuangan menurut Survei Nasional Literasi dan Inklusi Keuangan 2026.',
    [
      p(
        'Menurut Survei Nasional Literasi dan Inklusi Keuangan tahun 2026, 93,61 persen penduduk Indonesia memakai produk atau layanan keuangan, tetapi indeks literasi keuangannya 69,57 persen. Banyak orang menabung, meminjam, atau membayar premi tanpa memahami sepenuhnya produk yang mereka pakai. Teori ekonomi lama membayangkan pengambil keputusan yang tahu semua akibat pilihannya. Para peneliti dalam sub-bab ini menunjukkan bahwa manusia sungguhan memutuskan dengan pengetahuan dan kemampuan berhitung yang terbatas.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Herbert Simon dan Daniel Kahneman dibaca lewat siaran pers Nobel Ekonomi 1978 dan 2002, penjelasan populer Nobel 2002, dan halaman fakta Simon. Tiga sifat manusia menurut Richard Thaler sudah dibahas di sub-bab 1.5 Mikroekonomi. Data Indonesia berasal dari siaran pers bersama OJK, LPS, dan BPS tanggal 11 Agustus 2026 tentang hasil survei tersebut, dan dari siaran pers OJK dan BPS tanggal 2 Mei 2025 tentang survei tahun sebelumnya.',
      ),

      terms(
        {
          term: 'rasionalitas terbatas (bounded rationality)',
          meaning:
            'Kemampuan bertindak rasional yang dibatasi kurangnya pengetahuan tentang semua akibat keputusan dan oleh ikatan pribadi dan sosial, menurut siaran pers Nobel 1978 tentang Herbert Simon. Contohnya pemilik toko yang memilih pemasok pertama yang cukup baik tanpa membandingkan semua pemasok.',
        },
        {
          term: 'pilihan yang memuaskan (satisficing)',
          meaning:
            'Menurut siaran pers yang sama, ketika pengambil keputusan tidak bisa memilih yang terbaik, mereka harus puas dengan pilihan yang memadai. Contohnya perusahaan yang mencari jalan keluar yang bisa diterima untuk masalah mendesak, bukan laba setinggi mungkin.',
        },
        {
          term: 'heuristik (heuristics)',
          meaning:
            'Jalan pintas berpikir atau aturan praktis yang dipakai orang ketika tidak mampu menganalisis keputusan rumit sepenuhnya, menurut penjelasan Nobel 2002. Contohnya menilai sebuah reksa dana dari dua tahun hasil terakhirnya saja.',
        },
        {
          term: 'teori prospek (prospect theory)',
          meaning:
            'Teori keputusan dalam ketidakpastian dari Kahneman dan Tversky, yang menekankan bahwa orang lebih peka terhadap selisih dari titik acuan daripada terhadap hasil mutlaknya. Contohnya rasa rugi kehilangan Rp100.000 yang lebih kuat daripada rasa senang menemukan Rp100.000.',
        },
        {
          term: 'literasi dan inklusi keuangan (financial literacy and inclusion)',
          meaning:
            'Menurut siaran pers OJK, LPS, dan BPS, literasi diukur dari pengetahuan, keterampilan, keyakinan, sikap, dan perilaku, sedangkan inklusi diukur dari penggunaan produk dan layanan jasa keuangan. Contohnya orang yang punya rekening bank tetapi tidak tahu simpanannya dijamin.',
        },
      ),

      h2('1. Simon dan pengambil keputusan yang tidak serba tahu'),
      p(
        'Menurut halaman fakta Nobel, Herbert Simon lahir di Milwaukee pada 15 Juni 1916, belajar di University of Chicago, meraih doktor ilmu politik pada 1943, dan bekerja di Carnegie Mellon University saat menerima Nobel 1978. Siaran pers Nobel 1978 menyebut karyanya meliputi ilmu politik, administrasi, psikologi, dan ilmu informasi, tetapi ia terutama seorang ekonom dalam arti luas, yang namanya terkait dengan struktur dan pengambilan keputusan dalam organisasi ekonomi.',
      ),
      p(
        'Dalam buku Administrative Behavior tahun 1947, menurut siaran pers itu, Simon menggambarkan perusahaan sebagai sistem yang menyesuaikan diri, terdiri dari unsur fisik, pribadi, dan sosial yang disatukan jaringan komunikasi. Yang baru adalah penolakannya terhadap anggapan teori lama tentang pengusaha yang serba tahu, rasional, dan memaksimalkan laba.',
      ),
      code(
        'text',
        `
        "Since these decision-makers cannot choose the best alternative, as
        can the classic entrepreneur, they have to be content with a
        satisfactory alternative."

        Terjemahan penulis:
        "Karena para pengambil keputusan ini tidak bisa memilih alternatif
        terbaik seperti pengusaha dalam teori klasik, mereka harus puas dengan
        alternatif yang memadai."
        `,
        { caption: 'Siaran pers Nobel Ekonomi 1978. Terjemahan ditulis penulis materi ini.' },
      ),
      p(
        'Siaran pers itu mengakui bahwa teori Simon kurang elegan dan kurang cocok untuk analisis perekonomian secara keseluruhan dibanding teori laba maksimum, tetapi memberi kemungkinan lebih besar untuk memahami dan meramalkan di banyak bidang, misalnya pembagian akses informasi dalam perusahaan, pemilihan portofolio investasi, dan pemilihan negara tujuan investasi asing.',
      ),

      h2('2. Jalan pintas berpikir'),
      p(
        'Siaran pers Nobel 2002 memberi hadiah kepada Daniel Kahneman karena memadukan wawasan psikologi ke dalam ilmu ekonomi, terutama tentang penilaian dan keputusan dalam ketidakpastian. Menurut siaran pers itu, Kahneman lahir pada 1934 di Tel Aviv dan meraih doktor dari University of California, Berkeley, pada 1961. Penelitiannya bersama Amos Tversky, yang meninggal pada 1996.',
      ),
      p(
        'Menurut penjelasan populer Nobel 2002, Kahneman dan Tversky menunjukkan bahwa orang tidak mampu menganalisis sepenuhnya keputusan rumit yang akibatnya tidak pasti, sehingga bersandar pada jalan pintas. Dalam satu percobaan terkenal, peserta menganggap sama mungkinnya bahwa pada suatu hari lebih dari 60 persen bayi yang lahir adalah laki-laki, di rumah sakit kecil yang sedikit kelahirannya maupun di rumah sakit besar. Padahal makin besar sampel, makin kecil peluang hasilnya menyimpang jauh dari separuh. Penjelasan itu menyebutnya hukum bilangan kecil, lawan dari hukum bilangan besar dalam teori peluang.',
      ),
      p(
        'Penjelasan yang sama memberi contoh dari keuangan. Investor yang melihat seorang manajer dana mengalahkan indeks dua tahun berturut-turut bisa menyimpulkan manajer itu lebih cakap, padahal bukti statistiknya jauh lebih lemah. Jalan pintas lain adalah keterwakilan. Ketika seseorang digambarkan tertarik pada politik dan suka berdebat, kebanyakan peserta menebak ia anggota parlemen, walaupun pedagang jauh lebih banyak jumlahnya dalam populasi.',
      ),

      h2('3. Teori prospek'),
      p(
        'Menurut penjelasan populer Nobel 2002, sumbangan Kahneman yang paling berpengaruh menyangkut keputusan dalam ketidakpastian. Orang jauh lebih peka terhadap selisih hasil dari titik acuan, sering kali keadaan sekarang, daripada terhadap hasil mutlaknya. Kebanyakan orang juga lebih enggan rugi daripada tertarik pada untung yang sama besar. Temuan ini bertentangan dengan teori lama tentang memaksimalkan utilitas harapan.',
      ),
      p(
        'Teori prospek disusun untuk menjelaskan perilaku yang tampak aneh menurut teori lama. Penjelasan itu menyebut tiga contoh, yaitu kesediaan membeli asuransi kecil yang mahal untuk alat rumah tangga, kesediaan berkendara jauh demi potongan beberapa dolar untuk barang murah tetapi tidak untuk barang mahal dengan potongan yang sama, dan keengganan mengurangi konsumsi ketika ada kabar buruk tentang pendapatan seumur hidup. Percobaan mug Thaler dan Kahneman tentang endowment effect di sub-bab 1.5 Mikroekonomi adalah contoh lain dari keengganan rugi.',
      ),
      p(
        'Penjelasan populer itu menutup dengan tiga konsep, yaitu rasionalitas terbatas, kepentingan diri yang terbatas, dan kendali diri yang terbatas, sebagai faktor penting di balik banyak gejala ekonomi. Ketiganya hampir sama dengan tiga sifat yang dibahas Thaler di sub-bab 1.5 Mikroekonomi. Garis pemikirannya bisa ditarik dari gugatan Veblen tahun 1898 terhadap manusia sebagai kalkulator kilat di sub-bab 8.1, ke Simon, Kahneman, dan Thaler.',
      ),

      h2('Coba sendiri'),
      p(
        'Ganti bayi dengan uang logam. Bila sebuah uang logam dilempar 5 kali, berapa peluang lebih dari 60 persen hasilnya angka, yaitu 4 atau 5 kali? Hitung dengan membilang kemungkinannya.',
      ),
      code(
        'text',
        `
        Semua kemungkinan hasil 5 lemparan     2 pangkat 5 = 32
        Tepat 4 angka                          5 cara
        Tepat 5 angka                          1 cara
        Peluang lebih dari 60 persen angka     6 ÷ 32 = 18,75 persen
        `,
        { caption: 'Jawaban Coba sendiri.' },
      ),
      table(
        ['Banyaknya lemparan', 'Peluang lebih dari 60 persen angka'],
        [
          ['5', '18,75 persen'],
          ['10', '17,19 persen'],
          ['20', '13,16 persen'],
          ['50', '5,95 persen'],
          ['100', '1,76 persen'],
        ],
        'Dihitung penulis materi ini dengan membilang semua kombinasi.',
      ),
      image(
        '/images/ekonomi/hukum-bilangan-kecil.png',
        'Diagram batang peluang lebih dari 60 persen hasil angka menurut banyaknya lemparan uang logam. Batang untuk 5 lemparan 18,75 persen, 10 lemparan 17,19 persen, 20 lemparan 13,16 persen, 50 lemparan 5,95 persen, dan 100 lemparan 1,76 persen.',
        640,
        440,
        'Makin besar sampel, makin kecil peluang hasilnya menyimpang jauh dari separuh. Dihitung penulis materi ini, digambar dengan matplotlib.',
      ),
      p(
        'Dengan 5 lemparan, peluangnya hampir satu banding lima. Dengan 100 lemparan, kurang dari dua persen. Rumah sakit kecil jauh lebih sering mencatat hari dengan lebih dari 60 persen bayi laki-laki daripada rumah sakit besar, dan inilah yang tidak terlihat oleh para peserta percobaan.',
      ),

      h2('Rangkuman'),
      ul(
        'Menurut siaran pers Nobel 1978, Simon menolak gambaran pengusaha yang serba tahu dan memaksimalkan laba, karena pengambil keputusan dibatasi pengetahuan dan ikatan sosial sehingga puas dengan pilihan yang memadai.',
        'Kahneman dan Tversky menunjukkan bahwa dalam ketidakpastian orang memakai jalan pintas yang secara sistematis bertentangan dengan teori peluang, misalnya hukum bilangan kecil dan keterwakilan.',
        'Teori prospek menyatakan orang menilai hasil dari titik acuan dan lebih enggan rugi daripada tertarik pada untung yang sama besar.',
        'Rasionalitas, kepentingan diri, dan kendali diri yang terbatas menghubungkan Simon, Kahneman, dan Thaler, dan gugatannya sudah dimulai Veblen pada 1898.',
        'Survei 2026 mencatat inklusi keuangan 93,61 persen tetapi literasi 69,57 persen, sedangkan untuk keuangan syariah urutannya terbalik.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Siaran pers bersama OJK, LPS, dan BPS tanggal 11 Agustus 2026 memuat beberapa angka yang memperlihatkan jarak antara tahu dan memakai.',
      ),
      table(
        ['Ukuran', 'Literasi', 'Inklusi', 'Selisih inklusi dikurangi literasi'],
        [
          ['Nasional 2026', '69,57', '93,61', '24,04'],
          ['Perkotaan', '72,54', '95,47', '22,93'],
          ['Perdesaan', '64,42', '90,39', '25,97'],
          ['Keuangan syariah', '43,07', '13,24', '-29,83'],
          ['Perbankan', '66,46', '70,64', '4,18'],
        ],
        'Indeks dalam persen dari siaran pers SNLIK 2026, selisih dihitung penulis materi ini.',
      ),
      p(
        'Secara nasional, sedikitnya 24 dari setiap 100 penduduk memakai produk keuangan tanpa memenuhi ukuran literasi, karena selisih itu hanya batas bawah bila semua yang melek keuangan juga memakai produknya. Siaran pers yang sama mencatat 62,51 persen pemilik rekening tahu simpanannya dijamin, tetapi hanya 46,31 persen yang mengenal LPS. Ini sejalan dengan gambaran Simon tentang orang yang memutuskan dengan pengetahuan terbatas. Keuangan syariah menunjukkan arah sebaliknya, 43,07 persen memenuhi ukuran literasi syariah tetapi hanya 13,24 persen memakai produknya, jadi pengetahuan saja tidak cukup mendorong orang mengubah kebiasaannya.',
      ),
      p(
        'Kesimpulan ini perlu dibatasi. Survei itu mengukur pengetahuan dan pemakaian, bukan jalan pintas berpikir atau keengganan rugi, jadi ia tidak menguji teori Kahneman. Angka nasional 2026 juga dibandingkan siaran pers itu dengan 66,64 dan 92,74 persen untuk 2025 dari Metode Cakupan DNKI. Menurut siaran pers 2 Mei 2025, metode lain untuk tahun yang sama, Metode Keberlanjutan dengan sembilan sektor jasa keuangan, memberi 66,46 dan 80,51 persen.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Ekonomi perilaku sering dibaca sebagai bukti bahwa manusia bodoh.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Ekonomi perilaku membuktikan manusia tidak rasional"',
            'Percobaannya menunjukkan banyak kesalahan',
            'Penjelasan Nobel 2002 menyebut asumsi rasionalitas dipertanyakan dalam beberapa situasi keputusan, terutama yang rumit dan tidak pasti',
          ],
          [
            '"Menurut Simon perusahaan tidak mencari untung"',
            'Ia menolak teori laba maksimum',
            'Simon menyatakan perusahaan mencari jalan keluar yang bisa diterima karena pengambil keputusan tidak bisa menemukan yang terbaik',
          ],
          [
            '"Jalan pintas berpikir selalu salah"',
            'Contoh yang dibahas berupa kesalahan',
            'Jalan pintas dipakai karena analisis penuh tidak mungkin. Penjelasan Nobel menyoroti kasus ketika jalan pintas itu menyimpang secara sistematis',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat membaca survei literasi biasanya terjadi pada metode dan arti indeksnya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan angka 2026 dengan 66,46 dan 80,51 persen untuk 2025',
            'Angka itu juga resmi untuk 2025',
            'Siaran pers 2026 membandingkan dengan 66,64 dan 92,74 persen dari Metode Cakupan DNKI, yang memasukkan BPJS dan lembaga jasa keuangan lain',
          ],
          [
            'Membaca inklusi 93,61 persen sebagai pemakaian banyak produk',
            'Angkanya tinggi',
            'Inklusi diukur dari pemakaian produk atau layanan jasa keuangan, satu produk sudah cukup',
          ],
          [
            'Menyimpulkan hasil percobaan dari sampel kecil',
            'Hasilnya tampak meyakinkan',
            'Dengan 5 lemparan, peluang lebih dari 60 persen angka 18,75 persen, dengan 100 lemparan hanya 1,76 persen',
          ],
        ],
      ),

      references(
        {
          label: 'The Prize in Economics 1978, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1978/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1978',
          note: 'Simon, Administrative Behavior, dan pilihan yang memuaskan',
        },
        {
          label: 'Herbert A. Simon, Facts',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1978/simon/facts/',
          source: 'NobelPrize.org',
          note: 'Riwayat singkat Simon',
        },
        {
          label: 'The Prize in Economic Sciences 2002, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2002/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 2002',
          note: 'Kahneman, teori prospek, dan heuristik',
        },
        {
          label: 'The 2002 Prize in Economic Sciences, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2002/popular-information/',
          source: 'NobelPrize.org, penjelasan populer Hadiah Ekonomi 2002',
          note: 'Hukum bilangan kecil, keterwakilan, dan teori prospek',
        },
        {
          label: 'Indeks Literasi dan Inklusi Keuangan Masyarakat Meningkat',
          href: 'https://ojk.go.id/id/berita-dan-kegiatan/siaran-pers/Pages/Hasil-SNLIK-Tahun-2026.aspx',
          source: 'Siaran pers bersama OJK, LPS, dan BPS, 11 Agustus 2026',
          note: 'Indeks literasi dan inklusi keuangan menurut wilayah, jenis keuangan, dan sektor',
        },
        {
          label:
            'OJK dan BPS Umumkan Hasil Survei Nasional Literasi dan Inklusi Keuangan (SNLIK) Tahun 2025',
          href: 'https://ojk.go.id/id/berita-dan-kegiatan/siaran-pers/Pages/OJK-dan-BPS-Umumkan-Hasil-Survei-Nasional-Literasi-Dan-Inklusi-Keuangan-SNLIK-Tahun-2025.aspx',
          source: 'Siaran pers bersama OJK dan BPS, 2 Mei 2025',
          note: 'Metode Keberlanjutan dan Metode Cakupan DNKI',
        },
      ),
    ],
  ),
];
