import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Makroekonomi — Chapter 2, five lessons.
 *
 * Long-run economic growth: compounding and the rule of 70, labour productivity, the sources of growth,
 * convergence, and Indonesia's own long-run record. Official figures come from the BPS GDP releases and
 * the list of BPS growth releases, the August 2026 labour force survey release (BRS No. 113/11/Th. XXIX,
 * whose industry shares were read from the page image), the World Bank's historical income
 * classification file linked from its Country and Lending Groups page, the Nobel explanations for 1987,
 * 2024, and 2025, and the appendix of UU 59/2024 on the national long-term development plan 2025-2045.
 * Two illustrations are labelled as such: an index growing at fixed rates, and Kopi Pagi's output with
 * more espresso machines.
 *
 * OpenStax is cited by section title only (planning.md, K18). plans/jalur-ekonomi/hitung/makro2.py
 * recomputes every result and checks every official figure against the dated copies in sumber/.
 */
export const lessons: LessonDraft[] = [
  written(
    'pertumbuhan-majemuk-dan-aturan-70',
    'Pertumbuhan Majemuk dan Aturan 70',
    10,
    'Kenapa pertumbuhan dihitung majemuk, bukan dijumlahkan, rumus nilai yang tumbuh tetap setiap tahun, aturan 70 untuk menaksir waktu berlipat dua, pertumbuhan per kapita, dan apa arti pertumbuhan sekitar 5 persen bagi Indonesia.',
    [
      p(
        'Selama ratusan tahun sebelum abad ke-19, taraf hidup kebanyakan orang hampir tidak berubah dari satu generasi ke generasi berikutnya. Penemuan penting memang ada, tetapi pertumbuhannya selalu berhenti. Lalu sesuatu berubah. Menurut penjelasan Komite Nobel untuk Hadiah Ekonomi 2025, selama sekitar 200 tahun terakhir pertumbuhan tahunan di Swedia dan Inggris sekitar 1,5 persen.',
      ),
      p(
        'Satu setengah persen terdengar kecil. Tetapi angka kecil yang terus berulang setiap tahun menghasilkan perubahan yang sangat besar. Sub-bab ini membahas kenapa, dengan satu alat hitung yang sangat praktis, yaitu aturan 70.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Indeks yang tumbuh 2, 5, dan 7 persen adalah ilustrasi. Pertumbuhan Indonesia berasal dari rilis BPS, rata-rata jangka panjangnya dari lampiran Undang-Undang Nomor 59 Tahun 2024, dan pertumbuhan Inggris dan Swedia dari penjelasan Nobel 2025.',
      ),

      terms(
        {
          term: 'pertumbuhan majemuk (compound growth)',
          meaning:
            'Pertumbuhan yang setiap tahunnya dihitung dari nilai tahun sebelumnya, termasuk hasil pertumbuhan yang sudah terjadi, sehingga kenaikannya makin besar dalam rupiah dari tahun ke tahun. Contohnya indeks 100 yang tumbuh 5 persen setahun menjadi 105, lalu 110,25, bukan 110.',
        },
        {
          term: 'laju pertumbuhan (growth rate)',
          meaning:
            'Persentase kenaikan sebuah nilai dibanding periode sebelumnya. Untuk perekonomian, yang dipakai adalah PDB atas dasar harga konstan. Contohnya 5,11 persen untuk Indonesia tahun 2025.',
        },
        {
          term: 'aturan 70 (rule of 70)',
          meaning:
            'Cara cepat menaksir berapa tahun yang dibutuhkan sebuah nilai untuk berlipat dua, yaitu 70 dibagi laju pertumbuhan dalam persen. Contohnya pertumbuhan 5 persen setahun membuat PDB berlipat dua dalam sekitar 70 dibagi 5, yaitu 14 tahun.',
        },
        {
          term: 'pertumbuhan per kapita (per capita growth)',
          meaning:
            'Laju kenaikan PDB per penduduk, kira-kira sama dengan pertumbuhan PDB dikurangi pertumbuhan penduduk. Contohnya PDB yang tumbuh 5 persen dengan penduduk yang tumbuh 1 persen memberi pertumbuhan per kapita sekitar 4 persen.',
        },
      ),

      h2('1. Dijumlahkan atau dilipatgandakan'),
      p(
        'Misalkan sebuah perekonomian tumbuh 5 persen setiap tahun selama 20 tahun. Tebakan yang sering muncul adalah naik 5 dikali 20, yaitu 100 persen. Tebakan itu keliru, karena setiap tahun pertumbuhan 5 persen dihitung dari nilai yang sudah lebih besar daripada tahun sebelumnya.',
      ),
      code(
        'text',
        `
        nilai akhir = nilai awal × (1 + g) pangkat n

        indeks 100, tumbuh 5 persen, setelah 1 tahun  = 100 × 1,05 = 105
        setelah 2 tahun                               = 105 × 1,05 = 110,25
        setelah 20 tahun                              = 100 × 1,05 pangkat 20 = 265,3
        `,
        {
          caption:
            'Rumus pertumbuhan majemuk, dengan g laju pertumbuhan dan n jumlah tahun. Angkanya ilustrasi.',
        },
      ),
      p(
        'Setelah 20 tahun indeksnya 265,3, artinya naik 165,3 persen, bukan 100 persen. Selisih 65,3 persen itu adalah pertumbuhan atas pertumbuhan. Pada tahun kedua, kenaikan 5 persen tidak hanya dihitung dari 100, tetapi juga dari 5 yang sudah ditambahkan tahun pertama, dan begitu seterusnya.',
      ),

      h2('2. Beda kecil yang membesar'),
      p(
        'Bandingkan tiga perekonomian yang mulai dari indeks yang sama, 100, tetapi tumbuh dengan laju berbeda.',
      ),
      table(
        ['Laju per tahun', 'Setelah 10 tahun', 'Setelah 20 tahun', 'Setelah 35 tahun'],
        [
          ['2 persen', '121,9', '148,6', '200,0'],
          ['5 persen', '162,9', '265,3', '551,6'],
          ['7 persen', '196,7', '387,0', '1.067,7'],
        ],
        'Indeks 100 yang tumbuh tetap setiap tahun. Angkanya ilustrasi.',
      ),
      image(
        '/images/ekonomi/pertumbuhan-majemuk.png',
        'Diagram garis tiga indeks yang mulai dari 100 dan tumbuh tetap selama 35 tahun. Garis hijau 2 persen per tahun berakhir di 200,0. Garis biru 5 persen per tahun berakhir di 551,6. Garis oranye 7 persen per tahun berakhir di 1.067,7. Garis putus pada 200 menandai dua kali lipat, dan titik pada setiap garis menunjukkan tahun ketika garis itu menyentuh 200, yaitu sekitar tahun ke-10, ke-14, dan ke-35.',
        640,
        440,
        'Makin tinggi lajunya, makin cepat garisnya melengkung ke atas. Diagram digambar dengan matplotlib dari rumus pertumbuhan majemuk.',
      ),
      p(
        'Setelah 35 tahun, kira-kira satu masa kerja seseorang, perekonomian yang tumbuh 2 persen menjadi dua kali lipat, sedangkan yang tumbuh 7 persen menjadi lebih dari sepuluh kali lipat. Beda 5 poin persen per tahun terdengar kecil, tetapi dalam satu generasi ia memisahkan negara yang taraf hidupnya hampir tidak berubah dari negara yang berubah total.',
      ),

      h2('3. Aturan 70'),
      p(
        'Menghitung pangkat di kepala sulit. Ada jalan pintas untuk satu pertanyaan yang sering diajukan, yaitu berapa lama sesuatu berlipat dua. Bagilah 70 dengan laju pertumbuhan dalam persen.',
      ),
      code(
        'text',
        `
        waktu berlipat dua ≈ 70 ÷ laju pertumbuhan dalam persen

        2 persen: 70 ÷ 2 = 35 tahun
        5 persen: 70 ÷ 5 = 14 tahun
        7 persen: 70 ÷ 7 = 10 tahun
        `,
        { caption: 'Aturan 70 untuk tiga laju pertumbuhan.' },
      ),
      p(
        'Aturan ini taksiran, bukan rumus tepat. Hitungan tepatnya memberi 35,0 tahun untuk 2 persen, 14,21 tahun untuk 5 persen, dan 10,24 tahun untuk 7 persen, sangat dekat dengan taksirannya. Angka 70 dipakai karena hasil hitungan tepat untuk laju yang kecil selalu mendekati 70 dibagi laju, dan 70 mudah dibagi oleh banyak bilangan.',
      ),
      p(
        'Aturan yang sama berlaku untuk apa pun yang tumbuh tetap, termasuk harga yang naik karena inflasi dan tabungan yang berbunga.',
      ),

      h2('4. Pertumbuhan per kapita'),
      p(
        'Yang menentukan taraf hidup rata-rata adalah PDB per kapita, bukan PDB. Bila PDB tumbuh 5 persen setahun tetapi penduduk juga bertambah 1 persen setahun, PDB per kapita hanya tumbuh sekitar 4 persen. Hitungan tepatnya 1,05 dibagi 1,01, yaitu sekitar 3,96 persen.',
      ),
      code(
        'text',
        `
        pertumbuhan per kapita ≈ pertumbuhan PDB - pertumbuhan penduduk = 5 - 1 = 4 persen
        waktu PDB per kapita berlipat dua ≈ 70 ÷ 4 = 17,5 tahun, bukan 14 tahun
        `,
        {
          caption: 'Pertumbuhan penduduk memperlambat kenaikan PDB per kapita. Angkanya ilustrasi.',
        },
      ),

      h2('5. Pertumbuhan yang dulu tidak ada'),
      p(
        'Pertumbuhan yang stabil dari tahun ke tahun adalah hal baru dalam sejarah. Penjelasan Komite Nobel untuk Hadiah Ekonomi 2025 memperlihatkan perkembangan di Swedia dan Inggris dari awal abad ke-14 sampai awal abad ke-18. Pendapatan kadang naik dan kadang turun, tetapi secara keseluruhan hampir tidak tumbuh, walaupun penemuan penting terus terjadi.',
      ),
      p(
        'Baru sejak awal abad ke-19, setelah Revolusi Industri, pertumbuhan menjadi keadaan normal di negara-negara industri. Laju sekitar 1,5 persen setahun berarti pendapatan berlipat dua kira-kira setiap 46,7 tahun. Dalam 200 tahun, itu berarti berlipat dua sekitar 4,29 kali, atau naik sekitar 19,64 kali lipat.',
      ),
      code(
        'text',
        `
        waktu berlipat dua = 70 ÷ 1,5 ≈ 46,7 tahun
        dalam 200 tahun    = 1,015 pangkat 200 ≈ 19,64 kali lipat
        `,
        {
          caption:
            'Pertumbuhan 1,5 persen setahun selama 200 tahun, seperti yang disebut penjelasan Nobel 2025.',
        },
      ),
      p(
        'Aturan 70 juga berlaku untuk sesuatu yang menyusut. Bila harga naik 3,5 persen setiap tahun, daya beli uang yang hanya disimpan di bawah bantal tinggal separuh dalam sekitar 70 dibagi 3,5, yaitu 20 tahun. Bab 4 tentang inflasi memakai cara berpikir yang sama.',
      ),

      h2('Coba sendiri'),
      p(
        'Lampiran Undang-Undang Nomor 59 Tahun 2024 tentang Rencana Pembangunan Jangka Panjang Nasional menyebut ekonomi Indonesia perlu tumbuh rata-rata 6,0 sampai 7,0 persen per tahun. Dengan aturan 70, berapa lama PDB riil berlipat dua pada kedua laju itu, dan pada laju 5,11 persen seperti tahun 2025?',
      ),
      code(
        'text',
        `
        6,0 persen:  70 ÷ 6   ≈ 11,67 tahun
        7,0 persen:  70 ÷ 7   = 10 tahun
        5,11 persen: 70 ÷ 5,11 ≈ 13,70 tahun
        `,
        { caption: 'Jawaban Coba sendiri.' },
      ),
      p(
        'Selisih antara 5,11 dan 7,0 persen sekitar dua poin persen, tetapi waktu berlipat duanya berbeda hampir empat tahun. Dalam 20 tahun, perbedaan itu menjadi perbedaan antara PDB yang naik sekitar 2,7 kali dan yang naik hampir 3,9 kali.',
      ),

      h2('Rangkuman'),
      ul(
        'Pertumbuhan dihitung majemuk, dari nilai tahun sebelumnya, bukan dijumlahkan.',
        'Nilai yang tumbuh tetap g persen selama n tahun menjadi nilai awal dikali 1 tambah g pangkat n.',
        'Aturan 70 menaksir waktu berlipat dua, yaitu 70 dibagi laju pertumbuhan dalam persen.',
        'Beda laju yang kecil menjadi beda taraf hidup yang besar dalam satu generasi.',
        'Taraf hidup rata-rata mengikuti pertumbuhan per kapita, yaitu kira-kira pertumbuhan PDB dikurangi pertumbuhan penduduk.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Penjelasan Komite Nobel untuk Hadiah Ekonomi 2025 menyebut bahwa sejak awal abad ke-19, banyak negara industri mengalami pertumbuhan tahunan yang hampir dua persen secara terus-menerus. Menurut penjelasan itu, angka yang terdengar kecil ini berarti pendapatan berlipat dua dalam satu masa kerja seseorang, persis seperti hasil aturan 70, yaitu 70 dibagi 2, sekitar 35 tahun.',
      ),
      p(
        'Untuk Indonesia, lampiran Undang-Undang Nomor 59 Tahun 2024 mencatat ekonomi tumbuh rata-rata 5,7 persen selama 2005 sampai 2010, melambat menjadi rata-rata 4,7 persen selama 2010 sampai 2015, lalu rata-rata 5,0 persen selama 2015 sampai 2019. Menurut BPS, ekonomi Indonesia tumbuh 5,11 persen pada tahun 2025. Dengan aturan 70, laju sekitar 5 persen berarti PDB riil berlipat dua kira-kira setiap 14 tahun.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Pertumbuhan sering dibayangkan seperti tabungan yang ditambah jumlah tetap setiap tahun.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Tumbuh 5 persen selama 20 tahun berarti naik 100 persen"',
            'Lima dikali dua puluh memang seratus',
            'Pertumbuhan dihitung majemuk. Indeks 100 menjadi 265,3, naik 165,3 persen',
          ],
          [
            '"Beda 5 dan 7 persen tidak terlalu penting"',
            'Selisihnya hanya dua poin persen',
            'Setelah 35 tahun, indeks yang tumbuh 5 persen menjadi 551,6, sedangkan yang tumbuh 7 persen menjadi 1.067,7, hampir dua kali lipatnya',
          ],
          [
            '"PDB tumbuh 5 persen, jadi taraf hidup setiap orang naik 5 persen"',
            'PDB disebut ukuran ekonomi',
            'Taraf hidup rata-rata mengikuti PDB per kapita. Bila penduduk tumbuh 1 persen, PDB per kapita hanya tumbuh sekitar 4 persen, dan pembagiannya pun tidak merata',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung pertumbuhan majemuk biasanya terjadi pada cara menulis laju.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memasukkan 5 ke rumus, bukan 0,05',
            'Lajunya disebut 5 persen',
            'Rumusnya memakai 1 tambah g dengan g dalam desimal, yaitu 1,05. Memakai 1 tambah 5, yaitu 6, membuat indeks naik enam kali lipat setiap tahun',
          ],
          [
            'Memakai aturan 70 untuk laju yang sangat besar',
            'Aturannya terlihat berlaku umum',
            'Aturan 70 akurat untuk laju kecil. Untuk 50 persen per tahun, 70 dibagi 50 memberi 1,4 tahun, padahal hitungan tepatnya sekitar 1,71 tahun',
          ],
          [
            'Membandingkan waktu berlipat dua PDB dengan waktu berlipat dua PDB per kapita',
            'Keduanya terdengar seperti ukuran yang sama',
            'Pertumbuhan penduduk membuat PDB per kapita berlipat dua lebih lama, misalnya 17,5 tahun, bukan 14 tahun',
          ],
        ],
      ),

      references(
        {
          label: '20.1 The Relatively Recent Arrival of Economic Growth',
          href: 'https://openstax.org/books/principles-economics-3e/pages/20-1-the-relatively-recent-arrival-of-economic-growth',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pertumbuhan majemuk dan aturan 70',
        },
        {
          label: 'Prize in Economic Sciences 2025, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2025/popular-information/',
          source: 'NobelPrize.org',
          note: 'Pertumbuhan sekitar 1,5 persen di Swedia dan Inggris selama 200 tahun dan pertumbuhan hampir dua persen di negara industri',
        },
        {
          label:
            'UU No. 59 Tahun 2024 tentang Rencana Pembangunan Jangka Panjang Nasional Tahun 2025-2045',
          href: 'https://peraturan.bpk.go.id/Details/299728/uu-no-59-tahun-2024',
          source: 'JDIH BPK',
          note: 'Lampiran, rata-rata pertumbuhan 2005 sampai 2019 dan kebutuhan pertumbuhan 6,0 sampai 7,0 persen',
        },
        {
          label: 'Ekonomi Indonesia Tahun 2025 Tumbuh 5,11 Persen',
          href: 'https://www.bps.go.id/id/pressrelease/2026/02/05/169697/ekonomi-indonesia-tahun-2025-tumbuh-5-11-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'Pertumbuhan ekonomi Indonesia tahun 2025',
        },
      ),
    ],
  ),

  written(
    'produktivitas-tenaga-kerja',
    'Produktivitas Tenaga Kerja',
    10,
    'Produktivitas tenaga kerja sebagai PDB riil per pekerja, cara memecah pertumbuhan PDB menjadi pertumbuhan pekerja dan pertumbuhan produktivitas, perbedaan produktivitas antarlapangan usaha di Indonesia, transformasi struktural, dan hubungan produktivitas dengan upah.',
    [
      p(
        'PDB riil Indonesia tahun 2025 naik 5,11 persen. Dari mana tambahan produksi itu datang? Ada dua kemungkinan. Lebih banyak orang yang bekerja, atau setiap orang yang bekerja menghasilkan lebih banyak. Kemungkinan pertama punya batas, karena jumlah penduduk usia kerja tidak bisa naik cepat. Kemungkinan kedua tidak punya batas yang jelas, dan itulah sumber kenaikan taraf hidup jangka panjang.',
      ),
      p(
        'Banyaknya yang dihasilkan setiap pekerja disebut produktivitas tenaga kerja. Sub-bab ini menghitungnya untuk Indonesia dengan data BPS, lalu melihat kenapa produktivitas sangat berbeda antarlapangan usaha.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'PDB berasal dari BRS BPS No. 18/02/Th. XXIX. Jumlah dan bagian penduduk bekerja berasal dari BRS BPS No. 113/11/Th. XXIX tentang keadaan ketenagakerjaan Agustus 2026, yang juga memuat angka Agustus 2024 dan Agustus 2025. Bagian pekerja per lapangan usaha dibaca dari gambar halaman rilis itu.',
      ),

      terms(
        {
          term: 'produktivitas tenaga kerja (labor productivity)',
          meaning:
            'PDB riil dibagi jumlah pekerja atau jumlah jam kerja, yaitu banyaknya produksi per pekerja. Contohnya PDB harga konstan 2025 Rp13.580,5 triliun dibagi 146,54 juta pekerja, sekitar Rp92,67 juta per pekerja dalam harga tahun 2010.',
        },
        {
          term: 'penduduk bekerja (employed population)',
          meaning:
            'Menurut BPS, penduduk yang melakukan pekerjaan untuk memperoleh atau membantu memperoleh penghasilan paling sedikit satu jam dalam seminggu terakhir. Contohnya 146,54 juta orang pada Agustus 2025.',
        },
        {
          term: 'transformasi struktural (structural transformation)',
          meaning:
            'Perpindahan pekerja dan produksi dari lapangan usaha yang produktivitasnya rendah ke lapangan usaha yang produktivitasnya lebih tinggi, misalnya dari pertanian ke industri dan jasa modern. Contohnya pekerja yang pindah dari sawah ke pabrik.',
        },
        {
          term: 'produktivitas faktor total (total factor productivity, TFP)',
          meaning:
            'Bagian pertumbuhan produksi yang tidak bisa dijelaskan oleh tambahan pekerja dan tambahan modal, biasanya dianggap mencerminkan teknologi dan cara kerja yang lebih baik. Contohnya ukuran yang menurut lampiran RPJPN berada di posisi terendah dibanding negara pembanding Indonesia.',
        },
      ),

      h2('1. Menghitung produktivitas'),
      p(
        'Cara paling sederhana adalah membagi PDB riil dengan jumlah penduduk bekerja. PDB tahunan dibandingkan dengan jumlah pekerja hasil Sakernas Agustus pada tahun yang sama, karena rilis Sakernas yang dipakai memuat angka bulan Agustus untuk setiap tahun.',
      ),
      code(
        'text',
        `
        produktivitas 2024 = Rp12.920,5 triliun ÷ 144,64 juta pekerja ≈ Rp89,33 juta per pekerja
        produktivitas 2025 = Rp13.580,5 triliun ÷ 146,54 juta pekerja ≈ Rp92,67 juta per pekerja
        pertumbuhan produktivitas = 92,67 ÷ 89,33 - 1 ≈ 3,75 persen
        `,
        {
          caption:
            'Produktivitas tenaga kerja Indonesia dalam harga konstan 2010, dari BRS BPS No. 18/02/Th. XXIX dan No. 113/11/Th. XXIX.',
        },
      ),
      p(
        'Karena PDB yang dipakai atas dasar harga konstan 2010, angkanya dalam harga tahun 2010. Yang penting adalah perubahannya. Setiap pekerja menghasilkan sekitar 3,75 persen lebih banyak pada tahun 2025 dibanding tahun 2024.',
      ),

      h2('2. Memecah pertumbuhan PDB'),
      p(
        'PDB riil sama dengan jumlah pekerja dikali produktivitas per pekerja. Karena itu pertumbuhan PDB bisa dipecah menjadi dua bagian.',
      ),
      code(
        'text',
        `
        pertumbuhan pekerja       = 146,54 ÷ 144,64 - 1 ≈ 1,31 persen
        pertumbuhan produktivitas ≈ 3,75 persen
        1,0131 × 1,0375 ≈ 1,0511, sama dengan pertumbuhan PDB 5,11 persen
        `,
        {
          caption: 'Pertumbuhan PDB 2025 sebagai hasil kali pertumbuhan pekerja dan produktivitas.',
        },
      ),
      p(
        'Sekitar seperempat pertumbuhan 2025 datang dari pekerja yang bertambah, dan sekitar tiga perempatnya dari setiap pekerja yang menghasilkan lebih banyak. Ada dua catatan. Pertama, ini produktivitas per pekerja, bukan per jam, sehingga pekerja paruh waktu dihitung sama dengan pekerja penuh. Kedua, jumlah pekerja diambil dari survei bulan Agustus, sedangkan PDB mencakup setahun penuh.',
      ),

      h2('3. Produktivitas antarlapangan usaha'),
      p(
        'Rata-rata nasional menyembunyikan perbedaan yang sangat besar. Bandingkan bagian setiap lapangan usaha dalam jumlah pekerja dengan bagiannya dalam PDB.',
      ),
      image(
        '/images/ekonomi/produktivitas-sektor.png',
        'Diagram batang mendatar berpasangan untuk empat lapangan usaha. Pertanian, kehutanan, dan perikanan menyerap 28,15 persen pekerja tetapi menghasilkan 13,10 persen PDB. Perdagangan besar dan eceran 18,73 persen pekerja dan 13,17 persen PDB. Industri pengolahan 13,86 persen pekerja dan 19,07 persen PDB. Pertambangan dan penggalian 1,18 persen pekerja dan 8,75 persen PDB.',
        640,
        440,
        'Pertanian menyerap jauh lebih banyak pekerja daripada bagiannya dalam PDB, sedangkan pertambangan sebaliknya. Diagram digambar dengan matplotlib dari BRS BPS No. 18/02/Th. XXIX dan No. 113/11/Th. XXIX.',
      ),
      table(
        [
          'Lapangan usaha',
          'Bagian pekerja, Agustus 2025',
          'Bagian PDB, 2025',
          'Produktivitas dibanding rata-rata',
        ],
        [
          ['Pertanian, kehutanan, dan perikanan', '28,15 persen', '13,10 persen', '0,47 kali'],
          ['Perdagangan besar dan eceran', '18,73 persen', '13,17 persen', '0,70 kali'],
          ['Industri pengolahan', '13,86 persen', '19,07 persen', '1,38 kali'],
          ['Pertambangan dan penggalian', '1,18 persen', '8,75 persen', '7,42 kali'],
        ],
        'Produktivitas relatif adalah bagian PDB dibagi bagian pekerja. Dari BRS BPS No. 18/02/Th. XXIX dan No. 113/11/Th. XXIX.',
      ),
      p(
        'Seorang pekerja pertanian rata-rata menghasilkan kurang dari separuh rata-rata nasional, sedangkan pekerja industri pengolahan sekitar 1,38 kali rata-rata. Pertambangan jauh di atas, tetapi itu terutama karena pertambangan memakai modal yang sangat besar, seperti alat berat dan kilang, sehingga sedikit pekerja menghasilkan nilai yang besar. Angka ini bukan ukuran seberapa keras orang bekerja, tetapi seberapa banyak nilai yang dihasilkan, yang sangat bergantung pada modal dan teknologi yang dipakainya.',
      ),

      h2('4. Transformasi struktural dan upah'),
      p(
        'Perbedaan itu membuka jalan pertumbuhan yang penting. Bila pekerja berpindah dari lapangan usaha yang produktivitasnya rendah ke yang lebih tinggi, produktivitas rata-rata naik walaupun produktivitas di setiap lapangan usaha tidak berubah. Perpindahan seperti ini disebut transformasi struktural, dan banyak negara yang kini kaya pernah melaluinya.',
      ),
      p(
        'Produktivitas juga terkait langsung dengan upah. Mikroekonomi sub-bab 6.1 menunjukkan bahwa pemberi kerja menambah pekerja selama nilai produk marginalnya tidak kurang dari upah. Dalam jangka panjang, upah hanya bisa naik terus bila nilai yang dihasilkan setiap pekerja juga naik. Itulah sebabnya produktivitas disebut sumber utama kenaikan taraf hidup.',
      ),

      h2('5. Produksi per pekerja dalam rupiah'),
      p(
        'Produktivitas relatif bisa diubah menjadi rupiah. Gunakan PDB atas dasar harga berlaku tahun 2025, Rp23.821,1 triliun, dan 146,54 juta pekerja. Untuk pertanian, PDB-nya Rp3.120,5 triliun dengan 28,15 persen pekerja, dan untuk industri pengolahan, PDB-nya Rp4.541,5 triliun dengan 13,86 persen pekerja.',
      ),
      code(
        'text',
        `
        rata-rata  = 23.821,1 ÷ 146,54 ≈ Rp162,6 juta per pekerja
        pertanian  = 3.120,5 ÷ (0,2815 × 146,54) ≈ Rp75,6 juta per pekerja
        industri   = 4.541,5 ÷ (0,1386 × 146,54) ≈ Rp223,6 juta per pekerja
        `,
        {
          caption:
            'PDB per pekerja dalam harga berlaku tahun 2025. Hasilnya perkiraan karena bagian pekerja sudah dibulatkan.',
        },
      ),
      p(
        'PDB per pekerja di industri pengolahan hampir tiga kali di pertanian. Perlu diingat, PDB per pekerja tidak sama dengan upah. Nilai tambah juga dibagi menjadi sewa, bunga, laba, dan penyusutan, seperti dibahas di sub-bab 1.2.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan satu juta pekerja pindah dari pertanian ke industri pengolahan, dan anggap setiap pekerja yang pindah menghasilkan sebanyak rata-rata pekerja industri pengolahan. Berapa tambahan PDB harga berlaku, dan berapa persen dari PDB 2025?',
      ),
      code(
        'text',
        `
        tambahan PDB = 1 juta × (Rp223,6 juta - Rp75,6 juta) = Rp148 triliun
        bagian dari PDB 2025 = 148 ÷ 23.821,1 ≈ 0,62 persen
        `,
        { caption: 'Jawaban Coba sendiri. Hasilnya batas atas yang kasar.' },
      ),
      p(
        'Satu juta pekerja hanya sekitar 0,68 persen dari seluruh pekerja, tetapi perpindahannya bisa menambah PDB sekitar 0,62 persen. Angka ini batas atas yang kasar, karena pekerja yang pindah belum tentu langsung seproduktif rata-rata pekerja industri, dan industri butuh modal tambahan untuk menampung mereka. Tetapi arahnya jelas. Perpindahan ke lapangan usaha yang lebih produktif adalah salah satu sumber pertumbuhan yang paling besar bagi negara berpendapatan menengah.',
      ),

      h2('Rangkuman'),
      ul(
        'Produktivitas tenaga kerja adalah PDB riil per pekerja atau per jam kerja.',
        'Pertumbuhan PDB adalah hasil kali pertumbuhan pekerja dan pertumbuhan produktivitas.',
        'Pada tahun 2025, sekitar tiga perempat pertumbuhan PDB Indonesia datang dari produktivitas.',
        'Produktivitas sangat berbeda antarlapangan usaha, terutama karena perbedaan modal dan teknologi.',
        'Perpindahan pekerja ke lapangan usaha yang lebih produktif menaikkan produktivitas rata-rata, dan dalam jangka panjang upah mengikuti produktivitas.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Menurut BRS BPS tentang keadaan ketenagakerjaan Agustus 2026, penduduk bekerja berjumlah 144,64 juta orang pada Agustus 2024, 146,54 juta pada Agustus 2025, dan 147,99 juta pada Agustus 2026. Rilis yang sama mencatat bahwa pada Agustus 2025, pertanian, kehutanan, dan perikanan menyerap 28,15 persen penduduk bekerja, terbanyak di antara semua lapangan usaha.',
      ),
      p(
        'Lampiran Undang-Undang Nomor 59 Tahun 2024 tentang RPJPN 2025 sampai 2045 menempatkan produktivitas di pusat masalah pertumbuhan Indonesia. Menurut lampiran itu, produktivitas ekonomi Indonesia, yang salah satunya tercermin dari produktivitas faktor total, berada pada posisi terendah di antara negara pembandingnya, dan Indonesia harus meningkatkan produktivitas untuk keluar dari jebakan negara berpendapatan menengah. Sub-bab 2.5 membahas target itu.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Produktivitas sering disamakan dengan kerja keras.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Petani produktivitasnya rendah karena kurang rajin"',
            'Produktivitas terdengar seperti ukuran usaha seseorang',
            'Produktivitas mengukur nilai yang dihasilkan, yang sangat bergantung pada modal, teknologi, dan harga hasilnya. Pertambangan 7,42 kali rata-rata karena modalnya besar, bukan karena pekerjanya lebih rajin',
          ],
          [
            '"Ekonomi tumbuh karena penduduk bertambah"',
            'Lebih banyak orang berarti lebih banyak produksi',
            'Pada tahun 2025 pekerja hanya bertambah 1,31 persen. Sebagian besar pertumbuhan 5,11 persen datang dari produktivitas yang naik sekitar 3,75 persen',
          ],
          [
            '"PDB per pekerja sama dengan gaji rata-rata"',
            'Keduanya rupiah per orang',
            'PDB per pekerja sekitar Rp162,6 juta mencakup seluruh nilai tambah, termasuk laba, sewa, bunga, dan penyusutan, bukan hanya upah',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung produktivitas biasanya soal pembilang dan penyebutnya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung pertumbuhan produktivitas dari PDB harga berlaku',
            'Angka harga berlaku yang paling sering disebut',
            'Kenaikan harga ikut terhitung sebagai produktivitas. Pakai PDB harga konstan',
          ],
          [
            'Membagi PDB dengan seluruh penduduk',
            'Itu yang dilakukan untuk PDB per kapita',
            'PDB per kapita dan produktivitas berbeda. Produktivitas membagi dengan pekerja, karena yang diukur hasil setiap orang yang bekerja',
          ],
          [
            'Menjumlahkan pertumbuhan pekerja dan produktivitas lalu menganggapnya tepat',
            'Untuk angka kecil hasilnya hampir sama',
            'Hubungannya perkalian. 1,31 ditambah 3,75 memberi 5,06, sedangkan perkalian 1,0131 dan 1,0375 memberi sekitar 5,11 persen',
          ],
        ],
      ),

      references(
        {
          label: '20.2 Labor Productivity and Economic Growth',
          href: 'https://openstax.org/books/principles-economics-3e/pages/20-2-labor-productivity-and-economic-growth',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang produktivitas tenaga kerja',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,75 persen : Rata-rata upah buruh sebesar 3,42 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169961/tingkat-pengangguran-terbuka--tpt--sebesar-4-75-persen---rata-rata-upah-buruh-sebesar-3-42-juta-rupiah.html',
          source: 'Badan Pusat Statistik',
          note: 'Tabel 1 penduduk bekerja Agustus 2024 sampai 2026 dan Gambar 1 penduduk bekerja menurut lapangan usaha',
        },
        {
          label: 'Ekonomi Indonesia Tahun 2025 Tumbuh 5,11 Persen',
          href: 'https://www.bps.go.id/id/pressrelease/2026/02/05/169697/ekonomi-indonesia-tahun-2025-tumbuh-5-11-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'PDB harga konstan 2024 dan 2025 dan PDB menurut lapangan usaha',
        },
        {
          label:
            'UU No. 59 Tahun 2024 tentang Rencana Pembangunan Jangka Panjang Nasional Tahun 2025-2045',
          href: 'https://peraturan.bpk.go.id/Details/299728/uu-no-59-tahun-2024',
          source: 'JDIH BPK',
          note: 'Lampiran, produktivitas faktor total dan jebakan negara berpendapatan menengah',
        },
      ),
    ],
  ),

  written(
    'sumber-pertumbuhan',
    'Sumber Pertumbuhan',
    10,
    'Fungsi produksi agregat, peran modal fisik, modal manusia, dan teknologi, kenapa menambah modal saja akhirnya kehilangan tenaga, model pertumbuhan Solow, gagasan sebagai barang yang tidak rival, dan creative destruction menurut peraih Nobel Ekonomi 2025.',
    [
      p(
        'Bu Rina ingin Kopi Pagi di stasiun menjual lebih banyak kopi. Ia sudah punya empat barista. Pilihan pertamanya menambah mesin espresso. Mesin kedua memang menambah banyak gelas, tetapi mesin ketiga dan keempat menambah makin sedikit, karena empat barista yang sama tidak bisa melayani semua mesin sekaligus. Lalu seorang pemasok menawarkan mesin dan gerinda jenis baru yang membuat setiap barista bekerja lebih cepat.',
      ),
      p(
        'Pilihan Bu Rina adalah gambaran kecil dari pertanyaan besar ekonomi makro. Dari mana pertumbuhan jangka panjang datang? Dari menambah mesin, dari pekerja yang lebih terampil, atau dari cara kerja yang lebih baik? Sub-bab ini membahas jawaban yang dihargai tiga kali dengan Hadiah Nobel Ekonomi.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Produksi Kopi Pagi dengan beberapa mesin adalah ilustrasi. Penjelasan teori berasal dari siaran pers Nobel Ekonomi 1987 untuk Robert Solow, penjelasan Nobel 2018 untuk Paul Romer, dan penjelasan Nobel 2025 untuk Joel Mokyr, Philippe Aghion, dan Peter Howitt.',
      ),

      terms(
        {
          term: 'fungsi produksi agregat (aggregate production function)',
          meaning:
            'Hubungan antara produksi seluruh perekonomian dan input yang dipakainya, yaitu tenaga kerja, modal fisik, modal manusia, dan teknologi. Contohnya pertanyaan berapa PDB yang bisa dihasilkan dengan sekian pekerja, sekian mesin, dan cara kerja tertentu.',
        },
        {
          term: 'modal fisik (physical capital)',
          meaning:
            'Barang buatan manusia yang dipakai berulang kali untuk produksi, seperti mesin, bangunan, jalan, dan pelabuhan. Contohnya mesin espresso Kopi Pagi.',
        },
        {
          term: 'pendalaman modal (capital deepening)',
          meaning:
            'Kenaikan modal fisik per pekerja. Contohnya Kopi Pagi yang menambah mesin espresso sementara jumlah baristanya tetap empat.',
        },
        {
          term: 'kemajuan teknologi (technological progress)',
          meaning:
            'Cara baru atau cara yang lebih baik untuk menghasilkan barang dan jasa dari input yang sama, termasuk penemuan, perbaikan cara kerja, dan pengetahuan yang lebih berguna. Contohnya mesin dan gerinda jenis baru yang menaikkan produksi Kopi Pagi seperlima.',
        },
        {
          term: 'creative destruction',
          meaning:
            'Proses ketika produk dan cara produksi baru menggantikan yang lama, sehingga perusahaan dan pekerjaan lama hilang sementara yang baru muncul. Istilah ini biasa dipakai apa adanya. Contohnya perusahaan yang tersingkir karena pesaingnya menemukan produk yang lebih baik.',
        },
      ),

      h2('1. Fungsi produksi agregat'),
      p(
        'Produksi sebuah negara bergantung pada empat hal. Pertama, berapa banyak orang yang bekerja. Kedua, modal fisik yang mereka pakai, seperti mesin, bangunan, dan jalan. Ketiga, modal manusia, yaitu pendidikan, keterampilan, dan kesehatan mereka, yang dibahas di Mikroekonomi sub-bab 6.3. Keempat, teknologi, yaitu pengetahuan tentang cara menggabungkan semua itu.',
      ),
      p(
        'Sub-bab 2.2 menunjukkan bahwa kenaikan taraf hidup terutama datang dari produktivitas, yaitu produksi per pekerja. Jadi pertanyaannya menyempit menjadi apa yang membuat setiap pekerja menghasilkan lebih banyak. Ada tiga calon utama, yaitu lebih banyak modal per pekerja, pekerja yang lebih terampil, dan teknologi yang lebih baik.',
      ),

      h2('2. Modal yang makin kehilangan tenaga'),
      p(
        'Kembali ke Kopi Pagi dengan empat barista. Setiap mesin tambahan menambah produksi, tetapi tambahannya makin kecil.',
      ),
      table(
        [
          'Jumlah mesin',
          'Gelas sehari, teknologi lama',
          'Tambahan dari mesin terakhir',
          'Gelas sehari, teknologi baru',
        ],
        [
          ['1', '180', '180', '216'],
          ['2', '300', '120', '360'],
          ['3', '380', '80', '456'],
          ['4', '420', '40', '504'],
          ['5', '440', '20', '528'],
        ],
        'Produksi Kopi Pagi dengan empat barista dan satu sampai lima mesin. Angkanya ilustrasi.',
      ),
      image(
        '/images/ekonomi/hasil-mesin.png',
        'Diagram garis produksi gelas sehari menurut jumlah mesin espresso, dengan empat barista. Garis biru teknologi lama naik dari 180 gelas dengan satu mesin ke 300, 380, 420, dan 440 gelas dengan lima mesin, makin lama makin landai. Garis oranye teknologi baru berada seperlima lebih tinggi di setiap titik, dari 216 sampai 528 gelas.',
        640,
        440,
        'Mesin tambahan menambah makin sedikit, sedangkan teknologi baru mengangkat seluruh garis. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),
      p(
        'Mesin pertama menambah 180 gelas, mesin kelima hanya 20 gelas. Inilah hasil yang semakin berkurang, sama dengan yang terjadi pada barista tambahan di Mikroekonomi sub-bab 2.2, hanya kini yang ditambah modal. Menambah mesin terus-menerus tanpa menambah barista atau memperbaiki cara kerja akhirnya hampir tidak menambah apa pun.',
      ),
      p(
        'Teknologi bekerja berbeda. Mesin dan gerinda jenis baru tidak hanya menambah satu titik, tetapi menaikkan seluruh garis seperlima. Dengan tiga mesin, produksi naik dari 380 menjadi 456 gelas tanpa satu mesin pun ditambahkan.',
      ),

      h2('3. Model pertumbuhan Solow'),
      p(
        'Gagasan ini dirumuskan Robert Solow dalam model pertumbuhannya tahun 1956, yang membuatnya menerima Hadiah Nobel Ekonomi 1987. Menurut siaran pers Komite Nobel, karena hasil yang semakin berkurang, tambahan modal akan memberi sumbangan yang makin kecil pada produksi. Akibatnya, dalam jangka panjang pertumbuhan pendapatan riil ditentukan oleh kemajuan teknologi.',
      ),
      p(
        'Solow juga mengembangkan cara mengukurnya, yang kemudian disebut growth accounting. Caranya, hitung pertumbuhan produksi, lalu kurangi bagian yang bisa dijelaskan oleh tambahan tenaga kerja dan modal. Sisanya dianggap kemajuan teknologi. Menurut siaran pers yang sama, analisis Solow menunjukkan bahwa hanya sebagian kecil pertumbuhan tahunan yang bisa dijelaskan oleh tambahan tenaga kerja dan modal. Sisa inilah yang di sub-bab 2.2 disebut produktivitas faktor total.',
      ),

      h2('4. Gagasan dan creative destruction'),
      p(
        'Model Solow menjelaskan pentingnya teknologi, tetapi tidak menjelaskan dari mana teknologi itu datang. Paul Romer, peraih Nobel Ekonomi 2018, menunjukkan bahwa gagasan berbeda dari barang biasa karena tidak rival. Seperti dibahas di Mikroekonomi sub-bab 7.2, rumus atau resep yang dipakai satu orang tetap bisa dipakai orang lain, sehingga satu gagasan bisa menaikkan produktivitas banyak pihak sekaligus.',
      ),
      p(
        'Peraih Nobel Ekonomi 2025 melangkah lebih jauh. Menurut penjelasan Komite Nobel, Philippe Aghion dan Peter Howitt membangun model tahun 1992 tentang perusahaan yang berinvestasi untuk menghasilkan produk dan cara produksi yang lebih baik, sementara perusahaan yang sebelumnya terbaik tersingkir. Pertumbuhan muncul lewat creative destruction, kreatif karena berdasar inovasi, dan merusak karena produk lama kehilangan nilai komersialnya. Joel Mokyr menunjukkan lewat sejarah ekonomi bahwa pertumbuhan yang berkelanjutan membutuhkan aliran pengetahuan berguna yang terus-menerus, dan masyarakat yang terbuka terhadap perubahan.',
      ),

      h2('5. Pengetahuan yang berguna'),
      p(
        'Kenapa teknologi baru muncul terus-menerus sejak sekitar dua abad lalu, padahal sebelumnya tidak? Joel Mokyr menjawabnya lewat sejarah ekonomi. Menurut penjelasan Komite Nobel 2025, Mokyr membedakan dua jenis pengetahuan. Yang pertama pengetahuan tentang kenapa sesuatu bekerja, yaitu keteraturan alam yang dijelaskan secara sistematis. Yang kedua pengetahuan tentang cara membuat sesuatu bekerja, seperti petunjuk praktis, gambar, dan resep.',
      ),
      p(
        'Sebelum Revolusi Industri, inovasi hampir hanya bersandar pada jenis kedua. Orang tahu sesuatu berhasil, tetapi tidak tahu kenapa, sehingga sulit membangun di atasnya. Ketika keduanya mulai saling memperkuat, misalnya pemahaman tentang tekanan udara dan ruang hampa yang membantu memperbaiki mesin uap, penemuan baru melahirkan penemuan berikutnya. Menurut penjelasan yang sama, Inggris juga punya banyak tukang dan insinyur terampil yang bisa mengubah gagasan menjadi produk, dan masyarakat yang makin terbuka terhadap perubahan walaupun teknologi baru selalu ditentang kelompok yang merasa dirugikan. Di sini modal manusia dan teknologi bertemu.',
      ),

      h2('Coba sendiri'),
      p(
        'Dengan teknologi lama, berapa tambahan gelas bila Kopi Pagi menambah mesin keempat, dan berapa bila Kopi Pagi tetap memakai tiga mesin tetapi beralih ke teknologi baru? Mana yang menambah lebih banyak?',
      ),
      code(
        'text',
        `
        menambah mesin keempat, teknologi lama: 420 - 380 = 40 gelas
        tetap tiga mesin, teknologi baru:      456 - 380 = 76 gelas
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Teknologi baru menambah 76 gelas, hampir dua kali tambahan mesin keempat. Ketika modal sudah banyak, memperbaiki cara kerja sering lebih berharga daripada menambah modal yang sama.',
      ),

      h2('Rangkuman'),
      ul(
        'Produksi bergantung pada tenaga kerja, modal fisik, modal manusia, dan teknologi.',
        'Modal tambahan per pekerja memberi hasil yang semakin berkurang.',
        'Menurut model Solow, dalam jangka panjang pertumbuhan pendapatan riil ditentukan oleh kemajuan teknologi.',
        'Gagasan tidak rival, sehingga satu penemuan bisa menaikkan produktivitas banyak pihak.',
        'Peraih Nobel 2025 menjelaskan pertumbuhan berkelanjutan lewat creative destruction dan aliran pengetahuan berguna.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Penjelasan Komite Nobel untuk Hadiah Ekonomi 2025 memberi contoh betapa nyata creative destruction itu. Di Amerika Serikat, lebih dari sepuluh persen perusahaan tutup setiap tahun, dan sama banyaknya yang baru berdiri. Di bawah pertumbuhan yang tampak stabil, perusahaan dan pekerjaan terus hilang dan diganti.',
      ),
      p(
        'Penjelasan yang sama juga menunjukkan bahwa pertumbuhan tidak datang dengan sendirinya. Model Aghion dan Howitt menunjukkan bahwa pasar yang terlalu terpusat maupun terlalu tidak terpusat sama-sama buruk bagi inovasi. Karena inovasi menciptakan pihak yang menang dan kalah, termasuk pekerja, penjelasan itu menekankan pentingnya melindungi pekerja, bukan melindungi pekerjaan tertentu, dan membantu mereka berpindah ke tempat kerja yang lebih produktif. Lampiran RPJPN 2025 sampai 2045 sejalan dengan gagasan ini ketika menyebut investasi yang besar dalam riset dan inovasi sebagai bagian transformasi ekonomi Indonesia.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Pertumbuhan sering dianggap cukup didorong dengan menambah modal.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Cukup tambah pabrik dan mesin, ekonomi pasti terus tumbuh"',
            'Mesin baru jelas menambah produksi',
            'Modal tambahan memberi hasil yang semakin berkurang. Di contoh Kopi Pagi, mesin kelima hanya menambah 20 gelas, sedangkan mesin pertama 180 gelas',
          ],
          [
            '"Perusahaan yang tutup selalu tanda ekonomi memburuk"',
            'Tutupnya perusahaan berarti hilangnya pekerjaan',
            'Menurut penjelasan Nobel 2025, di Amerika Serikat lebih dari sepuluh persen perusahaan tutup setiap tahun dan sama banyaknya yang baru berdiri. Itu bagian dari creative destruction',
          ],
          [
            '"Teknologi hanya berarti komputer dan mesin canggih"',
            'Kata teknologi biasanya dipakai untuk alat elektronik',
            'Dalam ekonomi, teknologi mencakup semua pengetahuan tentang cara berproduksi, termasuk cara mengatur kerja dan resep yang lebih baik',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan membaca sumber pertumbuhan biasanya terjadi karena mencampur jumlah dan tambahan.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membaca jumlah gelas sebagai tambahan dari mesin terakhir',
            'Angka di tabel produksi yang paling besar',
            'Mesin ketiga membuat jumlah produksi 380 gelas, tetapi tambahannya hanya 80 gelas',
          ],
          [
            'Menganggap sisa dalam growth accounting sebagai angka pasti tentang teknologi',
            'Namanya produktivitas faktor total',
            'Sisa itu mencakup semua yang tidak terukur di tenaga kerja dan modal, termasuk kesalahan pengukuran, sehingga harus dibaca hati-hati',
          ],
          [
            'Menganggap teknologi selalu menambah pekerjaan di semua tempat',
            'Pertumbuhan menambah produksi',
            'Creative destruction juga menghapus pekerjaan lama. Yang tumbuh adalah keseluruhannya, bukan setiap pekerjaan',
          ],
        ],
      ),

      references(
        {
          label: '20.3 Components of Economic Growth',
          href: 'https://openstax.org/books/principles-economics-3e/pages/20-3-components-of-economic-growth',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang modal fisik, modal manusia, dan teknologi',
        },
        {
          label: 'The Prize in Economics 1987, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1987/press-release/',
          source: 'NobelPrize.org',
          note: 'Model pertumbuhan Solow dan growth accounting',
        },
        {
          label: 'The Prize in Economic Sciences 2018, Popular science background',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2018/popular-information/',
          source: 'NobelPrize.org',
          note: 'Gagasan sebagai barang yang tidak rival menurut Paul Romer',
        },
        {
          label: 'Prize in Economic Sciences 2025, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2025/popular-information/',
          source: 'NobelPrize.org',
          note: 'Creative destruction menurut Aghion dan Howitt dan pengetahuan berguna menurut Mokyr',
        },
      ),
    ],
  ),

  written(
    'konvergensi',
    'Konvergensi',
    9,
    'Apakah negara miskin akan menyusul negara kaya, alasan teori untuk menduganya, kenapa jarak dalam rupiah bisa melebar walaupun rasionya menyempit, bukti bahwa banyak negara miskin tidak menyusul, peran institusi menurut peraih Nobel 2024, dan perjalanan Indonesia dan negara tetangganya dalam kelompok pendapatan Bank Dunia.',
    [
      p(
        'Sub-bab 2.3 menunjukkan bahwa modal tambahan memberi hasil yang semakin berkurang. Dari sana muncul dugaan yang menarik. Negara yang modalnya masih sedikit seharusnya bisa tumbuh lebih cepat daripada negara yang modalnya sudah banyak, karena setiap mesin baru di sana masih menambah banyak produksi. Negara miskin juga bisa meniru teknologi yang sudah ditemukan negara kaya tanpa menanggung biaya menemukannya.',
      ),
      p(
        'Kalau dugaan itu benar, negara miskin pada akhirnya akan menyusul negara kaya. Gagasan ini disebut konvergensi. Sub-bab ini membahas hitungannya, buktinya, dan kenapa kenyataannya lebih rumit.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Dua negara yang tumbuh 5 dan 2 persen adalah ilustrasi. Bukti tentang jarak negara kaya dan miskin berasal dari penjelasan Nobel Ekonomi 2024. Riwayat kelompok pendapatan berasal dari file klasifikasi historis Bank Dunia yang link-nya ada di halaman World Bank Country and Lending Groups.',
      ),

      terms(
        {
          term: 'konvergensi (convergence)',
          meaning:
            'Kecenderungan negara yang lebih miskin tumbuh lebih cepat daripada negara yang lebih kaya sehingga jarak pendapatan per kapita keduanya menyempit. Contohnya negara berpendapatan rendah yang tumbuh 5 persen sementara negara kaya tumbuh 2 persen.',
        },
        {
          term: 'keuntungan pendatang belakangan (advantages of backwardness)',
          meaning:
            'Peluang negara yang tertinggal untuk tumbuh cepat dengan meniru teknologi dan cara kerja yang sudah terbukti di negara lain. Contohnya membangun jaringan telepon seluler tanpa harus melewati tahap telepon kabel.',
        },
        {
          term: 'institusi (institutions)',
          meaning:
            'Aturan main dalam masyarakat, seperti perlindungan hak milik, penegakan hukum, dan cara kekuasaan politik dipilih dan dibatasi. Contohnya kepastian bahwa hasil usaha seseorang tidak akan dirampas.',
        },
        {
          term: 'institusi inklusif dan ekstraktif (inclusive and extractive institutions)',
          meaning:
            'Pembedaan dari peraih Nobel 2024. Institusi inklusif memberi kebebasan ekonomi dan kepastian hukum bagi masyarakat luas, sedangkan institusi ekstraktif dibuat untuk menguntungkan segelintir elite. Contohnya dua sisi kota Nogales di perbatasan Amerika Serikat dan Meksiko.',
        },
      ),

      h2('1. Kenapa negara miskin bisa tumbuh lebih cepat'),
      p(
        'Ada dua alasan teori. Pertama, hasil yang semakin berkurang. Di negara yang jalannya masih sedikit, jalan baru menghubungkan desa dengan pasar dan menambah banyak produksi, sedangkan di negara yang jalannya sudah rapat, jalan baru menambah jauh lebih sedikit. Kedua, meniru lebih murah daripada menemukan. Negara yang tertinggal bisa memakai mesin, obat, dan cara kerja yang sudah terbukti di negara lain.',
      ),

      h2('2. Rasio menyempit, jarak bisa melebar'),
      p(
        'Misalkan negara A berpendapatan per kapita 5.000 dolar dan tumbuh 5 persen per tahun, sedangkan negara B berpendapatan 50.000 dolar dan tumbuh 2 persen per tahun.',
      ),
      table(
        [
          'Tahun ke',
          'Negara A, tumbuh 5 persen',
          'Negara B, tumbuh 2 persen',
          'Jarak',
          'B dibagi A',
        ],
        [
          ['0', '5.000', '50.000', '45.000', '10,00 kali'],
          ['20', '13.266', '74.297', '61.031', '5,60 kali'],
          ['40', '35.200', '110.402', '75.202', '3,14 kali'],
        ],
        'Pendapatan per kapita dua negara dalam dolar. Angkanya ilustrasi.',
      ),
      p(
        'Rasionya menyempit dari 10 kali menjadi 3,14 kali, tetapi jarak dalam dolar justru melebar dari 45.000 menjadi 75.202 dolar. Dua persen dari angka yang besar bisa lebih besar daripada lima persen dari angka yang kecil. Dengan laju itu, negara A baru menyamai negara B setelah sekitar 79,4 tahun.',
      ),
      code(
        'text',
        `
        tahun menyusul = ln 10 ÷ ln (1,05 ÷ 1,02) ≈ 2,3026 ÷ 0,0290 ≈ 79,4 tahun
        `,
        { caption: 'Waktu yang dibutuhkan negara A untuk menyamai negara B. Angkanya ilustrasi.' },
      ),

      h2('3. Kenyataannya tidak semua menyusul'),
      p(
        'Kalau konvergensi berlaku otomatis, jarak antara negara kaya dan miskin seharusnya terus menyempit. Bukti menunjukkan banyak negara miskin tidak menyusul. Penjelasan Komite Nobel untuk Hadiah Ekonomi 2024 menyebut bahwa 20 persen negara terkaya kini sekitar 30 kali lebih kaya daripada 20 persen negara termiskin, dan walaupun negara termiskin menjadi lebih kaya, mereka tidak menyusul negara yang paling makmur.',
      ),
      p(
        'Jadi alasan teori di bagian 1 hanyalah peluang. Peluang itu baru menjadi pertumbuhan bila syarat lain terpenuhi, seperti tabungan dan investasi yang cukup, pendidikan, dan aturan main yang membuat orang mau berinvestasi.',
      ),

      h2('4. Peran institusi'),
      p(
        'Daron Acemoglu, Simon Johnson, dan James Robinson menerima Hadiah Nobel Ekonomi 2024 untuk penelitian tentang bagaimana institusi terbentuk dan memengaruhi kemakmuran. Contoh yang dipakai Komite Nobel adalah kota Nogales yang terbelah pagar perbatasan. Di sisi utara, di Arizona, Amerika Serikat, penduduknya relatif makmur, hak miliknya aman, dan pemilu bebas memungkinkan mereka mengganti politisi. Di sisi selatan, di Sonora, Meksiko, penduduknya umumnya jauh lebih miskin.',
      ),
      p(
        'Iklim, letak, dan asal-usul penduduk kedua sisi sama. Menurut para peraih Nobel itu, pembedanya adalah institusi. Institusi yang dibuat untuk memeras masyarakat buruk bagi pertumbuhan jangka panjang, sedangkan institusi yang menjamin kebebasan ekonomi dan supremasi hukum baik bagi pertumbuhan. Inilah salah satu alasan kenapa konvergensi tidak terjadi dengan sendirinya.',
      ),

      h2('5. Pembalikan nasib'),
      p(
        'Bukti paling mengejutkan dari para peraih Nobel 2024 disebut pembalikan nasib. Menurut penjelasan Komite Nobel, bagian dunia jajahan yang sekitar 500 tahun lalu relatif paling makmur kini justru relatif miskin. Bila kemakmuran diukur dengan tingkat urbanisasi, Meksiko di bawah Aztek lebih maju daripada wilayah yang kini menjadi Kanada dan Amerika Serikat pada masa yang sama. Contoh lain, sampai pertengahan abad ke-18 produksi industri di wilayah yang kini India lebih tinggi daripada di Amerika Serikat.',
      ),
      p(
        'Penjelasannya kembali ke institusi. Di tempat yang padat dan kaya, penjajah membangun atau mempertahankan institusi yang memeras penduduk setempat. Di tempat yang jarang penduduknya, mereka membangun institusi yang lebih inklusif bagi pendatang. Pembalikan itu terutama terjadi seiring Revolusi Industri, karena teknologi baru hanya bisa berkembang di tempat yang institusinya menguntungkan masyarakat luas. Jadi konvergensi tidak menuju satu tingkat yang sama untuk semua negara. Setiap negara cenderung menuju tingkat yang ditentukan oleh tabungan, pendidikan, dan institusinya sendiri.',
      ),

      h2('Coba sendiri'),
      p(
        'Dengan aturan 70, berapa lama pendapatan per kapita negara A di tabel berlipat dua, dan berapa lama untuk negara B? Setelah dua kali berlipat dua, kira-kira berapa pendapatan masing-masing?',
      ),
      code(
        'text',
        `
        negara A: 70 ÷ 5 = 14 tahun, dua kali berlipat dua dalam 28 tahun, 5.000 menjadi 20.000 dolar
        negara B: 70 ÷ 2 = 35 tahun, dua kali berlipat dua dalam 70 tahun, 50.000 menjadi 200.000 dolar
        `,
        { caption: 'Jawaban Coba sendiri, dengan taksiran aturan 70. Angkanya ilustrasi.' },
      ),
      p(
        'Negara A berlipat dua jauh lebih cepat, tetapi karena mulai dari angka yang jauh lebih kecil, butuh puluhan tahun sebelum jaraknya benar-benar menutup. Konvergensi, bila terjadi, adalah proyek beberapa generasi.',
      ),

      h2('Rangkuman'),
      ul(
        'Konvergensi adalah dugaan bahwa negara miskin tumbuh lebih cepat dan menyusul negara kaya.',
        'Dasarnya hasil yang semakin berkurang dari modal dan kemudahan meniru teknologi.',
        'Rasio pendapatan bisa menyempit sementara jaraknya dalam dolar melebar.',
        'Menurut penjelasan Nobel 2024, banyak negara termiskin tidak menyusul negara paling makmur.',
        'Institusi yang inklusif menjadi salah satu syarat agar peluang konvergensi berubah menjadi pertumbuhan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'File klasifikasi historis Bank Dunia mencatat kelompok pendapatan setiap negara sejak tahun data 1987. Riwayatnya memperlihatkan konvergensi yang nyata tetapi tidak mulus.',
      ),
      table(
        ['Negara', 'Riwayat kelompok menurut tahun data GNI'],
        [
          ['Malaysia', 'Menengah bawah sejak 1987, menengah atas sejak 1992'],
          ['Thailand', 'Menengah bawah sejak 1987, menengah atas sejak 2010'],
          [
            'Tiongkok',
            'Rendah sejak 1987, menengah bawah sejak 1997 kecuali 1998, menengah atas sejak 2010',
          ],
          ['Vietnam', 'Rendah sejak 1987, menengah bawah sejak 2009, menengah atas sejak 2025'],
          ['Filipina', 'Menengah bawah sejak 1987, menengah atas sejak 2025'],
        ],
        'Kelompok pendapatan Bank Dunia lima negara Asia, dari file klasifikasi historis Bank Dunia.',
      ),
      p(
        'Tiongkok dan Vietnam naik dari kelompok pendapatan rendah sampai menengah atas, sebuah contoh konvergensi yang cepat. Tiongkok sempat turun kembali ke kelompok rendah pada tahun data 1998, setahun setelah naik, lalu naik lagi pada 1999. Malaysia sebaliknya menunjukkan sisi lain. Sejak tahun data 1992 ia berada di kelompok menengah atas, dan sampai tahun data 2025 belum naik ke kelompok pendapatan tinggi. Sub-bab 2.5 membahas riwayat Indonesia dan apa yang disebut jebakan negara berpendapatan menengah.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Konvergensi sering dibayangkan sebagai sesuatu yang pasti terjadi.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Negara miskin pasti tumbuh lebih cepat dan akhirnya menyusul"',
            'Teorinya menunjukkan modal di negara miskin lebih produktif',
            'Menurut penjelasan Nobel 2024, negara termiskin menjadi lebih kaya tetapi tidak menyusul negara paling makmur. Konvergensi butuh syarat, seperti institusi yang inklusif',
          ],
          [
            '"Kalau tumbuh lebih cepat, jaraknya pasti mengecil"',
            'Yang lebih cepat tentu mendekat',
            'Rasio pendapatan mengecil, tetapi jarak dalam dolar bisa melebar. Di contoh, jarak naik dari 45.000 menjadi 75.202 dolar dalam 40 tahun',
          ],
          [
            '"Negara miskin miskin karena iklim dan letaknya"',
            'Negara dekat khatulistiwa memang cenderung lebih miskin',
            'Nogales menunjukkan dua sisi dengan iklim dan letak yang sama tetapi kemakmuran yang sangat berbeda karena institusinya berbeda',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menghitung konvergensi biasanya terjadi karena membandingkan selisih laju secara langsung.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menaksir waktu menyusul dengan 70 dibagi selisih laju',
            'Aturan 70 dipakai untuk pertumbuhan',
            'Aturan 70 menaksir waktu berlipat dua, bukan waktu menyusul. Untuk menyamai pendapatan sepuluh kali lipat dibutuhkan sekitar 79,4 tahun, bukan 70 dibagi 3',
          ],
          [
            'Membandingkan jarak dalam dolar dari dua tahun yang jauh tanpa melihat rasionya',
            'Jarak dalam dolar paling mudah dipahami',
            'Jarak yang melebar dalam dolar bisa terjadi bersamaan dengan rasio yang menyempit. Lihat keduanya',
          ],
          [
            'Membaca kelompok pendapatan Bank Dunia sebagai peringkat kemakmuran yang halus',
            'Kelompoknya bertingkat',
            'Satu kelompok mencakup rentang yang lebar, misalnya menengah atas dari 4.636 sampai 14.375 dolar, sehingga negara dalam satu kelompok bisa sangat berbeda',
          ],
        ],
      ),

      references(
        {
          label: '20.4 Economic Convergence',
          href: 'https://openstax.org/books/principles-economics-3e/pages/20-4-economic-convergence',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang konvergensi',
        },
        {
          label: 'The Prize in Economic Sciences 2024, Popular science background',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2024/popular-information/',
          source: 'NobelPrize.org',
          note: 'Jarak negara kaya dan miskin, kota Nogales, dan institusi inklusif dan ekstraktif',
        },
        {
          label: 'World Bank Country and Lending Groups',
          href: 'https://datahelpdesk.worldbank.org/knowledgebase/articles/906519-world-bank-country-and-lending-groups',
          source: 'World Bank',
          note: 'Batas kelompok pendapatan dan file klasifikasi historis yang link-nya ada di halaman ini',
        },
      ),
    ],
  ),

  written(
    'pertumbuhan-indonesia-jangka-panjang',
    'Pertumbuhan Indonesia Jangka Panjang',
    10,
    'Pertumbuhan ekonomi Indonesia dari tahun ke tahun, perjalanan Indonesia dalam kelompok pendapatan Bank Dunia sejak 1987, jebakan negara berpendapatan menengah, dan sasaran pendapatan per kapita dalam Rencana Pembangunan Jangka Panjang Nasional 2025 sampai 2045.',
    [
      p(
        'Sub-bab-sub-bab sebelumnya membangun alatnya, yaitu pertumbuhan majemuk, produktivitas, sumber pertumbuhan, dan konvergensi. Sub-bab ini memakai semua alat itu untuk membaca satu perjalanan yang paling dekat dengan pembaca, yaitu perjalanan ekonomi Indonesia.',
      ),
      p(
        'Perjalanannya tidak lurus. Indonesia pernah naik kelas, turun lagi karena krisis, naik kembali, lalu turun sebentar karena pandemi. Kini pemerintah menetapkan sasaran yang sangat ambisius untuk tahun 2045. Membaca angka-angkanya dengan teliti membantu memahami seberapa besar tantangan itu.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Pertumbuhan tahunan berasal dari daftar rilis pertumbuhan ekonomi BPS. Kelompok pendapatan berasal dari file klasifikasi historis Bank Dunia. Sasaran 2045 dan angka sejarah pertumbuhan berasal dari Undang-Undang Nomor 59 Tahun 2024 dan lampirannya. Sub-bab ini menjelaskan isi sasaran itu, bukan menilai apakah sasaran itu tepat.',
      ),

      terms(
        {
          term: 'jebakan negara berpendapatan menengah (middle income trap)',
          meaning:
            'Keadaan ketika sebuah negara sudah keluar dari kelompok berpendapatan rendah, tetapi tertahan lama di kelompok menengah dan tidak naik ke kelompok berpendapatan tinggi. Lampiran RPJPN menyingkatnya MIT. Contohnya pernyataan dalam lampiran itu bahwa Indonesia telah terjebak sebagai negara berpendapatan menengah selama 30 tahun.',
        },
        {
          term: 'Rencana Pembangunan Jangka Panjang Nasional (RPJPN)',
          meaning:
            'Rencana pembangunan untuk periode 20 tahun yang ditetapkan dengan undang-undang. Contohnya RPJPN 2025 sampai 2045 dalam Undang-Undang Nomor 59 Tahun 2024.',
        },
        {
          term: 'sasaran visi (vision targets)',
          meaning:
            'Ukuran keberhasilan Visi Indonesia Emas 2045 yang disebut dalam Pasal 5 Undang-Undang Nomor 59 Tahun 2024. Contohnya pendapatan per kapita setara negara maju.',
        },
      ),

      h2('1. Pertumbuhan dari tahun ke tahun'),
      p(
        'Menurut rilis BPS, pertumbuhan ekonomi Indonesia enam tahun terakhir adalah sebagai berikut.',
      ),
      table(
        ['Tahun', 'Pertumbuhan PDB riil'],
        [
          ['2020', 'minus 2,07 persen'],
          ['2021', '3,69 persen'],
          ['2022', '5,31 persen'],
          ['2023', '5,05 persen'],
          ['2024', '5,03 persen'],
          ['2025', '5,11 persen'],
        ],
        'Pertumbuhan ekonomi Indonesia, dari daftar rilis pertumbuhan ekonomi BPS.',
      ),
      p(
        'Setelah terkontraksi pada tahun pandemi, ekonomi pulih pada 2021 lalu kembali ke laju sekitar 5 persen. Laju itu juga mirip dengan rata-rata sebelum pandemi. Lampiran Undang-Undang Nomor 59 Tahun 2024 mencatat rata-rata 5,7 persen selama 2005 sampai 2010, 4,7 persen selama 2010 sampai 2015, dan 5,0 persen selama 2015 sampai 2019.',
      ),
      code(
        'text',
        `
        PDB riil 2025 dibanding 2019 = 0,9793 × 1,0369 × 1,0531 × 1,0505 × 1,0503 × 1,0511 ≈ 1,2402
        `,
        {
          caption:
            'Kenaikan PDB riil selama enam tahun, dihitung majemuk dari pertumbuhan tahunan BPS.',
        },
      ),
      p(
        'Selama enam tahun itu PDB riil naik sekitar 24,02 persen. Kalau laju 5 persen berlangsung tanpa jeda pandemi, kenaikannya dalam enam tahun akan sekitar 34 persen. Satu tahun kontraksi meninggalkan jejak yang tidak hilang, karena tahun-tahun berikutnya tumbuh dari dasar yang lebih rendah.',
      ),

      h2('2. Naik dan turun kelas'),
      p(
        'File klasifikasi historis Bank Dunia mencatat kelompok pendapatan Indonesia sejak tahun data 1987.',
      ),
      image(
        '/images/ekonomi/kelompok-pendapatan.png',
        'Diagram garis bertangga kelompok pendapatan Bank Dunia menurut tahun data GNI, 1987 sampai 2025, untuk tiga negara. Garis biru Indonesia mulai di pendapatan rendah, naik ke menengah bawah pada 1993, turun ke rendah pada 1998, naik lagi ke menengah bawah pada 2003, naik ke menengah atas pada 2019, turun ke menengah bawah pada 2020, dan naik ke menengah atas pada 2022. Garis oranye Malaysia di menengah bawah lalu menengah atas sejak 1992. Garis hijau Vietnam di pendapatan rendah, menengah bawah sejak 2009, dan menengah atas pada 2025.',
        640,
        440,
        'Indonesia dua kali turun kelas, pada krisis 1998 dan pandemi 2020. Diagram digambar dengan matplotlib dari file klasifikasi historis Bank Dunia.',
      ),
      table(
        ['Tahun data GNI', 'Kelompok Indonesia', 'Peristiwa yang menyertai'],
        [
          ['1987', 'Pendapatan rendah', 'Awal catatan file ini'],
          ['1993', 'Menengah bawah', 'Naik kelas'],
          ['1998', 'Pendapatan rendah', 'Krisis 1997 dan 1998'],
          ['2003', 'Menengah bawah', 'Naik kelas kembali'],
          ['2019', 'Menengah atas', 'Naik kelas'],
          ['2020', 'Menengah bawah', 'Pandemi, PDB terkontraksi 2,07 persen'],
          ['2022', 'Menengah atas', 'Naik kelas kembali dan bertahan sampai 2025'],
        ],
        'Perubahan kelompok pendapatan Indonesia, dari file klasifikasi historis Bank Dunia.',
      ),
      p(
        'Dua penurunan kelas itu terjadi pada dua krisis terbesar dalam sejarah ekonomi modern Indonesia. Krisis menurunkan GNI per kapita dalam dolar lewat dua jalan, yaitu PDB riil yang turun dan, bila rupiah ikut melemah, nilai dolarnya yang turun lebih dalam lagi. Bab 10 membahas krisis 1998 dan 2020 lebih lengkap.',
      ),

      h2('3. Jebakan negara berpendapatan menengah'),
      p(
        'Lampiran Undang-Undang Nomor 59 Tahun 2024 menyatakan bahwa Indonesia telah terjebak sebagai negara berpendapatan menengah selama 30 tahun, dan harus meningkatkan produktivitas untuk keluar dari jebakan itu. Melalui peningkatan produktivitas, lampiran itu berharap ekonomi dapat tumbuh rata-rata 6,0 sampai 7,0 persen per tahun agar Indonesia keluar dari jebakan sebelum tahun 2045.',
      ),
      p(
        'Gagasan di baliknya sama dengan sub-bab 2.3. Pada tahap awal, negara bisa tumbuh cepat dengan menambah modal dan memindahkan pekerja dari pertanian ke industri. Tetapi cara itu makin kehilangan tenaga, sehingga pertumbuhan selanjutnya harus datang dari produktivitas, inovasi, dan institusi yang lebih baik. Riwayat Malaysia, yang berada di kelompok menengah atas sejak tahun data 1992 tetapi belum naik ke kelompok tinggi sampai tahun data 2025, menunjukkan betapa lamanya langkah terakhir ini bisa berlangsung.',
      ),

      h2('4. Sasaran 2045'),
      p(
        'Pasal 5 Undang-Undang Nomor 59 Tahun 2024 menyebut lima sasaran visi Indonesia Emas 2045, yaitu pendapatan per kapita setara negara maju, kemiskinan menurun dan ketimpangan berkurang, kepemimpinan dan pengaruh di dunia internasional meningkat, daya saing sumber daya manusia meningkat, dan intensitas emisi gas rumah kaca menurun menuju emisi nol bersih.',
      ),
      p(
        'Lampirannya merinci sasaran pertama. Pendapatan per kapita Indonesia diperkirakan setara negara maju, sekitar 23.000 sampai 30.300 dolar, didorong oleh kenaikan kontribusi industri manufaktur menjadi 28,0 persen PDB. Sebagai pembanding, lampiran yang sama mencatat GNI per kapita Indonesia naik 6,5 kali lipat dari 710 dolar pada tahun 2001 menjadi 4.580 dolar pada tahun 2022, dan rilis BPS mencatat bagian industri pengolahan dalam PDB tahun 2025 sebesar 19,07 persen.',
      ),

      h2('5. Jalan yang disebut RPJPN'),
      p(
        'Lampiran Undang-Undang Nomor 59 Tahun 2024 juga menyebut jalan untuk mencapai sasaran itu. Transformasi ekonomi dilakukan lewat pengembangan sektor ekonomi, terutama industri manufaktur dan pertanian, penerapan transformasi hijau dan biru, penerapan teknologi informasi, investasi yang besar dalam riset dan inovasi, serta pembangunan infrastruktur. Lampiran itu juga mengakui bahwa transformasi ekonomi tidak bisa terjadi dengan cepat dan mudah.',
      ),
      p(
        'Selain kontribusi industri manufaktur 28,0 persen PDB, lampiran itu menyebut kontribusi PDB kemaritiman 15,0 persen, Indonesia yang masuk lima ekonomi terbesar di dunia, dan penduduk berpendapatan menengah sekitar 80 persen. Setiap unsur jalan itu sudah dibahas di bab ini. Industri dan pertanian berkaitan dengan produktivitas dan transformasi struktural di sub-bab 2.2, riset dan inovasi dengan sumber pertumbuhan di sub-bab 2.3, dan kepastian hukum dengan institusi di sub-bab 2.4.',
      ),

      h2('Coba sendiri'),
      p(
        'Dari tahun 2025 sampai 2045 ada 20 tahun. Berapa kali lipat PDB riil bila tumbuh tetap 5 persen, 6 persen, dan 7 persen per tahun?',
      ),
      code(
        'text',
        `
        5 persen: 1,05 pangkat 20 ≈ 2,65 kali
        6 persen: 1,06 pangkat 20 ≈ 3,21 kali
        7 persen: 1,07 pangkat 20 ≈ 3,87 kali
        `,
        { caption: 'Jawaban Coba sendiri.' },
      ),
      p(
        'Beda antara 5 dan 7 persen selama 20 tahun adalah beda antara PDB riil yang naik 2,65 kali dan yang naik 3,87 kali. Itulah kenapa satu atau dua poin persen pertumbuhan diperdebatkan begitu serius. Perlu diingat, sasaran 2045 dinyatakan dalam dolar, sehingga hasilnya juga bergantung pada inflasi, pertumbuhan penduduk, dan kurs, bukan hanya pada pertumbuhan PDB riil.',
      ),

      h2('Rangkuman'),
      ul(
        'Ekonomi Indonesia tumbuh sekitar 5 persen per tahun, kecuali tahun pandemi 2020 yang terkontraksi 2,07 persen.',
        'Satu tahun kontraksi meninggalkan jejak, karena tahun berikutnya tumbuh dari dasar yang lebih rendah.',
        'Indonesia naik dari kelompok pendapatan rendah ke menengah atas, dengan dua kali turun kelas pada krisis 1998 dan pandemi 2020.',
        'Lampiran RPJPN menyebut Indonesia terjebak di kelompok berpendapatan menengah dan perlu tumbuh 6,0 sampai 7,0 persen lewat produktivitas.',
        'Sasaran 2045 adalah pendapatan per kapita sekitar 23.000 sampai 30.300 dolar, setara negara maju.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Lampiran Undang-Undang Nomor 59 Tahun 2024 mencatat bahwa pada tahun 2022 Indonesia menjadi negara berpendapatan menengah atas dengan PDB per kapita mencapai Rp71,0 juta atau 4.783,9 dolar. Pada tahun 2025, menurut BPS, PDB per kapita sudah mencapai Rp83,7 juta atau 5.083,4 dolar. Dalam dolar, kenaikan tiga tahun itu sekitar 6,26 persen.',
      ),
      p(
        'Angka itu memperlihatkan kenapa sasaran 2045 menuntut perubahan besar. Dari 5.083,4 dolar ke 23.000 dolar dibutuhkan kenaikan sekitar 4,52 kali dalam 20 tahun. Dengan hitungan majemuk, itu berarti pendapatan per kapita dalam dolar harus naik rata-rata sekitar 7,8 persen setiap tahun, gabungan dari pertumbuhan riil, inflasi, dan kurs.',
      ),
      code(
        'text',
        `
        23.000 ÷ 5.083,4 ≈ 4,52 kali
        4,52 pangkat (1 ÷ 20) ≈ 1,078, yaitu sekitar 7,8 persen per tahun
        `,
        {
          caption:
            'Kenaikan tahunan yang dibutuhkan dari PDB per kapita 2025 ke batas bawah sasaran 2045. Perbandingan ini kasar, karena sasaran RPJPN memakai pendapatan per kapita dan BPS memakai PDB per kapita.',
        },
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Sasaran jangka panjang sering dibaca tanpa hitungan majemuk.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Sekali naik ke menengah atas, Indonesia akan terus naik"',
            'Kenaikan kelas terdengar permanen',
            'Indonesia pernah turun kelas dua kali, pada tahun data 1998 dan 2020, karena krisis menurunkan pendapatan per kapita dalam dolar',
          ],
          [
            '"Pandemi hanya berpengaruh pada tahun 2020"',
            'Ekonomi sudah tumbuh lagi sejak 2021',
            'Tahun-tahun berikutnya tumbuh dari dasar yang lebih rendah. PDB riil 2025 hanya sekitar 24,02 persen di atas 2019, padahal laju 5 persen tanpa jeda memberi sekitar 34 persen',
          ],
          [
            '"Pertumbuhan 7 persen tidak jauh beda dengan 5 persen"',
            'Selisihnya hanya dua poin',
            'Dalam 20 tahun, 7 persen membuat PDB riil naik 3,87 kali, sedangkan 5 persen hanya 2,65 kali',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan membaca sasaran jangka panjang biasanya soal satuan dan cara menghitung rata-rata.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Merata-ratakan pertumbuhan tahunan secara sederhana',
            'Rata-rata biasa yang paling mudah',
            'Rata-rata sederhana 2020 sampai 2025 adalah 3,69 persen, tetapi kenaikan sebenarnya harus dihitung majemuk, sekitar 24,02 persen dalam enam tahun',
          ],
          [
            'Membandingkan sasaran dalam dolar langsung dengan pertumbuhan PDB riil',
            'Keduanya bicara soal naiknya pendapatan',
            'Sasaran dalam dolar juga dipengaruhi inflasi dan kurs. Pertumbuhan riil hanyalah salah satu bagiannya',
          ],
          [
            'Menganggap kelompok Bank Dunia mengikuti PDB per kapita BPS',
            'Keduanya dalam dolar per orang',
            'Bank Dunia memakai GNI per kapita metode Atlas, sehingga tahun naik kelas tidak selalu sama dengan tahun PDB per kapita BPS melewati batasnya',
          ],
        ],
      ),

      references(
        {
          label:
            'UU No. 59 Tahun 2024 tentang Rencana Pembangunan Jangka Panjang Nasional Tahun 2025-2045',
          href: 'https://peraturan.bpk.go.id/Details/299728/uu-no-59-tahun-2024',
          source: 'JDIH BPK',
          note: 'Pasal 5 tentang sasaran visi dan lampiran tentang sejarah pertumbuhan, jebakan negara berpendapatan menengah, dan sasaran 2045',
        },
        {
          label: 'World Bank Country and Lending Groups',
          href: 'https://datahelpdesk.worldbank.org/knowledgebase/articles/906519-world-bank-country-and-lending-groups',
          source: 'World Bank',
          note: 'File klasifikasi historis yang link-nya ada di halaman ini',
        },
        {
          label: 'Ekonomi Indonesia Tahun 2022 Tumbuh 5,31 Persen',
          href: 'https://www.bps.go.id/id/pressrelease/2023/02/06/63086/ekonomi-indonesia-tahun-2022-tumbuh-5-31-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'Pertumbuhan ekonomi Indonesia tahun 2022',
        },
        {
          label: 'Ekonomi Indonesia Tahun 2025 Tumbuh 5,11 Persen',
          href: 'https://www.bps.go.id/id/pressrelease/2026/02/05/169697/ekonomi-indonesia-tahun-2025-tumbuh-5-11-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'Pertumbuhan dan PDB per kapita tahun 2025',
        },
      ),
    ],
  ),
];
