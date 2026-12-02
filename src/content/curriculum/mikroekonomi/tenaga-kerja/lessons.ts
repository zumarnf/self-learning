import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Mikroekonomi — Chapter 6, four lessons.
 *
 * The labor market seen from both sides. 6.1 returns to Pak Hendra's kiosk of Bab 2 and Bab 3 to show
 * why a firm hires until the value of the marginal worker falls to the wage, and how a lower coffee
 * price shifts that derived demand. 6.2 follows Dimas choosing how many hours to work at Kopi Peron,
 * with the substitution and income effects of a wage rise. 6.3 puts both sides together in one city's
 * market for baristas and reads the wage gaps in BPS data. 6.4 turns to a plantation that is the only
 * employer in a remote district, where a minimum wage can raise employment, and to the minimum wage
 * rules of UU 27/2026 and PP 49/2025. Every constant is in plans/jalur-ekonomi/alat/grafik.py, and
 * plans/jalur-ekonomi/hitung/mikro6.py recomputes every result.
 *
 * OpenStax is cited by section title only (planning.md, K18). Real figures come from the BPS releases
 * of November 2026 on the labor force (Sakernas August 2026) and on third-quarter GDP, the Nobel
 * explanations for 2021 and 2023, UU 27/2026 on labor protection, and PP 49/2025 on wages.
 */
