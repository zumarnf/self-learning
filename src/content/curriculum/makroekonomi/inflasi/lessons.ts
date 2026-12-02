import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Makroekonomi — Chapter 4, five lessons.
 *
 * Inflation as BPS measures it and what it does to households. Official figures come from the BPS
 * consumer price release for October 2026 (BRS No. 102/11/Th. XXIX), the monthly releases from May 2024
 * to February 2025 with the BRS of February 2025, the BPS release list, Bank Indonesia's inflation and
 * inflation target pages, its Seri Kebanksentralan No. 13, 22, and 23, the BI-Rate press release of
 * November 2026, the Sakernas releases of August 2025 and 2026, Pasal 26 of PP 36/2021 as last amended
 * by PP 49/2025, the Deutsche Bundesbank's page on the history of inflation, and two Ministry of Energy
 * press releases on the electricity discount of January and February 2025. Illustrations are labelled:
 * the Sari family's shopping basket, Pak Darto's pension, Sari's deposit, and Rp1 juta over 20 years.
 *
 * OpenStax is cited by section title only (planning.md, K18). plans/jalur-ekonomi/hitung/makro4.py
 * recomputes every result and checks every official figure against the dated copies in sumber/.
 */
export const lessons: LessonDraft[] = [
  written(
    'ihk-dan-cara-menghitung-inflasi',
    'IHK dan Cara Menghitung Inflasi',
    11,
    'Arti inflasi menurut Bank Indonesia, keranjang belanja tetap dan cara menyusun indeks harga, Indeks Harga Konsumen BPS dengan tahun dasar 2022, tiga cara membandingkan IHK yaitu month-to-month, year-to-date, dan year-on-year, serta inflasi Indonesia setiap tahun dari 2001 sampai 2025.',
    [
      p(
        'Ibu Sari mencatat belanja rutin keluarganya setiap bulan. Setahun lalu beras, minyak goreng, bensin, dan kopi susu untuk sebulan menghabiskan Rp800.000. Sekarang barang yang sama persis menghabiskan Rp828.000. Harga bensin tidak berubah, harga beras naik cukup banyak, dan kopi susu naik sedikit. Berapa sebenarnya kenaikan harga yang dirasakan keluarga ini?',
      ),
      p(
        'Pertanyaan yang sama, dalam skala seluruh negeri, dijawab BPS setiap awal bulan lewat Indeks Harga Konsumen. Sub-bab ini membahas cara angka itu disusun dan tiga cara membaca perubahannya.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Keranjang belanja keluarga Sari adalah ilustrasi. Definisi inflasi berasal dari halaman Inflasi Bank Indonesia. Angka Indonesia berasal dari Berita Resmi Statistik BPS No. 102/11/Th. XXIX tanggal 2 November 2026 tentang perkembangan Indeks Harga Konsumen Oktober 2026, dan inflasi setiap tahun dari 2001 sampai 2025 dari tabel target inflasi Bank Indonesia.',
      ),

      terms(
        {
          term: 'inflasi (inflation)',
          meaning:
            'Menurut Bank Indonesia, kenaikan harga barang dan jasa secara umum dan terus menerus dalam jangka waktu tertentu. Contohnya inflasi Indonesia 3,23 persen dari Oktober 2025 ke Oktober 2026.',
        },
        {
          term: 'deflasi (deflation)',
          meaning:
            'Kebalikan inflasi, yaitu penurunan harga barang dan jasa secara umum. Contohnya Februari 2025, ketika tingkat harga 0,09 persen lebih rendah daripada Februari 2024.',
        },
        {
          term: 'keranjang belanja (market basket)',
          meaning:
            'Sekumpulan barang dan jasa dengan jumlah tetap yang dipakai untuk mengukur perubahan harga. Contohnya 20 kilogram beras, 4 liter minyak goreng, 30 liter bensin, dan 8 gelas kopi susu sebulan.',
        },
        {
          term: 'Indeks Harga Konsumen (consumer price index, IHK)',
          meaning:
            'Biaya keranjang belanja suatu periode dibagi biaya keranjang yang sama pada tahun dasar, dikali 100. Contohnya IHK Oktober 2026 sebesar 112,56.',
        },
        {
          term: 'tahun dasar (base year)',
          meaning:
            'Periode yang IHK-nya ditetapkan 100 sebagai pembanding. Contohnya tahun 2022 untuk IHK BPS sekarang.',
        },
        {
          term: 'inflasi month-to-month (month-to-month inflation)',
          meaning:
            'Perubahan IHK suatu bulan dibanding bulan sebelumnya. Contohnya 0,22 persen pada Oktober 2026 dibanding September 2026.',
        },
        {
          term: 'inflasi year-to-date (year-to-date inflation)',
          meaning:
            'Perubahan IHK suatu bulan dibanding Desember tahun sebelumnya. Contohnya 2,40 persen pada Oktober 2026 dibanding Desember 2025.',
        },
        {
          term: 'inflasi year-on-year (year-on-year inflation)',
          meaning:
            'Perubahan IHK suatu bulan dibanding bulan yang sama tahun sebelumnya, yang biasa disebut inflasi tahunan. Contohnya 3,23 persen pada Oktober 2026 dibanding Oktober 2025.',
        },
      ),

      h2('1. Umum dan terus menerus'),
      p(
        'Bank Indonesia mendefinisikan inflasi sebagai kenaikan harga barang dan jasa secara umum dan terus menerus dalam jangka waktu tertentu. Dua kata kuncinya adalah umum dan terus menerus. Kenaikan harga satu atau dua barang saja, misalnya cabai yang mahal karena gagal panen, belum disebut inflasi kecuali kenaikannya meluas atau ikut menaikkan harga barang lain.',
      ),
      p(
        'Karena itu inflasi tidak diukur dari satu harga, tetapi dari sekumpulan harga sekaligus. Masalahnya, harga-harga itu bisa bergerak ke arah berbeda. Dalam satu bulan beras bisa naik, telur turun, dan tarif listrik tetap. Cara menggabungkannya adalah keranjang belanja.',
      ),

      h2('2. Keranjang belanja keluarga Sari'),
      p(
        'Bayangkan keluarga Sari membeli barang yang sama setiap bulan. Jumlahnya dibuat tetap, sehingga satu-satunya yang berubah dari tahun dasar ke tahun ini adalah harga.',
      ),
      table(
        [
          'Barang',
          'Jumlah sebulan',
          'Harga tahun dasar',
          'Biaya tahun dasar',
          'Harga tahun ini',
          'Biaya tahun ini',
        ],
        [
          ['Beras', '20 kilogram', 'Rp14.000', 'Rp280.000', 'Rp15.000', 'Rp300.000'],
          ['Minyak goreng', '4 liter', 'Rp20.000', 'Rp80.000', 'Rp21.000', 'Rp84.000'],
          ['Bensin', '30 liter', 'Rp10.000', 'Rp300.000', 'Rp10.000', 'Rp300.000'],
          ['Kopi susu', '8 gelas', 'Rp17.500', 'Rp140.000', 'Rp18.000', 'Rp144.000'],
          ['Jumlah', '', '', 'Rp800.000', '', 'Rp828.000'],
        ],
        'Keranjang belanja sebulan keluarga Sari. Angkanya ilustrasi.',
      ),
      code(
        'text',
        `
        IHK tahun dasar = 800.000 ÷ 800.000 × 100 = 100,00
        IHK tahun ini   = 828.000 ÷ 800.000 × 100 = 103,50
        inflasi         = (103,50 ÷ 100,00 - 1) × 100 = 3,50 persen
        `,
        { caption: 'IHK dan inflasi keranjang keluarga Sari. Angkanya ilustrasi.' },
      ),
      p(
        'Biaya keranjang naik 3,50 persen walaupun tidak ada satu barang pun yang harganya naik tepat 3,50 persen. Beras naik sekitar 7,14 persen, minyak goreng 5,00 persen, kopi susu sekitar 2,86 persen, dan bensin tidak naik sama sekali. Angka 3,50 persen adalah rata-rata kenaikan itu yang ditimbang menurut besarnya belanja setiap barang. Bensin memakan Rp300.000 dari Rp800.000, sehingga harganya yang tetap ikut menahan angka inflasi.',
      ),

      h2('3. Kenapa jumlahnya dibuat tetap'),
      p(
        'Bila jumlah barang ikut berubah, biaya keranjang bisa naik karena keluarga membeli lebih banyak, bukan karena harga naik. Jumlah yang tetap memastikan perubahan biaya hanya mencerminkan perubahan harga. Buku Seri Kebanksentralan No. 22 terbitan Bank Indonesia menyebut IHK Indonesia dihitung dengan formula Laspeyres yang dimodifikasi, keluarga rumus yang memakai keranjang tetap seperti contoh di atas.',
      ),
      p(
        'Keranjang tetap juga punya kelemahan. Saat beras mahal, sebagian keluarga beralih ke beras yang lebih murah atau mengurangi pembelian, sedangkan keranjang tetap menganggap mereka tetap membeli 20 kilogram beras yang sama. Akibatnya IHK cenderung sedikit melebihkan kenaikan biaya hidup yang benar-benar dirasakan. Barang baru dan perbaikan mutu menimbulkan masalah serupa. Karena itu isi keranjang dan bobotnya diperbarui dari waktu ke waktu lewat survei tentang apa saja yang dibeli rumah tangga.',
      ),

      h2('4. IHK Indonesia'),
      p(
        'BPS menyusun IHK dengan prinsip yang sama dalam skala yang jauh lebih besar. Menurut BRS Oktober 2026, harga dipantau di 150 kabupaten dan kota. Menurut halaman Inflasi Bank Indonesia, barang dan jasanya dikelompokkan menjadi 11 kelompok pengeluaran menurut klasifikasi internasional COICOP 2018, mulai dari makanan, minuman, dan tembakau sampai perawatan pribadi dan jasa lainnya.',
      ),
      p(
        'Bobot setiap barang ditentukan lewat Survei Biaya Hidup, survei BPS tentang apa saja yang dibeli rumah tangga, seperti dijelaskan buku Seri Kebanksentralan No. 22. Tabel kabupaten dan kota dalam BRS Oktober 2026 menandai sampelnya dengan SBH2022, dan tahun dasar IHK sekarang adalah 2022. Artinya rata-rata IHK tahun 2022 ditetapkan 100, sehingga IHK Oktober 2026 sebesar 112,56 berarti biaya keranjang 12,56 persen lebih mahal daripada rata-rata 2022.',
      ),

      h2('5. Tiga cara membandingkan'),
      p(
        'IHK sebuah bulan bisa dibandingkan dengan tiga titik berbeda, dan BPS mengumumkan ketiganya setiap bulan. IHK Oktober 2025 sebesar 109,04, Desember 2025 sebesar 109,92, dan September 2026 sebesar 112,31.',
      ),
      code(
        'text',
        `
        year-on-year   = (112,56 ÷ 109,04 - 1) × 100 = 3,23 persen   terhadap Oktober 2025
        year-to-date   = (112,56 ÷ 109,92 - 1) × 100 = 2,40 persen   terhadap Desember 2025
        month-to-month = (112,56 ÷ 112,31 - 1) × 100 = 0,22 persen   terhadap September 2026
        `,
        {
          caption:
            'Tiga cara membandingkan IHK Oktober 2026, dari BRS BPS No. 102/11/Th. XXIX dan rilis IHK September 2026.',
        },
      ),
      p(
        'Ketiganya menjawab pertanyaan berbeda. Year-on-year membandingkan dengan bulan yang sama setahun lalu, sehingga pengaruh musim, misalnya musim panen atau bulan puasa, ikut terbanding dengan musim yang sama. Angka inilah yang biasa disebut inflasi tahunan, dan tabel target Bank Indonesia juga memakai year-on-year. Month-to-month menunjukkan gerak terbaru, tetapi mudah terpengaruh musim. Year-to-date menunjukkan kenaikan sejak akhir tahun lalu, dan pada bulan Desember angkanya sama dengan year-on-year.',
      ),

      h2('Coba sendiri'),
      p(
        'Bila tahun ini harga bensin naik menjadi Rp11.000 per liter sementara harga lain tetap seperti di tabel, berapa IHK dan inflasi keranjang keluarga Sari?',
      ),
      code(
        'text',
        `
        biaya bensin    = 30 × 11.000 = 330.000
        biaya keranjang = 300.000 + 84.000 + 330.000 + 144.000 = 858.000
        IHK             = 858.000 ÷ 800.000 × 100 = 107,25
        inflasi         = 7,25 persen
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Kenaikan harga bensin 10 persen menambah inflasi 3,75 poin, dari 3,50 menjadi 7,25 persen. Bensin berpengaruh besar karena porsinya 37,5 persen dari belanja tahun dasar. Kenaikan 10 persen pada minyak goreng, yang porsinya hanya 10 persen, akan menambah inflasi 1 poin saja. Sub-bab 4.2 membahas hitungan ini dengan nama andil.',
      ),

      h2('Rangkuman'),
      ul(
        'Inflasi adalah kenaikan harga barang dan jasa secara umum dan terus menerus, bukan kenaikan harga satu barang.',
        'IHK membandingkan biaya keranjang belanja tetap dengan biaya keranjang yang sama pada tahun dasar.',
        'Inflasi adalah rata-rata kenaikan harga yang ditimbang menurut porsi belanja setiap barang.',
        'IHK BPS memantau 150 kabupaten dan kota dan 11 kelompok pengeluaran, dengan tahun dasar 2022.',
        'Year-on-year membandingkan dengan bulan yang sama tahun lalu, year-to-date dengan Desember lalu, dan month-to-month dengan bulan sebelumnya.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Tabel target inflasi Bank Indonesia mencatat inflasi aktual setiap tahun sejak 2001 bersama sasarannya. Diagram berikut menggambar angka itu.',
      ),
      image(
        '/images/ekonomi/inflasi-tahunan-2001-2025.png',
        'Diagram batang inflasi Indonesia setiap tahun dari 2001 sampai 2025. Batang tertinggi 17,11 persen pada 2005, lalu 11,06 persen pada 2008. Sejak 2015 batang jauh lebih rendah, umumnya antara 1,5 dan 4 persen. Kotak hijau muda menandai rentang sasaran Bank Indonesia untuk 2016 sampai 2025, dan batang 2022 sebesar 5,51 persen menonjol di atas kotaknya.',
        640,
        440,
        'Inflasi tinggi muncul pada 2005 dan 2008, lalu sejak 2015 inflasi jauh lebih rendah. Diagram digambar dengan matplotlib dari tabel target inflasi Bank Indonesia.',
      ),
      p(
        'Halaman Inflasi Bank Indonesia menyebut lonjakan 2005 dan 2008 terjadi ketika harga BBM dinaikkan, kejutan besar yang sulit diredam kebijakan moneter. Dari 2016 sampai 2025, inflasi berada di dalam rentang sasaran pada tujuh tahun. Pada 2020 dan 2021 inflasi berada di bawah rentangnya, yaitu 1,68 dan 1,87 persen ketika sasarannya 3 persen dengan rentang 2 sampai 4 persen, dan pada 2022 di atas rentangnya sebesar 5,51 persen. Pada 2024 inflasi 1,57 persen, tipis di atas batas bawah rentang 1,5 persen.',
      ),
      p(
        'Untuk Oktober 2026, BRS BPS mencatat inflasi year-on-year 3,23 persen, year-to-date 2,40 persen, dan month-to-month 0,22 persen. Inflasi year-on-year tertinggi tingkat provinsi terjadi di Sulawesi Utara sebesar 8,07 persen dan terendah di DKI Jakarta sebesar 2,52 persen. Satu angka nasional menyimpan perbedaan yang lebar antardaerah.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Angka inflasi sering dibaca sebagai sesuatu yang lain.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Inflasi 3,23 persen berarti semua harga naik 3,23 persen"',
            'Angka inflasi terdengar seperti kenaikan setiap harga',
            'Itu rata-rata tertimbang. Pada Oktober 2026 inflasi kelompok pengeluaran berkisar dari 1,06 persen untuk perumahan, air, listrik, dan bahan bakar sampai 4,87 persen untuk transportasi, dan harga telur ayam ras justru turun',
          ],
          [
            '"IHK 112,56 berarti harga naik 112,56 persen"',
            'IHK dan inflasi sama-sama ditulis dengan angka desimal',
            'IHK adalah tingkat harga dibanding tahun dasar 2022. Angka 112,56 berarti 12,56 persen di atas rata-rata 2022, dan inflasi baru diperoleh dengan membandingkan dua IHK',
          ],
          [
            '"Inflasi turun berarti harga turun"',
            'Kata turun terdengar seperti harga yang turun',
            'Inflasi yang turun dari 3,28 persen pada September menjadi 3,23 persen pada Oktober 2026 berarti harga naik sedikit lebih lambat. Harga baru turun bila inflasinya negatif, yaitu deflasi',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung inflasi biasanya terjadi saat membandingkan IHK.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengurangkan dua IHK lalu menyebutnya inflasi',
            'Selisih 112,56 dan 109,04 terlihat seperti kenaikan',
            'Selisihnya 3,52 poin indeks, bukan persen. Inflasinya 112,56 dibagi 109,04 dikurangi satu, dikali 100, yaitu 3,23 persen',
          ],
          [
            'Mengalikan inflasi month-to-month dengan 12 untuk mendapat inflasi tahunan',
            'Setahun ada 12 bulan',
            'Inflasi bulanan berbeda setiap bulan dan menumpuk seperti bunga majemuk. Inflasi Oktober 2026 sebesar 0,22 persen dikali 12 memberi 2,64 persen, bukan 3,23 persen',
          ],
          [
            'Menganggap year-to-date sebagai inflasi tahunan',
            'Keduanya dihitung pada tahun yang sama',
            'Year-to-date Oktober 2026 hanya mencakup sepuluh bulan sejak Desember 2025, yaitu 2,40 persen. Inflasi tahunannya 3,23 persen',
          ],
        ],
      ),

      references(
        {
          label: '22.1 Tracking Inflation',
          href: 'https://openstax.org/books/principles-economics-3e/pages/22-1-tracking-inflation',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang keranjang belanja dan indeks harga',
        },
        {
          label: '22.2 How to Measure Changes in the Cost of Living',
          href: 'https://openstax.org/books/principles-economics-3e/pages/22-2-how-to-measure-changes-in-the-cost-of-living',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang kelemahan keranjang tetap',
        },
        {
          label: 'Inflasi year-on-year (y-on-y) pada Oktober 2026 sebesar 3,23 persen.',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/02/170347/inflasi-year-on-year--y-on-y--pada-oktober-2026-sebesar-3-23-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'IHK dan tiga cara menghitung inflasi Oktober 2026, 150 kabupaten dan kota, inflasi provinsi',
        },
        {
          label: 'Inflasi year-on-year (y-on-y) pada September 2026 sebesar 3,28 persen.',
          href: 'https://www.bps.go.id/id/pressrelease/2026/10/01/170312/inflasi-year-on-year--y-on-y--pada-september-2026-sebesar-3-28-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'IHK September 2026 sebesar 112,31',
        },
        {
          label: 'Inflasi',
          href: 'https://www.bi.go.id/id/fungsi-utama/moneter/inflasi/default.aspx',
          source: 'Bank Indonesia',
          note: 'Definisi inflasi, sebelas kelompok COICOP 2018, dan lonjakan inflasi 2005 dan 2008',
        },
        {
          label: 'Target Inflasi',
          href: 'https://www.bi.go.id/id/statistik/indikator/target-inflasi.aspx',
          source: 'Bank Indonesia',
          note: 'Sasaran dan inflasi aktual setiap tahun sejak 2001',
        },
        {
          label: 'Inflasi',
          href: 'https://www.bi.go.id/id/edukasi/Documents/22.%20Inflasi.pdf',
          source: 'Bank Indonesia, Seri Kebanksentralan No. 22, Suseno dan Siti Astiyah',
          note: 'Formula Laspeyres yang dimodifikasi dan Survei Biaya Hidup',
        },
      ),
    ],
  ),

  written(
    'komponen-inflasi-indonesia',
    'Komponen Inflasi Indonesia',
    11,
    'Andil sebagai cara memecah inflasi menurut barang dan kelompok, sebelas kelompok pengeluaran IHK, pembagian inflasi menjadi inti, harga yang diatur pemerintah, dan bergejolak, alasan Bank Indonesia memperhatikan inflasi inti, tiga penyebab inflasi, serta komponen inflasi Indonesia Oktober 2026.',
    [
      p(
        'BRS BPS yang terbit 2 November 2026 menyebut cabai rawit, ikan segar, dan beras di antara komoditas yang memberi andil inflasi terbesar. Dua minggu kemudian, siaran pers Bank Indonesia menyebut inflasi inti justru turun menjadi 2,56 persen. Dua kabar itu sama-sama benar. Untuk memahaminya, inflasi perlu dipecah menjadi bagian-bagiannya.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Keranjang keluarga Sari dari sub-bab 4.1 adalah ilustrasi. Andil kelompok, komoditas, dan komponen berasal dari BRS BPS No. 102/11/Th. XXIX tentang IHK Oktober 2026. Penjelasan setiap komponen berasal dari halaman Inflasi Bank Indonesia, dan penjelasan kenaikan komponen bergejolak dari siaran pers Bank Indonesia tentang rapat 17 dan 18 November 2026.',
      ),

      terms(
        {
          term: 'andil (contribution)',
          meaning:
            'Bagian dari angka inflasi yang disumbang satu barang, kelompok, atau komponen, dalam poin persen. Jumlah andil semua bagian sama dengan inflasi. Contohnya andil kelompok makanan, minuman, dan tembakau 1,40 poin dari inflasi 3,23 persen pada Oktober 2026.',
        },
        {
          term: 'bobot (weight)',
          meaning:
            'Porsi belanja suatu barang dalam keranjang IHK. Contohnya bensin yang memakan 37,5 persen belanja keluarga Sari pada tahun dasar.',
        },
        {
          term: 'inflasi inti (core inflation)',
          meaning:
            'Menurut Bank Indonesia, komponen inflasi yang cenderung menetap dan dipengaruhi faktor fundamental, yaitu interaksi permintaan dan penawaran, nilai tukar, harga komoditas dunia, dan ekspektasi inflasi. Contohnya 2,56 persen pada Oktober 2026.',
        },
        {
          term: 'harga yang diatur pemerintah (administered prices)',
          meaning:
            'Menurut Bank Indonesia, komponen inflasi yang terutama dipengaruhi kebijakan harga pemerintah, seperti harga BBM bersubsidi, tarif listrik, dan tarif angkutan. Contohnya 3,24 persen pada Oktober 2026.',
        },
        {
          term: 'bergejolak (volatile food)',
          meaning:
            'Menurut Bank Indonesia, komponen inflasi yang terutama dipengaruhi kejutan pada bahan makanan, seperti panen, gangguan alam, dan harga pangan dunia. Contohnya 5,81 persen pada Oktober 2026.',
        },
        {
          term: 'inflasi dorongan biaya (cost push inflation)',
          meaning:
            'Inflasi karena biaya produksi naik. Contohnya rupiah yang melemah sehingga bahan baku impor lebih mahal.',
        },
        {
          term: 'inflasi tarikan permintaan (demand pull inflation)',
          meaning:
            'Inflasi karena permintaan barang dan jasa lebih besar daripada kemampuan perekonomian menyediakannya. Contohnya belanja masyarakat yang tumbuh jauh lebih cepat daripada produksi.',
        },
        {
          term: 'ekspektasi inflasi (inflation expectation)',
          meaning:
            'Perkiraan masyarakat dan pelaku usaha tentang inflasi yang akan datang, yang ikut memengaruhi keputusan mereka sekarang. Contohnya pedagang yang menaikkan harga lebih dulu karena menduga ongkosnya bulan depan naik.',
        },
      ),

      h2('1. Andil di keranjang keluarga Sari'),
      p(
        'Kembali ke keranjang sub-bab 4.1. Biaya keranjang naik Rp28.000, dari Rp800.000 menjadi Rp828.000. Kenaikan itu berasal dari tiga barang, dan masing-masing bisa dinyatakan sebagai bagian dari biaya tahun dasar.',
      ),
      code(
        'text',
        `
        andil beras         = 20.000 ÷ 800.000 × 100 = 2,50 poin
        andil minyak goreng =  4.000 ÷ 800.000 × 100 = 0,50 poin
        andil bensin        =      0 ÷ 800.000 × 100 = 0,00 poin
        andil kopi susu     =  4.000 ÷ 800.000 × 100 = 0,50 poin
        jumlah andil        = 2,50 + 0,50 + 0,00 + 0,50 = 3,50 poin
        `,
        { caption: 'Andil setiap barang di keranjang keluarga Sari. Angkanya ilustrasi.' },
      ),
      p(
        'Jumlah andil sama dengan inflasi 3,50 persen. Cara lain yang setara adalah bobot dikali kenaikan harga. Beras berbobot 35 persen dan harganya naik sekitar 7,14 persen, sehingga andilnya 0,35 dikali 7,14, sekitar 2,50 poin. Andil menjawab pertanyaan yang lebih berguna daripada kenaikan harga saja, yaitu barang mana yang paling mendorong inflasi.',
      ),

      h2('2. Sebelas kelompok pengeluaran'),
      p(
        'BPS mengumumkan andil setiap kelompok pengeluaran setiap bulan. Pada Oktober 2026 kesebelas kelompok memberi andil inflasi year-on-year yang positif.',
      ),
      image(
        '/images/ekonomi/andil-kelompok-oktober-2026.png',
        'Diagram batang mendatar andil sebelas kelompok pengeluaran terhadap inflasi year-on-year Oktober 2026 dalam poin persen. Makanan, minuman, dan tembakau 1,40 berwarna oranye dan jauh paling panjang. Berikutnya transportasi 0,59, perawatan pribadi dan jasa lainnya 0,32, penyediaan makanan dan minuman 0,28, perumahan, air, listrik, dan bahan bakar 0,17, perlengkapan rumah tangga 0,12, informasi, komunikasi, dan jasa keuangan 0,11, pendidikan 0,08, kesehatan 0,07, pakaian dan alas kaki 0,06, serta rekreasi, olahraga, dan budaya 0,03.',
        640,
        440,
        'Makanan, minuman, dan tembakau menyumbang 1,40 dari 3,23 poin inflasi. Diagram digambar dengan matplotlib dari Tabel 1 BRS BPS No. 102/11/Th. XXIX.',
      ),
      code(
        'text',
        `
        jumlah andil = 1,40 + 0,59 + 0,32 + 0,28 + 0,17 + 0,12 + 0,11 + 0,08 + 0,07 + 0,06 + 0,03 = 3,23 poin
        porsi makanan, minuman, dan tembakau = 1,40 ÷ 3,23 × 100 ≈ 43 persen
        `,
        {
          caption:
            'Andil kelompok pengeluaran Oktober 2026, dari Tabel 1 BRS BPS No. 102/11/Th. XXIX.',
        },
      ),
      p(
        'Sekitar 43 persen inflasi Oktober 2026 berasal dari satu kelompok. Di antara komoditas yang disebut BRS, andil terbesar datang dari bensin 0,31 poin, cabai rawit 0,24 poin, emas perhiasan 0,22 poin, ikan segar 0,20 poin, dan beras 0,17 poin. Telur ayam ras justru memberi andil deflasi 0,10 poin karena harganya turun.',
      ),

      h2('3. Inti, diatur pemerintah, dan bergejolak'),
      p(
        'Selain menurut kelompok pengeluaran, BPS memecah inflasi menurut sifat penyebabnya. Bank Indonesia menyebutnya disagregasi inflasi, dan tujuannya memisahkan tekanan harga yang fundamental dari kejutan.',
      ),
      table(
        [
          'Komponen',
          'Inflasi year-on-year',
          'Andil',
          'Menurut Bank Indonesia, terutama dipengaruhi',
        ],
        [
          [
            'Inti',
            '2,56 persen',
            '1,64 poin',
            'Permintaan dan penawaran, nilai tukar, harga komoditas dunia, dan ekspektasi inflasi',
          ],
          [
            'Harga yang diatur pemerintah',
            '3,24 persen',
            '0,63 poin',
            'Kebijakan harga seperti BBM bersubsidi, tarif listrik, dan tarif angkutan',
          ],
          [
            'Bergejolak',
            '5,81 persen',
            '0,96 poin',
            'Kejutan bahan makanan seperti panen dan gangguan alam',
          ],
          ['Umum', '3,23 persen', '3,23 poin', 'Jumlah andil ketiganya'],
        ],
        'Inflasi menurut komponen, Oktober 2026, dari Tabel 9 BRS BPS No. 102/11/Th. XXIX. Penjelasan setiap komponen dari halaman Inflasi Bank Indonesia.',
      ),
      p(
        'Inflasi bergejolak paling tinggi, 5,81 persen, tetapi andilnya hanya 0,96 poin. Inflasi inti paling rendah, 2,56 persen, tetapi andilnya 1,64 poin, lebih dari separuh inflasi umum. Bedanya terletak pada bobot. Menurut Bank Indonesia, komponen bergejolak dan harga yang diatur pemerintah bersama-sama mencakup kurang lebih 40 persen bobot IHK, sehingga sisanya yang lebih besar adalah komponen inti.',
      ),
      p(
        'Siaran pers Bank Indonesia tentang rapat 17 dan 18 November 2026 menjelaskan kenaikan komponen bergejolak menjadi 5,81 persen dengan penurunan produksi komoditas pangan di sejumlah daerah sentra akibat gangguan cuaca.',
      ),

      h2('4. Kenapa Bank Indonesia memperhatikan inflasi inti'),
      p(
        'Halaman Inflasi Bank Indonesia menyebut kebijakan moneter ditujukan untuk mengelola tekanan harga dari sisi permintaan, dan tidak ditujukan untuk merespons kenaikan inflasi karena kejutan sementara yang akan hilang dengan sendirinya. Harga cabai yang melonjak karena hujan berkepanjangan akan turun lagi saat panen berikutnya, dan menaikkan suku bunga tidak membuat cabai tumbuh lebih cepat. Sebaliknya inflasi inti yang terus naik menandakan tekanan yang lebih menetap.',
      ),
      p(
        'Karena kemampuan bank sentral terbatas menghadapi kejutan, komponen bergejolak dan harga yang diatur pemerintah ditangani bersama pemerintah. Menurut halaman yang sama, Bank Indonesia dan kementerian terkait membentuk Tim Koordinasi Penetapan Sasaran, Pemantauan dan Pengendalian Inflasi di tingkat pusat sejak 2005, dan sejak 2008 tim serupa dibentuk di daerah.',
      ),

      h2('5. Tiga penyebab'),
      p(
        'Halaman yang sama membagi penyebab inflasi menjadi tiga. Dorongan biaya terjadi saat biaya produksi naik, misalnya karena rupiah melemah sehingga barang impor lebih mahal, harga komoditas yang diatur pemerintah naik, atau bencana mengganggu pasokan. Tarikan permintaan terjadi saat permintaan total lebih besar daripada kapasitas perekonomian. Ekspektasi inflasi bekerja lewat perkiraan, karena perkiraan masyarakat tentang inflasi di masa depan ikut memengaruhi keputusan konsumen, investor, dan pelaku usaha sekarang.',
      ),
      p(
        'Dalam bahasa Pengantar Ekonomi Bab 3, dorongan biaya mirip pergeseran penawaran ke kiri dan tarikan permintaan mirip pergeseran permintaan ke kanan. Keduanya menaikkan harga. Bedanya, di sini yang bergeser adalah seluruh perekonomian, bukan satu pasar. Bab 5 membahasnya dengan model permintaan dan penawaran agregat.',
      ),

      h2('Coba sendiri'),
      p(
        'Pada Oktober 2026, kelompok transportasi mengalami inflasi 4,87 persen dengan andil 0,59 poin, sedangkan kelompok makanan, minuman, dan tembakau mengalami inflasi 4,82 persen dengan andil 1,40 poin. Kenaikan harganya hampir sama. Kelompok mana yang bobotnya lebih besar, dan kira-kira berapa kali?',
      ),
      code(
        'text',
        `
        transportasi              : 0,59 ÷ 4,87 ≈ 0,12
        makanan, minuman, tembakau: 1,40 ÷ 4,82 ≈ 0,29
        perbandingan              : 0,29 ÷ 0,12 ≈ 2,4 kali
        `,
        { caption: 'Jawaban Coba sendiri, dari Tabel 1 BRS BPS No. 102/11/Th. XXIX.' },
      ),
      p(
        'Andil kira-kira sama dengan bobot dikali kenaikan harga, sehingga andil dibagi kenaikan harga memberi perkiraan bobot. Makanan, minuman, dan tembakau berbobot sekitar 2,4 kali transportasi. Hasilnya hanya perkiraan, karena andil dihitung dari bobot yang sudah ikut berubah bersama harga sejak tahun dasar.',
      ),

      h2('Rangkuman'),
      ul(
        'Andil adalah bagian inflasi yang disumbang satu barang atau kelompok, dan jumlah semua andil sama dengan inflasi.',
        'Andil kira-kira sama dengan bobot dikali kenaikan harga, sehingga kenaikan harga yang sama bisa memberi andil yang sangat berbeda.',
        'BPS memecah inflasi menjadi inti, harga yang diatur pemerintah, dan bergejolak.',
        'Bank Indonesia memperhatikan inflasi inti karena kebijakan moneter tidak ditujukan untuk kejutan sementara.',
        'Penyebab inflasi dibagi menjadi dorongan biaya, tarikan permintaan, dan ekspektasi inflasi.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Menurut BRS BPS No. 102/11/Th. XXIX, inflasi year-on-year Oktober 2026 sebesar 3,23 persen tersusun dari andil komponen inti 1,64 poin, harga yang diatur pemerintah 0,63 poin, dan bergejolak 0,96 poin. BPS juga menghitung dua kelompok tambahan yang memotong ketiga komponen itu, yaitu energi dengan inflasi 3,27 persen dan andil 0,36 poin, serta bahan makanan dengan inflasi 5,61 persen dan andil 1,15 poin.',
      ),
      p(
        'Dua minggu setelah BRS itu terbit, pada rapat 17 dan 18 November 2026, Bank Indonesia menaikkan BI-Rate 25 basis poin menjadi 6,00 persen. Siaran persnya mencatat inflasi inti turun menjadi 2,56 persen dan inflasi bergejolak naik karena gangguan cuaca, lalu menyebut langkah itu sebagai langkah pre-emptive untuk menjaga inflasi 2026 dan 2027 tetap di dalam sasaran 2,5 persen dengan rentang 1 persen ke atas dan ke bawah, bersama upaya memperkuat stabilitas nilai tukar rupiah. Inflasi pangan ditangani bersama pemerintah lewat tim pengendalian inflasi pusat dan daerah.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Komponen inflasi sering dicampur dengan penyebab yang lain.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Inflasi naik karena cabai, jadi Bank Indonesia harus menaikkan suku bunga"',
            'Bank Indonesia bertugas menjaga inflasi',
            'Kebijakan moneter ditujukan pada tekanan dari sisi permintaan, bukan kejutan sementara seperti gagal panen. Kejutan pangan ditangani bersama pemerintah lewat tim pengendalian inflasi',
          ],
          [
            '"Komponen dengan inflasi tertinggi pasti penyumbang terbesar"',
            'Kenaikan harga terbesar paling mencolok',
            'Andil bergantung pada bobot. Pada Oktober 2026 komponen bergejolak naik 5,81 persen dengan andil 0,96 poin, lebih kecil dari komponen inti yang naik 2,56 persen dengan andil 1,64 poin',
          ],
          [
            '"Harga yang diatur pemerintah tidak menyebabkan inflasi"',
            'Harganya tidak naik turun setiap hari',
            'Saat pemerintah menaikkan harga BBM atau tarif, IHK langsung naik. Bank Indonesia mencatat lonjakan inflasi 2005 dan 2008 ketika harga BBM dinaikkan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca komponen biasanya terjadi karena andil dan inflasi tercampur.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjumlahkan inflasi kelompok untuk mendapat inflasi umum',
            'Andil memang bisa dijumlahkan',
            'Yang bisa dijumlahkan adalah andil, bukan inflasi kelompok. Menjumlahkan sebelas inflasi kelompok Oktober 2026 memberi 29,08 persen, padahal inflasinya 3,23 persen',
          ],
          [
            'Membaca andil sebagai kenaikan harga',
            'Andil ditulis dalam persen di BRS',
            'Andil bensin 0,31 berarti bensin menyumbang 0,31 poin dari 3,23 poin inflasi, bukan harga bensin naik 0,31 persen',
          ],
          [
            'Mencampur andil month-to-month dan year-on-year',
            'Keduanya diumumkan dalam tabel yang sama',
            'Andil makanan, minuman, dan tembakau Oktober 2026 sebesar 0,15 poin terhadap inflasi month-to-month 0,22 persen dan 1,40 poin terhadap inflasi year-on-year 3,23 persen. Masing-masing hanya bisa dibandingkan dengan inflasinya sendiri',
          ],
        ],
      ),

      references(
        {
          label: '22.2 How to Measure Changes in the Cost of Living',
          href: 'https://openstax.org/books/principles-economics-3e/pages/22-2-how-to-measure-changes-in-the-cost-of-living',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang bobot dan indeks harga',
        },
        {
          label: 'Inflasi year-on-year (y-on-y) pada Oktober 2026 sebesar 3,23 persen.',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/02/170347/inflasi-year-on-year--y-on-y--pada-oktober-2026-sebesar-3-23-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Tabel 1 andil kelompok pengeluaran, andil komoditas, dan Tabel 9 komponen inflasi',
        },
        {
          label: 'Inflasi',
          href: 'https://www.bi.go.id/id/fungsi-utama/moneter/inflasi/default.aspx',
          source: 'Bank Indonesia',
          note: 'Disagregasi inflasi, penyebab inflasi, dan koordinasi pengendalian inflasi',
        },
        {
          label:
            'BI-Rate Naik 25 bps menjadi 6,00%: Memperkuat Stabilitas, Mendorong Pertumbuhan Ekonomi',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2825426.aspx',
          source: 'Bank Indonesia',
          note: 'Hasil rapat 17 dan 18 November 2026 dan penjelasan komponen inflasi Oktober 2026',
        },
      ),
    ],
  ),

  written(
    'siapa-yang-dirugikan-inflasi',
    'Siapa yang Dirugikan Inflasi',
    11,
    'Nilai nominal dan nilai riil, kelompok berpenghasilan tetap, inflasi yang menumpuk, penabung dan peminjam saat inflasi tidak terduga, biaya menu dan distorsi pajak, indeksasi lewat formula upah minimum, serta upah riil buruh Indonesia Agustus 2025 dan 2026.',
    [
      p(
        'Pak Darto, pensiunan di ujung gang pada Bab 3, menerima uang pensiun tetap Rp2.000.000 setiap bulan. Tetangganya, Bu Rina, meminjam uang dari bank untuk membeli mesin kopi dengan cicilan tetap. Ketika harga-harga naik 3,23 persen dalam setahun, keduanya mengalami inflasi yang sama, tetapi akibatnya berlawanan.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Pak Darto, Bu Rina, dan angka hitungan mereka adalah ilustrasi. Penjelasan dampak inflasi bersumber dari buku Seri Kebanksentralan No. 22 dan halaman Inflasi Bank Indonesia. Angka upah berasal dari rilis Sakernas BPS Agustus 2025 dan Agustus 2026, dan angka inflasi dari rilis IHK BPS.',
      ),

      terms(
        {
          term: 'nilai nominal (nominal value)',
          meaning:
            'Nilai dalam rupiah yang tertulis, tanpa memperhitungkan perubahan harga. Contohnya uang pensiun Rp2.000.000 sebulan.',
        },
        {
          term: 'nilai riil (real value)',
          meaning:
            'Nilai setelah memperhitungkan perubahan harga, yaitu banyaknya barang yang bisa dibeli. Contohnya Rp2.000.000 yang setelah inflasi 3,23 persen hanya bisa membeli barang senilai sekitar Rp1.937.421 pada harga tahun lalu.',
        },
        {
          term: 'daya beli (purchasing power)',
          meaning:
            'Banyaknya barang dan jasa yang bisa dibeli dengan sejumlah uang. Contohnya Rp1 juta yang daya belinya tinggal sekitar 744 ribu rupiah setelah sepuluh tahun inflasi 3 persen.',
        },
        {
          term: 'debitur dan kreditur (debtor and creditor)',
          meaning:
            'Debitur adalah pihak yang meminjam, kreditur adalah pihak yang meminjamkan. Contohnya Bu Rina sebagai debitur dan bank sebagai kreditur.',
        },
        {
          term: 'inflasi tidak terduga (unexpected inflation)',
          meaning:
            'Selisih antara inflasi yang terjadi dan inflasi yang diperkirakan saat kesepakatan dibuat. Contohnya inflasi 7 persen pada pinjaman yang disepakati dengan perkiraan inflasi 0 persen.',
        },
        {
          term: 'biaya menu (menu cost)',
          meaning:
            'Menurut Bank Indonesia, biaya yang timbul karena mengubah harga, seperti mengganti label harga dan memberi tahu perubahan harga. Contohnya Kopi Pagi yang mencetak ulang daftar menu setiap kali harganya naik.',
        },
        {
          term: 'indeksasi (indexation)',
          meaning:
            'Penyesuaian nilai nominal secara otomatis mengikuti inflasi. Contohnya formula upah minimum yang memasukkan inflasi provinsi.',
        },
        {
          term: 'upah riil (real wage)',
          meaning:
            'Upah setelah memperhitungkan inflasi. Contohnya upah buruh yang naik 1,94 persen ketika inflasi 2,31 persen, sehingga upah riilnya turun.',
        },
      ),

      h2('1. Nominal dan riil'),
      p(
        'Uang pensiun Pak Darto tetap Rp2.000.000. Nilai nominalnya tidak berubah, tetapi barang yang bisa dibelinya berkurang. Untuk mengukurnya, bagi nilai nominal dengan kenaikan tingkat harga.',
      ),
      code(
        'text',
        `
        nilai riil            = nilai nominal ÷ (1 + inflasi)
                              = 2.000.000 ÷ 1,0323 ≈ 1.937.421 rupiah
        daya beli yang hilang ≈ 2.000.000 - 1.937.421 = 62.579 rupiah sebulan
        `,
        {
          caption:
            'Nilai riil uang pensiun Pak Darto setelah inflasi 3,23 persen. Angkanya ilustrasi.',
        },
      ),
      p(
        'Setelah setahun, uang pensiun yang sama hanya bisa membeli barang senilai sekitar Rp1.937.421 pada harga tahun sebelumnya. Buku Seri Kebanksentralan No. 22 menyebut kelompok berpenghasilan tetap, misalnya pegawai negeri, sebagai kelompok yang menderita akibat inflasi karena pendapatan riilnya turun. Kelompok yang mampu melindungi diri, misalnya dengan menaikkan harga jualnya, tidak menanggung beban yang sama.',
      ),

      h2('2. Inflasi yang menumpuk'),
      p(
        'Satu tahun inflasi 3 persen terasa kecil. Masalahnya, inflasi menumpuk seperti pertumbuhan majemuk di Bab 2, hanya arahnya berlawanan.',
      ),
      image(
        '/images/ekonomi/daya-beli-inflasi.png',
        'Diagram garis nilai riil Rp1 juta dalam ribu rupiah selama 20 tahun. Garis biru untuk inflasi 3 persen per tahun turun perlahan sampai sekitar 744 ribu pada tahun ke-10. Garis oranye untuk inflasi 10 persen per tahun turun tajam, memotong garis putus-putus separuh nilai awal sebelum tahun ke-8, dan tinggal sekitar 386 ribu pada tahun ke-10.',
        640,
        440,
        'Pada inflasi 10 persen, daya beli tinggal separuh dalam sekitar tujuh tahun. Diagram digambar dengan matplotlib dari rumus nilai riil di sub-bab ini.',
      ),
      code(
        'text',
        `
        inflasi 3 persen, 10 tahun  : 1.000.000 ÷ 1,03^10 ≈ 744.094 rupiah
        inflasi 10 persen, 10 tahun : 1.000.000 ÷ 1,10^10 ≈ 385.543 rupiah
        waktu separuh, aturan 70    : 70 ÷ 3 ≈ 23 tahun dan 70 ÷ 10 = 7 tahun
        `,
        { caption: 'Daya beli Rp1 juta setelah sepuluh tahun. Angkanya ilustrasi.' },
      ),
      p(
        'Aturan 70 dari sub-bab 2.1 bekerja juga di sini. Pada inflasi 3 persen, daya beli tinggal separuh dalam sekitar 23 tahun, masih di dalam masa pensiun banyak orang. Pada inflasi 10 persen, separuhnya hilang dalam sekitar 7 tahun.',
      ),

      h2('3. Penabung, peminjam, dan inflasi yang tidak terduga'),
      p(
        'Menurut buku Seri Kebanksentralan No. 22, dalam pinjam meminjam inflasi membuat pembayaran kembali pokok dan bunga secara riil menjadi lebih kecil bagi debitur. Dalam keadaan inflasi tinggi, kreditur menjadi pihak yang dirugikan dan debitur pihak yang diuntungkan. Cicilan tetap Bu Rina makin ringan dibanding harga kopi yang ia jual, sedangkan bank menerima rupiah yang daya belinya makin kecil.',
      ),
      p(
        'Yang menentukan adalah inflasi yang tidak terduga. Buku yang sama memberi contoh pinjaman Rp1.000 dengan bunga 4 persen yang disepakati saat inflasi diperkirakan 0 persen. Bank menerima Rp1.040 berapa pun inflasinya. Bila inflasi ternyata 7 persen, Rp1.040 itu hanya bisa membeli barang senilai sekitar Rp972 pada harga awal tahun, sehingga bunga riil yang diterima bank sekitar minus 2,80 persen. Daya beli berpindah dari bank ke peminjam.',
      ),
      code(
        'text',
        `
        nilai riil pelunasan = 1.040 ÷ 1,07 ≈ 972 rupiah
        bunga riil           = (1,04 ÷ 1,07 - 1) × 100 ≈ -2,80 persen
        `,
        {
          caption:
            'Pinjaman Rp1.000 berbunga 4 persen saat inflasi ternyata 7 persen, dari buku Seri Kebanksentralan No. 22.',
        },
      ),
      p(
        'Inflasi yang sudah diperkirakan tidak memindahkan daya beli dengan cara ini. Menurut buku yang sama, pelaku ekonomi biasanya memasukkan perkiraan inflasi ke dalam nilai transaksi yang berjangka waktu, seperti pinjam meminjam dan proyek yang lama selesai. Bila semua orang menduga inflasi 7 persen, bank akan meminta bunga lebih tinggi sejak awal. Sub-bab 4.4 membahas hubungan bunga dan inflasi ini.',
      ),

      h2('4. Biaya lain dari inflasi'),
      p(
        'Inflasi yang terduga pun tetap menimbulkan biaya. Buku Seri Kebanksentralan No. 22 menyebut biaya menu, yaitu ongkos mengganti label harga dan memberi tahu perubahan harga. Inflasi juga mendistorsi pajak, karena pajak dikenakan pada pendapatan atau laba nominal, termasuk bagian yang sebenarnya hanya mengejar kenaikan harga.',
      ),
      p(
        'Halaman Inflasi Bank Indonesia menambahkan dua alasan lain. Inflasi yang tinggi membuat pendapatan riil terus turun sehingga semua orang, terutama orang miskin, bertambah miskin. Inflasi yang tidak stabil menciptakan ketidakpastian yang menyulitkan keputusan konsumsi, investasi, dan produksi, yang pada akhirnya menurunkan pertumbuhan ekonomi.',
      ),

      h2('5. Indeksasi'),
      p(
        'Salah satu cara melindungi nilai riil adalah indeksasi, yaitu menyesuaikan nilai nominal secara otomatis mengikuti inflasi. Contohnya di Indonesia adalah upah minimum. Pasal 26 PP 36 Tahun 2021 tentang Pengupahan, sebagaimana diubah terakhir dengan PP 49 Tahun 2025, menghitung nilai penyesuaian upah minimum dari inflasi ditambah pertumbuhan ekonomi dikali alfa, lalu dikali upah minimum tahun berjalan. Menurut penjelasannya, inflasi yang dipakai adalah inflasi provinsi dari September tahun berjalan terhadap September tahun sebelumnya. Mikroekonomi Bab 6 membahas formula ini lebih rinci.',
      ),
      p(
        'Indeksasi punya batas. Formula itu memakai inflasi yang sudah lewat, sehingga upah tertinggal bila inflasi tahun berikutnya melonjak. Banyak nilai nominal lain juga tidak diindeksasi, misalnya saldo tabungan dan uang pensiun Pak Darto dalam ilustrasi ini.',
      ),

      h2('Coba sendiri'),
      p(
        'Gaji seorang barista naik dari Rp3.000.000 menjadi Rp3.150.000 sebulan, sementara inflasi tahun itu 3,23 persen. Berapa kenaikan upah riilnya?',
      ),
      code(
        'text',
        `
        kenaikan nominal = (3.150.000 ÷ 3.000.000 - 1) × 100 = 5,00 persen
        kenaikan riil    = (1,05 ÷ 1,0323 - 1) × 100 ≈ 1,71 persen
        perkiraan cepat  ≈ 5,00 - 3,23 = 1,77 persen
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Gaji riilnya naik sekitar 1,71 persen, bukan 5 persen. Perkiraan cepat dengan mengurangkan inflasi memberi 1,77 persen, cukup dekat karena angkanya kecil. Sub-bab 4.4 menunjukkan kapan perkiraan ini mulai meleset jauh.',
      ),

      h2('Rangkuman'),
      ul(
        'Nilai riil adalah nilai nominal dibagi kenaikan tingkat harga, yaitu yang benar-benar bisa dibeli.',
        'Inflasi merugikan kelompok berpenghasilan tetap karena pendapatan riilnya turun.',
        'Inflasi menumpuk, sehingga inflasi yang terasa kecil setahun bisa menggerus separuh daya beli dalam beberapa puluh tahun.',
        'Inflasi yang tidak terduga memindahkan daya beli dari kreditur ke debitur.',
        'Indeksasi seperti formula upah minimum melindungi nilai riil, tetapi tertinggal dari inflasi yang baru terjadi.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Rilis Sakernas BPS Agustus 2025 mencatat rata-rata upah buruh tumbuh 1,94 persen dari Agustus 2024 ke Agustus 2025, dari 3,27 juta menjadi 3,33 juta rupiah. Inflasi year-on-year Agustus 2025 tercatat 2,31 persen. Kenaikan upah nominal itu lebih kecil daripada kenaikan harga.',
      ),
      code(
        'text',
        `
        upah riil Agustus 2024 ke Agustus 2025    = (1,0194 ÷ 1,0231 - 1) × 100 ≈ -0,36 persen
        upah nominal Agustus 2025 ke Agustus 2026 = (3,42 ÷ 3,33 - 1) × 100 ≈ 2,70 persen
        upah riil Agustus 2025 ke Agustus 2026    = (1,0270 ÷ 1,0319 - 1) × 100 ≈ -0,47 persen
        `,
        {
          caption:
            'Upah riil buruh, dari rilis Sakernas BPS Agustus 2025 dan Agustus 2026 serta inflasi year-on-year Agustus dari rilis IHK BPS.',
        },
      ),
      p(
        'Rilis Sakernas Agustus 2026 mencatat rata-rata upah buruh 3,42 juta rupiah, dan inflasi year-on-year Agustus 2026 tercatat 3,19 persen. Rilis itu tidak menyebut pertumbuhan upahnya, dan upah hanya ditulis dengan dua angka desimal dalam juta, sehingga kenaikan 2,70 persen dihitung dari angka yang sudah dibulatkan. Dengan pembulatan itu, kenaikan sebenarnya bisa berada di mana saja antara sekitar 2,40 dan 3,01 persen, dan seluruh rentang itu di bawah inflasi 3,19 persen. Jadi dua tahun berturut-turut rata-rata upah buruh naik lebih lambat daripada harga.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Dampak inflasi sering dibayangkan sama untuk semua orang.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Gaji naik berarti hidup lebih sejahtera"',
            'Angka di slip gaji bertambah',
            'Yang menentukan adalah upah riil. Upah buruh naik 1,94 persen dari Agustus 2024 ke Agustus 2025, tetapi harga naik 2,31 persen, sehingga upah riilnya turun',
          ],
          [
            '"Inflasi merugikan semua orang sama besar"',
            'Semua orang membeli dengan harga yang sama',
            'Inflasi memindahkan daya beli. Peminjam dengan cicilan tetap diuntungkan oleh inflasi yang tidak terduga, sedangkan pemberi pinjaman dan penerima penghasilan tetap dirugikan',
          ],
          [
            '"Inflasi rendah tidak perlu dipikirkan"',
            'Satu tahun 3 persen terasa kecil',
            'Inflasi menumpuk. Pada 3 persen setahun, daya beli Rp1 juta tinggal sekitar 744 ribu rupiah setelah sepuluh tahun',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung nilai riil biasanya terjadi pada rumus dan pembandingnya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung nilai riil dengan mengalikan nilai nominal dengan satu dikurangi inflasi',
            'Hasilnya terlihat hampir sama',
            '2.000.000 dikali 0,9677 memberi 1.935.400, sedangkan yang benar 2.000.000 dibagi 1,0323, yaitu sekitar 1.937.421. Selisihnya membesar saat inflasi tinggi',
          ],
          [
            'Membandingkan kenaikan upah setahun dengan inflasi year-to-date',
            'Keduanya angka inflasi terbaru',
            'Upah Agustus dibandingkan dengan Agustus tahun sebelumnya, jadi pembandingnya inflasi year-on-year Agustus',
          ],
          [
            'Menghitung ulang pertumbuhan upah dari angka yang sudah dibulatkan',
            'Angka 3,27 dan 3,33 tersedia di rilis',
            '3,33 dibagi 3,27 memberi sekitar 1,83 persen, sedangkan BPS menulis 1,94 persen karena menghitung dari angka yang belum dibulatkan',
          ],
        ],
      ),

      references(
        {
          label: '22.4 The Confusion Over Inflation',
          href: 'https://openstax.org/books/principles-economics-3e/pages/22-4-the-confusion-over-inflation',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang siapa yang dirugikan inflasi',
        },
        {
          label: '22.5 Indexing and Its Limitations',
          href: 'https://openstax.org/books/principles-economics-3e/pages/22-5-indexing-and-its-limitations',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang indeksasi',
        },
        {
          label: 'Inflasi',
          href: 'https://www.bi.go.id/id/edukasi/Documents/22.%20Inflasi.pdf',
          source: 'Bank Indonesia, Seri Kebanksentralan No. 22, Suseno dan Siti Astiyah',
          note: 'Dampak inflasi bagi kelompok berpenghasilan tetap, debitur dan kreditur, biaya menu, dan pajak',
        },
        {
          label: 'Inflasi',
          href: 'https://www.bi.go.id/id/fungsi-utama/moneter/inflasi/default.aspx',
          source: 'Bank Indonesia',
          note: 'Pentingnya kestabilan harga',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,85 persen, upah buruh sebesar 3,33 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2025/11/05/152696/tingkat-pengangguran-terbuka--tpt--sebesar-4-85-persen--rata-rata-upah-buruh-sebesar-3-33-juta-rupiah-.html',
          source: 'Badan Pusat Statistik',
          note: 'Pertumbuhan rata-rata upah buruh Agustus 2024 ke Agustus 2025',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,75 persen : Rata-rata upah buruh sebesar 3,42 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169961/tingkat-pengangguran-terbuka--tpt--sebesar-4-75-persen---rata-rata-upah-buruh-sebesar-3-42-juta-rupiah.html',
          source: 'Badan Pusat Statistik',
          note: 'Rata-rata upah buruh Agustus 2026',
        },
        {
          label: 'Inflasi y-on-y pada bulan Agustus 2025 sebesar 2,31 persen',
          href: 'https://www.bps.go.id/id/pressrelease/2025/09/01/151723/inflasi-y-on-y-pada-bulan-agustus-2025-sebesar-2-31-persen--inflasi-provinsi-y-on-y-tertinggi-terjadi-di-provinsi-sumatera-utara-sebesar-4-42-persen-dan-inflasi-kabupaten-kota-y-on-y-tertinggi-terjadi-di-kabupaten-deli-serdang-sebesar-5-79-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Inflasi year-on-year Agustus 2025',
        },
        {
          label:
            'PP No. 49 Tahun 2025 tentang Perubahan Kedua Atas Peraturan Pemerintah Nomor 36 Tahun 2021 tentang Pengupahan',
          href: 'https://peraturan.bpk.go.id/Details/339037/pp-no-49-tahun-2025',
          source: 'JDIH BPK',
          note: 'Pasal 26 tentang formula penyesuaian upah minimum dan penjelasannya',
        },
      ),
    ],
  ),

  written(
    'suku-bunga-nominal-dan-riil',
    'Suku Bunga Nominal dan Riil',
    9,
    'Bunga nominal dan bunga riil, rumus pasti dan perkiraan cepat hubungan keduanya dengan inflasi, bunga riil yang diharapkan dan yang terjadi, pengaruh pajak bunga, BI-Rate dibanding inflasi Oktober 2026, dan utang perang Jerman yang lenyap karena hiperinflasi.',
    [
      p(
        'Sari menabung Rp10.000.000 di deposito dengan bunga 3 persen setahun. Setahun kemudian saldonya menjadi Rp10.300.000. Dalam setahun yang sama harga-harga naik 3,23 persen. Apakah Sari menjadi lebih kaya?',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Deposito Sari dan angka hitungannya adalah ilustrasi, dan pajak bunganya diabaikan dulu sampai bagian 4. Contoh pajak bunga berasal dari buku Seri Kebanksentralan No. 22 Bank Indonesia. BI-Rate berasal dari siaran pers Bank Indonesia tentang rapat 17 dan 18 November 2026, inflasi dari BRS BPS Oktober 2026, dan cerita utang perang Jerman dari halaman sejarah inflasi Deutsche Bundesbank.',
      ),

      terms(
        {
          term: 'suku bunga nominal (nominal interest rate)',
          meaning:
            'Bunga yang tertulis dalam kesepakatan, dalam persen per tahun. Contohnya bunga 3 persen pada deposito Sari.',
        },
        {
          term: 'suku bunga riil (real interest rate)',
          meaning:
            'Kenaikan daya beli yang diberikan bunga, yaitu bunga nominal setelah memperhitungkan inflasi. Contohnya sekitar minus 0,22 persen pada deposito Sari.',
        },
        {
          term: 'persamaan Fisher (Fisher equation)',
          meaning:
            'Hubungan antara bunga nominal, bunga riil, dan inflasi. Perkiraan cepatnya, bunga riil kira-kira sama dengan bunga nominal dikurangi inflasi. Contohnya 3 dikurangi 3,23, kira-kira minus 0,23 persen.',
        },
        {
          term: 'bunga riil yang diharapkan (ex ante real interest rate)',
          meaning:
            'Bunga nominal setelah memperhitungkan inflasi yang diperkirakan saat kesepakatan dibuat. Contohnya BI-Rate 6,00 persen dibanding sasaran inflasi 2,5 persen.',
        },
        {
          term: 'bunga riil yang terjadi (ex post real interest rate)',
          meaning:
            'Bunga nominal setelah memperhitungkan inflasi yang benar-benar terjadi. Contohnya BI-Rate 6,00 persen dibanding inflasi Oktober 2026 sebesar 3,23 persen.',
        },
        {
          term: 'BI-Rate',
          meaning:
            'Suku bunga kebijakan Bank Indonesia. Contohnya 6,00 persen setelah dinaikkan pada rapat 17 dan 18 November 2026.',
        },
        {
          term: 'basis poin (basis point)',
          meaning:
            'Seperseratus persen poin. Contohnya kenaikan 25 basis poin, yaitu 0,25 persen poin, dari 5,75 menjadi 6,00 persen.',
        },
      ),

      h2('1. Saldo naik, daya beli turun'),
      code(
        'text',
        `
        saldo akhir      = 10.000.000 × 1,03 = 10.300.000 rupiah
        nilai riil saldo = 10.300.000 ÷ 1,0323 ≈ 9.977.720 rupiah
        bunga riil       = (1,03 ÷ 1,0323 - 1) × 100 ≈ -0,22 persen
        `,
        {
          caption: 'Deposito Sari setelah setahun dengan inflasi 3,23 persen. Angkanya ilustrasi.',
        },
      ),
      p(
        'Saldo Sari bertambah Rp300.000, tetapi pada harga baru saldonya hanya bisa membeli barang senilai sekitar Rp9.977.720 pada harga tahun lalu. Daya belinya turun sekitar Rp22.280 walaupun saldonya naik. Bunga 3 persen itu disebut bunga nominal, sedangkan perubahan daya belinya, sekitar minus 0,22 persen, disebut bunga riil.',
      ),

      h2('2. Rumus pasti dan perkiraan cepat'),
      code(
        'text',
        `
        rumus pasti     : 1 + bunga nominal = (1 + bunga riil) × (1 + inflasi)
                          bunga riil = (1 + bunga nominal) ÷ (1 + inflasi) - 1
        perkiraan cepat : bunga riil ≈ bunga nominal - inflasi
        `,
        {
          caption:
            'Hubungan bunga nominal, bunga riil, dan inflasi, yang dikenal sebagai persamaan Fisher.',
        },
      ),
      p(
        'Bila ruas kanan rumus pasti dikalikan, hasilnya 1 ditambah bunga riil ditambah inflasi ditambah hasil kali keduanya. Perkiraan cepat membuang hasil kali itu, angka yang sangat kecil bila bunga dan inflasi sama-sama kecil. Untuk deposito Sari, perkiraan cepat memberi 3 dikurangi 3,23, yaitu minus 0,23 persen, hampir sama dengan hasil pasti minus 0,22 persen.',
      ),

      h2('3. Yang diharapkan dan yang terjadi'),
      p(
        'Saat Sari membuka deposito, ia belum tahu inflasi setahun ke depan. Yang bisa ia lakukan hanyalah memperkirakan. Bunga nominal setelah memperhitungkan inflasi yang diperkirakan disebut bunga riil yang diharapkan. Setelah setahun berlalu dan inflasinya diketahui, bunga nominal setelah memperhitungkan inflasi yang terjadi disebut bunga riil yang terjadi.',
      ),
      p(
        'Selisih keduanya berasal dari inflasi yang tidak terduga di sub-bab 4.3. Bila inflasi ternyata lebih tinggi dari perkiraan, bunga riil yang terjadi lebih rendah dari yang diharapkan, dan penabung serta pemberi pinjaman dirugikan. Bila inflasi ternyata lebih rendah, peminjam yang dirugikan karena beban riil cicilannya lebih berat dari rencana.',
      ),

      h2('4. Pajak bunga'),
      p(
        'Bunga deposito dikenai pajak, dan pajak itu dihitung dari bunga nominal. Buku Seri Kebanksentralan No. 22 memberi contoh berikut dengan perkiraan cepat.',
      ),
      code(
        'text',
        `
        bunga 8 persen, pajak 20 persen, inflasi 4 persen
          bunga riil setelah pajak = (1 - 0,20) × 8 - 4 = 2,4 persen
        bunga 12 persen, pajak 20 persen, inflasi 8 persen
          bunga riil setelah pajak = (1 - 0,20) × 12 - 8 = 1,6 persen
        `,
        { caption: 'Contoh dari buku Seri Kebanksentralan No. 22 Bank Indonesia.' },
      ),
      p(
        'Inflasi dan bunga nominal sama-sama naik 4 poin, tetapi bunga riil setelah pajak turun dari 2,4 menjadi 1,6 persen, karena pajak juga dikenakan pada bagian bunga yang hanya menutup inflasi. Menurut buku itu, suku bunga harus naik lebih besar daripada kenaikan inflasi agar pendapatan bunga riil bisa dipertahankan.',
      ),

      h2('5. BI-Rate dan inflasi'),
      p(
        'Bank Indonesia menaikkan BI-Rate 25 basis poin menjadi 6,00 persen pada rapat 17 dan 18 November 2026. Inflasi year-on-year terakhir yang diketahui saat itu adalah Oktober 2026 sebesar 3,23 persen, dan sasaran inflasi 2026 dan 2027 adalah 2,5 persen dengan rentang 1 persen ke atas dan ke bawah.',
      ),
      code(
        'text',
        `
        terhadap inflasi Oktober 2026 : (1,06 ÷ 1,0323 - 1) × 100 ≈ 2,68 persen
        terhadap titik tengah sasaran : (1,06 ÷ 1,025 - 1) × 100 ≈ 3,41 persen
        `,
        {
          caption:
            'BI-Rate riil, dari siaran pers Bank Indonesia November 2026 dan BRS BPS Oktober 2026.',
        },
      ),
      p(
        'Keduanya positif. Halaman Inflasi Bank Indonesia menjelaskan salah satu alasan bunga riil perlu dijaga. Inflasi domestik yang lebih tinggi daripada negara tetangga membuat bunga riil domestik tidak kompetitif sehingga dapat menekan nilai rupiah. Siaran pers November 2026 juga mengaitkan kebijakannya dengan stabilisasi nilai tukar rupiah. Bab 7 membahas cara BI-Rate memengaruhi perekonomian.',
      ),

      h2('Coba sendiri'),
      p(
        'Seseorang meminjam dengan bunga 20 persen setahun saat inflasi 15 persen. Berapa bunga riilnya menurut rumus pasti dan menurut perkiraan cepat?',
      ),
      code(
        'text',
        `
        rumus pasti     = (1,20 ÷ 1,15 - 1) × 100 ≈ 4,35 persen
        perkiraan cepat = 20 - 15 = 5 persen
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Perkiraan cepat meleset 0,65 poin. Makin tinggi bunga dan inflasi, makin besar selisihnya. Pada bunga 100 persen dan inflasi 90 persen, perkiraan cepat memberi 10 persen padahal hasil pastinya sekitar 5,26 persen. Saat inflasi tinggi, selalu pakai rumus pasti.',
      ),

      h2('Rangkuman'),
      ul(
        'Bunga nominal adalah angka dalam kesepakatan, bunga riil adalah perubahan daya beli.',
        'Bunga riil yang pasti sama dengan 1 ditambah bunga nominal, dibagi 1 ditambah inflasi, dikurangi 1.',
        'Perkiraan cepat, bunga nominal dikurangi inflasi, hanya akurat bila angkanya kecil.',
        'Inflasi yang lebih tinggi dari perkiraan menurunkan bunga riil yang terjadi dan merugikan penabung.',
        'Pajak atas bunga nominal membuat bunga harus naik lebih dari kenaikan inflasi agar bunga riil bertahan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Halaman sejarah inflasi Deutsche Bundesbank, bank sentral Jerman, menceritakan contoh paling ekstrem dari bunga riil yang negatif. Setelah perang pecah pada 1914, pemerintah Jerman tidak membiayai perang dengan menaikkan pajak, tetapi dengan meminjam dari penduduknya lewat obligasi perang, dan makin lama dari Reichsbank, bank sentral saat itu, yang lalu mencetak makin banyak uang kertas.',
      ),
      p(
        'Ketika inflasi berubah menjadi hiperinflasi pada 1923, menurut Bundesbank inflasi hampir sepenuhnya menghapus nilai semua aset dan utang keuangan dalam Mark. Pihak yang paling diuntungkan adalah negara, karena seluruh utang perang Jerman senilai 154 miliar Mark menyusut menjadi hanya 15,4 Pfennig pada hari Rentenmark diperkenalkan.',
      ),
      code(
        'text',
        `
        1 Mark = 100 Pfennig, jadi 15,4 Pfennig = 0,154 Mark
        154.000.000.000 ÷ 0,154 = 1.000.000.000.000
        `,
        {
          caption:
            'Penyusutan utang perang Jerman, dari halaman sejarah inflasi Deutsche Bundesbank.',
        },
      ),
      p(
        'Nilai utang itu menyusut menjadi seper satu triliun. Bagi negara sebagai debitur, utangnya praktis lunas. Bagi penduduk yang meminjamkan tabungannya lewat obligasi perang, bunga riilnya hampir minus 100 persen. Inilah sisi kreditur dan debitur dari sub-bab 4.3 dalam bentuk paling ekstrem.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Bunga sering dinilai dari angka nominalnya saja.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Bunga deposito 5 persen berarti kekayaan naik 5 persen"',
            'Saldonya memang naik 5 persen',
            'Kekayaan diukur dari daya beli. Dengan inflasi 3,23 persen, bunga riilnya sekitar 1,71 persen, dan lebih kecil lagi setelah pajak',
          ],
          [
            '"Bunga tinggi selalu menguntungkan penabung"',
            'Angka bunga yang besar terdengar menguntungkan',
            'Bunga 20 persen saat inflasi 15 persen hanya memberi bunga riil sekitar 4,35 persen, lebih kecil daripada bunga 6 persen saat inflasi 1 persen yang memberi sekitar 4,95 persen',
          ],
          [
            '"Bunga riil negatif hanya terjadi di negara yang sedang krisis"',
            'Bunga riil negatif terdengar seperti keadaan luar biasa',
            'Cukup bunga nominal yang lebih kecil daripada inflasi. Deposito 3 persen saat inflasi 3,23 persen sudah memberi bunga riil negatif',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung bunga riil biasanya terjadi pada rumus dan pembandingnya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai perkiraan cepat saat inflasi tinggi',
            'Rumusnya sederhana dan biasanya cukup dekat',
            'Pada bunga 100 persen dan inflasi 90 persen, perkiraan cepat memberi 10 persen padahal hasil pastinya sekitar 5,26 persen',
          ],
          [
            'Membandingkan BI-Rate dengan inflasi month-to-month',
            'Keduanya angka terbaru',
            'BI-Rate adalah bunga setahun, jadi pembandingnya inflasi setahun, yaitu year-on-year atau sasaran inflasi',
          ],
          [
            'Lupa memperhitungkan pajak bunga',
            'Bunga yang dijanjikan bank adalah angka yang diingat',
            'Pajak dihitung dari bunga nominal, sehingga bunga riil setelah pajak lebih kecil daripada bunga nominal dikurangi inflasi',
          ],
        ],
      ),

      references(
        {
          label: '22.4 The Confusion Over Inflation',
          href: 'https://openstax.org/books/principles-economics-3e/pages/22-4-the-confusion-over-inflation',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang inflasi, pinjaman, dan tabungan',
        },
        {
          label: 'Inflasi',
          href: 'https://www.bi.go.id/id/edukasi/Documents/22.%20Inflasi.pdf',
          source: 'Bank Indonesia, Seri Kebanksentralan No. 22, Suseno dan Siti Astiyah',
          note: 'Contoh bunga riil setelah pajak',
        },
        {
          label:
            'BI-Rate Naik 25 bps menjadi 6,00%: Memperkuat Stabilitas, Mendorong Pertumbuhan Ekonomi',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2825426.aspx',
          source: 'Bank Indonesia',
          note: 'BI-Rate 6,00 persen dan sasaran inflasi 2026 dan 2027',
        },
        {
          label: 'Inflasi',
          href: 'https://www.bi.go.id/id/fungsi-utama/moneter/inflasi/default.aspx',
          source: 'Bank Indonesia',
          note: 'Inflasi domestik, bunga riil, dan nilai rupiah',
        },
        {
          label: 'Inflation, lessons learnt from history',
          href: 'https://www.bundesbank.de/en/tasks/topics/inflation-lessons-learnt-from-history-666006',
          source: 'Deutsche Bundesbank',
          note: 'Pembiayaan perang, hiperinflasi 1923, dan utang perang Jerman',
        },
      ),
    ],
  ),

  written(
    'hiperinflasi-dan-deflasi',
    'Hiperinflasi dan Deflasi',
    11,
    'Batas hiperinflasi menurut Bank Indonesia, hiperinflasi Indonesia 1960an dan pemotongan nilai uang 1965, hiperinflasi Jerman 1923, bahaya deflasi yang meluas, serta deflasi Indonesia pada 2024 dan awal 2025 yang terjadi saat inflasi inti tetap positif.',
    [
      p(
        'Pada 1953, harga sekeranjang bahan makanan di Jakarta diberi indeks 100. Dua belas tahun kemudian, pada 1965, keranjang yang sama berindeks 30.782. Barang yang dulu dibeli dengan Rp100 kini butuh lebih dari Rp30.000, dan sebagian besar lonjakan itu terjadi hanya dalam lima tahun terakhir.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Indeks harga bahan makanan 1953 sampai 1965 berasal dari Tabel 4 buku Seri Kebanksentralan No. 22 Bank Indonesia, yang mengutip Laporan Tahunan Bank Indonesia. Cerita hiperinflasi Jerman berasal dari halaman sejarah inflasi Deutsche Bundesbank. Angka deflasi Indonesia berasal dari rilis IHK BPS, dan diskon tarif listrik dari siaran Kementerian ESDM.',
      ),

      terms(
        {
          term: 'hiperinflasi (hyperinflation)',
          meaning:
            'Inflasi yang sangat tinggi dan tidak terkendali. Buku Seri Kebanksentralan No. 23 Bank Indonesia memakai batas inflasi lebih dari 100 persen. Contohnya inflasi Indonesia 1966 sebesar 635,3 persen.',
        },
        {
          term: 'deflasi (deflation)',
          meaning:
            'Penurunan harga barang dan jasa secara umum, yaitu inflasi yang negatif. Contohnya Februari 2025, ketika IHK 0,09 persen lebih rendah daripada Februari 2024.',
        },
        {
          term: 'defisit anggaran (budget deficit)',
          meaning:
            'Keadaan ketika belanja pemerintah lebih besar daripada penerimaannya. Contohnya defisit pemerintah Indonesia awal 1960an untuk membiayai pembebasan Irian Barat dan konfrontasi dengan Malaysia.',
        },
        {
          term: 'pemotongan nilai uang (currency cut)',
          meaning:
            'Kebijakan mengganti uang lama dengan uang baru yang nominalnya jauh lebih kecil. Contohnya pemotongan Rp1.000 menjadi Rp1 mulai 13 Desember 1965.',
        },
        {
          term: 'reformasi mata uang (currency reform)',
          meaning:
            'Penggantian mata uang lama dengan mata uang baru, biasanya untuk mengakhiri inflasi yang tidak terkendali. Contohnya Rentenmark yang menggantikan Mark di Jerman pada November 1923.',
        },
        {
          term: 'skala logaritma (logarithmic scale)',
          meaning:
            'Sumbu diagram yang jarak antartandanya mewakili kelipatan, bukan selisih. Contohnya sumbu yang jarak dari 100 ke 1.000 sama dengan jarak dari 1.000 ke 10.000.',
        },
      ),

      h2('1. Kapan inflasi disebut hiperinflasi'),
      p(
        'Buku Seri Kebanksentralan No. 22 Bank Indonesia menggambarkan hiperinflasi sebagai keadaan ketika laju inflasi bisa mencapai ratusan atau bahkan ribuan persen dalam waktu tertentu. Buku No. 23 memakai batas yang lebih tegas, yaitu inflasi lebih dari 100 persen. Dengan inflasi 100 persen setahun, harga menjadi dua kali lipat hanya dalam setahun.',
      ),
      p(
        'Dalam keadaan itu, menurut buku No. 22, setiap orang berusaha membelanjakan uangnya sampai habis atau menukarnya dengan mata uang yang lebih stabil sebelum harga naik lagi. Harga berhenti berfungsi sebagai sinyal nilai suatu barang, padahal sinyal itulah yang mengatur alokasi sumber daya dalam perekonomian pasar seperti dibahas di Pengantar Ekonomi Bab 3.',
      ),

      h2('2. Indonesia 1960an'),
      image(
        '/images/ekonomi/harga-pangan-1953-1965.png',
        'Diagram garis indeks harga bahan makanan di Jakarta dan pedalaman Jawa dari 1953 sampai 1965, dengan 1953 sebagai 100 dan sumbu tegak berskala logaritma. Kedua garis naik pelan sampai sekitar 1960, lalu menanjak tajam dan mencapai 30.782 untuk Jakarta dan 25.306 untuk pedalaman Jawa pada 1965.',
        640,
        440,
        'Pada skala logaritma, jarak yang sama berarti kelipatan yang sama, dan garis yang makin curam berarti inflasi yang makin cepat. Diagram digambar dengan matplotlib dari Tabel 4 buku Seri Kebanksentralan No. 22 Bank Indonesia.',
      ),
      code(
        'text',
        `
        Jakarta 1960 ke 1965 : 30.782 ÷ 384 ≈ 80 kali
        Jakarta 1961 ke 1962 : (1.453 ÷ 523 - 1) × 100 ≈ 178 persen
        Jakarta 1964 ke 1965 : (30.782 ÷ 7.037 - 1) × 100 ≈ 337 persen
        `,
        {
          caption:
            'Kenaikan indeks harga bahan makanan di Jakarta, dari Tabel 4 buku Seri Kebanksentralan No. 22.',
        },
      ),
      p(
        'Di Jakarta, indeks harga bahan makanan naik lebih dari 100 persen setiap tahun dari 1962 sampai 1965. Menurut buku No. 23, inflasi Indonesia pada 1960an rata-rata 294 persen, dan menurut buku Seri Kebanksentralan No. 13 inflasi pada 1966 bahkan mencapai 635,3 persen.',
      ),
      p(
        'Penyebabnya dijelaskan buku No. 23. Pemerintah menjalankan defisit anggaran untuk membiayai pembebasan Irian Barat dan konfrontasi dengan Malaysia, defisit itu menambah jumlah uang beredar, dan uang beredar yang bertambah mendorong inflasi. Buku No. 13 menambahkan bahwa sejak 1958 Bank Indonesia harus menjadi kasir pemerintah yang bersedia memberi uang muka, sementara kontrol DPR atas uang muka itu dicabut. Buku No. 22 mencatat faktor lain juga, yaitu persediaan beras, jagung, dan ketela pohon yang menipis, spekulasi yang berlebihan, dan angkutan yang tidak memadai.',
      ),
      p(
        'Pada 13 Desember 1965, berdasarkan Penetapan Presiden No. 27 Tahun 1965, pemerintah memotong nilai uang dari Rp1.000 menjadi Rp1. Pemotongan itu tidak menghentikan inflasi, karena inflasi 1966 justru mencapai 635,3 persen. Menurut buku No. 22, inflasi baru turun dari di atas 400 persen pada 1967 menjadi 8,9 persen pada 1970, lewat anggaran pendapatan dan belanja yang seimbang, penyesuaian harga sejumlah barang dan jasa, dan sistem baru pengadaan pangan oleh BULOG.',
      ),

      h2('3. Jerman 1923'),
      p(
        'Halaman sejarah inflasi Deutsche Bundesbank menggambarkan hiperinflasi Jerman 1923. Nilai mata uang jatuh begitu cepat sehingga di banyak tempat upah dibayar setiap hari. Orang membawa uang kertas dalam tas dan koper, lalu berdesakan di toko untuk menukarnya dengan barang secepat mungkin. Sebagian pedagang hanya mau menjual barang untuk ditukar dengan makanan dan batu bara, dan sebagian lain menutup usahanya sama sekali.',
      ),
      p(
        'Menurut Bundesbank, setelah perang berakhir pada 1918 pemerintah Jerman meminjam makin banyak dari Reichsbank, yang mengedarkan makin banyak uang, sementara pasokan barang tidak ikut tumbuh. Hiperinflasi itu berakhir dengan reformasi mata uang, yaitu Rentenmark yang menggantikan Mark pada November 1923.',
      ),
      p(
        'Dua kasus ini memperlihatkan pola yang sama. Defisit pemerintah yang dibiayai bank sentral menambah uang beredar jauh lebih cepat daripada barang, sehingga harga terus naik. Bab 6 dan Bab 7 membahas hubungan uang beredar, bank sentral, dan inflasi lebih rinci.',
      ),

      h2('4. Deflasi'),
      p(
        'Deflasi adalah kebalikan inflasi. Harga yang turun terdengar menyenangkan, dan untuk sebentar memang meringankan pembeli. Bahayanya muncul bila deflasi meluas dan berlangsung lama. Orang menunda belanja karena menunggu harga lebih murah, sehingga penjualan dan produksi turun. Utang juga makin berat, karena cicilan nominalnya tetap sementara harga dan pendapatan turun, kebalikan dari keuntungan debitur saat inflasi di sub-bab 4.3.',
      ),
      p(
        'Karena itu penting membedakan deflasi yang meluas dari penurunan harga beberapa barang. Cara paling sederhana adalah melihat inflasi inti. Bila harga turun hanya karena kejutan pangan atau kebijakan harga, inflasi inti tetap positif.',
      ),

      h2('5. Deflasi Indonesia 2024 dan awal 2025'),
      table(
        ['Bulan', 'Inflasi month-to-month', 'Inflasi inti month-to-month', 'Inflasi year-on-year'],
        [
          ['Mei 2024', 'Deflasi 0,03 persen', '0,17 persen', '2,84 persen'],
          ['Juni 2024', 'Deflasi 0,08 persen', '0,10 persen', '2,51 persen'],
          ['Juli 2024', 'Deflasi 0,18 persen', '0,18 persen', '2,13 persen'],
          ['September 2024', 'Deflasi 0,12 persen', '0,16 persen', '1,84 persen'],
          ['Januari 2025', 'Deflasi 0,76 persen', '0,30 persen', '0,76 persen'],
          ['Februari 2025', 'Deflasi 0,48 persen', '0,25 persen', 'Deflasi 0,09 persen'],
        ],
        'Bulan dengan deflasi month-to-month dalam rilis IHK BPS yang dikutip sub-bab ini.',
      ),
      p(
        'Di setiap bulan deflasi itu, inflasi inti month-to-month tetap positif. Komponen yang menurut Bank Indonesia mencerminkan faktor fundamental masih naik, dan yang turun adalah komponen lain. Inflasi year-on-year 2024 juga tetap positif. Yang terjadi adalah harga beberapa kelompok barang turun dari bulan ke bulan, bukan penurunan harga yang meluas.',
      ),

      h2('Coba sendiri'),
      p(
        'Inflasi Indonesia pada 1966 tercatat 635,3 persen. Bila sebuah barang berharga Rp10 pada awal tahun, berapa harganya di akhir tahun?',
      ),
      code(
        'text',
        `
        harga akhir = 10 × (1 + 635,3 ÷ 100) = 10 × 7,353 = 73,53 rupiah
        `,
        { caption: 'Jawaban Coba sendiri. Harga barangnya ilustrasi.' },
      ),
      p(
        'Harganya menjadi 7,353 kali, bukan 6,353 kali. Inflasi 635,3 persen berarti harga bertambah 6,353 kali harga awal, lalu kenaikan itu ditambahkan ke harga awal itu sendiri.',
      ),

      h2('Rangkuman'),
      ul(
        'Bank Indonesia memakai batas inflasi lebih dari 100 persen untuk hiperinflasi.',
        'Hiperinflasi Indonesia 1960an dan Jerman 1923 sama-sama terjadi saat pemerintah meminjam besar-besaran dari bank sentral.',
        'Pemotongan nilai uang Desember 1965 tidak menghentikan inflasi, yang baru turun setelah anggaran diseimbangkan.',
        'Deflasi berbahaya bila meluas dan lama, karena orang menunda belanja dan beban utang bertambah.',
        'Deflasi Indonesia 2024 dan awal 2025 terjadi saat inflasi inti tetap positif, jadi bukan penurunan harga yang meluas.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Menurut BRS BPS, pada Februari 2025 Indonesia mengalami deflasi year-on-year 0,09 persen, artinya tingkat harga lebih rendah daripada Februari 2024. Penyebabnya terlihat dari satu kelompok. Indeks kelompok perumahan, air, listrik, dan bahan bakar rumah tangga turun 12,08 persen, dan subkelompok listrik dan bahan bakar rumah tangga turun 32,97 persen. Tarif listrik memberi andil deflasi 2,16 poin.',
      ),
      p(
        'Penurunan itu berasal dari kebijakan. Menurut Kementerian ESDM, pemerintah memberi diskon 50 persen biaya listrik kepada pelanggan rumah tangga PLN dengan daya sampai 2.200 VA untuk pemakaian Januari dan Februari 2025. Diskon yang menyasar 81,42 juta pelanggan itu adalah bagian dari paket insentif ekonomi untuk menjaga daya beli. Diskon berakhir pada 28 Februari 2025, dan sejak 1 Maret 2025 tarifnya kembali normal.',
      ),
      p(
        'Sementara itu inflasi inti year-on-year Februari 2025 tetap 2,48 persen. Bila andil tarif listrik dikeluarkan, andil semua barang lain berjumlah sekitar 2,07 poin. Deflasi ini adalah contoh komponen harga yang diatur pemerintah dari sub-bab 4.2, bukan tanda permintaan yang runtuh. Pada Maret 2025, setelah diskon berakhir, inflasi year-on-year kembali positif sebesar 1,03 persen.',
      ),
      code(
        'text',
        `
        andil semua barang selain tarif listrik = -0,09 + 2,16 = 2,07 poin
        `,
        {
          caption:
            'Inflasi year-on-year Februari 2025 tanpa andil tarif listrik, dari BRS BPS No. 19/03/Th. XXVIII.',
        },
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Hiperinflasi dan deflasi sering dibaca dari kesan pertama.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Deflasi selalu kabar baik karena harga turun"',
            'Pembeli senang membayar lebih murah',
            'Deflasi yang meluas dan lama membuat orang menunda belanja dan memperberat utang, sehingga produksi dan lapangan kerja bisa turun',
          ],
          [
            '"Deflasi pasti tanda daya beli melemah"',
            'Harga turun sering dikaitkan dengan pembeli yang berkurang',
            'Deflasi Februari 2025 berasal dari diskon tarif listrik, sementara inflasi inti tetap 2,48 persen',
          ],
          [
            '"Mengganti uang lama dengan uang baru bernilai lebih kecil menghentikan inflasi"',
            'Angka harga langsung terlihat kecil',
            'Pemotongan Rp1.000 menjadi Rp1 pada Desember 1965 diikuti inflasi 635,3 persen pada 1966. Inflasi baru turun setelah anggaran diseimbangkan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca angka inflasi ekstrem biasanya terjadi pada persen dan pembandingnya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membaca inflasi 635,3 persen sebagai harga menjadi 6,353 kali',
            'Persen biasa dibagi 100',
            'Harga menjadi 1 ditambah 6,353, yaitu 7,353 kali harga awal',
          ],
          [
            'Menyamakan deflasi month-to-month dengan deflasi year-on-year',
            'Keduanya disebut deflasi',
            'Juli 2024 deflasi 0,18 persen dibanding Juni 2024, tetapi tingkat harganya masih 2,13 persen lebih tinggi daripada Juli 2023',
          ],
          [
            'Menyebut semua inflasi dua digit sebagai hiperinflasi',
            'Angka dua digit terasa sangat tinggi',
            'Batas yang dipakai Bank Indonesia lebih dari 100 persen. Inflasi 1998 tercatat 77,6 persen di buku No. 22 dan 60 persen di buku No. 23. Keduanya di bawah 100 persen, dan buku No. 23 menegaskan saat itu tidak terjadi hiperinflasi',
          ],
        ],
      ),

      references(
        {
          label: '22.3 How the U.S. and Other Countries Experience Inflation',
          href: 'https://openstax.org/books/principles-economics-3e/pages/22-3-how-the-u-s-and-other-countries-experience-inflation',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang inflasi di berbagai negara',
        },
        {
          label: 'Inflasi',
          href: 'https://www.bi.go.id/id/edukasi/Documents/22.%20Inflasi.pdf',
          source: 'Bank Indonesia, Seri Kebanksentralan No. 22, Suseno dan Siti Astiyah',
          note: 'Hiperinflasi, Tabel 4 indeks harga bahan makanan 1953 sampai 1965, dan inflasi 1967 sampai 1970',
        },
        {
          label: 'Inflasi di Indonesia',
          href: 'https://www.bi.go.id/id/edukasi/Documents/BSK-23-Inflasi-di-Indonesia.pdf',
          source:
            'Bank Indonesia Institute, Seri Kebanksentralan No. 23, Karakteristik dan Pengendaliannya, 2015',
          note: 'Batas hiperinflasi, inflasi 1960an, dan krisis 1998',
        },
        {
          label: 'Kebijakan Pengedaran Uang',
          href: 'https://www.bi.go.id/id/edukasi/Documents/13.%20Kebijakan%20Pengedaran%20Uang.pdf',
          source: 'Bank Indonesia, Seri Kebanksentralan No. 13',
          note: 'Pemotongan nilai uang 13 Desember 1965 dan inflasi 1966',
        },
        {
          label: 'Inflation, lessons learnt from history',
          href: 'https://www.bundesbank.de/en/tasks/topics/inflation-lessons-learnt-from-history-666006',
          source: 'Deutsche Bundesbank',
          note: 'Hiperinflasi Jerman 1923 dan Rentenmark',
        },
        {
          label: 'Mei 2024 inflasi Year-on-Year (y-on-y) sebesar 2,84 persen.',
          href: 'https://www.bps.go.id/id/pressrelease/2024/06/03/67289/mei-2024-inflasi-year-on-year--y-on-y--sebesar-2-84-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Deflasi month-to-month Mei 2024',
        },
        {
          label: 'Inflasi Year-on-Year (y-on-y) Juni 2024 sebesar 2,51 persen.',
          href: 'https://www.bps.go.id/id/pressrelease/2024/07/01/67328/inflasi-year-on-year--y-on-y--juni-2024-sebesar-2-51-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Deflasi month-to-month Juni 2024',
        },
        {
          label: 'Pada Juli 2024 terjadi inflasi year-on-year (y-on-y) sebesar 2,13 persen',
          href: 'https://www.bps.go.id/id/pressrelease/2024/08/01/67367/pada-juli-2024-terjadi-inflasi-year-on-year--y-on-y--sebesar-2-13-persen-dengan--indeks-harga-konsumen--ihk--sebesar-106-09-.html',
          source: 'Badan Pusat Statistik',
          note: 'Deflasi month-to-month Juli 2024',
        },
        {
          label: 'September 2024 inflasi Year-on-Year (y-on-y) sebesar 1,84 persen.',
          href: 'https://www.bps.go.id/id/pressrelease/2024/10/01/67445/september-2024-inflasi-year-on-year--y-on-y--sebesar-1-84-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Deflasi month-to-month September 2024',
        },
        {
          label: 'Inflasi Year-on-Year (y-on-y) Januari 2025 sebesar 0,76 persen.',
          href: 'https://www.bps.go.id/id/pressrelease/2025/02/03/151478/inflasi-year-on-year--y-on-y--januari-2025-sebesar-0-76-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Deflasi month-to-month Januari 2025',
        },
        {
          label: 'Inflasi Year-on-Year (y-on-y) Februari 2025, sebesar -0,09 persen',
          href: 'https://www.bps.go.id/id/pressrelease/2025/03/03/151513/inflasi-year-on-year--y-on-y--februari-2025--sebesar--0-09-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'Deflasi year-on-year Februari 2025 dan andil tarif listrik',
        },
        {
          label:
            'Masuki Awal Tahun 2025, Pemerintah Putuskan Tarif Listrik Tetap dan Berikan Diskon untuk Rumah Tangga',
          href: 'https://www.esdm.go.id/id/media-center/arsip-berita/masuki-awal-tahun-2025-pemerintah-putuskan-tarif-listrik-tetap-dan-berikan-diskon-untuk-rumah-tangga',
          source: 'Kementerian Energi dan Sumber Daya Mineral',
          note: 'Diskon 50 persen biaya listrik Januari dan Februari 2025',
        },
        {
          label: 'Jelang Idul Fitri, Menteri Bahlil Pertahankan Subsidi, Tarif Listrik Tidak Naik',
          href: 'https://www.esdm.go.id/id/media-center/arsip-berita/jelang-idul-fitri-menteri-bahlil-pertahankan-subsidi-tarif-listrik-tidak-naik',
          source: 'Kementerian Energi dan Sumber Daya Mineral',
          note: 'Berakhirnya diskon listrik pada 28 Februari 2025',
        },
      ),
    ],
  ),
];