export const lessons: LessonDraft[] = [
  written(
    'permintaan-tenaga-kerja',
    'Permintaan Tenaga Kerja',
    12,
    'Kenapa permintaan tenaga kerja adalah permintaan turunan, cara perusahaan menentukan jumlah pekerja dengan membandingkan nilai produk marginal dan upah, kurva permintaan tenaga kerja satu kios dan seluruh pasar, hal-hal yang menggeser permintaan itu, serta data BPS tentang pekerja, nilai tambah, dan upah di beberapa lapangan usaha.',
    [
      p(
        'Mundurlah sebentar ke pujasera stasiun di Bab 3, sebelum hak menjual kopi dilelang. Kopi susu laku Rp18.000 per gelas, dan Pak Hendra punya lima barista. Suatu pagi seorang pelamar datang membawa surat lamaran. "Saya mau bekerja dengan upah biasa, Rp180.000 sehari," katanya. Pak Hendra berpikir sebentar, lalu menolaknya dengan sopan.',
      ),
      p(
        'Dimas, yang kebetulan sedang membeli kopi, heran. "Bukankah barista tambahan bisa membuat lebih banyak kopi?" Bisa, jawab Pak Hendra, tetapi tidak cukup banyak. Sub-bab ini menjelaskan hitungan di kepala Pak Hendra, dan menunjukkan bahwa hitungan yang sama ada di balik setiap keputusan perusahaan untuk menambah atau mengurangi pekerja.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Jadwal produksi, upah Rp180.000 sehari, dan bahan Rp8.000 per gelas sama dengan kios di Bab 2 dan Bab 3, dan semuanya ilustrasi. Data pekerja, struktur PDB, dan upah per lapangan usaha di studi kasus berasal dari dua Berita Resmi Statistik BPS yang terbit 5 November 2026.',
      ),

      terms(
        {
          term: 'pasar tenaga kerja (labor market)',
          meaning:
            'Pasar tempat pekerja menawarkan waktu dan keterampilannya dan perusahaan membelinya, dengan upah sebagai harganya. Di pasar ini perannya terbalik dari pasar barang, karena perusahaan menjadi pembeli dan rumah tangga menjadi penjual. Contohnya pasar barista di sebuah kota.',
        },
        {
          term: 'permintaan turunan (derived demand)',
          meaning:
            'Permintaan atas sesuatu yang dibutuhkan bukan untuk dirinya sendiri, melainkan karena barang yang dihasilkannya diminta pembeli. Contohnya permintaan barista, yang ada karena orang membeli kopi.',
        },
        {
          term: 'produk marginal tenaga kerja (marginal product of labor)',
          meaning:
            'Tambahan hasil dari satu pekerja tambahan, yang sudah dibahas di sub-bab 2.2. Contohnya barista keempat yang menambah 30 gelas sehari.',
        },
        {
          term: 'nilai produk marginal (value of marginal product)',
          meaning:
            'Tambahan nilai yang dihasilkan satu pekerja tambahan, yaitu produk marginalnya dikali nilai bersih setiap unit. Dalam ilustrasi ini nilai bersih segelas adalah harga dikurangi bahan. Contohnya barista keempat yang menambah 30 gelas dengan nilai bersih Rp10.000 per gelas, yaitu Rp300.000 sehari.',
        },
        {
          term: 'permintaan tenaga kerja (labor demand)',
          meaning:
            'Hubungan antara upah dan jumlah pekerja yang mau dipekerjakan perusahaan. Contohnya kios yang mempekerjakan lima barista pada upah Rp180.000 sehari dan empat barista pada upah Rp250.000.',
        },
      ),

      h2('1. Barista dibutuhkan karena kopi dibeli'),
      p(
        'Tidak ada yang mempekerjakan barista karena menyukai barista. Barista dipekerjakan karena penumpang membeli kopi. Kalau besok semua penumpang berhenti membeli kopi, tidak ada kios yang membutuhkan barista, seberapa pun terampilnya. Karena itu permintaan tenaga kerja disebut permintaan turunan. Ia diturunkan dari permintaan atas barang yang dibuat pekerja itu.',
      ),
      p(
        'Dari sini langsung terlihat dua hal yang menentukan berapa nilai seorang pekerja bagi perusahaan. Pertama, berapa banyak tambahan barang yang ia hasilkan. Kedua, berapa nilai setiap barang itu di pasar. Barista yang sangat cepat di kios yang kopinya tidak laku tetap bernilai kecil, dan barista biasa di kios yang kopinya mahal bisa bernilai besar.',
      ),

      h2('2. Nilai barista tambahan'),
      p(
        'Ingat jadwal produksi dari sub-bab 2.2 dan barista keenam dari Bab 3. Dengan satu mesin, satu barista membuat 40 gelas sehari, dua barista 100 gelas, dan seterusnya sampai enam barista yang membuat 210 gelas. Setiap gelas tambahan laku Rp18.000, tetapi memakai bahan Rp8.000, jadi nilai bersihnya Rp10.000. Nilai produk marginal setiap barista adalah gelas tambahannya dikali Rp10.000.',
      ),
      table(
        ['Barista', 'Gelas sehari', 'Produk marginal', 'Nilai produk marginal'],
        [
          ['1', '40', '40', 'Rp400.000'],
          ['2', '100', '60', 'Rp600.000'],
          ['3', '150', '50', 'Rp500.000'],
          ['4', '180', '30', 'Rp300.000'],
          ['5', '200', '20', 'Rp200.000'],
          ['6', '210', '10', 'Rp100.000'],
        ],
        'Nilai produk marginal barista di kios Pak Hendra saat kopi laku Rp18.000, dengan nilai bersih Rp10.000 per gelas. Angkanya ilustrasi.',
      ),
      code(
        'text',
        `
        nilai bersih segelas = Rp18.000 - Rp8.000 = Rp10.000
        nilai produk marginal barista keempat = 30 gelas × Rp10.000 = Rp300.000
        `,
        { caption: 'Menghitung satu baris tabel. Angkanya ilustrasi.' },
      ),
      p(
        'Barista kedua menambah lebih banyak daripada barista pertama, karena dua orang bisa membagi tugas antara mesin dan kasir. Mulai barista ketiga, tambahan itu menurun, karena mereka berbagi satu mesin dan satu meja. Inilah hukum hasil yang makin berkurang dari sub-bab 2.2, dan bagian yang menurun inilah yang dipakai untuk memutuskan berapa barista yang dipekerjakan.',
      ),

      h2('3. Mempekerjakan sampai nilai sama dengan upah'),
      p(
        'Aturannya sederhana. Kios menambah barista selama barista tambahan membawa nilai paling sedikit sebesar upahnya. Barista kelima membawa Rp200.000 dan dibayar Rp180.000, jadi kios bertambah untung Rp20.000. Barista keenam hanya membawa Rp100.000 tetapi tetap harus dibayar Rp180.000, jadi kios rugi Rp80.000 setiap hari kalau mempekerjakannya. Itulah sebabnya Pak Hendra menolak pelamar tadi.',
      ),
      code(
        'text',
        `
        barista kelima: Rp200.000 lebih besar dari upah Rp180.000, untung tambahan Rp20.000
        barista keenam: Rp100.000 lebih kecil dari upah Rp180.000, rugi tambahan Rp80.000
        `,
        { caption: 'Keputusan Pak Hendra di margin. Angkanya ilustrasi.' },
      ),
      p(
        'Hasil ini cocok dengan Bab 3. Pada harga Rp18.000, kios Pak Hendra memilih 200 gelas sehari karena biaya marginal gelas berikutnya sudah di atas harga, dan 200 gelas memang dibuat oleh lima barista. Aturan harga sama dengan biaya marginal di Bab 3 dan aturan nilai produk marginal sama dengan upah di sini adalah satu keputusan yang sama, dilihat dari sisi barang dan dari sisi pekerja.',
      ),
      image(
        '/images/ekonomi/permintaan-barista.png',
        'Diagram batang dengan barista ke-1 sampai ke-6 di sumbu datar dan ribu rupiah per hari di sumbu tegak. Batang biru menunjukkan nilai produk marginal saat kopi Rp18.000, yaitu 400, 600, 500, 300, 200, dan 100. Batang oranye menunjukkan nilai saat kopi Rp16.000, yaitu 320, 480, 400, 240, 160, dan 80. Garis putus hitam pada 180 adalah upah sehari. Pada harga Rp18.000, lima batang biru pertama berada di atas garis upah, sedangkan pada Rp16.000 hanya empat batang oranye pertama.',
        640,
        440,
        'Kios mempekerjakan barista selama nilai produk marginalnya tidak lebih kecil dari upah. Diagram digambar dengan matplotlib dari tabel di atas dan bagian 5.',
      ),

      h2('4. Kurva permintaan tenaga kerja'),
      p(
        'Sekarang ubah upahnya. Untuk setiap upah, Pak Hendra mencari barista terakhir yang nilai produk marginalnya masih paling sedikit sebesar upah itu. Hasilnya adalah permintaan tenaga kerja kios ini.',
      ),
      table(
        ['Upah sehari', 'Barista dipekerjakan', 'Barista terakhir yang masih menguntungkan'],
        [
          ['Rp90.000', '6', 'Keenam, bernilai Rp100.000'],
          ['Rp180.000', '5', 'Kelima, bernilai Rp200.000'],
          ['Rp250.000', '4', 'Keempat, bernilai Rp300.000'],
          ['Rp350.000', '3', 'Ketiga, bernilai Rp500.000'],
        ],
        'Permintaan tenaga kerja kios Pak Hendra saat kopi laku Rp18.000. Angkanya ilustrasi.',
      ),
      p(
        'Makin tinggi upah, makin sedikit barista yang dipekerjakan. Kurva permintaan tenaga kerja menurun karena nilai produk marginal menurun, dan nilai produk marginal menurun karena hasil yang makin berkurang. Satu catatan, kalau upah naik sangat tinggi, kios bisa memilih tutup sama sekali, sama seperti titik tutup di sub-bab 3.3, sehingga aturan tadi hanya berlaku selama kios masih menutup biaya variabelnya.',
      ),

      h2('5. Yang menggeser permintaan tenaga kerja'),
      p(
        'Karena permintaan tenaga kerja adalah permintaan turunan, apa pun yang mengubah nilai produk marginal akan menggeser seluruh kurvanya. Yang pertama adalah harga barang yang dihasilkan. Di jangka panjang sub-bab 3.4, kios baru masuk dan harga kopi turun ke Rp16.000. Nilai bersih segelas tinggal Rp8.000, dan nilai barista kelima turun di bawah upah.',
      ),
      code(
        'text',
        `
        nilai bersih segelas pada Rp16.000 = Rp16.000 - Rp8.000 = Rp8.000
        nilai produk marginal barista kelima = 20 gelas × Rp8.000 = Rp160.000, lebih kecil dari Rp180.000
        nilai produk marginal barista keempat = 30 gelas × Rp8.000 = Rp240.000, lebih besar dari Rp180.000
        `,
        {
          caption:
            'Harga kopi turun, permintaan barista setiap kios bergeser ke kiri. Angkanya ilustrasi.',
        },
      ),
      p(
        'Pada upah yang sama, setiap kios kini hanya mempekerjakan empat barista dan membuat 180 gelas, persis jumlah per kios di keseimbangan jangka panjang Bab 3. Yang kedua adalah produktivitas. Mesin yang lebih cepat atau pelatihan yang lebih baik menaikkan produk marginal dan menggeser permintaan ke kanan. Yang ketiga adalah harga input lain. Mesin kopi otomatis yang makin murah bisa menggantikan barista, tetapi alat kasir yang lebih cepat bisa justru membuat setiap barista lebih berguna.',
      ),
      p(
        'Permintaan tenaga kerja di seluruh pasar adalah jumlah permintaan semua perusahaan. Di sini ada kejutan kecil. Walaupun setiap kios mengurangi barista ketika harga turun, jumlah kios bertambah, sehingga jumlah barista di pujasera justru naik.',
      ),
      code(
        'text',
        `
        jangka pendek, harga Rp18.000   : 30 kios × 5 barista = 150 barista
        jangka panjang, harga Rp16.000  : 40 kios × 4 barista = 160 barista
        `,
        { caption: 'Permintaan barista di seluruh pujasera Bab 3. Angkanya ilustrasi.' },
      ),

      h2('Coba sendiri'),
      p(
        'Pada harga kopi Rp16.000, berapa barista yang dipekerjakan kios Pak Hendra bila upah naik menjadi Rp250.000 sehari? Berapa bila upah turun menjadi Rp150.000?',
      ),
      code(
        'text',
        `
        nilai produk marginal pada Rp16.000: Rp320.000, Rp480.000, Rp400.000, Rp240.000, Rp160.000, Rp80.000
        upah Rp250.000: barista keempat bernilai Rp240.000, lebih kecil dari upah, jadi 3 barista
        upah Rp150.000: barista kelima bernilai Rp160.000, lebih besar dari upah, jadi 5 barista
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Upah yang lebih tinggi menggeser pilihan ke atas kurva dan mengurangi barista, sedangkan upah yang lebih rendah menambahnya. Perhatikan bahwa pada upah Rp150.000, barista keenam yang bernilai Rp80.000 tetap tidak menguntungkan.',
      ),

      h2('Rangkuman'),
      ul(
        'Permintaan tenaga kerja adalah permintaan turunan, karena pekerja dibutuhkan untuk membuat barang yang dibeli orang.',
        'Nilai produk marginal adalah tambahan hasil satu pekerja dikali nilai bersih setiap unit hasilnya.',
        'Perusahaan menambah pekerja selama nilai produk marginalnya paling sedikit sebesar upah, keputusan yang sama dengan harga sama dengan biaya marginal di Bab 3.',
        'Kurva permintaan tenaga kerja menurun karena hasil yang makin berkurang, dan bergeser bila harga barang, produktivitas, atau harga input lain berubah.',
        'Permintaan pasar tenaga kerja adalah jumlah permintaan semua perusahaan, sehingga bisa naik walaupun setiap perusahaan mengurangi pekerjanya.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Hubungan antara nilai yang dihasilkan pekerja dan upahnya bisa dilihat secara kasar di data BPS. Menurut Berita Resmi Statistik tentang Keadaan Ketenagakerjaan Indonesia Agustus 2026, lapangan usaha Pertanian, Kehutanan, dan Perikanan menyerap 28,20 persen penduduk bekerja, terbanyak di antara semua lapangan usaha. Menurut Berita Resmi Statistik pertumbuhan ekonomi triwulan III 2026, lapangan usaha yang sama menyumbang 13,46 persen PDB atas dasar harga berlaku.',
      ),
      table(
        [
          'Lapangan usaha',
          'Bagian pekerja',
          'Bagian PDB',
          'Bagian PDB dibagi bagian pekerja',
          'Upah buruh sebulan',
        ],
        [
          [
            'Pertanian, Kehutanan, dan Perikanan',
            '28,20 persen',
            '13,46 persen',
            '0,48',
            '2,24 juta rupiah',
          ],
          ['Pertambangan dan Penggalian', '1,18 persen', '9,19 persen', '7,79', '5,14 juta rupiah'],
          ['Industri', '13,75 persen', '19,22 persen', '1,40', '3,43 juta rupiah'],
        ],
        'Bagian penduduk bekerja dan upah buruh Agustus 2026, bagian PDB triwulan III 2026, semuanya dari BPS. Kolom keempat dihitung sendiri.',
      ),
      p(
        'Kolom keempat membandingkan bagian PDB dengan bagian pekerja. Angka di atas 1 berarti nilai tambah per pekerja di lapangan usaha itu di atas rata-rata nasional, dan angka di bawah 1 berarti di bawahnya. Nilai tambah per pekerja pertanian kurang dari separuh rata-rata nasional, dan upah buruhnya 2,24 juta rupiah, di bawah rata-rata nasional 3,42 juta rupiah. Upah buruh pertambangan 5,14 juta rupiah, sekitar 1,50 kali rata-rata nasional. Arahnya sejalan dengan teori di sub-bab ini.',
      ),
      p(
        'Tetapi angka ini harus dibaca hati-hati, karena empat alasan. Pertama, bagian PDB dibagi bagian pekerja adalah nilai tambah rata-rata, bukan nilai produk marginal pekerja terakhir. Kedua, nilai tambah juga membayar modal dan pemilik sumber daya alam, dan di pertambangan bagian itu besar, sehingga rasio 7,79 jauh lebih tinggi daripada selisih upahnya. Ketiga, upah BPS hanya untuk buruh, sedangkan banyak pekerja pertanian berusaha sendiri atau membantu usaha keluarga. Keempat, periodenya berbeda, dan BRS Agustus 2026 mencatat bahwa Sakernas Agustus 2026 sudah memakai KBLI 2025, sedangkan Agustus 2025 masih memakai KBLI 2020. Data seperti ini memberi gambaran, bukan bukti.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Keputusan mempekerjakan sering dibayangkan sebagai soal kebutuhan, bukan soal nilai di margin.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Perusahaan akan menambah pekerja selama pekerja itu masih bisa menambah hasil"',
            'Hasil tambahan terasa selalu menguntungkan',
            'Barista keenam masih menambah 10 gelas, tetapi nilainya Rp100.000, lebih kecil daripada upah Rp180.000',
          ],
          [
            '"Kalau harga barang turun, pekerja di industri itu pasti berkurang"',
            'Nilai setiap pekerja memang turun',
            'Setiap kios mengurangi barista dari 5 ke 4, tetapi kios bertambah dari 30 ke 40, sehingga barista di pujasera naik dari 150 ke 160',
          ],
          [
            '"Upah tinggi di pertambangan berarti pekerjanya paling produktif secara pribadi"',
            'Nilai tambah per pekerjanya paling besar',
            'Sebagian besar nilai tambah pertambangan adalah balas jasa modal dan sumber daya alam. Nilai tambah rata-rata bukan nilai produk marginal satu pekerja',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menghitung permintaan tenaga kerja biasanya terjadi karena nilai bersihnya salah.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan upah dengan harga segelas',
            'Harga paling mudah dilihat',
            'Yang dibandingkan adalah tambahan gelas dikali nilai bersihnya. Barista kelima bernilai 20 gelas dikali Rp10.000, yaitu Rp200.000',
          ],
          [
            'Lupa mengurangkan bahan dari harga',
            'Seluruh harga segelas terasa sebagai hasil kerja barista',
            'Bahan Rp8.000 tetap harus dibeli untuk setiap gelas. Tanpa dikurangkan, barista keenam terlihat bernilai Rp180.000 dan seolah layak dipekerjakan',
          ],
          [
            'Membaca rasio bagian PDB dan bagian pekerja sebagai perbandingan upah',
            'Keduanya sama-sama soal nilai per pekerja',
            'Rasio pertambangan 7,79 kali rata-rata, sedangkan upah buruhnya sekitar 1,50 kali rata-rata upah nasional. Rasio itu memuat balas jasa modal',
          ],
        ],
      ),

      references(
        {
          label: '14.1 The Theory of Labor Markets',
          href: 'https://openstax.org/books/principles-economics-3e/pages/14-1-the-theory-of-labor-markets',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang permintaan tenaga kerja',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,75 persen : Rata-rata upah buruh sebesar 3,42 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169961/tingkat-pengangguran-terbuka--tpt--sebesar-4-75-persen---rata-rata-upah-buruh-sebesar-3-42-juta-rupiah.html',
          source: 'Badan Pusat Statistik',
          note: 'Penduduk bekerja dan upah buruh menurut lapangan usaha, Agustus 2026',
        },
        {
          label: 'Ekonomi Indonesia Triwulan III-2026 Tumbuh 5,47 Persen (Y-on-Y)',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169700/ekonomi-indonesia-triwulan-iii-2026-tumbuh-5-47-persen--y-on-y-.html',
          source: 'Badan Pusat Statistik',
          note: 'Distribusi PDB menurut lapangan usaha atas dasar harga berlaku',
        },
      ),
    ],
  ),

  written(
    'penawaran-tenaga-kerja',
    'Penawaran Tenaga Kerja',
    12,
    'Pilihan antara bekerja dan waktu luang, kenapa upah adalah harga waktu luang, jam kerja Dimas dan surplus pekerja, efek substitusi dan efek pendapatan yang bisa membuat penawaran tenaga kerja membelok ke belakang, penawaran pasar dan tingkat partisipasi angkatan kerja dari Sakernas, serta penelitian Claudia Goldin tentang perempuan di pasar kerja.',
    [
      p(
        'Dimas kuliah malam dan bekerja paruh waktu di Kopi Peron. Upahnya Rp20.000 per jam, dan manajernya membebaskan Dimas memilih berapa jam ia bekerja setiap minggu. Di luar jam kuliah, Dimas punya sekitar 30 jam bebas seminggu. Ia bisa memakai semuanya untuk bekerja, atau tidak sama sekali.',
      ),
      p(
        '"Kenapa tidak diambil semua saja? Uangnya lumayan," kata Sari. Dimas menggeleng. Jam bebas itu juga dipakai untuk mengerjakan tugas, tidur, dan bermain futsal, dan makin banyak jam yang diserahkan untuk bekerja, makin berat rasanya melepas jam berikutnya. Sub-bab ini menjelaskan cara Dimas menimbang keduanya, lalu naik ke tingkat seluruh negeri.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Nilai jam bebas Dimas dan upah Kopi Peron adalah ilustrasi. Angka angkatan kerja, partisipasi, dan jam kerja di sub-bab ini berasal dari Berita Resmi Statistik BPS tentang Keadaan Ketenagakerjaan Indonesia Agustus 2026, dan penelitian tentang perempuan di pasar kerja dari penjelasan populer Nobel Ekonomi 2023.',
      ),

      terms(
        {
          term: 'waktu luang (leisure)',
          meaning:
            'Semua waktu yang tidak dijual sebagai jam kerja, termasuk belajar, tidur, mengurus rumah, dan bersantai. Contohnya jam bebas Dimas di luar kuliah yang tidak ia pakai untuk bekerja.',
        },
        {
          term: 'penawaran tenaga kerja (labor supply)',
          meaning:
            'Hubungan antara upah dan jumlah jam atau jumlah orang yang mau bekerja. Contohnya Dimas yang mau bekerja 15 jam seminggu pada upah Rp20.000 per jam dan 20 jam pada Rp25.000.',
        },
        {
          term: 'surplus pekerja (worker surplus)',
          meaning:
            'Selisih antara upah yang diterima dan nilai terendah yang masih membuat pekerja mau bekerja, dijumlahkan untuk semua jam kerja. Ini adalah surplus produsen di pasar tenaga kerja. Contohnya Rp120.000 seminggu bagi Dimas.',
        },
        {
          term: 'penawaran yang membelok ke belakang (backward-bending labor supply)',
          meaning:
            'Bagian kurva penawaran tenaga kerja ketika upah yang makin tinggi justru membuat seseorang bekerja lebih sedikit jam, karena efek pendapatan lebih kuat daripada efek substitusi. Contohnya orang yang hanya mengincar penghasilan tertentu lalu mengurangi jam kerjanya saat upahnya naik.',
        },
        {
          term: 'angkatan kerja (labor force)',
          meaning:
            'Penduduk usia kerja yang bekerja atau sedang menganggur. Yang bukan angkatan kerja tidak bekerja dan tidak sedang menganggur. Contohnya 155,37 juta orang pada Agustus 2026.',
        },
        {
          term: 'tingkat partisipasi angkatan kerja (labor force participation rate)',
          meaning:
            'Menurut BPS, persentase angkatan kerja terhadap penduduk usia kerja, yaitu semua orang berumur 15 tahun ke atas. Disingkat TPAK. Contohnya 70,33 persen pada Agustus 2026.',
        },
      ),

      h2('1. Upah adalah harga waktu luang'),
      p(
        'Setiap jam yang tidak dipakai Dimas untuk bekerja membuatnya kehilangan Rp20.000 yang sebenarnya bisa ia dapat. Itulah biaya peluang waktu luang dari sub-bab 1.2 Pengantar. Jadi upah bukan hanya harga yang dibayar Kopi Peron untuk satu jam kerja Dimas, tetapi juga harga yang dibayar Dimas sendiri untuk satu jam waktu luangnya.',
      ),
      p(
        'Nilai jam bebas tidak sama besar. Jam pertama yang dilepas adalah jam yang paling tidak penting, misalnya jam yang biasanya habis untuk menggulir media sosial. Makin banyak jam yang dilepas, makin penting jam berikutnya, sampai yang tersisa adalah jam tidur dan jam mengerjakan tugas. Dimas memperkirakan nilai setiap jam bebasnya sebagai berikut.',
      ),
      table(
        ['Jam kerja seminggu', 'Nilai setiap jam bebas yang dilepas'],
        [
          ['Jam ke-1 sampai ke-5', 'Rp8.000'],
          ['Jam ke-6 sampai ke-10', 'Rp12.000'],
          ['Jam ke-11 sampai ke-15', 'Rp16.000'],
          ['Jam ke-16 sampai ke-20', 'Rp22.000'],
          ['Jam ke-21 sampai ke-25', 'Rp30.000'],
          ['Jam ke-26 sampai ke-30', 'Rp45.000'],
        ],
        'Nilai jam bebas Dimas menurut perkiraannya sendiri. Angkanya ilustrasi.',
      ),

      h2('2. Berapa jam Dimas bekerja'),
      p(
        'Aturannya sama dengan aturan di margin pada bab-bab sebelumnya. Dimas bekerja satu jam lagi selama upahnya lebih besar daripada nilai jam bebas yang harus dilepas. Pada Rp20.000, jam ke-11 sampai ke-15 masih layak, tetapi jam ke-16 tidak.',
      ),
      code(
        'text',
        `
        jam ke-11 sampai ke-15 : upah Rp20.000 lebih besar dari nilai Rp16.000, bekerja
        jam ke-16 sampai ke-20 : upah Rp20.000 lebih kecil dari nilai Rp22.000, tidak bekerja
        upah seminggu = 15 jam × Rp20.000 = Rp300.000
        `,
        { caption: 'Pilihan jam kerja Dimas. Angkanya ilustrasi.' },
      ),
      p(
        'Dimas mendapat Rp300.000 seminggu, tetapi untungnya bagi dirinya lebih kecil, karena ia melepas jam bebas yang juga bernilai. Selisih antara upah dan nilai jam bebas yang dilepas, dijumlahkan untuk semua jam kerjanya, adalah surplus pekerja.',
      ),
      code(
        'text',
        `
        surplus = 5 × (Rp20.000 - Rp8.000) + 5 × (Rp20.000 - Rp12.000) + 5 × (Rp20.000 - Rp16.000)
                = Rp60.000 + Rp40.000 + Rp20.000 = Rp120.000 seminggu
        `,
        { caption: 'Surplus pekerja Dimas. Angkanya ilustrasi.' },
      ),
      image(
        '/images/ekonomi/penawaran-jam.png',
        'Diagram dengan jam kerja per minggu di sumbu datar dan ribu rupiah per jam di sumbu tegak. Garis oranye bertangga naik dari 8 untuk lima jam pertama, lalu 12, 16, 22, 30, sampai 45 untuk jam ke-26 sampai ke-30. Garis putus hitam pada 20 adalah upah per jam. Titik hitam pada 15 jam menandai tempat tangga melewati garis upah, dan daerah biru muda di antara garis upah dan tangga dari nol sampai 15 jam adalah surplus Dimas Rp120.000.',
        640,
        440,
        'Tangga nilai jam bebas adalah kurva penawaran tenaga kerja Dimas. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),
      p(
        'Tangga nilai jam bebas itu sekaligus kurva penawaran tenaga kerja Dimas. Untuk setiap upah, cukup baca berapa jam yang nilainya masih di bawah upah itu.',
      ),
      table(
        ['Upah per jam', 'Jam kerja seminggu', 'Upah seminggu'],
        [
          ['Rp15.000', '10', 'Rp150.000'],
          ['Rp20.000', '15', 'Rp300.000'],
          ['Rp25.000', '20', 'Rp500.000'],
          ['Rp35.000', '25', 'Rp875.000'],
        ],
        'Penawaran tenaga kerja Dimas. Angkanya ilustrasi.',
      ),

      h2('3. Efek substitusi dan efek pendapatan'),
      p(
        'Di tabel tadi, upah yang lebih tinggi selalu membuat Dimas bekerja lebih lama. Tetapi kenaikan upah sebenarnya mendorong ke dua arah, seperti kenaikan harga di sub-bab 1.3. Efek substitusi mendorong Dimas bekerja lebih lama, karena setiap jam waktu luang kini lebih mahal. Efek pendapatan mendorong ke arah sebaliknya. Dengan upah per jam yang lebih tinggi, Dimas lebih kaya, dan orang yang lebih kaya biasanya ingin membeli lebih banyak barang normal, termasuk waktu luang.',
      ),
      p(
        'Tabel nilai jam bebas Dimas dibuat dengan anggapan efek substitusi selalu menang. Pada upah yang sudah tinggi, efek pendapatan bisa lebih kuat. Bayangkan seseorang yang hanya ingin mendapat Rp300.000 seminggu dan tidak peduli pada tambahan uang di atas itu. Pada Rp20.000 per jam ia bekerja 15 jam, tetapi bila upahnya naik ke Rp30.000, ia cukup bekerja 10 jam. Kalau keadaan seperti ini terjadi pada upah yang tinggi, kurva penawaran tenaga kerja membelok ke belakang, yaitu naik dulu lalu berbalik ke kiri.',
      ),
      code(
        'text',
        `
        target Rp300.000 pada Rp20.000 per jam = Rp300.000 ÷ Rp20.000 = 15 jam
        target Rp300.000 pada Rp30.000 per jam = Rp300.000 ÷ Rp30.000 = 10 jam
        `,
        { caption: 'Contoh ekstrem efek pendapatan. Angkanya ilustrasi.' },
      ),

      h2('4. Penawaran pasar dan partisipasi'),
      p(
        'Penawaran tenaga kerja di seluruh pasar dijumlahkan dari dua keputusan. Yang pertama berapa jam setiap orang mau bekerja, seperti Dimas. Yang kedua apakah seseorang mau bekerja sama sekali. Pada upah yang lebih tinggi, sebagian orang yang tadinya memilih bersekolah penuh, mengurus rumah tangga, atau pensiun ikut masuk ke pasar kerja.',
      ),
      p(
        'Penawaran pasar bergeser bila jumlah penduduk usia kerja berubah, bila norma sosial dan ketersediaan tempat penitipan anak berubah, bila lebih banyak orang bersekolah lebih lama, bila penghasilan di luar upah berubah, atau bila orang pindah dari daerah lain. BPS mengukur keputusan kedua lewat tingkat partisipasi angkatan kerja.',
      ),
      code(
        'text',
        `
        angkatan kerja = 147,99 juta bekerja + 7,38 juta penganggur = 155,37 juta orang
        TPAK = 155,37 juta ÷ 220,91 juta penduduk usia kerja × 100 = 70,33 persen
        bukan angkatan kerja = 220,91 juta - 155,37 juta = 65,54 juta orang
        `,
        { caption: 'Angkatan kerja Indonesia Agustus 2026 menurut BPS.' },
      ),
      p(
        'Jam kerja juga diukur. Menurut BPS, pekerja penuh bekerja paling sedikit 35 jam seminggu, dan pada Agustus 2026 jumlahnya 67,47 persen penduduk bekerja. Sisanya, 32,53 persen, adalah pekerja tidak penuh. BPS membaginya menjadi dua kelompok. Setengah penganggur bekerja kurang dari 35 jam seminggu dan masih mencari pekerjaan atau bersedia menerima pekerjaan lain, dengan tingkat 8,68 persen. Pekerja paruh waktu bekerja kurang dari 35 jam seminggu tetapi tidak mencari dan tidak bersedia menerima pekerjaan lain, dengan tingkat 23,85 persen. Dimas, yang memilih bekerja 15 jam, termasuk pekerja paruh waktu dalam bahasa BPS.',
      ),

      h2('Coba sendiri'),
      p(
        'Kopi Peron menaikkan upah menjadi Rp25.000 per jam. Berapa jam Dimas bekerja, berapa upah seminggunya, dan berapa surplus pekerjanya?',
      ),
      code(
        'text',
        `
        jam ke-16 sampai ke-20: upah Rp25.000 lebih besar dari nilai Rp22.000, jadi 20 jam
        upah seminggu = 20 jam × Rp25.000 = Rp500.000
        surplus = 5 × (Rp17.000 + Rp13.000 + Rp9.000 + Rp3.000) = Rp210.000
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Dimas menambah 5 jam kerja, dan surplusnya naik dari Rp120.000 menjadi Rp210.000. Kenaikan surplus itu datang dari dua sumber, upah yang lebih tinggi untuk 15 jam yang tadinya sudah ia kerjakan, dan sedikit surplus dari 5 jam tambahan.',
      ),

      h2('Rangkuman'),
      ul(
        'Upah adalah harga waktu luang, karena setiap jam yang tidak dipakai bekerja berarti kehilangan upah satu jam.',
        'Seseorang bekerja satu jam lagi selama upahnya lebih besar daripada nilai jam bebas yang dilepas, dan surplus pekerja adalah selisih keduanya.',
        'Kenaikan upah membawa efek substitusi yang mendorong bekerja lebih lama dan efek pendapatan yang mendorong bekerja lebih sedikit, sehingga kurva penawaran bisa membelok ke belakang.',
        'Penawaran pasar dijumlahkan dari jam kerja setiap orang dan keputusan untuk masuk ke pasar kerja, yang diukur BPS dengan tingkat partisipasi angkatan kerja.',
        'Pada Agustus 2026, TPAK Indonesia 70,33 persen, dan 32,53 persen penduduk bekerja adalah pekerja tidak penuh.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Keputusan masuk pasar kerja sangat berbeda antara laki-laki dan perempuan. Menurut BRS yang sama, TPAK laki-laki Indonesia pada Agustus 2026 sebesar 84,16 persen, sedangkan TPAK perempuan 56,37 persen, selisih 27,79 poin. Penjelasan populer Nobel Ekonomi 2023 mencatat gambaran serupa di tingkat dunia, yaitu sekitar separuh perempuan memiliki pekerjaan berbayar, dibandingkan sekitar delapan puluh persen laki-laki.',
      ),
      p(
        'Hadiah Nobel itu diberikan kepada Claudia Goldin, yang menelusuri data pasar kerja Amerika Serikat selama dua ratus tahun. Menurut penjelasan Nobel, Goldin menunjukkan bahwa banyak faktor memengaruhi penawaran dan permintaan tenaga kerja perempuan, antara lain kesempatan menggabungkan pekerjaan berbayar dan keluarga, keputusan tentang pendidikan dan pengasuhan anak, inovasi teknologi, hukum dan norma, serta perubahan struktur ekonomi.',
      ),
      p(
        'Salah satu temuannya mengejutkan. Partisipasi perempuan di Amerika Serikat dari akhir abad kedelapan belas sampai abad kedua puluh berbentuk huruf U. Sebelum industrialisasi, perempuan lebih mungkin ikut bekerja, karena banyak yang bekerja di pertanian atau usaha keluarga bersama suaminya. Industrialisasi membuat perempuan yang menikah lebih sulit menggabungkan pekerjaan dan keluarga dari rumah, sehingga partisipasinya turun, lalu naik lagi ketika sektor jasa tumbuh dan pendidikan meningkat. Karena pertumbuhan ekonomi berlangsung terus selama periode itu, penjelasan Nobel menyimpulkan bahwa kita tidak boleh mengandalkan pertumbuhan ekonomi untuk otomatis mengurangi perbedaan antara laki-laki dan perempuan di pasar kerja.',
      ),
      p(
        'Goldin juga menunjukkan peran harapan. Pada awal abad kedua puluh, kebanyakan perempuan hanya diharapkan bekerja beberapa tahun sebelum menikah, dan harapan itu memengaruhi pilihan pendidikan mereka. Aturan yang disebut marriage bars sering melarang perempuan yang sudah menikah tetap bekerja sebagai guru atau pegawai kantor. Ketika pil kontrasepsi tersedia pada akhir 1960-an, perempuan bisa merencanakan masa depannya dengan lebih pasti, dan makin banyak yang memilih belajar ekonomi, hukum, dan kedokteran. Dalam bahasa sub-bab ini, semua faktor tersebut menggeser kurva penawaran tenaga kerja perempuan, dan selisih TPAK 27,79 poin di Indonesia adalah angka yang menurut pendekatan Goldin perlu dijelaskan penyebabnya, bukan sekadar dicatat.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Penawaran tenaga kerja sering dibayangkan hanya sebagai soal mau atau tidak mau bekerja keras.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Upah yang lebih tinggi selalu membuat orang bekerja lebih lama"',
            'Upah tinggi membuat setiap jam kerja lebih menarik',
            'Efek pendapatan bisa lebih kuat. Orang yang hanya mengincar Rp300.000 seminggu cukup bekerja 10 jam pada Rp30.000 per jam',
          ],
          [
            '"Orang yang tidak bekerja pasti menganggur"',
            'Tidak bekerja terdengar sama dengan menganggur',
            'BPS mencatat 65,54 juta penduduk usia kerja sebagai bukan angkatan kerja. Penganggur hanya 7,38 juta orang, yaitu yang termasuk angkatan kerja tetapi tidak bekerja',
          ],
          [
            '"Partisipasi perempuan pasti naik bersama pertumbuhan ekonomi"',
            'Ekonomi yang tumbuh membuka lebih banyak pekerjaan',
            'Goldin menunjukkan partisipasi perempuan di Amerika Serikat selama dua ratus tahun berbentuk huruf U, sehingga tidak ada hubungan yang konsisten dengan pertumbuhan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan di sub-bab ini biasanya terjadi saat definisi BPS dibaca sekilas.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyamakan surplus pekerja dengan upah seminggu',
            'Upah seminggu adalah uang yang diterima',
            'Surplus adalah upah dikurangi nilai jam bebas yang dilepas. Dari upah Rp300.000, surplus Dimas Rp120.000',
          ],
          [
            'Menghitung TPAK dari penduduk bekerja saja',
            'Partisipasi terdengar sama dengan bekerja',
            'Angkatan kerja mencakup penganggur. 147,99 juta dibagi 220,91 juta memberi 66,99 persen, bukan TPAK 70,33 persen',
          ],
          [
            'Menganggap semua yang bekerja kurang dari 35 jam ingin bekerja lebih lama',
            'Jam kerja pendek terdengar seperti kekurangan pekerjaan',
            'BPS memisahkan setengah penganggur yang masih mencari atau bersedia menerima pekerjaan lain dari pekerja paruh waktu yang tidak. Tingkatnya 8,68 persen dan 23,85 persen',
          ],
        ],
      ),

      references(
        {
          label: '14.1 The Theory of Labor Markets',
          href: 'https://openstax.org/books/principles-economics-3e/pages/14-1-the-theory-of-labor-markets',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang penawaran tenaga kerja',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,75 persen : Rata-rata upah buruh sebesar 3,42 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169961/tingkat-pengangguran-terbuka--tpt--sebesar-4-75-persen---rata-rata-upah-buruh-sebesar-3-42-juta-rupiah.html',
          source: 'Badan Pusat Statistik',
          note: 'Angkatan kerja, TPAK menurut jenis kelamin, dan jam kerja, Agustus 2026',
        },
        {
          label: 'The Prize in Economic Sciences 2023, Popular science background',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2023/popular-information/',
          source: 'NobelPrize.org',
          note: 'Penelitian Claudia Goldin tentang partisipasi perempuan dan kurva huruf U',
        },
      ),
    ],
  ),

  written(
    'upah-dan-perbedaannya',
    'Upah dan Perbedaannya',
    12,
    'Upah keseimbangan di pasar tenaga kerja yang bersaing, pergeseran permintaan dan penawaran barista, kenapa upah berbeda menurut pendidikan, pengalaman, risiko, dan jenis kelamin, cara membaca kesenjangan upah dengan hati-hati, serta data upah buruh Sakernas Agustus 2026 menurut pendidikan dan jenis kelamin.',
    [
      p(
        'Bu Rina akan membuka cabang Kopi Pagi di pusat kota dan butuh empat barista. Sebelum memasang iklan lowongan, ia bertanya kepada Dimas berapa upah yang pantas ditawarkan. "Tanya saja kedai lain, berapa mereka bayar," jawab Dimas. Bu Rina tersenyum. Jawaban itu benar, tetapi kenapa semua kedai di kota itu membayar barista dengan upah yang hampir sama?',
      ),
      p(
        'Di saat yang sama, sepupu Dimas yang lulusan sarjana mendapat gaji dua kali lipat upah barista, dan teman perempuan Dimas mengeluh gajinya lebih kecil daripada rekan laki-lakinya. Sub-bab ini menggabungkan permintaan dari sub-bab 6.1 dan penawaran dari sub-bab 6.2 untuk menjelaskan dari mana upah berasal, lalu membahas kenapa upah bisa sangat berbeda antara satu pekerja dan pekerja lain.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Pasar barista satu kota dan semua angkanya adalah ilustrasi, dengan upah dalam ribu rupiah sehari. Data upah buruh menurut pendidikan, umur, dan jenis kelamin berasal dari Berita Resmi Statistik BPS tentang Keadaan Ketenagakerjaan Indonesia Agustus 2026, dan pembahasan diskriminasi upah dari penjelasan populer Nobel Ekonomi 2023.',
      ),

      terms(
        {
          term: 'upah keseimbangan (equilibrium wage)',
          meaning:
            'Upah ketika jumlah pekerja yang diminta perusahaan sama dengan jumlah pekerja yang mau bekerja. Contohnya Rp180.000 sehari dengan 500 barista di pasar barista ilustrasi.',
        },
        {
          term: 'modal manusia (human capital)',
          meaning:
            'Pengetahuan, keterampilan, dan pengalaman yang membuat seseorang lebih produktif, yang dibangun lewat sekolah, pelatihan, dan bekerja. Contohnya kursus barista yang membuat seseorang bisa meracik minuman lebih cepat dan lebih rapi.',
        },
        {
          term: 'perbedaan upah kompensasi (compensating wage differential)',
          meaning:
            'Tambahan upah untuk pekerjaan yang kurang menyenangkan, berbahaya, berat, atau jauh dari keluarga, yang dibutuhkan supaya ada orang yang mau mengerjakannya. Contohnya upah lebih tinggi untuk giliran kerja malam.',
        },
        {
          term: 'kesenjangan upah gender (gender pay gap)',
          meaning:
            'Selisih rata-rata upah laki-laki dan perempuan. Contohnya rata-rata upah buruh laki-laki 3,67 juta rupiah dan perempuan 2,97 juta rupiah sebulan pada Agustus 2026.',
        },
        {
          term: 'diskriminasi upah (pay discrimination)',
          meaning:
            'Menurut penjelasan Nobel 2023, perbedaan upah yang tidak bisa dijelaskan oleh perbedaan yang teramati seperti produktivitas, pendidikan, dan umur. Contohnya dua barista dengan keterampilan dan pengalaman yang sama tetapi dibayar berbeda karena jenis kelaminnya.',
        },
      ),

      h2('1. Upah keseimbangan'),
      p(
        'Bayangkan semua kedai kopi di satu kota. Masing-masing mempekerjakan barista sampai nilai produk marginalnya sama dengan upah, seperti kios Pak Hendra. Jumlah permintaan semua kedai adalah permintaan pasar barista. Di sisi lain, setiap orang yang bisa membuat kopi menimbang upah dengan waktu luangnya, seperti Dimas. Jumlah semua keputusan itu adalah penawaran pasar barista.',
      ),
      p(
        'Dalam ilustrasi ini, permintaan barista di kota itu adalah `L = 860 - 2w` dan penawarannya `L = 3w - 40`, dengan `L` jumlah barista dan `w` upah dalam ribu rupiah sehari. Upah keseimbangan ada di tempat keduanya sama.',
      ),
      code(
        'text',
        `
        860 - 2w = 3w - 40, sehingga 5w = 900 dan w = 180, yaitu Rp180.000 sehari
        jumlah barista = 860 - 2 × 180 = 500 barista
        `,
        { caption: 'Keseimbangan pasar barista satu kota. Angkanya ilustrasi.' },
      ),
      p(
        'Itulah sebabnya semua kedai membayar hampir sama. Di pasar yang bersaing, satu kedai terlalu kecil untuk menggerakkan upah kota, persis seperti kios di Bab 3 yang terlalu kecil untuk menggerakkan harga kopi. Kalau Bu Rina menawarkan Rp150.000, pelamar akan bekerja di kedai lain. Kalau ia menawarkan Rp250.000, ia membayar lebih dari yang perlu. Kedai di pasar seperti ini adalah penerima upah.',
      ),

      h2('2. Saat mal baru buka'),
      p(
        'Setahun kemudian sebuah mal baru buka dengan sepuluh kedai kopi. Pada setiap tingkat upah, permintaan barista di kota itu naik 100 orang, menjadi `L = 960 - 2w`. Penawarannya tidak berubah.',
      ),
      code(
        'text',
        `
        960 - 2w = 3w - 40, sehingga 5w = 1.000 dan w = 200, yaitu Rp200.000 sehari
        jumlah barista = 960 - 2 × 200 = 560 barista
        `,
        { caption: 'Keseimbangan baru setelah permintaan naik. Angkanya ilustrasi.' },
      ),
      image(
        '/images/ekonomi/pasar-barista.png',
        'Diagram dengan jumlah barista di sumbu datar dan upah dalam ribu rupiah per hari di sumbu tegak. Garis biru D0 adalah permintaan semula yang turun, dan garis biru putus-putus D1 adalah permintaan setelah mal baru buka, bergeser ke kanan 100 barista. Garis oranye S adalah penawaran barista yang naik. Keseimbangan semula ada pada Rp180.000 dan 500 barista, dan keseimbangan baru pada Rp200.000 dan 560 barista.',
        640,
        440,
        'Permintaan barista naik, sehingga upah dan jumlah barista sama-sama naik. Diagram digambar dengan matplotlib dari hitungan di atas.',
      ),
      p(
        'Upah naik Rp20.000 dan barista bertambah 60 orang. Sebagian tambahan itu datang dari orang yang tadinya tidak mau menjadi barista pada Rp180.000 tetapi mau pada Rp200.000, yaitu gerakan di sepanjang kurva penawaran. Kedai lama di luar mal juga harus ikut menaikkan upah, karena barista mereka bisa pindah ke mal.',
      ),

      h2('3. Pendidikan dan pelatihan'),
      p(
        'Kalau upah ditentukan permintaan dan penawaran, kenapa upah satu pekerjaan bisa jauh lebih tinggi daripada pekerjaan lain? Penjelasan pertama adalah modal manusia. Pendidikan dan pelatihan menaikkan produk marginal seseorang, sehingga nilai produk marginalnya lebih tinggi dan perusahaan mau membayar lebih. Pada saat yang sama, sekolah butuh waktu dan biaya, sehingga orang hanya mau sekolah lebih lama kalau upah nantinya cukup tinggi untuk menutupnya.',
      ),
      p(
        'Data BPS menunjukkan pola yang kuat. Pada Agustus 2026, rata-rata upah buruh berpendidikan SD ke bawah 2,15 juta rupiah sebulan, sedangkan buruh berpendidikan Diploma IV, S1, S2, dan S3 menerima 5,05 juta rupiah, sekitar 2,35 kali lipat. Tetapi tidak seluruh selisih itu hasil sekolah. Orang yang melanjutkan sekolah juga bisa berbeda dalam hal lain, misalnya kemampuan atau keluarga yang membantu mencari pekerjaan, sehingga selisih rata-rata ini lebih besar daripada pengaruh sekolah saja.',
      ),

      h2('4. Pengalaman, risiko, dan lapangan usaha'),
      p(
        'Penjelasan kedua adalah pengalaman, yang juga modal manusia tetapi dibangun di tempat kerja. Menurut BPS, rata-rata upah buruh berumur 15 sampai 19 tahun 2,15 juta rupiah, naik sampai 3,90 juta rupiah pada umur 45 sampai 49 tahun, sekitar 1,81 kali lipat, lalu turun menjadi 2,66 juta rupiah pada umur 60 tahun ke atas.',
      ),
      table(
        ['Kelompok umur', 'Rata-rata upah buruh sebulan'],
        [
          ['15 sampai 19 tahun', '2,15 juta rupiah'],
          ['25 sampai 29 tahun', '3,18 juta rupiah'],
          ['35 sampai 39 tahun', '3,80 juta rupiah'],
          ['45 sampai 49 tahun', '3,90 juta rupiah'],
          ['60 tahun ke atas', '2,66 juta rupiah'],
        ],
        'Rata-rata upah buruh menurut beberapa kelompok umur, Agustus 2026, dari BPS.',
      ),
      p(
        'Penjelasan ketiga adalah perbedaan upah kompensasi. Pekerjaan yang berbahaya, kotor, jauh dari keluarga, atau dikerjakan malam hari harus membayar lebih supaya ada yang mau mengerjakannya. Penjelasan keempat datang dari sub-bab 6.1, yaitu nilai barang yang dihasilkan lapangan usaha itu. Pertambangan, misalnya, punya nilai tambah per pekerja yang tinggi sekaligus pekerjaan yang berisiko dan jauh dari kota, dan rata-rata upah buruhnya 5,14 juta rupiah.',
      ),

      h2('5. Kesenjangan upah laki-laki dan perempuan'),
      p(
        'Pada Agustus 2026, rata-rata upah buruh laki-laki 3,67 juta rupiah dan perempuan 2,97 juta rupiah. Upah rata-rata perempuan hanya 80,93 persen upah rata-rata laki-laki, selisih 0,70 juta rupiah sebulan.',
      ),
      code(
        'text',
        `
        selisih   = 3,67 juta - 2,97 juta = 0,70 juta rupiah
        persentase = 2,97 ÷ 3,67 × 100 = 80,93 persen
        `,
        { caption: 'Kesenjangan upah buruh laki-laki dan perempuan Agustus 2026, dari angka BPS.' },
      ),
      p(
        'Selisih mentah seperti ini belum tentu seluruhnya diskriminasi. Laki-laki dan perempuan bisa berbeda dalam lapangan usaha, jam kerja, dan lamanya pengalaman. Penjelasan Nobel 2023 mengartikan diskriminasi upah sebagai perbedaan yang tidak bisa dijelaskan oleh perbedaan yang teramati seperti produktivitas, pendidikan, dan umur. Karena itu ekonom membandingkan pekerja yang mirip, bukan rata-rata seluruh pekerja.',
      ),
      p(
        'Penelitian Claudia Goldin memberi dua temuan penting. Di negara berpenghasilan tinggi, kesenjangan upah laki-laki dan perempuan kini sekitar 10 sampai 20 persen, walaupun banyak negara itu punya undang-undang upah setara dan perempuannya sering lebih berpendidikan. Menurut penjelasan Nobel, menjadi orang tua kini hampir sepenuhnya menjelaskan selisih itu. Upah awal laki-laki dan perempuan hampir sama, tetapi begitu anak pertama lahir, upah perempuan langsung turun dan tidak naik secepat laki-laki, walaupun pendidikan dan profesinya sama. Sebagian penyebabnya adalah banyak pekerjaan yang menuntut pekerja selalu siap dan fleksibel, sedangkan pengasuhan anak lebih sering ditanggung perempuan.',
      ),

      h2('Coba sendiri'),
      p(
        'Kembali ke pasar barista sebelum mal buka. Misalkan sebuah balai pelatihan meluluskan banyak barista baru, sehingga penawaran berubah menjadi `L = 3w + 10`, sedangkan permintaan tetap `L = 860 - 2w`. Berapa upah dan jumlah barista yang baru?',
      ),
      code(
        'text',
        `
        860 - 2w = 3w + 10, sehingga 5w = 850 dan w = 170, yaitu Rp170.000 sehari
        jumlah barista = 860 - 2 × 170 = 520 barista
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Penawaran yang naik menurunkan upah Rp10.000 dan menambah 20 barista. Bagi kedai, ini kabar baik. Bagi barista lama yang tidak ikut pelatihan, upahnya ikut turun karena mereka bersaing dengan lulusan baru.',
      ),

      h2('Rangkuman'),
      ul(
        'Di pasar tenaga kerja yang bersaing, upah keseimbangan ada di tempat permintaan semua perusahaan sama dengan penawaran semua pekerja, dan setiap perusahaan menjadi penerima upah.',
        'Permintaan yang naik menaikkan upah dan jumlah pekerja, sedangkan penawaran yang naik menurunkan upah dan menambah jumlah pekerja.',
        'Upah berbeda karena modal manusia dari pendidikan dan pengalaman, perbedaan upah kompensasi, dan nilai barang yang dihasilkan lapangan usahanya.',
        'Pada Agustus 2026, buruh berpendidikan Diploma IV sampai S3 menerima sekitar 2,35 kali upah buruh berpendidikan SD ke bawah, dan upah rata-rata perempuan 80,93 persen upah rata-rata laki-laki.',
        'Kesenjangan mentah belum tentu seluruhnya diskriminasi, karena diskriminasi adalah bagian yang tidak bisa dijelaskan perbedaan yang teramati.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Berita Resmi Statistik BPS tentang Keadaan Ketenagakerjaan Indonesia Agustus 2026 menyajikan rata-rata upah buruh menurut pendidikan dan jenis kelamin dalam Gambar 13. Kolom selisih dan persentase di tabel berikut dihitung sendiri dari angka gambar itu.',
      ),
      table(
        [
          'Pendidikan tertinggi',
          'Total',
          'Laki-laki',
          'Perempuan',
          'Selisih',
          'Perempuan dibanding laki-laki',
        ],
        [
          ['SD ke bawah', '2,15', '2,41', '1,54', '0,87', '63,90 persen'],
          ['SMP', '2,49', '2,72', '1,95', '0,77', '71,69 persen'],
          ['SMA', '3,21', '3,52', '2,55', '0,97', '72,44 persen'],
          ['SMK', '3,27', '3,50', '2,73', '0,77', '78,00 persen'],
          ['Diploma I sampai III', '4,49', '5,32', '3,81', '1,51', '71,62 persen'],
          ['Diploma IV, S1, S2, S3', '5,05', '6,00', '4,18', '1,82', '69,67 persen'],
        ],
        'Rata-rata upah buruh sebulan dalam juta rupiah menurut pendidikan dan jenis kelamin, Agustus 2026, dari BPS.',
      ),
      p(
        'Dua hal terlihat. Upah naik bersama pendidikan untuk laki-laki maupun perempuan, sesuai penjelasan modal manusia. Tetapi di setiap jenjang, upah perempuan lebih rendah, antara 63,90 dan 78,00 persen upah laki-laki. Temuan ini sejalan dengan penjelasan Nobel 2023 bahwa pendidikan yang setara saja tidak cukup untuk menghapus kesenjangan upah.',
      ),
      p(
        'Ada satu pelajaran lain tentang membaca data. Kalimat ringkasan dalam BRS itu menyebut selisih upah laki-laki dan perempuan terbesar terdapat pada buruh berpendidikan Diploma I, II, dan III, sebesar 1,82 juta rupiah. Tetapi angka di Gambar 13 rilis yang sama memberi selisih 1,51 juta rupiah untuk jenjang itu, sedangkan selisih 1,82 juta rupiah terdapat pada jenjang Diploma IV, S1, S2, dan S3, yaitu 6,00 juta dikurangi 4,18 juta, angka yang juga ditulis di kalimat sebelumnya. Rilis resmi pun bisa memuat salah tulis, jadi hitung sendiri dari angkanya sebelum mengutip kesimpulannya.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Perbedaan upah sering dijelaskan dengan satu sebab saja.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Selisih upah laki-laki dan perempuan seluruhnya adalah diskriminasi"',
            'Selisihnya terlihat jelas di data',
            'Sebagian selisih datang dari perbedaan lapangan usaha, jam kerja, dan pengalaman. Penjelasan Nobel 2023 mengartikan diskriminasi sebagai bagian yang tidak bisa dijelaskan perbedaan seperti itu',
          ],
          [
            '"Upah di sebuah kota naik karena pengusahanya murah hati"',
            'Pengusaha yang memasang upah',
            'Dalam ilustrasi, upah naik dari Rp180.000 ke Rp200.000 karena permintaan barista naik saat mal baru buka, dan kedai lama harus ikut menaikkan upah supaya baristanya tidak pindah',
          ],
          [
            '"Pendidikan tinggi menjamin upah tinggi"',
            'Rata-rata upah lulusan sarjana memang jauh lebih tinggi',
            'Selisih 2,35 kali lipat itu rata-rata. Lapangan usaha, pengalaman, dan jenis kelamin ikut menentukan, dan perempuan lulusan Diploma IV sampai S3 rata-rata menerima 4,18 juta rupiah, bukan 5,05 juta',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca data upah biasanya terjadi karena pembandingnya keliru.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyalin kalimat ringkasan rilis tanpa mencocokkan angkanya',
            'Rilis resmi terasa pasti benar',
            'Kalimat BRS Agustus 2026 menyebut selisih terbesar di Diploma I, II, dan III, padahal angkanya memberi 1,51 juta rupiah di jenjang itu dan 1,82 juta rupiah di Diploma IV sampai S3',
          ],
          [
            'Menghitung kesenjangan dengan upah total sebagai pembanding',
            'Upah total adalah angka yang paling sering dikutip',
            'Kesenjangan gender dihitung antara laki-laki dan perempuan, 3,67 juta dikurangi 2,97 juta, yaitu 0,70 juta rupiah, bukan 3,42 juta dikurangi 2,97 juta',
          ],
          [
            'Mengira satu kedai bebas menentukan upah barista',
            'Kedai yang memasang angka di iklan lowongan',
            'Di pasar yang bersaing, setiap kedai menerima upah pasar. Bila Bu Rina menawarkan jauh di bawah Rp180.000, pelamar bekerja di kedai lain',
          ],
        ],
      ),

      references(
        {
          label: '14.1 The Theory of Labor Markets',
          href: 'https://openstax.org/books/principles-economics-3e/pages/14-1-the-theory-of-labor-markets',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang keseimbangan pasar tenaga kerja',
        },
        {
          label: '14.5 Employment Discrimination',
          href: 'https://openstax.org/books/principles-economics-3e/pages/14-5-employment-discrimination',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang diskriminasi di pasar kerja',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,75 persen : Rata-rata upah buruh sebesar 3,42 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169961/tingkat-pengangguran-terbuka--tpt--sebesar-4-75-persen---rata-rata-upah-buruh-sebesar-3-42-juta-rupiah.html',
          source: 'Badan Pusat Statistik',
          note: 'Rata-rata upah buruh menurut pendidikan, umur, dan jenis kelamin, Agustus 2026',
        },
        {
          label: 'The Prize in Economic Sciences 2023, Popular science background',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2023/popular-information/',
          source: 'NobelPrize.org',
          note: 'Diskriminasi upah dan pengaruh menjadi orang tua terhadap upah perempuan',
        },
      ),
    ],
  ),

  written(
    'monopsoni-dan-upah-minimum',
    'Monopsoni dan Upah Minimum',
    14,
    'Pemberi kerja tunggal yang menghadapi seluruh penawaran tenaga kerja, kenapa biaya marginal tenaga kerja lebih besar daripada upah, monopsoni yang mempekerjakan lebih sedikit orang dengan upah lebih rendah, upah minimum yang bisa menambah lapangan kerja tetapi juga bisa menguranginya bila terlalu tinggi, formula penyesuaian upah minimum, serta aturan upah minimum di Undang-Undang Nomor 27 Tahun 2026.',
    [
      p(
        'Rani, sepupu Dimas, tinggal di sebuah kecamatan terpencil yang dikelilingi kebun sawit. Hampir semua orang di sana bekerja di satu perusahaan perkebunan, karena kota terdekat berjarak tiga jam perjalanan. Ketika Rani mengeluh upahnya rendah, Dimas teringat Bab 4. "Kalau penjualnya cuma satu, harga jadi tinggi. Kalau pemberi kerjanya cuma satu, upah jadi rendah?"',
      ),
      p(
        'Tebakan Dimas tepat. Sub-bab ini membahas pasar tenaga kerja dengan satu pembeli, yang disebut monopsoni, lalu menunjukkan kenapa upah minimum di pasar seperti ini bisa berakibat sangat berbeda dari ramalan sederhana di sub-bab 5.3 Pengantar.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Perkebunan, Rani, dan semua angkanya adalah ilustrasi, dengan upah dalam ribu rupiah per pekerja per hari. Aturan upah minimum di sub-bab ini dikutip dari Undang-Undang Nomor 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan dan Peraturan Pemerintah Nomor 49 Tahun 2025, keduanya dari JDIH BPK.',
      ),

      terms(
        {
          term: 'monopsoni (monopsony)',
          meaning:
            'Pasar dengan satu pembeli. Di pasar tenaga kerja, satu pemberi kerja yang menghadapi seluruh penawaran pekerja di sebuah wilayah, sehingga ia harus menaikkan upah untuk mendapat pekerja tambahan. Contohnya satu-satunya perkebunan di kecamatan Rani.',
        },
        {
          term: 'biaya marginal tenaga kerja (marginal cost of labor)',
          meaning:
            'Tambahan biaya upah dari mempekerjakan satu pekerja tambahan. Pada monopsoni, biaya ini lebih besar daripada upah, karena upah yang lebih tinggi juga harus dibayarkan kepada semua pekerja lama. Contohnya sekitar Rp130.000 untuk pekerja ke-401, padahal upahnya Rp90.100.',
        },
        {
          term: 'upah minimum (minimum wage)',
          meaning:
            'Menurut Undang-Undang Nomor 27 Tahun 2026, upah bulanan terendah berupa upah tanpa tunjangan atau upah pokok dan tunjangan tetap, yang berlaku bagi pekerja dengan masa kerja kurang dari satu tahun di perusahaan yang bersangkutan. Contohnya upah minimum provinsi yang wajib ditetapkan gubernur.',
        },
        {
          term: 'indeks tertentu (alfa)',
          meaning:
            'Variabel dalam formula penyesuaian upah minimum yang menurut PP 49 Tahun 2025 mewakili kontribusi tenaga kerja terhadap pertumbuhan ekonomi, dan disimbolkan dengan huruf Yunani alfa. Contohnya nilai antara 0,50 dan 0,90 yang ditentukan dewan pengupahan.',
        },
        {
          term: 'kebutuhan hidup layak (decent living needs)',
          meaning:
            'Menurut penjelasan PP 49 Tahun 2025, standar kebutuhan seorang pekerja dan keluarganya dalam satu bulan untuk dapat hidup layak. Contohnya hasil survei kebutuhan hidup layak yang menurut Undang-Undang Nomor 27 Tahun 2026 dilaksanakan lembaga statistik pemerintah.',
        },
      ),

      h2('1. Satu pembeli tenaga kerja'),
      p(
        'Di pasar barista sub-bab 6.3, banyak kedai bersaing mendapatkan barista, sehingga setiap kedai menerima upah pasar. Perkebunan di kecamatan Rani berbeda. Ia satu-satunya pemberi kerja, jadi ia menghadapi seluruh kurva penawaran tenaga kerja kecamatan itu. Untuk mendapat lebih banyak pekerja, ia harus menawarkan upah yang lebih tinggi, karena makin banyak orang yang harus dibujuk meninggalkan kebun sendiri, warung, atau pekerjaan di kota.',
      ),
      p(
        'Dalam ilustrasi ini, upah yang dibutuhkan untuk mendapat `L` pekerja adalah `50 + L ÷ 10`, dalam ribu rupiah sehari.',
      ),
      code(
        'text',
        `
        400 pekerja: upah = 50 + 400 ÷ 10 = 90, yaitu Rp90.000 sehari
        600 pekerja: upah = 50 + 600 ÷ 10 = 110, yaitu Rp110.000 sehari
        `,
        { caption: 'Penawaran tenaga kerja di kecamatan Rani. Angkanya ilustrasi.' },
      ),

      h2('2. Biaya marginal tenaga kerja'),
      p(
        'Di sinilah monopsoni menjadi cermin monopoli di sub-bab 4.2. Monopolis yang ingin menjual satu gelas lagi harus menurunkan harga untuk semua pembeli. Monopsonis yang ingin mempekerjakan satu orang lagi harus menaikkan upah untuk semua pekerja, karena pekerja lama tidak mau dibayar lebih rendah daripada pekerja baru.',
      ),
      code(
        'text',
        `
        upah 400 pekerja = 400 × Rp90.000 = Rp36.000.000 sehari
        upah 401 pekerja = 401 × Rp90.100 = Rp36.130.100 sehari
        tambahan biaya karena pekerja ke-401 = Rp130.100, padahal upahnya hanya Rp90.100
        `,
        { caption: 'Biaya satu pekerja tambahan bagi perkebunan. Angkanya ilustrasi.' },
      ),
      p(
        'Pekerja ke-401 dibayar Rp90.100, tetapi menambah biaya Rp130.100, karena 400 pekerja lama ikut naik Rp100. Secara umum, biaya marginal tenaga kerja dalam ilustrasi ini adalah `50 + L ÷ 5` ribu rupiah, naik dua kali lebih cepat daripada upah, sama seperti pendapatan marginal monopolis yang turun dua kali lebih cepat daripada harga.',
      ),

      h2('3. Monopsoni mempekerjakan lebih sedikit'),
      p(
        'Nilai produk marginal pekerja kebun menurun seperti nilai barista di sub-bab 6.1. Dalam ilustrasi ini nilainya `170 - L ÷ 10` ribu rupiah. Perkebunan menambah pekerja selama nilai produk marginalnya paling sedikit sebesar biaya marginal tenaga kerja, bukan sebesar upah.',
      ),
      code(
        'text',
        `
        170 - L ÷ 10 = 50 + L ÷ 5, sehingga 120 = 0,3 × L dan L = 400 pekerja
        upah yang dibayar = 50 + 400 ÷ 10 = Rp90.000
        nilai produk marginal pekerja ke-400 = 170 - 400 ÷ 10 = Rp130.000
        `,
        { caption: 'Pilihan perkebunan sebagai monopsonis. Angkanya ilustrasi.' },
      ),
      p(
        'Perkebunan mempekerjakan 400 orang dan membayar mereka Rp90.000, padahal pekerja terakhir menghasilkan nilai Rp130.000. Selisih Rp40.000 itu tidak dibayarkan, karena menaikkan upah untuk menarik pekerja tambahan berarti menaikkan upah semua pekerja lama.',
      ),
      p(
        'Bandingkan dengan keadaan bila di kecamatan itu ada banyak perkebunan yang bersaing. Upah akan naik sampai sama dengan nilai produk marginal, yaitu di titik temu garis penawaran dan garis nilai produk marginal.',
      ),
      code(
        'text',
        `
        50 + L ÷ 10 = 170 - L ÷ 10, sehingga L = 600 pekerja dan upah = Rp110.000
        `,
        { caption: 'Keseimbangan bila pemberi kerjanya bersaing. Angkanya ilustrasi.' },
      ),
      table(
        ['Keadaan', 'Pekerja', 'Upah sehari', 'Nilai pekerja terakhir'],
        [
          ['Monopsoni', '400', 'Rp90.000', 'Rp130.000'],
          ['Pemberi kerja bersaing', '600', 'Rp110.000', 'Rp110.000'],
        ],
        'Monopsoni dibandingkan dengan pasar tenaga kerja yang bersaing. Angkanya ilustrasi.',
      ),
      image(
        '/images/ekonomi/monopsoni-kebun.png',
        'Diagram dengan jumlah pekerja di sumbu datar dan ribu rupiah per pekerja per hari di sumbu tegak. Garis biru nilai produk marginal turun dari 170. Garis oranye penawaran pekerja naik dari 50. Garis hijau biaya marginal tenaga kerja naik dari 50 dua kali lebih cepat. Garis hijau memotong garis biru pada 400 pekerja dengan nilai Rp130.000, dan upah monopsoni Rp90.000 dibaca di garis oranye tepat di bawahnya. Garis biru dan oranye berpotongan pada Rp110.000 dan 600 pekerja, setinggi garis putus upah minimum Rp110.000.',
        640,
        440,
        'Monopsoni memilih jumlah di potongan biaya marginal tenaga kerja dan nilai produk marginal, lalu membayar upah dari garis penawaran. Diagram digambar dengan matplotlib dari hitungan di atas.',
      ),

      h2('4. Upah minimum di pasar monopsoni'),
      p(
        'Sekarang pemerintah menetapkan upah minimum Rp110.000 sehari. Perkebunan tidak boleh membayar lebih rendah. Sampai 600 pekerja, setiap pekerja tambahan kini hanya menambah biaya Rp110.000, karena perkebunan tidak perlu menaikkan upah siapa pun untuk menarik mereka. Biaya marginal tenaga kerja menjadi datar. Perkebunan menambah pekerja selama nilai produk marginalnya paling sedikit Rp110.000, yaitu sampai 600 orang. Upah minimum menaikkan upah sekaligus menambah lapangan kerja.',
      ),
      p(
        'Hasilnya bergantung pada besar upah minimum. Jumlah pekerja adalah yang lebih kecil di antara dua angka, jumlah yang mau dipekerjakan perkebunan pada upah itu dan jumlah orang yang mau bekerja pada upah itu.',
      ),
      table(
        ['Upah minimum', 'Pekerja', 'Yang mau bekerja', 'Tidak mendapat pekerjaan'],
        [
          ['Tanpa upah minimum', '400', '400', 'nol'],
          ['Rp100.000', '500', '500', 'nol'],
          ['Rp110.000', '600', '600', 'nol'],
          ['Rp130.000', '400', '800', '400'],
          ['Rp140.000', '300', '900', '600'],
        ],
        'Akibat upah minimum di kecamatan Rani. Angkanya ilustrasi.',
      ),
      code(
        'text',
        `
        dipekerjakan  = 10 × (170 - upah minimum), dari nilai produk marginal
        yang mau kerja = 10 × (upah minimum - 50), dari penawaran
        pekerja = yang lebih kecil di antara keduanya
        `,
        { caption: 'Aturan di balik tabel. Upah dalam ribu rupiah. Angkanya ilustrasi.' },
      ),
      p(
        'Sampai Rp110.000, menaikkan upah minimum menambah pekerja. Di atas itu, perkebunan mulai mengurangi pekerja karena nilai pekerja terakhir tidak lagi menutup upahnya, dan pada Rp140.000 jumlah pekerja malah lebih sedikit daripada tanpa upah minimum. Penjelasan populer Nobel Ekonomi 2021 menyebut mekanisme ini sebagai salah satu kemungkinan alasan penelitian Card dan Krueger tidak menemukan efek negatif upah minimum. Perusahaan yang menguasai pasar tenaga kerja di wilayahnya bisa menahan upah tetap rendah, sehingga upah minimum yang lebih tinggi membuat lebih banyak orang mau bekerja dan lapangan kerja bertambah. Penjelasan yang sama menambahkan bahwa ketika perusahaan punya kekuatan seperti itu, akibat upah minimum terhadap lapangan kerja tidak bisa ditentukan lebih dulu.',
      ),

      h2('5. Formula penyesuaian upah minimum'),
      p(
        'Di Indonesia, upah minimum disesuaikan setiap tahun. Pasal 26 PP 36 Tahun 2021 tentang Pengupahan, sebagaimana diubah terakhir dengan PP 49 Tahun 2025, menetapkan bahwa nilai penyesuaian upah minimum sama dengan inflasi ditambah pertumbuhan ekonomi dikali alfa, lalu dikali upah minimum tahun berjalan. Alfa berada dalam rentang 0,50 sampai 0,90 dan ditentukan dewan pengupahan provinsi atau kabupaten dan kota, dengan mempertimbangkan keseimbangan kepentingan pekerja dan perusahaan serta perbandingan upah minimum dengan kebutuhan hidup layak. Bila nilai penyesuaian lebih kecil atau sama dengan nol, upah minimum yang ditetapkan sama dengan upah minimum tahun berjalan.',
      ),
      code(
        'text',
        `
        upah minimum tahun berjalan Rp3.000.000, inflasi 2,5 persen, pertumbuhan ekonomi 5,0 persen
        alfa 0,50: (2,5 + 5,0 × 0,50) persen = 5,0 persen, penyesuaian Rp150.000, upah minimum baru Rp3.150.000
        alfa 0,90: (2,5 + 5,0 × 0,90) persen = 7,0 persen, penyesuaian Rp210.000, upah minimum baru Rp3.210.000
        `,
        { caption: 'Contoh hitungan formula PP 49 Tahun 2025 dengan angka rekaan.' },
      ),
      p(
        'Dalam contoh ini, pilihan alfa saja menghasilkan selisih Rp60.000 sebulan. Karena itu besar alfa selalu diperdebatkan wakil pekerja dan pengusaha di dewan pengupahan. Bagian inflasi menjaga daya beli upah, dan bagian pertumbuhan ekonomi dikali alfa mendekati gagasan sub-bab 6.1 bahwa upah bisa naik seiring nilai yang dihasilkan pekerja.',
      ),

      h2('Coba sendiri'),
      p(
        'Pertama, di kecamatan Rani, berapa pekerja yang dipekerjakan perkebunan dan berapa yang tidak mendapat pekerjaan bila upah minimum Rp120.000? Kedua, dengan formula PP 49 Tahun 2025, berapa upah minimum tahun depan bila upah minimum tahun berjalan Rp3.000.000, inflasi minus 1,0 persen, pertumbuhan ekonomi 1,0 persen, dan alfa 0,50?',
      ),
      code(
        'text',
        `
        upah minimum Rp120.000: dipekerjakan 10 × (170 - 120) = 500, mau bekerja 10 × (120 - 50) = 700
        pekerja 500 orang, tidak mendapat pekerjaan 200 orang

        nilai penyesuaian = (-1,0 + 1,0 × 0,50) persen = -0,5 persen, lebih kecil dari nol
        upah minimum tahun depan tetap Rp3.000.000
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya rekaan.' },
      ),
      p(
        'Pada Rp120.000, perkebunan tetap mempekerjakan lebih banyak orang daripada tanpa upah minimum, 500 dibanding 400, tetapi 200 orang yang mau bekerja tidak tertampung. Pada soal kedua, rumus memberi angka negatif, dan PP 49 Tahun 2025 menetapkan bahwa dalam keadaan itu upah minimum tidak diturunkan.',
      ),

      h2('Rangkuman'),
      ul(
        'Monopsoni adalah pasar tenaga kerja dengan satu pemberi kerja, yang harus menaikkan upah semua pekerja untuk menarik satu pekerja tambahan.',
        'Karena itu biaya marginal tenaga kerja monopsonis lebih besar daripada upah, seperti pendapatan marginal monopolis yang lebih kecil daripada harga.',
        'Monopsonis mempekerjakan lebih sedikit orang dan membayar upah di bawah nilai produk marginal pekerja terakhir.',
        'Upah minimum yang tidak terlalu tinggi bisa menaikkan upah sekaligus lapangan kerja di pasar monopsoni, tetapi upah minimum yang terlalu tinggi menguranginya.',
        'Di Indonesia, upah minimum disesuaikan dengan formula inflasi ditambah pertumbuhan ekonomi dikali alfa, dan Undang-Undang Nomor 27 Tahun 2026 kini menjadi dasar hukumnya.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Dasar hukum ketenagakerjaan Indonesia berubah pada 28 Oktober 2026, ketika Undang-Undang Nomor 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan diundangkan dan langsung berlaku. Menurut data JDIH BPK, undang-undang ini mencabut Undang-Undang Nomor 13 Tahun 2003 tentang Ketenagakerjaan dan bagian ketenagakerjaan dalam Undang-Undang Nomor 6 Tahun 2023 tentang Cipta Kerja, sebagai tindak lanjut Putusan Mahkamah Konstitusi Nomor 168/PUU-XXI/2023 yang meminta pengaturan ketenagakerjaan ditata ulang dalam undang-undang tersendiri.',
      ),
      p(
        'Pasal 137 menetapkan bahwa upah minimum terdiri atas upah minimum provinsi, upah minimum kabupaten dan kota, serta upah minimum sektoral provinsi dan kabupaten dan kota. Gubernur wajib menetapkan upah minimum provinsi, dan upah minimum kabupaten dan kota yang ditetapkan gubernur harus lebih tinggi dari upah minimum provinsi. Pasal 139 menetapkan bahwa upah minimum dihitung dengan formula yang mempertimbangkan pertumbuhan ekonomi, inflasi, dan indeks tertentu dengan batas bawah 0,5 sampai paling tinggi 1, atau dengan kebutuhan hidup layak, dan penentuannya didasarkan pada nilai tertinggi di antara keduanya yang disepakati dewan pengupahan daerah. Menurut Pasal 138, survei kebutuhan hidup layak dilaksanakan oleh lembaga pemerintah di bidang statistik.',
      ),
      p(
        'Pasal 140 memberlakukan upah minimum bagi pekerja dengan masa kerja kurang dari satu tahun dan melarang pengusaha membayar upah lebih rendah dari upah minimum. Pasal yang sama membuka jalan perkecualian. Perusahaan yang belum mampu memenuhi upah minimum dapat mengajukan permohonan perkecualian kepada gubernur, berdasarkan kesepakatan bipartit dengan pekerja dan setelah diaudit secara eksternal. Dalam bahasa sub-bab ini, mekanisme itu mengakui bahwa satu upah minimum untuk seluruh wilayah bisa terlalu tinggi bagi sebagian perusahaan, seperti baris Rp140.000 di tabel bagian 4.',
      ),
      p(
        'Peraturan pelaksananya belum seluruhnya baru. Pasal 310 menyatakan peraturan pelaksana Undang-Undang Nomor 13 Tahun 2003 dan Undang-Undang Nomor 6 Tahun 2023 masih tetap berlaku sepanjang tidak bertentangan dengan undang-undang baru, dan Pasal 312 mewajibkan peraturan pelaksana baru ditetapkan paling lama satu tahun sejak undang-undang diundangkan. Upah minimum provinsi 2026 sendiri ditetapkan dengan aturan PP 49 Tahun 2025, yang mewajibkan gubernur menetapkan dan mengumumkannya paling lambat 24 Desember 2025, berlaku mulai 1 Januari 2026.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Perdebatan upah minimum sering dijawab dengan satu kalimat yang terlalu yakin.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Upah minimum selalu mengurangi lapangan kerja"',
            'Model pasar bersaing di sub-bab 5.3 Pengantar meramalkannya',
            'Di pasar monopsoni, upah minimum Rp110.000 menaikkan pekerja kebun dari 400 menjadi 600 orang',
          ],
          [
            '"Makin tinggi upah minimum, makin banyak yang bekerja"',
            'Hasil monopsoni terdengar seperti hukum umum',
            'Di atas Rp110.000, jumlah pekerja turun lagi. Pada Rp140.000 hanya 300 orang yang dipekerjakan, lebih sedikit daripada tanpa upah minimum',
          ],
          [
            '"Upah minimum berlaku untuk semua pekerja tanpa melihat masa kerja"',
            'Namanya upah paling rendah',
            'Pasal 140 Undang-Undang Nomor 27 Tahun 2026 memberlakukannya bagi pekerja dengan masa kerja kurang dari satu tahun. Untuk masa kerja satu tahun atau lebih, Pasal 146 menjadikan struktur dan skala upah sebagai pedoman',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung monopsoni biasanya terjadi karena garis yang dibaca tertukar.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyamakan biaya marginal tenaga kerja dengan upah',
            'Di pasar yang bersaing keduanya memang sama',
            'Monopsonis harus menaikkan upah semua pekerja lama. Pekerja ke-401 menambah biaya Rp130.100 walaupun upahnya Rp90.100',
          ],
          [
            'Membaca upah monopsoni dari garis nilai produk marginal',
            'Jumlahnya ditemukan di garis itu',
            'Jumlah dicari di potongan biaya marginal tenaga kerja dan nilai produk marginal, tetapi upah dibaca dari garis penawaran, yaitu Rp90.000, bukan Rp130.000',
          ],
          [
            'Mengira undang-undang baru langsung mengganti semua aturan pelaksana',
            'Undang-undang lama sudah dicabut',
            'Pasal 310 mempertahankan peraturan pelaksana lama sepanjang tidak bertentangan, dan Pasal 312 memberi waktu paling lama satu tahun untuk peraturan pelaksana baru',
          ],
        ],
      ),

      references(
        {
          label: '14.2 Wages and Employment in an Imperfectly Competitive Labor Market',
          href: 'https://openstax.org/books/principles-economics-3e/pages/14-2-wages-and-employment-in-an-imperfectly-competitive-labor-market',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang monopsoni',
        },
        {
          label: 'UU No. 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan',
          href: 'https://peraturan.bpk.go.id/Details/359755/uu-no-27-tahun-2026-pelindungan-ketenagakerjaan',
          source: 'JDIH BPK',
          note: 'Pasal 137 sampai Pasal 140 tentang upah minimum, Pasal 146, Pasal 310, dan Pasal 312',
        },
        {
          label:
            'PP No. 49 Tahun 2025 tentang Perubahan Kedua Atas Peraturan Pemerintah Nomor 36 Tahun 2021 tentang Pengupahan',
          href: 'https://peraturan.bpk.go.id/Details/339037/pp-no-49-tahun-2025',
          source: 'JDIH BPK',
          note: 'Formula penyesuaian upah minimum di Pasal 26 dan penetapan upah minimum 2026',
        },
        {
          label: 'The Prize in Economic Sciences 2021, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2021/popular-information/',
          source: 'NobelPrize.org',
          note: 'Perusahaan yang menguasai pasar tenaga kerja di wilayahnya dan efek upah minimum',
        },
      ),
    ],
  ),
];
