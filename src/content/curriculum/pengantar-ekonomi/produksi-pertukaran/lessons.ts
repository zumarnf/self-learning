import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Pengantar Ekonomi — Chapter 2, six lessons.
 *
 * From one person's choice to a whole society's: the production possibilities frontier,
 * specialization, absolute and comparative advantage, the gains from trade, the world's economic
 * systems, and Indonesia's own economic constitution in Pasal 33 UUD 1945.
 *
 * Definitions follow OpenStax Principles of Economics 3e, sections 1.1, 1.4, 2.2, 33.1, 33.2, and
 * 33.4, saved with their fetch date under plans/jalur-ekonomi/sumber/. The three diagrams are drawn
 * by plans/jalur-ekonomi/alat/grafik.py from the values the lessons state (ADR-0012), and every
 * computed number is recomputed by plans/jalur-ekonomi/hitung/bab2.py. Indonesian sources are BPS
 * releases, the UUD 1945 texts and the 2004 Constitutional Court ruling, all as served by their
 * publishers.
 */
export const lessons: LessonDraft[] = [
  written(
    'kurva-kemungkinan-produksi',
    'Kurva Kemungkinan Produksi',
    13,
    'Garis anggaran untuk seluruh masyarakat. Cara membaca kurva kemungkinan produksi, kenapa kurvanya melengkung, titik yang efisien dan yang boros, dan apa yang membuat kurva bergeser.',
    [
      p(
        'Sabtu pagi, rombongan tiga puluh pesepeda berhenti di Kopi Pagi cabang Bogor. Sebagian ingin minum, sebagian ingin roti bakar, banyak yang ingin keduanya. Di balik meja ada lima karyawan. Bu Rina harus memutuskan dengan cepat, berapa orang yang meracik minuman dan berapa orang yang memanggang roti.',
      ),
      p(
        'Kalau semua orang meracik minuman, kedai bisa membuat banyak gelas tetapi tidak ada roti. Kalau semua orang memanggang roti, yang terjadi sebaliknya. Di antara dua ujung itu ada banyak pilihan pembagian. Pertanyaan Bu Rina pagi itu adalah pertanyaan yang sama dengan yang dihadapi sebuah negara saat membagi tenaga kerja, tanah, dan mesinnya. Ekonom menggambar jawabannya dengan satu kurva.',
      ),

      terms(
        {
          term: 'kurva kemungkinan produksi (production possibilities frontier)',
          meaning:
            'Gambar semua kombinasi terbanyak dua barang yang bisa dihasilkan dengan sumber daya dan teknologi yang ada. Singkatan Inggrisnya PPF, dibaca "pi pi ef", dan buku berbahasa Indonesia sering menyebutnya kurva kemungkinan produksi atau batas kemungkinan produksi. Contohnya kurva Kopi Pagi di sub-bab ini, yang menunjukkan berapa gelas minuman dan berapa porsi roti bakar yang bisa dibuat lima karyawan dalam satu jam.',
        },
        {
          term: 'hukum biaya peluang yang meningkat',
          meaning:
            'Pola bahwa semakin banyak sebuah barang diproduksi, semakin besar biaya peluang untuk menambah satu unit lagi. Nama Inggrisnya law of increasing opportunity cost. Penyebabnya, sumber daya tidak sama cocoknya untuk semua pekerjaan. Contohnya karyawan terakhir yang dipindah ke roti adalah barista terbaik, sehingga setiap roti tambahan dibayar dengan banyak gelas minuman.',
        },
        {
          term: 'efisiensi produktif',
          meaning:
            'Keadaan ketika tidak mungkin menambah satu barang tanpa mengurangi barang lain, menurut OpenStax. Semua titik di atas kurva kemungkinan produksi efisien secara produktif. Contohnya titik C Kopi Pagi, yaitu 36 roti dan 85 gelas, sedangkan titik R dengan 36 roti dan 65 gelas tidak efisien karena 20 gelas bisa ditambah tanpa mengurangi roti.',
        },
        {
          term: 'efisiensi alokatif',
          meaning:
            'Keadaan ketika kombinasi barang yang dihasilkan adalah kombinasi yang paling diinginkan masyarakat, menurut OpenStax. Dari banyak titik yang efisien secara produktif, hanya satu yang efisien secara alokatif. Contohnya kalau rombongan pesepeda kebanyakan ingin minum, titik B lebih tepat daripada titik E, walaupun keduanya berada di atas kurva.',
        },
        {
          term: 'kontraksi',
          meaning:
            'Istilah resmi BPS untuk pertumbuhan ekonomi yang negatif, yaitu produksi barang dan jasa yang lebih kecil daripada periode pembandingnya. Contohnya BPS mencatat ekonomi Indonesia tahun 2020 mengalami kontraksi pertumbuhan sebesar 2,07 persen dibanding tahun 2019. Kata ini dipakai di studi kasus sub-bab ini.',
        },
      ),

      h2('1. Garis anggaran untuk seluruh masyarakat'),
      p(
        'Di sub-bab 1.2 kamu menggambar garis anggaran Dimas, yaitu semua kombinasi kopi dan tiket bus yang bisa ia beli dengan Rp90.000. OpenStax menjelaskan bahwa kurva kemungkinan produksi memainkan peran yang sama untuk sebuah masyarakat. Masyarakat bisa memilih kombinasi mana pun di atas atau di dalam kurva, tetapi tidak punya cukup sumber daya untuk menghasilkan kombinasi di luarnya.',
      ),
      p(
        'Bedanya ada pada apa yang membatasi. Garis anggaran dibatasi uang dan harga. Kurva kemungkinan produksi dibatasi sumber daya produksi, yaitu tenaga kerja, tanah, modal, dan bahan baku yang dibahas di sub-bab 1.1, ditambah teknologi yang dipakai untuk mengolahnya. Contoh OpenStax memakai kesehatan dan pendidikan. Sebuah negara bisa mengarahkan semua sumber dayanya ke rumah sakit, semuanya ke sekolah, atau membaginya di antara keduanya.',
      ),

      h2('2. Menggambar kurva Kopi Pagi'),
      p(
        'Kembali ke Sabtu pagi. Lima karyawan bisa dibagi antara meracik minuman dan memanggang roti bakar. Bu Rina tahu kemampuan masing-masing. Ia memindahkan mereka satu per satu, dimulai dari orang yang paling cocok memanggang dan paling lambat meracik, lalu mencatat hasilnya dalam satu jam.',
      ),
      table(
        ['Titik', 'Karyawan di roti', 'Roti bakar per jam', 'Minuman per jam'],
        [
          ['A', '0', '0 porsi', '100 gelas'],
          ['B', '1', '20 porsi', '95 gelas'],
          ['C', '2', '36 porsi', '85 gelas'],
          ['D', '3', '48 porsi', '65 gelas'],
          ['E', '4', '56 porsi', '35 gelas'],
          ['F', '5', '60 porsi', '0 gelas'],
        ],
        'Kemungkinan produksi Kopi Pagi dengan lima karyawan. Angkanya ilustrasi.',
      ),
      image(
        '/images/ekonomi/kpp-kopi-pagi.png',
        'Kurva biru menurun dari titik A di 100 gelas tanpa roti, lewat B, C, D, dan E, sampai F di 60 porsi roti tanpa minuman. Kurva landai di kiri dan makin curam di kanan. Titik R di dalam kurva ditandai bisa dibuat tetapi boros, titik Z di luar kurva ditandai tidak bisa dibuat.',
        640,
        440,
        'Diagram digambar dengan matplotlib dari angka di tabel atas.',
      ),
      p(
        'Setiap titik di kurva adalah satu cara membagi lima orang. Titik A berarti semuanya meracik minuman, titik F berarti semuanya memanggang roti. Kurva ini menjawab pertanyaan Bu Rina dengan jujur. Ia bisa memilih titik mana pun di kurva, tetapi setiap porsi roti tambahan harus dibayar dengan gelas minuman yang tidak jadi dibuat.',
      ),

      h2('3. Kenapa kurvanya melengkung'),
      p(
        'Garis anggaran Dimas lurus, sedangkan kurva Kopi Pagi melengkung. Untuk melihat kenapa, hitung berapa gelas yang dilepas untuk setiap porsi roti tambahan di setiap langkah.',
      ),
      table(
        ['Langkah', 'Gelas dilepas', 'Roti didapat', 'Biaya peluang satu roti'],
        [
          ['A ke B', '5', '20', '0,25 gelas'],
          ['B ke C', '10', '16', '0,63 gelas'],
          ['C ke D', '20', '12', '1,67 gelas'],
          ['D ke E', '30', '8', '3,75 gelas'],
          ['E ke F', '35', '4', '8,75 gelas'],
        ],
        'Dihitung dari tabel kemungkinan produksi. Biaya peluang adalah gelas dilepas dibagi roti didapat, dibulatkan dua angka di belakang koma.',
      ),
      p(
        'Karyawan pertama yang dipindah adalah orang yang paling pandai memanggang dan paling lambat meracik. Dengan memindahkannya, kedai hanya kehilangan 5 gelas tetapi mendapat 20 roti, jadi satu roti hanya berharga seperempat gelas. Karyawan terakhir yang dipindah adalah barista terbaik, yang meracik 35 gelas sejam tetapi hanya bisa memanggang 4 roti. Memindahkannya membuat setiap roti berharga 8,75 gelas.',
      ),
      p(
        'OpenStax menyebut pola ini hukum biaya peluang yang meningkat. Semakin banyak sebuah barang diproduksi, semakin besar biaya peluang untuk menambah satu unit lagi, karena sumber daya tidak sama cocoknya untuk semua pekerjaan. Contoh OpenStax berasal dari negara yang menggeser semua sumber daya ke pendidikan. Dokter dan perawat terakhir yang diubah menjadi guru menambah sangat sedikit bagi sekolah, tetapi kehilangannya sangat besar bagi kesehatan. Karena itulah kurva kemungkinan produksi biasanya melengkung keluar, landai di satu ujung dan curam di ujung lain.',
      ),

      h2('4. Titik yang efisien dan titik yang boros'),
      p(
        'Lihat titik R di diagram, yaitu 36 roti dan 65 gelas. Titik ini bisa dibuat, misalnya kalau satu barista sibuk membetulkan mesin yang macet. Tetapi di titik C, dengan 36 roti yang sama, kedai bisa membuat 85 gelas. Di titik R ada 20 gelas yang hilang tanpa ada yang didapat sebagai gantinya. OpenStax menyebut titik seperti ini tidak efisien secara produktif. Semua titik di atas kurva efisien secara produktif, karena di sana satu barang hanya bisa ditambah dengan mengurangi barang lain.',
      ),
      p(
        'Titik Z, yaitu 48 roti dan 85 gelas, berada di luar kurva. Dengan 48 roti, paling banyak hanya 65 gelas yang bisa dibuat. Titik Z adalah keinginan, bukan kemungkinan. Lima karyawan dengan peralatan yang ada tidak akan pernah sampai ke sana, sekeras apa pun mereka bekerja.',
      ),
      p(
        'Lalu titik mana di kurva yang terbaik? OpenStax menegaskan bahwa ilmu ekonomi tidak menentukan pilihan itu untuk masyarakat. Yang bisa ditunjukkan ekonomi adalah bahwa titik di dalam kurva jelas lebih buruk daripada titik di atasnya. Memilih di antara titik-titik di kurva bergantung pada apa yang paling diinginkan. Kalau rombongan pesepeda pagi itu kebanyakan haus, titik B lebih tepat. Titik yang paling sesuai keinginan itu disebut efisien secara alokatif.',
      ),

      h2('5. Saat kurva bergeser'),
      p(
        'Kurva kemungkinan produksi menggambarkan batas pada satu waktu dengan sumber daya dan teknologi tertentu. OpenStax menyebut dua cara sebuah perekonomian bisa menambah semua barang sekaligus. Pertama, berpindah dari titik di dalam kurva ke titik di atas kurva, seperti dari R ke C. Kedua, menggeser kurvanya keluar, karena sumber daya bertambah dari tahun ke tahun atau karena teknologi memungkinkan hasil yang lebih banyak dari sumber daya yang sama.',
      ),
      p(
        'Kalau Bu Rina membeli mesin espresso kedua, setiap karyawan yang meracik bisa membuat lebih banyak gelas. Seluruh kurva naik di sisi minuman, sehingga titik yang tadinya mustahil seperti Z bisa menjadi mungkin. Tetapi OpenStax juga mengingatkan bahwa perbaikan efisiensi butuh waktu untuk ditemukan, dan pertumbuhan ekonomi terjadi perlahan. Hari ini, pilihannya tetap harus diambil di kurva yang ada.',
      ),

      h2('6. Kurva kemungkinan produksi dan garis anggaran'),
      p(
        'OpenStax mencatat dua perbedaan antara keduanya. Pertama, garis anggaran lurus karena kemiringannya ditentukan harga relatif dua barang, dan bagi satu pembeli harga itu tetap. Kurva kemungkinan produksi melengkung karena hukum biaya peluang yang meningkat. Kedua, kurva di buku teks sering digambar tanpa angka di sumbunya, karena jumlah sumber daya dan kebutuhan sumber daya setiap barang di perekonomian khayalan tidak diketahui. Kurva Kopi Pagi diberi angka supaya kamu bisa menghitung biaya peluangnya sendiri.',
      ),
      p(
        'Kesamaannya lebih penting daripada perbedaannya. OpenStax menyebut keduanya pada dasarnya diagram yang sama untuk memikirkan tiga hal, yaitu kelangkaan, trade-off, dan efisiensi. Di sub-bab 2.3 kamu akan melihat kurva kemungkinan produksi yang lurus, dipakai untuk membandingkan dua negara.',
      ),

      h2('Coba sendiri'),
      p(
        'Dari tabel Kopi Pagi, jawab tiga pertanyaan. Saat berpindah dari titik C ke titik D, berapa gelas yang dilepas dan berapa roti yang didapat? Berapa biaya peluang satu roti pada langkah itu? Lalu, apakah kombinasi 36 roti dan 70 gelas efisien?',
      ),
      code(
        'text',
        `
        C ke D
          gelas dilepas          85 - 65   = 20 gelas
          roti didapat           48 - 36   = 12 porsi
          biaya peluang 1 roti   20 / 12   = 1,67 gelas

        36 roti dan 70 gelas
          paling banyak di 36 roti         = 85 gelas (titik C)
          gelas yang terbuang    85 - 70   = 15 gelas
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Kombinasi 36 roti dan 70 gelas bisa dibuat tetapi tidak efisien, karena di titik C kedai bisa membuat 15 gelas lebih banyak dengan jumlah roti yang sama. Kombinasi itu berada di dalam kurva, seperti titik R.',
      ),

      h2('Rangkuman'),
      ul(
        'Kurva kemungkinan produksi menggambarkan semua kombinasi terbanyak dua barang yang bisa dihasilkan dengan sumber daya dan teknologi yang ada.',
        'Titik di atas kurva efisien secara produktif, titik di dalam kurva boros, dan titik di luar kurva tidak mungkin dicapai.',
        'Kemiringan kurva antara dua titik adalah biaya peluang barang di sumbu datar.',
        'Kurva biasanya melengkung karena hukum biaya peluang yang meningkat, sebab sumber daya tidak sama cocoknya untuk semua pekerjaan.',
        'Ilmu ekonomi tidak menentukan titik mana di kurva yang harus dipilih. Titik yang paling sesuai keinginan masyarakat disebut efisien secara alokatif.',
        'Kurva bergeser keluar saat sumber daya bertambah atau teknologi membaik, dan hal itu terjadi perlahan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Rilis BPS 5 Februari 2021 mencatat bahwa ekonomi Indonesia tahun 2020 mengalami kontraksi pertumbuhan sebesar 2,07 persen dibanding tahun 2019. Dari sisi produksi, kontraksi terdalam terjadi pada lapangan usaha transportasi dan pergudangan, sebesar 15,04 persen. Dari sisi pengeluaran, ekspor barang dan jasa mengalami kontraksi terdalam, sebesar 7,70 persen. Nilai produk domestik bruto atas dasar harga berlaku tahun itu mencapai Rp15.434,2 triliun.',
      ),
      p(
        'Kurva kemungkinan produksi memberi satu cara membaca angka itu. Sepanjang 2020, penduduk usia kerja, pabrik, jalan, dan lahan pertanian Indonesia tidak hilang. Yang berubah, banyak di antaranya tidak bisa dipakai penuh karena pembatasan kegiatan dan berkurangnya pembeli. Dalam bahasa kurva, keadaan ini lebih mirip berpindah ke titik di dalam kurva, seperti titik R, daripada kurvanya sendiri mengecil. Kemampuan menghasilkan masih ada, tetapi sebagian sumber daya menganggur.',
      ),
      p(
        'Cara membaca ini punya batas yang harus disebut. Sebagian kemampuan produksi memang bisa hilang dalam krisis panjang, misalnya usaha yang tutup selamanya atau keterampilan pekerja yang menurun karena lama tidak bekerja. Mengukur seberapa banyak yang hilang dan seberapa banyak yang hanya menganggur adalah pekerjaan kategori Makroekonomi. Yang kamu pegang sekarang adalah perbedaan dua keadaan itu, berpindah ke dalam kurva atau kurvanya bergeser ke dalam.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Kurva kemungkinan produksi sering dibaca sebagai alat untuk menentukan pilihan, padahal fungsinya memperlihatkan batas.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Lebih baik berproduksi di dalam kurva, supaya masih ada cadangan"',
            'Cadangan terdengar seperti tindakan hati-hati',
            'Titik di dalam kurva berarti sumber daya terbuang. Cadangan yang sengaja disimpan, misalnya stok bahan, adalah pilihan lain yang tetap dihitung di kurva',
          ],
          [
            '"Ekonom bisa menghitung titik terbaik di kurva"',
            'Ekonom pandai menghitung biaya peluang',
            'Ekonomi bisa menunjukkan titik yang boros, tetapi titik terbaik di kurva bergantung pada apa yang diinginkan masyarakat',
          ],
          [
            '"Kurva melengkung karena orang tidak bekerja dengan sungguh-sungguh"',
            'Hasil yang turun terdengar seperti kemalasan',
            'Kurva melengkung karena sumber daya berbeda kecocokannya. Barista terbaik memang lambat memanggang roti',
          ],
        ],
      ),
      p(
        'Baris kedua penting untuk diingat setiap kali membaca berita tentang anggaran negara. Ekonom bisa menunjukkan bahwa sebuah kebijakan membuat perekonomian berada di dalam kurva, misalnya karena sumber daya menganggur. Itu pernyataan positif yang bisa diuji. Tetapi pilihan antara lebih banyak rumah sakit atau lebih banyak sekolah adalah pilihan nilai, pernyataan normatif seperti yang dibahas di sub-bab 1.6.',
      ),
      callout(
        'tip',
        'Tiga pertanyaan saat melihat kurva',
        'Apakah titiknya di atas, di dalam, atau di luar kurva? Berapa biaya peluang untuk bergeser sedikit di sepanjang kurva? Apa yang bisa membuat kurvanya bergeser?',
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca kurva biasanya berasal dari membaca angka total, bukan perubahannya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung biaya peluang dari angka total di satu titik',
            'Angka di titik itulah yang tertulis',
            'Biaya peluang dihitung dari perubahan antara dua titik, misalnya 20 gelas untuk 12 roti dari C ke D',
          ],
          [
            'Menganggap semua titik di kurva sama baiknya',
            'Semuanya efisien secara produktif',
            'Hanya satu titik yang efisien secara alokatif, yaitu yang paling sesuai keinginan',
          ],
          [
            'Menyebut bergerak di sepanjang kurva sebagai pertumbuhan',
            'Salah satu barang memang bertambah',
            'Bergerak di sepanjang kurva selalu berarti barang lain berkurang. Pertumbuhan adalah kurva yang bergeser keluar',
          ],
          [
            'Membalik biaya peluang dua barang',
            'Angkanya sama-sama muncul di tabel',
            'Dari C ke D, satu roti berharga 1,67 gelas, sedangkan satu gelas berharga 0,6 roti',
          ],
        ],
      ),
      p(
        'Baris pertama paling sering terjadi. Di titik D, kedai membuat 48 roti dan 65 gelas, dan godaannya adalah membagi 65 dengan 48. Angka itu tidak berarti apa-apa. Biaya peluang selalu menjawab pertanyaan "kalau aku menambah sedikit, apa yang kulepas", jadi ia selalu dihitung dari perubahan, sama seperti cara berpikir di margin di sub-bab 1.3.',
      ),
      callout(
        'tip',
        'Hitung dari perubahan',
        'Setiap kali menghitung biaya peluang dari kurva, tuliskan dua titik dan kurangkan. Kalau hanya ada satu titik di hitunganmu, hitungannya belum benar.',
      ),

      references(
        {
          label: '2.2 The Production Possibilities Frontier and Social Choices',
          href: 'https://openstax.org/books/principles-economics-3e/pages/2-2-the-production-possibilities-frontier-and-social-choices',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Kurva kemungkinan produksi, hukum biaya peluang yang meningkat, dan dua jenis efisiensi',
        },
        {
          label: 'Ekonomi Indonesia 2020 Turun sebesar 2,07 Persen (c-to-c)',
          href: 'https://www.bps.go.id/id/pressrelease/2021/02/05/1811/ekonomi-indonesia-2020-turun-sebesar-2-07-persen--c-to-c-.html',
          source: 'Badan Pusat Statistik',
          note: 'Rilis 5 Februari 2021 yang dipakai di studi kasus',
        },
      ),
    ],
  ),
  written(
    'spesialisasi',
    'Spesialisasi dan Pembagian Kerja',
    12,
    'Kenapa sekelompok orang yang membagi pekerjaan menghasilkan jauh lebih banyak daripada orang yang mengerjakan semuanya sendiri. Pabrik peniti Adam Smith, tiga alasan spesialisasi menambah hasil, dan kenapa spesialisasi selalu membutuhkan pertukaran.',
    [
      p(
        'Sabtu pagi yang sama, sebelum rombongan pesepeda datang, Kopi Pagi Bogor punya kebiasaan lama. Tiga karyawan yang berjaga masing-masing melayani satu pelanggan dari awal sampai akhir. Menerima pesanan, mencatat di kasir, meracik minuman, mengantar ke meja, lalu kembali ke pelanggan berikutnya. Dengan cara ini setiap orang membuat sekitar 10 gelas sejam, jadi bertiga 30 gelas.',
      ),
      p(
        'Siang itu Bu Rina mencoba cara lain. Satu orang hanya menjaga kasir, satu orang hanya meracik, satu orang hanya mengantar dan membersihkan meja. Tidak ada yang bekerja lebih keras dari biasanya, tetapi dalam satu jam kedai menghasilkan 48 gelas. Tiga orang yang sama, alat yang sama, hasil yang jauh berbeda. Penjelasannya sudah ditulis Adam Smith pada 1776, sekitar 250 tahun lalu.',
      ),

      terms(
        {
          term: 'pembagian kerja (division of labor)',
          meaning:
            'Cara memproduksi barang atau jasa dengan memecah pekerjaan menjadi beberapa tugas yang dikerjakan orang berbeda, bukan semua tugas oleh satu orang, menurut OpenStax. Contohnya kasir, barista, dan pengantar di Kopi Pagi yang masing-masing hanya mengerjakan satu bagian dari melayani pelanggan.',
        },
        {
          term: 'spesialisasi',
          meaning:
            'Memusatkan diri pada satu jenis pekerjaan atau satu jenis barang. Spesialisasi berlaku untuk orang, usaha, sampai negara. OpenStax mencatat bahwa ekonom juga memakai kata ini untuk negara yang menggeser sumber dayanya ke barang yang ia unggul secara komparatif, dibahas di sub-bab 2.3. Contohnya Dimas yang hanya meracik sepanjang shift.',
        },
        {
          term: 'skala ekonomi (economies of scale)',
          meaning:
            'Keadaan ketika biaya rata-rata per unit turun saat jumlah produksi naik, menurut OpenStax. Contoh OpenStax adalah pabrik mobil. Pabrik yang membuat 100 mobil setahun membuat setiap mobil sangat mahal, sedangkan pabrik yang membuat 50.000 mobil bisa memasang jalur perakitan dengan mesin besar dan pekerja yang terspesialisasi.',
        },
        {
          term: 'core competency',
          meaning:
            'Satu atau beberapa produk yang menjadi fokus utama sebuah usaha, dibaca "kor kompetensi". OpenStax mencatat bahwa usaha yang fokus pada satu atau sedikit produk sering lebih berhasil daripada usaha yang mencoba membuat banyak jenis produk. Contohnya Kopi Pagi yang menjual kopi dan roti bakar, bukan sekaligus membuka binatu dan bengkel.',
        },
        {
          term: 'The Wealth of Nations',
          meaning:
            'Buku Adam Smith (1723 sampai 1790) yang terbit tahun 1776. OpenStax menyebut studi ekonomi secara formal dimulai dengan buku ini, karena Smith adalah orang pertama yang membahas ekonomi secara menyeluruh. Bab pertamanya membahas pembagian kerja. Kategori Teori dan Aliran Pemikiran Ekonomi membahas Smith lebih lanjut.',
        },
      ),

      h2('1. Pabrik peniti Adam Smith'),
      p(
        'OpenStax membuka cerita spesialisasi dengan Adam Smith. Dalam bab pertama The Wealth of Nations, Smith menghitung tugas yang dibutuhkan untuk membuat sebuah peniti. Menarik kawat, memotong sesuai panjang, meluruskan, memasang kepala di satu ujung dan meruncingkan ujung lainnya, sampai mengemas peniti untuk dijual. Ia menghitung 18 tugas berbeda, semuanya hanya untuk sebuah peniti.',
      ),
      p(
        'Menurut OpenStax, Smith mengamati bahwa satu pekerja yang mengerjakan semuanya sendiri mungkin hanya membuat 20 peniti sehari. Sebuah usaha kecil dengan 10 pekerja, yang masing-masing mengerjakan dua atau tiga dari 18 tugas itu, bisa membuat 48.000 peniti sehari. Itu berarti 4.800 peniti per pekerja per hari, atau 240 kali hasil pekerja yang mengerjakan semuanya sendiri.',
      ),
      code(
        'text',
        `
        bekerja sendiri          20 peniti per orang per hari
        10 orang membagi tugas   48.000 peniti per hari
        per orang                48.000 / 10    = 4.800 peniti
        perbandingan             4.800 / 20     = 240 kali
        `,
        {
          caption:
            'Angka pengamatan Smith seperti dimuat OpenStax 1.1. Pembagian dihitung sendiri.',
        },
      ),
      callout(
        'info',
        'Tentang kutipan asli Smith',
        'Jalur ini merujuk karya asli tokoh lewat perpustakaan digital resmi. Saat sub-bab ini ditulis, situs Project Gutenberg sedang dalam pemeliharaan, sehingga angka Smith dikutip lewat OpenStax. Kutipan langsung dari The Wealth of Nations akan muncul di kategori Teori dan Aliran Pemikiran Ekonomi.',
      ),

      h2('2. Tiga alasan pembagian kerja menambah hasil'),
      p(
        'OpenStax merangkum tiga alasan yang dikemukakan Smith. Ketiganya juga menjelaskan lonjakan Kopi Pagi dari 30 ke 48 gelas.',
      ),
      table(
        ['Alasan', 'Penjelasan OpenStax', 'Di Kopi Pagi'],
        [
          [
            'Fokus pada yang paling dikuasai',
            'Orang punya keterampilan, bakat, dan minat berbeda, jadi mereka lebih baik di sebagian pekerjaan daripada pekerjaan lain',
            'Karyawan yang paling ramah menjaga kasir, yang paling teliti meracik',
          ],
          [
            'Belajar dari mengulang',
            'Pekerja yang terspesialisasi sering belajar bekerja lebih cepat dan lebih baik, bahkan menemukan cara baru',
            'Barista yang meracik sepanjang hari hafal takaran tanpa melihat resep',
          ],
          [
            'Skala ekonomi',
            'Biaya rata-rata per unit turun saat produksi naik',
            'Satu orang di mesin espresso tidak perlu bolak-balik, sehingga mesin terpakai terus',
          ],
        ],
        'Alasan dan penjelasan dari OpenStax 1.1. Kolom kanan adalah ilustrasi Kopi Pagi.',
      ),
      p(
        'Kenaikan dari 30 ke 48 gelas adalah tambahan 18 gelas, atau 60 persen dari hasil semula. Perhatikan bahwa tidak ada orang yang bekerja lebih keras. Tambahan itu datang seluruhnya dari cara pekerjaan dibagi. Waktu yang dulu habis untuk berpindah dari kasir ke mesin lalu ke meja kini dipakai untuk pekerjaan itu sendiri.',
      ),

      h2('3. Spesialisasi di tingkat usaha'),
      p(
        'Pembagian kerja tidak hanya terjadi di pabrik besar. OpenStax memberi contoh restoran sederhana yang membagi pekerjaan menjadi kepala koki, koki pembantu, tenaga dapur, pelayan, penerima tamu, petugas kebersihan, dan manajer yang mengurus gaji serta tagihan. Belum lagi hubungannya dengan pemasok bahan makanan, perabot, peralatan dapur, dan pemilik gedung. Usaha yang rumit seperti pabrik atau rumah sakit bisa punya ratusan jenis jabatan.',
      ),
      p(
        'Spesialisasi juga terjadi antarusaha. OpenStax mencatat bahwa usaha yang memusatkan diri pada satu atau sedikit produk, yang sering disebut core competency, sering lebih berhasil daripada usaha yang mencoba membuat banyak jenis produk. Kopi Pagi tidak memanggang biji kopinya sendiri dan tidak beternak sapi untuk susunya. Ia membeli dari usaha lain yang terspesialisasi di sana.',
      ),

      h2('4. Spesialisasi selalu membutuhkan pertukaran'),
      p(
        'OpenStax menegaskan satu syarat yang sering terlupa. Spesialisasi hanya masuk akal kalau pekerja bisa memakai upahnya untuk membeli barang dan jasa lain yang ia butuhkan. Barista yang hanya meracik kopi seharian tetap butuh makan, pakaian, dan tempat tinggal. Ia tidak membuat semua itu sendiri. Ia membelinya dengan upah dari meracik kopi.',
      ),
      p(
        'Inilah kenapa spesialisasi dan pasar selalu datang berpasangan. Menurut OpenStax, pasar memungkinkan seseorang mempelajari satu set keterampilan khusus, lalu memakai upahnya untuk membeli barang yang tidak ia buat. Kamu tidak perlu paham mesin jahit untuk memakai jaket, dan tidak perlu paham mesin kendaraan untuk mengendarai motor. Tanpa pertukaran, setiap orang harus kembali membuat semuanya sendiri, dan hasil 240 kali lipat dari pabrik peniti hilang.',
      ),
      p(
        'Spesialisasi juga membawa risiko yang perlu diakui. Kalau barista satu-satunya di Kopi Pagi sakit, tidak ada orang lain yang terbiasa meracik, dan kedai bisa lumpuh. Semakin terspesialisasi sebuah usaha atau perekonomian, semakin ia bergantung pada orang lain untuk bagian yang tidak ia kerjakan. Ketergantungan seperti itu dibahas lagi saat membahas perdagangan internasional.',
      ),

      h2('5. Spesialisasi melawan kelangkaan'),
      p(
        'OpenStax menutup pembahasan ini dengan kesimpulan yang menghubungkannya ke sub-bab 1.1. Pekerja yang bisa fokus pada bakatnya, belajar menjadi lebih baik dalam pekerjaannya, dan bekerja di organisasi yang lebih besar membuat masyarakat secara keseluruhan bisa menghasilkan dan menikmati jauh lebih banyak. Pembagian kerja dan spesialisasi adalah salah satu kekuatan yang melawan masalah kelangkaan.',
      ),
      p(
        'Dalam bahasa sub-bab 2.1, spesialisasi menggeser kurva kemungkinan produksi keluar tanpa menambah satu orang atau satu mesin pun. Tiga karyawan Kopi Pagi yang sama kini bisa membuat 48 gelas sejam, bukan 30. Kelangkaan tidak hilang, karena keinginan tetap lebih banyak daripada hasilnya, tetapi batasnya bergeser.',
      ),

      h2('Coba sendiri'),
      p(
        'Cabang Bandung punya empat karyawan. Kalau masing-masing mengerjakan semuanya sendiri, setiap orang membuat 10 gelas sejam. Setelah pekerjaan dibagi, mereka berempat membuat 68 gelas sejam. Berapa persen kenaikannya? Lalu, berapa gelas per orang setelah pembagian kerja?',
      ),
      code(
        'text',
        `
        sebelum         4 orang × 10           = 40 gelas
        sesudah                                = 68 gelas
        kenaikan        68 - 40                = 28 gelas
        persen          28 / 40                = 70%
        per orang       68 / 4                 = 17 gelas
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Kenaikannya 70 persen, dan setiap orang kini menghasilkan 17 gelas sejam, bukan 10. Persen kenaikan dihitung dari angka awal, 40 gelas, bukan dari angka akhir. Kesalahan memakai angka akhir sebagai pembagi sudah dibahas di sub-bab 1.4.',
      ),

      h2('Rangkuman'),
      ul(
        'Pembagian kerja memecah sebuah pekerjaan menjadi tugas-tugas yang dikerjakan orang berbeda.',
        'Smith mengamati 10 pekerja yang membagi 18 tugas membuat 48.000 peniti sehari, sedangkan satu pekerja sendirian mungkin hanya 20.',
        'Tiga alasannya adalah fokus pada yang paling dikuasai, belajar dari mengulang, dan skala ekonomi.',
        'Spesialisasi terjadi di tingkat orang, usaha, dan negara.',
        'Spesialisasi hanya masuk akal kalau ada pertukaran, karena orang harus membeli barang yang tidak ia buat sendiri.',
        'Spesialisasi menggeser kurva kemungkinan produksi keluar tanpa menambah sumber daya, tetapi juga menambah ketergantungan pada orang lain.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Spesialisasi terlihat jelas di tingkat negara. Rilis BPS 5 November 2026 mencatat bahwa dari 147,99 juta penduduk yang bekerja pada Agustus 2026, lapangan usaha dengan pekerja terbanyak adalah pertanian, kehutanan, dan perikanan, sebanyak 41,73 juta orang atau 28,20 persen.',
      ),
      code(
        'text',
        `
        penduduk bekerja Agustus 2026                     147,99 juta orang
        pertanian, kehutanan, dan perikanan               41,73 juta orang
        bagian pertanian       41,73 / 147,99             = 28,20%
        bekerja di bidang lain 147,99 - 41,73             = 106,26 juta orang
        `,
        {
          caption:
            'Dua angka pertama dari BPS, Berita Resmi Statistik 5 November 2026. Sisanya dihitung sendiri dan cocok dengan persentase BPS.',
        },
      ),
      p(
        'Artinya, lebih dari 106 juta orang yang bekerja di Indonesia tidak menanam padi, tidak memelihara ikan, dan tidak menebang kayu. Mereka bekerja sebagai guru, pedagang, buruh pabrik, pengemudi, barista, dan ribuan pekerjaan lain, lalu membeli makanan yang dihasilkan 41,73 juta orang di sektor pertanian. Sebaliknya, petani membeli pakaian, telepon, dan obat dari orang lain.',
      ),
      p(
        'Pola ini adalah pembagian kerja Smith dalam ukuran satu negara. Tidak ada keluarga di kota besar yang menanam seluruh makanannya sendiri, dan itu bukan tanda kelemahan. Itu tanda bahwa mereka bisa memakai waktunya untuk pekerjaan lain, lalu menukar hasilnya. Bagaimana pembagian pekerja antarsektor berubah seiring perekonomian tumbuh dibahas di kategori Makroekonomi.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Spesialisasi sering dianggap kebalikan dari kemandirian.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Orang yang mandiri membuat semua kebutuhannya sendiri"',
            'Tidak bergantung pada orang lain terdengar seperti kekuatan',
            'Membuat semuanya sendiri berarti melepas hasil berlipat dari pembagian kerja. Kemandirian ekonomi lebih tepat diartikan mampu menghasilkan sesuatu yang bisa ditukar',
          ],
          [
            '"Pembagian kerja hanya cocok untuk pabrik besar"',
            'Contoh yang terkenal adalah pabrik',
            'OpenStax memberi contoh restoran sederhana. Kedai tiga orang pun bisa naik 60 persen',
          ],
          [
            '"Hasil naik karena orangnya bekerja lebih keras"',
            'Hasil yang naik biasanya dikaitkan dengan usaha',
            'Di Kopi Pagi tidak ada yang bekerja lebih keras. Tambahan datang dari waktu berpindah tugas yang hilang dan keterampilan yang terasah',
          ],
        ],
      ),
      p(
        'Baris pertama menyentuh perdebatan yang sering muncul di tingkat negara, yaitu soal kemandirian ekonomi. Kata mandiri bisa berarti banyak hal, dan sub-bab 2.6 membahas bahwa UUD 1945 sendiri menyebut prinsip kemandirian dalam Pasal 33. Yang ditunjukkan sub-bab ini hanya satu hal. Menghasilkan semuanya sendiri punya biaya peluang yang besar, dan biaya itu perlu dihitung dalam perdebatan apa pun tentang kemandirian.',
      ),
      callout(
        'tip',
        'Tanyakan siapa membuat apa',
        'Saat melihat sebuah barang, coba sebutkan berapa usaha berbeda yang terlibat membuatnya. Latihan ini memperlihatkan seberapa jauh pembagian kerja sudah masuk ke kehidupan sehari-hari.',
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menghitung hasil spesialisasi biasanya terjadi saat membandingkan angka yang tidak sebanding.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan hasil total tanpa melihat jumlah orang',
            'Angka total yang paling mudah dilihat',
            'Hasil 48.000 peniti dari 10 orang harus dibandingkan per orang, yaitu 4.800 lawan 20',
          ],
          [
            'Menghitung persen kenaikan dengan angka akhir sebagai pembagi',
            'Angka akhir adalah angka yang sedang dibicarakan',
            'Kenaikan 30 ke 48 gelas dihitung 37,5 persen padahal 60 persen',
          ],
          [
            'Lupa bahwa spesialisasi butuh pasar',
            'Contohnya hanya membicarakan produksi',
            'Tanpa pertukaran, barista tidak bisa makan dari kopi yang ia racik',
          ],
          [
            'Menganggap spesialisasi tanpa risiko',
            'Hasilnya naik, jadi tampak hanya ada untungnya',
            'Ketergantungan bertambah. Kalau satu bagian terhenti, bagian lain ikut terganggu',
          ],
        ],
      ),
      p(
        'Baris pertama membuat banyak perbandingan menyesatkan. Sebuah pabrik besar selalu menghasilkan lebih banyak daripada bengkel kecil, karena orangnya lebih banyak. Pertanyaan yang benar adalah berapa yang dihasilkan setiap orang. Ukuran seperti ini disebut produktivitas, dan menjadi bahasan penting di kategori Mikroekonomi dan Makroekonomi.',
      ),
      callout(
        'tip',
        'Bagi dengan jumlah orang',
        'Sebelum membandingkan hasil dua usaha atau dua negara, bagi dulu hasilnya dengan jumlah orang yang bekerja. Angka per orang hampir selalu lebih jujur daripada angka total.',
      ),

      references(
        {
          label: '1.1 What Is Economics, and Why Is It Important?',
          href: 'https://openstax.org/books/principles-economics-3e/pages/1-1-what-is-economics-and-why-is-it-important',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Pabrik peniti Smith, tiga alasan pembagian kerja, dan spesialisasi yang membutuhkan pertukaran',
        },
        {
          label: '33.4 The Benefits of Reducing Barriers to International Trade',
          href: 'https://openstax.org/books/principles-economics-3e/pages/33-4-the-benefits-of-reducing-barriers-to-international-trade',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Tiga alasan yang sama berlaku dari tingkat orang sampai antarnegara',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,75 persen : Rata-rata upah buruh sebesar 3,42 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169961/tingkat-pengangguran-terbuka--tpt--sebesar-4-75-persen---rata-rata-upah-buruh-sebesar-3-42-juta-rupiah.html',
          source: 'Badan Pusat Statistik',
          note: 'Penduduk bekerja dan pekerja di pertanian, kehutanan, dan perikanan Agustus 2026',
        },
      ),
    ],
  ),
  written(
    'keunggulan-absolut-dan-komparatif',
    'Keunggulan Absolut dan Keunggulan Komparatif',
    15,
    'Unggul karena bisa menghasilkan lebih banyak tidak sama dengan unggul karena melepas lebih sedikit. Cara menghitung keunggulan komparatif dari biaya peluang, kenapa pihak yang unggul di segala hal tetap diuntungkan berbagi pekerjaan, dan pola ekspor impor Indonesia.',
    [
      p(
        'Bu Rina lebih cepat dalam hampir semua hal di Kopi Pagi. Dalam satu jam ia bisa meracik 30 gelas, sedangkan Dimas 20 gelas. Dalam satu jam ia juga bisa mencatat 60 transaksi ke buku kas, sedangkan Dimas hanya 20, karena Dimas masih sering salah menjumlah dan harus mengulang.',
      ),
      p(
        'Suatu sore Dimas bertanya setengah bercanda. "Bu, kalau Ibu lebih cepat meracik dan lebih cepat mencatat, kenapa saya yang disuruh meracik terus? Bukankah lebih cepat kalau Ibu yang mengerjakan semuanya?" Jawabannya tidak terletak pada siapa yang lebih cepat, melainkan pada apa yang dilepas setiap orang saat mengerjakan satu tugas. Gagasan ini ditulis seorang pengusaha dan anggota parlemen Inggris lebih dari dua abad lalu, dan sampai sekarang menjadi dasar ilmu perdagangan.',
      ),

      terms(
        {
          term: 'keunggulan absolut (absolute advantage)',
          meaning:
            'Kemampuan menghasilkan lebih banyak sebuah barang dengan sumber daya yang sama, atau menghasilkan jumlah yang sama dengan sumber daya lebih sedikit, menurut OpenStax. Contohnya Bu Rina punya keunggulan absolut dalam meracik dan dalam mencatat, karena ia lebih cepat di keduanya.',
        },
        {
          term: 'keunggulan komparatif (comparative advantage)',
          meaning:
            'Kemampuan menghasilkan sebuah barang dengan biaya peluang lebih rendah daripada pihak lain, yaitu dengan melepas lebih sedikit barang lain. Contohnya Dimas punya keunggulan komparatif dalam meracik, karena satu gelas racikannya hanya mengorbankan satu catatan transaksi, sedangkan satu gelas racikan Bu Rina mengorbankan dua catatan.',
        },
        {
          term: 'David Ricardo',
          meaning:
            'Pengusaha, ekonom, dan anggota parlemen Inggris yang pada 1817 menulis On the Principles of Political Economy and Taxation, menurut OpenStax. Di sana ia berargumen bahwa spesialisasi dan perdagangan bebas menguntungkan semua pihak yang berdagang, termasuk yang relatif tidak efisien. Pemikirannya dibahas lagi di kategori Teori dan Aliran Pemikiran Ekonomi.',
        },
        {
          term: 'kurva kemungkinan produksi yang lurus',
          meaning:
            'Kurva kemungkinan produksi berbentuk garis lurus, yang berarti biaya peluang tetap sama di setiap titik. OpenStax memakai bentuk ini di bab perdagangan karena perhitungannya lebih sederhana, walaupun kurang realistis dibanding kurva melengkung di sub-bab 2.1. Contohnya garis Arab Saudi yang selalu melepas 4 barel minyak untuk setiap bushel jagung tambahan.',
        },
        {
          term: 'bushel',
          meaning:
            'Satuan takaran hasil bumi seperti jagung dan gandum yang dipakai di Amerika Serikat, dibaca "busyel". Contoh OpenStax memakai satuan ini dan jalur ini mempertahankannya, karena yang penting adalah perbandingan antarnegara, bukan besar satuannya.',
        },
        {
          term: 'HS 2 digit',
          meaning:
            'Pengelompokan barang dagangan internasional menurut Harmonized System, sistem kode barang yang dipakai BPS dalam rilis ekspor impor. Dua digit pertama kodenya menunjukkan golongan barang. Contohnya HS 15 adalah lemak dan minyak hewani atau nabati, dan HS 84 adalah mesin dan peralatan mekanis.',
        },
      ),

      h2('1. Keunggulan absolut, siapa yang bisa lebih banyak'),
      p(
        'OpenStax mendefinisikan keunggulan absolut sebagai kemampuan sebuah negara menghasilkan lebih banyak sebuah barang. Keunggulan ini bisa datang dari sumber daya yang lebih banyak, sumber daya yang lebih produktif, atau kekayaan alam. OpenStax memberi contoh dari dunia nyata. Mengambil minyak di Arab Saudi nyaris hanya soal mengebor lubang, sedangkan di negara lain butuh eksplorasi dan teknologi mahal. Amerika Serikat punya lahan pertanian yang sangat subur. Guatemala dan Kolombia punya iklim yang cocok untuk kopi. Chili dan Zambia punya tambang tembaga yang sangat kaya.',
      ),
      p(
        'Dari contoh itu mudah membayangkan bahwa negara-negara berdagang karena masing-masing punya barang yang dibutuhkan pihak lain dan bisa membuatnya lebih murah. Tetapi OpenStax langsung mengingatkan bahwa memikirkan perdagangan hanya dari letak geografis dan keunggulan absolut belum lengkap. Perdagangan sebenarnya terjadi karena keunggulan komparatif.',
      ),

      h2('2. Keunggulan komparatif, siapa yang melepas lebih sedikit'),
      p(
        'Keunggulan komparatif dibangun dari biaya peluang di sub-bab 1.2. Menurut OpenStax, pertanyaan yang harus diajukan setiap negara atau usaha saat berdagang adalah "apa yang kita lepas untuk menghasilkan barang ini?" Pihak yang melepas lebih sedikit punya keunggulan komparatif dalam barang itu.',
      ),
      p(
        'Kembali ke Kopi Pagi. Dalam satu jam, Bu Rina bisa 30 gelas atau 60 catatan, sedangkan Dimas 20 gelas atau 20 catatan. Biaya peluangnya dihitung seperti garis anggaran Dimas, yaitu membagi dua angka hasil.',
      ),
      table(
        ['Orang', 'Satu gelas berarti melepas', 'Satu catatan berarti melepas'],
        [
          ['Bu Rina', '2 catatan', '0,5 gelas'],
          ['Dimas', '1 catatan', '1 gelas'],
        ],
        'Dihitung dari hasil per jam. Angkanya ilustrasi Kopi Pagi.',
      ),
      p(
        'Setiap gelas yang diracik Bu Rina mengorbankan 2 catatan, sedangkan setiap gelas racikan Dimas hanya mengorbankan 1 catatan. Jadi Dimas punya keunggulan komparatif dalam meracik, walaupun ia lebih lambat. Sebaliknya, setiap catatan Bu Rina hanya mengorbankan setengah gelas, sedangkan catatan Dimas mengorbankan satu gelas penuh. Bu Rina punya keunggulan komparatif dalam mencatat. Inilah jawaban untuk pertanyaan Dimas. Waktu Bu Rina terlalu berharga untuk dipakai meracik, karena di jam yang sama ia bisa mencatat dua kali lebih banyak.',
      ),

      h2('3. Contoh angka dari OpenStax'),
      p(
        'OpenStax memakai contoh dua negara dan dua barang, Arab Saudi dan Amerika Serikat, minyak dan jagung. Satu-satunya sumber daya adalah jam kerja, dan setiap negara punya 100 jam. Tabel berikut menunjukkan berapa jam yang dibutuhkan untuk satu unit setiap barang.',
      ),
      table(
        ['Negara', 'Jam untuk 1 barel minyak', 'Jam untuk 1 bushel jagung', 'Dengan 100 jam'],
        [
          ['Arab Saudi', '1', '4', '100 barel minyak atau 25 bushel jagung'],
          ['Amerika Serikat', '2', '1', '50 barel minyak atau 100 bushel jagung'],
        ],
        'Disalin dari tabel 33.1 dan 33.2 OpenStax. Angkanya penyederhanaan, bukan data produksi sungguhan.',
      ),
      image(
        '/images/ekonomi/kpp-saudi-amerika.png',
        'Dua garis kemungkinan produksi dengan jagung di sumbu datar dan minyak di sumbu tegak. Garis biru Arab Saudi curam, dari 100 barel minyak sampai 25 bushel jagung, dengan titik C di 10 jagung dan 60 minyak. Garis oranye Amerika Serikat landai, dari 50 barel minyak sampai 100 bushel jagung, dengan titik C aksen di 60 jagung dan 20 minyak.',
        640,
        440,
        'Diagram digambar dengan matplotlib dari tabel 33.2 OpenStax.',
      ),
      p(
        'Arab Saudi punya keunggulan absolut dalam minyak, karena butuh 1 jam dibanding 2 jam. Amerika Serikat punya keunggulan absolut dalam jagung. Biaya peluangnya terlihat dari kemiringan dua garis di diagram. Garis Arab Saudi curam, artinya sedikit jagung dilepas untuk banyak minyak. Garis Amerika Serikat landai, artinya sebaliknya.',
      ),
      table(
        ['Negara', 'Satu barel minyak berarti melepas', 'Satu bushel jagung berarti melepas'],
        [
          ['Arab Saudi', '0,25 bushel jagung', '4 barel minyak'],
          ['Amerika Serikat', '2 bushel jagung', '0,5 barel minyak'],
        ],
        'Tabel 33.4 OpenStax, ditulis dengan angka desimal.',
      ),
      p(
        'Arab Saudi melepas paling sedikit untuk minyak, jadi ia punya keunggulan komparatif dalam minyak. Amerika Serikat melepas paling sedikit untuk jagung. OpenStax mencatat bahwa dalam contoh ini keunggulan absolut dan keunggulan komparatif kebetulan jatuh di tempat yang sama, dan menegaskan bahwa hal itu tidak selalu terjadi.',
      ),

      h2('4. Garis lurus dan garis melengkung'),
      p(
        'Kurva Kopi Pagi di sub-bab 2.1 melengkung, sedangkan garis Arab Saudi dan Amerika Serikat lurus. OpenStax menjelaskan bahwa garis lurus berarti biaya peluangnya tetap. Setiap jam kerja yang dipindah dari jagung ke minyak selalu menghasilkan perubahan yang sama. Di dunia nyata hal itu hanya mungkin kalau setiap pekerja tambahan sama produktifnya, jadi garis lurus kurang realistis. OpenStax tetap memakainya karena perhitungannya sederhana dan gagasan keunggulan absolut serta komparatif terlihat sama jelasnya.',
      ),

      h2('5. Unggul di segala hal tetap punya pasangan'),
      p(
        'Kasus yang paling mengejutkan adalah ketika satu pihak unggul secara absolut di semua barang, seperti Bu Rina. OpenStax menyebut keadaan ini biasa terjadi pada negara berpenghasilan tinggi, yang punya pekerja terdidik, peralatan maju, dan cara produksi terbaru. Contoh OpenStax adalah Amerika Serikat dan Meksiko yang membuat sepatu dan kulkas.',
      ),
      table(
        ['Negara', 'Pekerja untuk 1.000 pasang sepatu', 'Pekerja untuk 1.000 kulkas'],
        [
          ['Amerika Serikat', '4', '1'],
          ['Meksiko', '5', '4'],
        ],
        'Tabel 33.7 OpenStax. Angkanya penyederhanaan.',
      ),
      p(
        'Amerika Serikat butuh pekerja lebih sedikit untuk keduanya, jadi ia unggul secara absolut di keduanya. OpenStax lalu membandingkan seberapa besar keunggulan itu. Untuk sepatu, Amerika Serikat hanya butuh empat perlima pekerja Meksiko. Untuk kulkas, ia hanya butuh seperempatnya. Keunggulannya paling besar di kulkas, jadi keunggulan komparatif Amerika Serikat ada di kulkas. Ketertinggalan Meksiko paling kecil di sepatu, jadi keunggulan komparatif Meksiko ada di sepatu.',
      ),
      p(
        'Ada satu hal penting yang berlaku setiap kali hanya ada dua barang. Kalau satu pihak punya biaya peluang lebih rendah untuk barang pertama, pihak lain pasti punya biaya peluang lebih rendah untuk barang kedua, karena biaya peluang barang kedua adalah kebalikan dari biaya peluang barang pertama. Jadi tidak ada pihak yang unggul komparatif di semua barang. Setiap orang dan setiap negara pasti punya sesuatu yang relatif paling murah baginya, termasuk Dimas.',
      ),

      h2('6. Keunggulan komparatif bukan soal pintar'),
      p(
        'Keunggulan komparatif sering disalahartikan sebagai "yang paling jago". Padahal Dimas tidak lebih jago meracik daripada Bu Rina. Ia hanya punya pekerjaan lain yang nilainya lebih kecil untuk dilepas. Sebaliknya, waktu Bu Rina mahal justru karena ia sangat pandai mencatat dan mengurus kedai. Dengan kata lain, keunggulan komparatif adalah soal biaya peluang, dan biaya peluang bergantung pada apa lagi yang bisa dikerjakan dengan waktu yang sama.',
      ),

      h2('Coba sendiri'),
      p(
        'Dengan 40 pekerja, OpenStax menyebut Amerika Serikat bisa membuat 10.000 pasang sepatu atau 40.000 kulkas, sedangkan Meksiko 8.000 pasang sepatu atau 10.000 kulkas. Hitung biaya peluang satu kulkas dan satu pasang sepatu di kedua negara, lalu tentukan keunggulan komparatif masing-masing.',
      ),
      code(
        'text',
        `
        Amerika Serikat
          1 kulkas         10.000 / 40.000   = 0,25 pasang sepatu
          1 pasang sepatu  40.000 / 10.000   = 4 kulkas

        Meksiko
          1 kulkas         8.000 / 10.000    = 0,8 pasang sepatu
          1 pasang sepatu  10.000 / 8.000    = 1,25 kulkas
        `,
        { caption: 'Jawaban Coba sendiri, dari tabel 33.8 OpenStax.' },
      ),
      p(
        'Satu kulkas lebih murah di Amerika Serikat, 0,25 pasang sepatu dibanding 0,8. Satu pasang sepatu lebih murah di Meksiko, 1,25 kulkas dibanding 4. Jadi Amerika Serikat unggul komparatif dalam kulkas dan Meksiko dalam sepatu, sama dengan kesimpulan OpenStax dari jumlah pekerja.',
      ),

      h2('Rangkuman'),
      ul(
        'Keunggulan absolut berarti bisa menghasilkan lebih banyak dengan sumber daya yang sama.',
        'Keunggulan komparatif berarti menghasilkan dengan biaya peluang lebih rendah, yaitu melepas lebih sedikit barang lain.',
        'Perdagangan terjadi karena keunggulan komparatif, bukan hanya karena keunggulan absolut, seperti diargumenkan Ricardo pada 1817.',
        'Pihak yang unggul absolut di semua barang tetap punya keunggulan komparatif di barang yang keunggulannya paling besar.',
        'Dengan dua barang, setiap pihak pasti punya keunggulan komparatif di salah satunya, karena biaya peluang dua barang saling berkebalikan.',
        'Keunggulan komparatif adalah soal biaya peluang, bukan soal siapa yang paling pandai.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Berita Resmi Statistik BPS tentang ekspor dan impor September 2026 merinci sepuluh golongan barang nonmigas terbesar untuk Januari sampai September 2026, dikelompokkan menurut HS 2 digit. Dua golongan memperlihatkan pola yang berlawanan arah.',
      ),
      table(
        ['Golongan barang', 'Ekspor Jan sampai Sep 2026', 'Impor Jan sampai Sep 2026'],
        [
          [
            'Lemak dan minyak hewani atau nabati (HS 15)',
            '29.576,4 juta dolar AS, terbesar, 13,93 persen ekspor nonmigas',
            'Tidak masuk sepuluh impor nonmigas terbesar',
          ],
          [
            'Mesin dan peralatan mekanis (HS 84)',
            '6.514,4 juta dolar AS',
            '30.251,6 juta dolar AS, terbesar, 16,99 persen impor nonmigas',
          ],
          [
            'Mesin dan perlengkapan elektrik (HS 85)',
            '15.084,2 juta dolar AS',
            '28.005,2 juta dolar AS',
          ],
        ],
        'BPS, Berita Resmi Statistik ekspor dan impor September 2026, tabel 2 dan tabel 7, rilis 2 November 2026.',
      ),
      p(
        'Untuk golongan HS 15, Indonesia menjual jauh lebih banyak daripada yang ia beli. Untuk golongan HS 84, Indonesia membeli 23.737,2 juta dolar AS lebih banyak daripada yang ia jual. BRS yang sama menyebut kenaikan ekspor minyak kelapa sawit sebagai penyumbang kenaikan ekspor industri pengolahan pada September 2026. Pola "menjual hasil olahan sumber daya alam, membeli mesin" bisa dibaca dengan kacamata keunggulan komparatif. Dengan lahan, iklim, dan keterampilan yang dimiliki, sebagian barang relatif lebih murah dihasilkan di dalam negeri, dan sebagian lagi lebih murah dibeli dari negara lain.',
      ),
      p(
        'Baris ketiga mengingatkan bahwa kacamata itu tidak menjelaskan segalanya. Untuk mesin dan perlengkapan elektrik, Indonesia mengekspor 15.084,2 juta dolar AS sekaligus mengimpor 28.005,2 juta dolar AS dalam golongan yang sama. Perdagangan dua arah dalam golongan barang yang sama seperti ini dibahas OpenStax di bagian 33.3. OpenStax menyebut dua alasannya, yaitu pembagian kerja yang melahirkan keterampilan sangat khusus, dan skala ekonomi. Contohnya pun tentang mesin, yaitu Amerika Serikat yang mengekspor mesin pengolah kayu sambil mengimpor mesin pemrosesan foto. OpenStax menyebut kedua alasan itu tidak membantah keunggulan komparatif, tetapi memperluasnya. Selain itu, harga dunia, kebijakan, dan cadangan alam ikut menentukan apa yang dijual dan dibeli sebuah negara. Keunggulan komparatif adalah alat untuk memahami pola, bukan rumus yang menjelaskan setiap angka.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Keunggulan komparatif adalah salah satu gagasan ekonomi yang paling sering disalahpahami, justru karena terasa melawan akal sehat.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Negara yang kalah di segala bidang tidak punya apa-apa untuk dijual"',
            'Kalau kalah cepat di semua barang, tampaknya tidak ada yang bisa ditawarkan',
            'Setiap pihak pasti unggul komparatif di sesuatu, seperti Meksiko dalam sepatu dan Dimas dalam meracik',
          ],
          [
            '"Yang paling cepat sebaiknya mengerjakan semuanya"',
            'Kecepatan terdengar seperti ukuran siapa yang paling cocok',
            'Waktu orang yang paling cepat juga paling mahal. Ia sebaiknya mengerjakan yang keunggulannya paling besar',
          ],
          [
            '"Keunggulan komparatif berarti bakat alami yang tidak bisa berubah"',
            'Contoh yang terkenal berasal dari iklim dan tambang',
            'Biaya peluang berubah saat keterampilan, teknologi, atau harga berubah, jadi keunggulan komparatif juga bisa berubah',
          ],
        ],
      ),
      p(
        'Baris pertama yang paling penting secara praktis. Banyak perdebatan tentang perdagangan dimulai dari rasa takut bahwa negara yang kurang maju akan "kalah di semua bidang" kalau berdagang dengan negara maju. Contoh Amerika Serikat dan Meksiko memperlihatkan bahwa ketertinggalan di semua bidang tetap menyisakan bidang dengan ketertinggalan paling kecil, dan di bidang itulah perdagangan tetap menguntungkan. Ini tidak berarti semua orang di negara itu diuntungkan, dan sub-bab 2.4 membahas batas itu.',
      ),
      callout(
        'tip',
        'Bandingkan rasio, bukan angka',
        'Untuk menemukan keunggulan komparatif, jangan bandingkan siapa yang menghasilkan lebih banyak. Hitung biaya peluang setiap pihak untuk setiap barang, lalu bandingkan biaya peluangnya.',
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung keunggulan komparatif hampir selalu terjadi saat membagi angka.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menentukan keunggulan komparatif dari jumlah hasil',
            'Hasil yang lebih banyak terasa lebih unggul',
            'Itu keunggulan absolut. Bu Rina menghasilkan lebih banyak gelas, tetapi Dimas yang unggul komparatif dalam meracik',
          ],
          [
            'Membagi angka dengan urutan terbalik',
            'Dua angka yang sama dipakai di kedua arah',
            'Satu barel minyak Arab Saudi berharga 0,25 bushel jagung, bukan 4. Angka 4 adalah harga satu bushel jagung dalam minyak',
          ],
          [
            'Mencampur data jam per unit dengan data unit per jam',
            'Keduanya tampak sama-sama mengukur kecepatan',
            'Tabel jam per unit harus dibalik dulu menjadi hasil per jam sebelum dibagi, atau hasilnya terbalik',
          ],
          [
            'Menganggap satu pihak bisa unggul komparatif di semua barang',
            'Keunggulan absolut di semua barang memang mungkin',
            'Dengan dua barang, biaya peluangnya saling berkebalikan, jadi keunggulan komparatif pasti terbagi',
          ],
        ],
      ),
      p(
        'Baris ketiga menjebak karena OpenStax menyajikan dua jenis tabel. Tabel 33.1 menulis jam yang dibutuhkan untuk satu unit, sedangkan tabel 33.2 menulis jumlah unit dari 100 jam. Dari tabel jam, biaya peluang satu barel minyak Arab Saudi adalah 1 jam dibagi 4 jam, yaitu 0,25 bushel jagung. Dari tabel hasil, angkanya 25 bushel dibagi 100 barel, juga 0,25. Kalau kamu mencampur keduanya, misalnya membagi 4 jam dengan 1 jam lalu menganggapnya biaya satu barel, hasilnya terbalik.',
      ),
      callout(
        'tip',
        'Tulis satuannya',
        'Setiap kali menghitung biaya peluang, tulis satuannya lengkap, misalnya "0,25 bushel jagung per barel minyak". Satuan yang ditulis lengkap langsung memperlihatkan kalau pembagiannya terbalik.',
      ),

      references(
        {
          label: '33.1 Absolute and Comparative Advantage',
          href: 'https://openstax.org/books/principles-economics-3e/pages/33-1-absolute-and-comparative-advantage',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Definisi, contoh dunia nyata, dan contoh Arab Saudi serta Amerika Serikat',
        },
        {
          label: '33.2 What Happens When a Country Has an Absolute Advantage in All Goods',
          href: 'https://openstax.org/books/principles-economics-3e/pages/33-2-what-happens-when-a-country-has-an-absolute-advantage-in-all-goods',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Contoh Amerika Serikat dan Meksiko',
        },
        {
          label: '33.3 Intra-Industry Trade between Similar Economies',
          href: 'https://openstax.org/books/principles-economics-3e/pages/33-3-intra-industry-trade-between-similar-economies',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Perdagangan dua arah dalam golongan barang yang sama dan keunggulan komparatif yang bisa berubah',
        },
        {
          label:
            'Ekspor dan Impor Indonesia September 2026 masing-masing tercatat USD27,59 miliar dan USD24,23 miliar',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/02/171218/ekspor-dan-impor-indonesia-september-2026-masing-masing-tercatat-usd27-59-miliar-dan-usd24-23-miliar.html',
          source: 'Badan Pusat Statistik',
          note: 'Berita Resmi Statistiknya memuat sepuluh golongan barang ekspor dan impor nonmigas terbesar',
        },
      ),
    ],
  ),
  written(
    'perdagangan-saling-menguntungkan',
    'Perdagangan yang Saling Menguntungkan',
    14,
    'Kenapa dua pihak yang berspesialisasi lalu berdagang sama-sama bisa menikmati lebih banyak daripada yang bisa mereka hasilkan sendiri. Hasil total yang naik, rentang harga tukar yang menguntungkan keduanya, dan cara membaca neraca perdagangan Indonesia.',
    [
      p(
        'Setelah percakapan tentang keunggulan komparatif, Bu Rina mencoba membagi pekerjaan sore itu. Biasanya, selama dua jam terakhir, ia dan Dimas sama-sama menghabiskan satu jam untuk meracik dan satu jam untuk mencatat. Hasilnya 50 gelas dan 80 catatan.',
      ),
      p(
        'Hari itu Dimas meracik dua jam penuh. Bu Rina mencatat satu setengah jam dan hanya meracik setengah jam. Di akhir hari, Kopi Pagi mendapat 55 gelas dan 90 catatan. Tidak ada yang bekerja lebih lama, tidak ada mesin baru, tetapi kedai mendapat lebih banyak dari keduanya. Sub-bab ini menjelaskan dari mana tambahan itu datang, dan kenapa hal yang sama berlaku untuk dua negara.',
      ),

      terms(
        {
          term: 'keuntungan dari perdagangan (gains from trade)',
          meaning:
            'Tambahan barang yang bisa dinikmati dua pihak karena masing-masing berspesialisasi lalu berdagang, dibanding kalau masing-masing membuat semuanya sendiri. Contohnya Kopi Pagi yang mendapat 5 gelas dan 10 catatan lebih banyak setelah pekerjaan dibagi menurut keunggulan komparatif.',
        },
        {
          term: 'harga tukar (terms of trade)',
          meaning:
            'Berapa banyak satu barang ditukar dengan barang lain dalam sebuah perdagangan. Contohnya 20 barel minyak ditukar 20 bushel jagung, artinya satu barel ditukar satu bushel. Perdagangan menguntungkan kedua pihak hanya kalau harga tukarnya berada di antara biaya peluang keduanya.',
        },
        {
          term: 'ekspor dan impor',
          meaning:
            'Ekspor adalah barang dan jasa yang dijual ke negara lain, impor adalah yang dibeli dari negara lain. BPS mengumumkan nilainya setiap bulan dalam dolar Amerika. Contohnya ekspor Indonesia Januari sampai September 2026 sebesar 221,23 miliar dolar AS.',
        },
        {
          term: 'neraca perdagangan',
          meaning:
            'Selisih antara nilai ekspor dan nilai impor barang dalam satu periode. Disebut surplus bila ekspor lebih besar, defisit bila impor lebih besar. Contohnya neraca perdagangan Indonesia Januari sampai September 2026 surplus 10,61 miliar dolar AS. Kata neraca menyesatkan karena terdengar seperti laporan laba rugi usaha, padahal bukan.',
        },
        {
          term: 'migas dan nonmigas',
          meaning:
            'Istilah BPS untuk memisahkan perdagangan minyak dan gas bumi dari perdagangan barang lainnya. Contohnya pada Januari sampai September 2026, sektor nonmigas surplus 34,21 miliar dolar AS sedangkan sektor migas defisit 23,60 miliar dolar AS.',
        },
        {
          term: 'WTO (World Trade Organization)',
          meaning:
            'Organisasi Perdagangan Dunia, tempat negara-negara merundingkan pengurangan hambatan perdagangan seperti tarif, dibaca "we te o" atau "dabelyu ti o". Perundingannya berlangsung dalam putaran. OpenStax menyebut putaran yang berlangsung saat buku itu ditulis sebagai Putaran Doha, karena dimulai di Doha, Qatar, pada November 2001.',
        },
      ),

      h2('1. Hasil total naik saat pekerjaan dibagi'),
      p(
        'Lihat lagi hitungan Kopi Pagi. Sebelum pekerjaan dibagi, setiap orang membagi waktunya rata. Setelah dibagi, setiap orang lebih banyak mengerjakan tugas yang biaya peluangnya lebih rendah baginya.',
      ),
      table(
        ['Pembagian waktu dua jam', 'Gelas', 'Catatan'],
        [
          ['Sebelum, Bu Rina 1 jam meracik dan 1 jam mencatat', '30', '60'],
          ['Sebelum, Dimas 1 jam meracik dan 1 jam mencatat', '20', '20'],
          ['Jumlah sebelum', '50', '80'],
          ['Sesudah, Bu Rina 0,5 jam meracik dan 1,5 jam mencatat', '15', '90'],
          ['Sesudah, Dimas 2 jam meracik', '40', '0'],
          ['Jumlah sesudah', '55', '90'],
        ],
        'Hasil per jam dari sub-bab 2.3. Angkanya ilustrasi Kopi Pagi.',
      ),
      p(
        'Gelas naik dari 50 ke 55 dan catatan naik dari 80 ke 90. Tambahan itu datang seluruhnya dari memindahkan setengah jam Bu Rina dari meracik ke mencatat, dan satu jam Dimas dari mencatat ke meracik. Setengah jam Bu Rina yang dipindah melepas 15 gelas tetapi menghasilkan 30 catatan. Satu jam Dimas yang dipindah melepas 20 catatan tetapi menghasilkan 20 gelas. Dijumlahkan, kedai kehilangan 15 gelas dan 20 catatan, tetapi mendapat 20 gelas dan 30 catatan.',
      ),

      h2('2. Contoh OpenStax, minyak dan jagung'),
      p(
        'OpenStax menghitung hal yang sama untuk Arab Saudi dan Amerika Serikat dari sub-bab 2.3. Sebelum berdagang, Arab Saudi memakai 60 jam untuk minyak dan 40 jam untuk jagung, sehingga menghasilkan 60 barel minyak dan 10 bushel jagung. Amerika Serikat memakai 40 jam untuk minyak dan 60 jam untuk jagung, sehingga menghasilkan 20 barel minyak dan 60 bushel jagung. Lalu masing-masing berspesialisasi penuh pada barang yang ia unggul secara komparatif.',
      ),
      table(
        ['Keadaan', 'Minyak (barel)', 'Jagung (bushel)'],
        [
          ['Sebelum, Arab Saudi di titik C', '60', '10'],
          ['Sebelum, Amerika Serikat di titik C aksen', '20', '60'],
          ['Jumlah dunia sebelum', '80', '70'],
          ['Spesialisasi penuh, Arab Saudi', '100', '0'],
          ['Spesialisasi penuh, Amerika Serikat', '0', '100'],
          ['Jumlah dunia sesudah', '100', '100'],
        ],
        'Tabel 33.3 dan 33.6 OpenStax.',
      ),
      p(
        'Dengan jam kerja yang sama, dunia dalam contoh ini mendapat 20 barel minyak dan 30 bushel jagung lebih banyak. Seperti di Kopi Pagi, tambahan itu tidak datang dari kerja yang lebih keras, melainkan dari setiap jam yang dipakai di tempat biaya peluangnya paling rendah.',
      ),

      h2('3. Menikmati lebih dari yang bisa dibuat sendiri'),
      p(
        'OpenStax juga memperlihatkan bahwa keuntungan bisa didapat tanpa spesialisasi penuh. Misalkan Arab Saudi dan Amerika Serikat tetap berproduksi di titik C dan C aksen, lalu Arab Saudi menukar 20 barel minyak dengan 20 bushel jagung dari Amerika Serikat.',
      ),
      image(
        '/images/ekonomi/perdagangan-saudi.png',
        'Garis biru batas produksi Arab Saudi menurun dari 100 barel minyak ke 25 bushel jagung. Titik C di 10 jagung dan 60 minyak berada di atas garis dan diberi keterangan sebelum berdagang. Panah menuju titik D di 30 jagung dan 40 minyak, yang berada jauh di luar garis dan diberi keterangan sesudah berdagang.',
        640,
        440,
        'Diagram digambar dengan matplotlib dari contoh OpenStax 33.1.',
      ),
      table(
        ['Negara', 'Sebelum berdagang', 'Sesudah menukar 20 minyak dengan 20 jagung'],
        [
          ['Arab Saudi', '60 minyak, 10 jagung', '40 minyak, 30 jagung'],
          ['Amerika Serikat', '20 minyak, 60 jagung', '40 minyak, 40 jagung'],
        ],
        'Dihitung dari titik C dan C aksen OpenStax 33.1.',
      ),
      p(
        'Arab Saudi kini menikmati titik D, yaitu 40 barel minyak dan 30 bushel jagung. Titik itu berada di luar kurva kemungkinan produksinya, karena dengan 100 jam ia paling banyak hanya bisa membuat 25 bushel jagung. Amerika Serikat kini menikmati 40 barel minyak dan 40 bushel jagung. Dengan 40 bushel jagung, ia sendiri paling banyak hanya bisa membuat 30 barel minyak, jadi titik itu juga di luar kurvanya. Perdagangan memungkinkan kedua negara menikmati kombinasi yang tidak bisa mereka hasilkan sendiri.',
      ),

      h2('4. Rentang harga tukar yang menguntungkan keduanya'),
      p(
        'Kenapa harga tukar satu barel untuk satu bushel menguntungkan keduanya? Jawabannya ada di biaya peluang dari sub-bab 2.3. Bagi Arab Saudi, membuat satu bushel jagung sendiri berarti melepas 4 barel minyak. Lewat perdagangan, ia hanya melepas 1 barel. Bagi Amerika Serikat, membuat satu barel minyak sendiri berarti melepas 2 bushel jagung. Lewat perdagangan, ia hanya melepas 1 bushel.',
      ),
      p(
        'Jadi harga tukar satu barel minyak harus berada di antara 0,25 bushel jagung, biaya peluang Arab Saudi, dan 2 bushel jagung, biaya peluang Amerika Serikat. Di bawah 0,25, Arab Saudi lebih baik membuat jagung sendiri. Di atas 2, Amerika Serikat lebih baik membuat minyak sendiri. Di antara keduanya, kedua pihak sama-sama untung, walaupun pembagian keuntungannya bergantung pada letak harga tukar dalam rentang itu.',
      ),
      callout(
        'info',
        'Kenapa ini penting',
        'Rentang ini menjelaskan kenapa perdagangan sukarela biasanya menguntungkan kedua pihak. Pihak yang dirugikan oleh sebuah harga tukar cukup menolak berdagang dan membuat barang itu sendiri. Perdagangan yang tetap terjadi adalah perdagangan yang harga tukarnya berada di dalam rentang.',
      ),

      h2('5. Seberapa besar keuntungannya di dunia nyata'),
      p(
        'OpenStax memberi gambaran ukurannya. Pada 2010 WTO memperkirakan bahwa Putaran Doha, dengan penekanan pada akses pasar dan reformasi subsidi pertanian, bisa menambah 121 sampai 202 miliar dolar ke perekonomian dunia. Dibanding perekonomian dunia yang menghasilkan lebih dari 80 triliun dolar barang dan jasa setiap tahun, angka itu kurang dari 1 persen.',
      ),
      p(
        'OpenStax meminta pembaca tidak meremehkannya karena dua alasan. Pertama, tambahan itu bukan sekali saja, melainkan berulang setiap tahun. Kedua, perkiraannya mungkin terlalu rendah, karena sebagian keuntungan perdagangan sulit diukur statistik, seperti pilihan barang yang lebih beragam, persaingan yang lebih ketat, dan perpindahan pengetahuan antarnegara. OpenStax juga mencatat bahwa negara berpenghasilan rendah mendapat keuntungan lebih besar dari perdagangan daripada negara berpenghasilan tinggi, karena pasar di dalam negerinya lebih kecil. Menurut OpenStax, perdagangan internasional melibatkan sekitar 20 triliun dolar barang dan jasa.',
      ),

      h2('6. Untung secara total, tidak untuk setiap orang'),
      p(
        'Semua hitungan di atas berbicara tentang jumlah total. Di dalam sebuah negara, perdagangan juga memindahkan pekerjaan. Ketika Amerika Serikat dalam contoh OpenStax berhenti membuat minyak, pekerja yang tadinya membuat minyak harus pindah ke jagung, dan di dunia nyata perpindahan itu tidak selalu mudah. OpenStax sendiri menegaskan bahwa kekuatan ekonomi sebesar perdagangan internasional pasti menimbulkan gangguan dan perdebatan, dan membahasnya di bab tersendiri. Jalur ini membahasnya di kategori Makroekonomi.',
      ),

      h2('Coba sendiri'),
      p(
        'Arab Saudi menawarkan harga tukar baru. Untuk setiap barel minyak, Amerika Serikat harus membayar 3 bushel jagung. Apakah Arab Saudi untung? Apakah Amerika Serikat mau menerimanya?',
      ),
      code(
        'text',
        `
        rentang yang menguntungkan keduanya
          1 barel minyak antara 0,25 dan 2 bushel jagung

        harga tukar baru                 1 barel = 3 bushel jagung
        Arab Saudi    3 > 0,25           untung
        Amerika       3 > 2              lebih murah membuat minyak sendiri
        `,
        { caption: 'Jawaban Coba sendiri.' },
      ),
      p(
        'Arab Saudi jelas untung, karena ia hanya melepas 0,25 bushel jagung untuk membuat satu barel, lalu menjualnya seharga 3 bushel. Tetapi Amerika Serikat akan menolak. Dengan memindahkan jam kerjanya sendiri, ia bisa membuat satu barel minyak dengan melepas hanya 2 bushel jagung. Harga 3 bushel berada di luar rentang, jadi perdagangan itu tidak akan terjadi secara sukarela.',
      ),

      h2('Rangkuman'),
      ul(
        'Kalau setiap pihak lebih banyak mengerjakan yang ia unggul secara komparatif, hasil total naik tanpa tambahan sumber daya.',
        'Dalam contoh OpenStax, spesialisasi penuh menaikkan hasil dunia dari 80 barel minyak dan 70 bushel jagung menjadi 100 dan 100.',
        'Perdagangan memungkinkan sebuah negara menikmati kombinasi barang di luar kurva kemungkinan produksinya sendiri.',
        'Perdagangan menguntungkan kedua pihak hanya kalau harga tukarnya berada di antara biaya peluang keduanya.',
        'Keuntungan perdagangan di dunia nyata besar dan berulang, sebagian sulit diukur, dan menurut OpenStax paling besar bagi negara berpenghasilan rendah.',
        'Keuntungan itu bersifat total. Di dalam negeri, sebagian pekerja bisa dirugikan dan harus berpindah pekerjaan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Rilis BPS 2 November 2026 mencatat perdagangan Indonesia selama Januari sampai September 2026. Nilai ekspor mencapai 221,23 miliar dolar AS dan nilai impor 210,63 miliar dolar AS, sehingga neraca perdagangan surplus 10,61 miliar dolar AS. Surplus itu berasal dari surplus sektor nonmigas 34,21 miliar dolar AS, sedangkan sektor migas defisit 23,60 miliar dolar AS.',
      ),
      code(
        'text',
        `
        dalam juta dolar Amerika, Januari sampai September 2026
          ekspor                                    221.234,6
          impor                                     210.627,1
          neraca    221.234,6 - 210.627,1      =     10.607,5   surplus

          nonmigas  212.271,8 - 178.058,7      =     34.213,1   surplus
          migas       8.962,8 -  32.568,4      =    -23.605,6   defisit
        `,
        {
          caption:
            'Angka ekspor dan impor dari tabel Berita Resmi Statistik BPS, 2 November 2026. Selisihnya dihitung sendiri dan cocok dengan tabel yang sama.',
        },
      ),
      p(
        'Perhatikan satu hal kecil di sini. Kalau kamu mengurangkan angka yang sudah dibulatkan, 221,23 miliar dolar AS dikurangi 210,63 miliar dolar AS, hasilnya 10,60, bukan 10,61. BPS menulis 10,61 karena menghitung dari angka yang belum dibulatkan, yaitu 10.607,5 juta dolar AS. Selisih seperti ini wajar, dan kebiasaan memeriksanya akan menyelamatkanmu dari salah kutip saat membaca angka resmi.',
      ),
      p(
        'Angka ini paling sering diberitakan dengan kata surplus dan defisit, seolah-olah surplus berarti untung dan defisit berarti rugi. Sub-bab ini memperlihatkan kenapa cara membaca itu keliru. Keuntungan perdagangan datang dari kedua sisi sekaligus. Saat Indonesia mengimpor mesin seharga 30.251,6 juta dolar AS, seperti di studi kasus sub-bab 2.3, pembelinya di dalam negeri menilai mesin itu lebih murah dibeli daripada dibuat sendiri. Kalau tidak, mereka tidak akan membelinya. Itu sama dengan Arab Saudi yang mendapat jagung lebih murah lewat perdagangan daripada menanamnya sendiri.',
      ),
      p(
        'Neraca perdagangan hanya mencatat selisih nilai yang keluar dan masuk dalam satu periode, bukan seberapa besar keuntungan dari perdagangan itu sendiri. Defisit migas sebesar 23,60 miliar dolar AS berarti Indonesia membeli minyak dan gas lebih banyak daripada yang ia jual. Itu tidak otomatis kerugian, sama seperti Kopi Pagi yang setiap bulan "defisit" terhadap pemasok susunya tidak sedang merugi. Kapan neraca perdagangan memang perlu dikhawatirkan adalah bahasan kategori Makroekonomi, bersama neraca pembayaran dan nilai tukar.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Perdagangan sering dibayangkan seperti pertandingan, ada yang menang dan ada yang kalah.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Dalam perdagangan, keuntungan satu pihak adalah kerugian pihak lain"',
            'Dalam tawar-menawar, harga yang lebih baik bagi pembeli lebih buruk bagi penjual',
            'Selama harga tukar berada di dalam rentang biaya peluang, kedua pihak menikmati lebih banyak daripada tanpa perdagangan',
          ],
          [
            '"Surplus neraca perdagangan adalah laba negara, defisit adalah rugi"',
            'Kata surplus dan defisit dipakai juga untuk laba dan rugi',
            'Neraca perdagangan adalah selisih ekspor dan impor. Barang impor juga memberi manfaat bagi pembelinya',
          ],
          [
            '"Kalau perdagangan menguntungkan, semua orang pasti diuntungkan"',
            'Hasil total memang naik',
            'Keuntungan bersifat total. Pekerja di bidang yang kalah bersaing bisa dirugikan dan harus pindah pekerjaan',
          ],
        ],
      ),
      p(
        'Baris kedua yang paling sering muncul di berita. Bayangkan sebuah keluarga yang setiap bulan membeli beras dan tidak pernah menjual apa pun kepada petani beras. Dalam bahasa neraca, keluarga itu selalu defisit terhadap petani beras. Tetapi keluarga itu tidak sedang merugi. Ia mendapat beras dengan biaya jauh lebih murah daripada menanamnya sendiri, dan membayarnya dengan upah dari pekerjaan yang ia kuasai. Analogi ini berhenti di satu titik. Sebuah negara juga harus membayar impornya dalam mata uang asing, dan soal itu dibahas di kategori Makroekonomi.',
      ),
      callout(
        'tip',
        'Pertanyaan yang lebih berguna',
        'Daripada bertanya "surplus atau defisit", tanyakan "apa yang dijual, apa yang dibeli, dan apakah keduanya dibuat di tempat yang biaya peluangnya paling rendah".',
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menghitung keuntungan perdagangan biasanya terjadi karena membandingkan hal yang salah.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menilai keuntungan perdagangan dari neraca perdagangan',
            'Neraca adalah angka perdagangan yang paling sering diberitakan',
            'Neraca mengukur selisih nilai, bukan tambahan barang yang dinikmati kedua pihak',
          ],
          [
            'Memilih harga tukar di luar rentang biaya peluang',
            'Harga yang menguntungkan satu pihak terasa cukup',
            'Pihak lain akan menolak, seperti Amerika Serikat yang menolak 3 bushel jagung per barel',
          ],
          [
            'Menganggap spesialisasi penuh selalu terbaik',
            'Contoh OpenStax memakai spesialisasi penuh',
            'Dimas dan Bu Rina mendapat lebih banyak dari keduanya dengan spesialisasi sebagian. Kalau Bu Rina berhenti meracik sama sekali, gelasnya justru turun menjadi 40',
          ],
          [
            'Lupa memeriksa apakah titik sesudah dagang ada di luar kurva',
            'Angka sesudah dagang terasa sudah pasti lebih baik',
            'Perdagangan menguntungkan kalau titik konsumsi baru berada di luar kurva kemungkinan produksi sendiri',
          ],
        ],
      ),
      p(
        'Baris ketiga patut dihitung. Kalau Dimas meracik dua jam dan Bu Rina mencatat dua jam penuh, kedai mendapat 40 gelas dan 120 catatan. Catatannya jauh naik, tetapi gelasnya turun dari 50 menjadi 40. Apakah itu lebih baik bergantung pada berapa gelas yang dibutuhkan pelanggan sore itu. Spesialisasi menambah hasil total, tetapi pembagian yang tepat tetap bergantung pada apa yang diinginkan, sama seperti efisiensi alokatif di sub-bab 2.1.',
      ),
      callout(
        'tip',
        'Periksa kedua sisi',
        'Setiap kali menilai sebuah perdagangan, hitung untuk kedua pihak. Kalau hanya satu pihak yang untung, perdagangan itu tidak akan bertahan tanpa paksaan.',
      ),

      references(
        {
          label: '33.1 Absolute and Comparative Advantage',
          href: 'https://openstax.org/books/principles-economics-3e/pages/33-1-absolute-and-comparative-advantage',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bagian Gains from Trade, tabel 33.3 sampai 33.6',
        },
        {
          label: '33.4 The Benefits of Reducing Barriers to International Trade',
          href: 'https://openstax.org/books/principles-economics-3e/pages/33-4-the-benefits-of-reducing-barriers-to-international-trade',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Perkiraan WTO untuk Putaran Doha dan keuntungan perdagangan yang sulit diukur',
        },
        {
          label:
            'Ekspor dan Impor Indonesia September 2026 masing-masing tercatat USD27,59 miliar dan USD24,23 miliar',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/02/171218/ekspor-dan-impor-indonesia-september-2026-masing-masing-tercatat-usd27-59-miliar-dan-usd24-23-miliar.html',
          source: 'Badan Pusat Statistik',
          note: 'Ekspor, impor, dan neraca perdagangan Januari sampai September 2026',
        },
      ),
    ],
  ),
  written(
    'sistem-ekonomi-dunia',
    'Sistem Ekonomi di Dunia',
    12,
    'Siapa yang memutuskan apa yang dibuat dan untuk siapa. Ekonomi tradisional, komando, pasar, dan campuran menurut OpenStax, kenapa tidak ada pasar yang benar-benar bebas, dan reformasi ekonomi Tiongkok sejak 1978 menurut Bank Dunia.',
    [
      p(
        'Setiap pagi Dimas membeli susu kotak di minimarket dekat kosnya. Selama bertahun-tahun, raknya tidak pernah kosong. Padahal tidak ada pejabat yang menghitung berapa kotak susu yang dibutuhkan warga di gang itu hari ini, lalu memerintahkan peternak memerah sapi sebanyak itu. Peternak, pabrik, sopir truk, dan pemilik minimarket masing-masing membuat keputusan sendiri, dan entah bagaimana susunya selalu ada.',
      ),
      p(
        'Di Kopi Pagi semuanya lebih sederhana. Bu Rina yang memutuskan berapa gelas dibuat, siapa meracik, dan berapa harganya. Tetapi tidak ada satu orang pun yang bisa memutuskan hal yang sama untuk seluruh negara. Cara sebuah masyarakat menjawab pertanyaan "siapa yang memutuskan" disebut sistem ekonomi, dan sub-bab ini membahas pilihan-pilihannya.',
      ),

      terms(
        {
          term: 'sistem ekonomi',
          meaning:
            'Cara sebuah masyarakat mengatur keputusan tentang barang apa yang dibuat, berapa banyak, dengan cara apa, dan siapa yang mengerjakannya. OpenStax menyebut setidaknya tiga cara, yaitu tradisional, komando, dan pasar, ditambah campuran dari ketiganya yang dipakai kebanyakan negara. Contohnya pertanyaan siapa yang memastikan susu ada di rak minimarket setiap pagi.',
        },
        {
          term: 'ekonomi komando (command economy)',
          meaning:
            'Sistem ketika pemerintah menentukan barang apa yang dibuat, berapa harganya, cara membuatnya, dan berapa upah pekerjanya, menurut OpenStax. Kata komando berarti perintah. Contoh sejarah dari OpenStax adalah Mesir kuno, ketika sebagian besar kegiatan ekonomi diarahkan untuk membangun piramida bagi para firaun.',
        },
        {
          term: 'ekonomi pasar (market economy)',
          meaning:
            'Sistem ketika keputusan ekonomi tersebar di banyak pembeli dan penjual, dan alat produksi dimiliki serta dijalankan orang atau kelompok swasta, menurut OpenStax. Contohnya Bu Rina menentukan sendiri harga Latte dan jumlah gelas yang dibuat, berdasarkan berapa banyak pembeli yang datang.',
        },
        {
          term: 'pasar (market)',
          meaning:
            'Menurut OpenStax, pasar adalah lembaga yang mempertemukan pembeli dan penjual barang atau jasa, baik orang maupun usaha. Kata pasar menyesatkan karena terdengar seperti tempat fisik. Pasar dalam ilmu ekonomi bisa berupa pasar tradisional, aplikasi belanja daring, atau bursa saham, selama ada pembeli dan penjual yang bertemu.',
        },
        {
          term: 'ekonomi campuran (mixed economy)',
          meaning:
            'Sistem yang menggabungkan unsur pasar dan komando, bahkan tradisional. OpenStax menyebut kebanyakan perekonomian di dunia nyata adalah campuran, dan yang membedakan hanya seberapa jauh posisinya ke arah pasar atau ke arah komando. Contohnya negara yang membiarkan harga kopi ditentukan pasar tetapi mengatur tarif listrik.',
        },
        {
          term: 'ekonomi bawah tanah (underground economy)',
          meaning:
            'Pasar tempat pembeli dan penjual bertransaksi tanpa persetujuan pemerintah, sering disebut pasar gelap. OpenStax mencatat bahwa perekonomian yang sangat ketat diatur sering punya ekonomi bawah tanah. Contohnya barang yang dijual sembunyi-sembunyi karena harganya dibatasi atau barangnya dilarang.',
        },
        {
          term: 'globalisasi',
          meaning:
            'Hubungan budaya, politik, dan ekonomi antarmanusia di seluruh dunia yang semakin luas, menurut OpenStax. Salah satu ukurannya adalah jual beli barang, jasa, dan aset antarnegara yang terus bertambah. Contohnya mesin yang diimpor Indonesia di studi kasus sub-bab 2.3.',
        },
      ),

      h2('1. Siapa yang mengatur perekonomian'),
      p(
        'OpenStax membuka pembahasan sistem ekonomi dengan pertanyaan tentang televisi. Siapa yang memastikan jumlah televisi yang dibuat sesuai dengan yang dibutuhkan dan diinginkan masyarakat? Siapa yang memastikan jumlah pekerja di industri elektronik pas? Siapa yang memastikan televisi dibuat dengan cara terbaik? Pertanyaan yang sama bisa diajukan untuk susu di minimarket Dimas.',
      ),
      p(
        'Pertanyaan itu muncul karena kelangkaan dari sub-bab 1.1. Kalau sumber daya tidak terbatas, tidak perlu ada yang memutuskan, karena semua orang bisa mendapat semuanya. Karena sumber daya terbatas, setiap masyarakat harus punya cara untuk memutuskan, dan OpenStax menyebut setidaknya tiga cara.',
      ),
      table(
        ['Sistem', 'Siapa yang memutuskan', 'Contoh menurut OpenStax'],
        [
          [
            'Tradisional',
            'Kebiasaan turun-temurun. Pekerjaan diwariskan dalam keluarga',
            'Sebagian wilayah Asia, Afrika, dan Amerika Selatan',
          ],
          [
            'Komando',
            'Penguasa atau pemerintah',
            'Mesir kuno, kehidupan tanah feodal abad pertengahan, dan saat buku itu ditulis, Kuba serta Korea Utara',
          ],
          [
            'Pasar',
            'Banyak pembeli dan penjual, tersebar',
            'Bursa saham New York sebagai contoh pasar yang mempertemukan pembeli dan penjual',
          ],
          ['Campuran', 'Gabungan pasar dan pemerintah', 'Kebanyakan perekonomian di dunia nyata'],
        ],
        'Diringkas dari OpenStax 1.4.',
      ),

      h2('2. Ekonomi tradisional'),
      p(
        'OpenStax menyebut ekonomi tradisional sebagai sistem tertua. Kegiatan ekonomi diatur dengan cara yang selalu dilakukan sejak dulu. Pekerjaan diwariskan dalam keluarga, kebanyakan keluarga bertani dengan cara tradisional, dan apa yang dihasilkan sebagian besar dipakai sendiri. Menurut OpenStax, karena jalan hidup ditentukan tradisi, kemajuan ekonominya sedikit.',
      ),

      h2('3. Ekonomi komando'),
      p(
        'Dalam ekonomi komando, usaha ekonomi diarahkan pada tujuan yang diturunkan dari penguasa atau kelompok penguasa. OpenStax memberi contoh Mesir kuno, ketika sebagian besar kehidupan ekonomi dipakai membangun piramida untuk para firaun, dan kehidupan tanah feodal abad pertengahan, ketika tuan tanah menyediakan lahan dan perlindungan sedangkan penggarapnya menyediakan tenaga dan prajurit. OpenStax juga mencatat bahwa pada abad lalu, komunisme menekankan ekonomi komando.',
      ),
      p(
        'Menurut OpenStax, dalam ekonomi komando pemerintah menentukan barang dan jasa apa yang dibuat, berapa harganya, cara membuatnya, dan berapa upah pekerjanya. Pemerintah juga menyediakan banyak kebutuhan pokok seperti kesehatan dan pendidikan secara gratis. Dalam bahasa sub-bab 2.1, pemerintah memilih sendiri titik di kurva kemungkinan produksi untuk seluruh negara.',
      ),

      h2('4. Ekonomi pasar'),
      p(
        'Kalau ekonomi komando sangat terpusat, ekonomi pasar sangat tersebar. Menurut OpenStax, ekonomi pasar didasarkan pada usaha swasta, yaitu orang atau kelompok swasta yang memiliki dan menjalankan alat produksi. Usaha menyediakan barang dan jasa berdasarkan permintaan, dan penghasilan seseorang bergantung pada kemampuannya mengubah sumber daya, terutama tenaganya, menjadi sesuatu yang dihargai masyarakat. Semakin tinggi masyarakat menghargai hasilnya, semakin tinggi penghasilannya.',
      ),
      p(
        'Susu di minimarket Dimas adalah contoh ekonomi pasar yang bekerja. Tidak ada yang memerintah, tetapi setiap pihak menanggapi harga dan pembeli. Kalau susu sering habis, pemilik minimarket memesan lebih banyak. Kalau pesanan naik, pabrik membeli lebih banyak dari peternak. Cara harga mengatur semua keputusan itu adalah isi Bab 3 tentang permintaan dan penawaran.',
      ),

      h2('5. Hampir semua negara campuran'),
      p(
        'OpenStax menegaskan bahwa kebanyakan perekonomian di dunia nyata adalah campuran. Mereka menggabungkan unsur komando dan pasar, bahkan tradisional. Menurut OpenStax, perekonomian Amerika Serikat berada di dekat ujung pasar. Banyak negara di Eropa dan Amerika Latin juga terutama berorientasi pasar, tetapi dengan keterlibatan pemerintah yang lebih besar. Tiongkok dan Rusia, walaupun selama beberapa dasawarsa terakhir bergerak ke arah pasar, masih lebih dekat ke ujung komando.',
      ),
      p(
        'OpenStax juga mencatat bahwa pasar dan aturan pemerintah selalu terjalin. Tidak ada pasar yang benar-benar bebas. Aturan selalu menetapkan aturan main, paling tidak untuk melindungi hak milik dari pencurian, melindungi orang dari kekerasan, menegakkan kontrak, mencegah penipuan, dan memungut pajak. Sebaliknya, perekonomian yang paling bersifat komando pun tetap memakai pasar, karena jual beli tetap harus terjadi. Perekonomian yang sangat ketat diatur sering punya ekonomi bawah tanah, yaitu transaksi tanpa persetujuan pemerintah.',
      ),
      p(
        'Jadi pertanyaan yang lebih tepat bukan "pasar atau pemerintah", melainkan "seberapa banyak pasar dan seberapa banyak aturan". OpenStax menyebutnya keseimbangan antara kebebasan pasar dan aturan pemerintah. Lembaga seperti Heritage Foundation membuat indeks kebebasan ekonomi untuk mengukur posisi negara di spektrum ini, tetapi OpenStax mengingatkan bahwa indeks seperti itu hanya satu sudut pandang, dan sebagian ahli menilai pilihan kategori serta skornya bias secara politik.',
      ),

      h2('6. Globalisasi'),
      p(
        'OpenStax mencatat bahwa beberapa dasawarsa terakhir memperlihatkan kecenderungan globalisasi, yaitu hubungan budaya, politik, dan ekonomi antarmanusia yang semakin luas di seluruh dunia. Salah satu ukurannya adalah jual beli barang, jasa, dan aset antarnegara. Penyebabnya antara lain kapal kontainer dan angkutan udara yang menurunkan biaya angkut, serta komputer dan telekomunikasi yang memudahkan mengatur produksi dan penjualan jarak jauh.',
      ),
      p(
        'Globalisasi membuat pertanyaan sistem ekonomi tidak lagi hanya urusan dalam negeri. Keputusan sebuah negara tentang tarif, subsidi, atau kepemilikan usaha ikut ditentukan oleh perjanjian dagang dan oleh apa yang dilakukan negara lain. Kategori Makroekonomi membahasnya lewat perdagangan internasional dan nilai tukar.',
      ),

      h2('Coba sendiri'),
      p('Tentukan sistem ekonomi yang paling menggambarkan setiap keadaan berikut.'),
      ul(
        'Di sebuah desa, anak petani menjadi petani dan anak nelayan menjadi nelayan, dengan cara kerja yang sama seperti kakek mereka.',
        'Pemerintah menetapkan jumlah produksi dan harga jual setiap pabrik sepatu.',
        'Bu Rina menaikkan harga Latte karena antrean selalu panjang dan bahan baku naik.',
        'Sebuah negara membiarkan harga kopi ditentukan penjual dan pembeli, tetapi menetapkan tarif listrik rumah tangga.',
      ),
      table(
        ['Keadaan', 'Sistem', 'Alasannya'],
        [
          [
            'Pekerjaan diwariskan turun-temurun',
            'Tradisional',
            'Keputusan mengikuti kebiasaan, bukan harga atau perintah',
          ],
          [
            'Pemerintah menetapkan produksi dan harga',
            'Komando',
            'Keputusan datang dari pemerintah',
          ],
          ['Bu Rina menaikkan harga Latte', 'Pasar', 'Penjual menanggapi pembeli dan biaya'],
          [
            'Harga kopi bebas, tarif listrik ditetapkan',
            'Campuran',
            'Sebagian keputusan oleh pasar, sebagian oleh pemerintah',
          ],
        ],
        'Jawaban Coba sendiri.',
      ),
      p(
        'Keadaan terakhir adalah yang paling mirip dengan kebanyakan negara di dunia nyata, termasuk Indonesia. Sub-bab berikutnya membahas di mana UUD 1945 menarik garis antara keputusan pasar dan keputusan negara.',
      ),

      h2('Rangkuman'),
      ul(
        'Sistem ekonomi adalah cara masyarakat memutuskan apa yang dibuat, berapa banyak, dengan cara apa, dan siapa yang mengerjakannya.',
        'OpenStax menyebut tiga cara, yaitu tradisional, komando, dan pasar, serta campuran yang dipakai kebanyakan negara.',
        'Ekonomi komando sangat terpusat pada pemerintah, sedangkan ekonomi pasar tersebar pada banyak pembeli dan penjual swasta.',
        'Tidak ada pasar yang benar-benar bebas. Aturan selalu ada, dan perekonomian komando pun tetap memakai pasar.',
        'Pertanyaan yang tepat adalah seberapa banyak pasar dan seberapa banyak aturan. Indeks kebebasan ekonomi hanya satu sudut pandang.',
        'Globalisasi membuat pilihan sistem ekonomi sebuah negara ikut dipengaruhi negara lain.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Tiongkok adalah contoh negara yang bergerak di spektrum sistem ekonomi, dan OpenStax menyebutnya bergerak ke arah pasar selama beberapa dasawarsa terakhir walaupun masih lebih dekat ke ujung komando. Halaman ringkasan negara Bank Dunia untuk Tiongkok menyebut beberapa angka.',
      ),
      table(
        ['Pernyataan Bank Dunia', 'Angkanya'],
        [
          [
            'Rata-rata pertumbuhan PDB sejak awal reformasi dan keterbukaan 1978',
            'lebih dari 9 persen setahun',
          ],
          ['Penduduk yang keluar dari kemiskinan ekstrem', 'hampir 800 juta orang'],
          [
            'Perubahan kelompok pendapatan',
            'dari berpenghasilan rendah menjadi berpenghasilan menengah atas',
          ],
          ['Kemiskinan ekstrem', 'dihapus pada 2020'],
          [
            'Penduduk di bawah 8,30 dolar per hari (paritas daya beli 2021) pada 2024',
            '15,2 persen',
          ],
        ],
        'Bank Dunia, halaman Overview negara Tiongkok, diambil 25 November 2026.',
      ),
      p(
        'Angka-angka ini sering dipakai sebagai bukti bahwa bergerak ke arah pasar membuat sebuah negara tumbuh. Di sinilah pelajaran sub-bab 1.5 berguna. Dua hal yang terjadi bersamaan, yaitu reformasi ke arah pasar dan pertumbuhan yang cepat, belum tentu yang satu menyebabkan yang lain seluruhnya. Bank Dunia sendiri menyebut pertumbuhan Tiongkok bertumpu pada investasi dan industri yang berorientasi ekspor, dan menyebut cara itu kini sebagian besar sudah mencapai batasnya serta menimbulkan ketidakseimbangan ekonomi dan lingkungan.',
      ),
      p(
        'Yang bisa dipelajari dengan aman dari contoh ini ada dua. Pertama, sistem ekonomi bukan kotak yang dipilih sekali, melainkan posisi di spektrum yang bisa berubah. Kedua, posisi di spektrum hanyalah salah satu dari banyak hal yang menentukan nasib ekonomi sebuah negara. Pertumbuhan ekonomi dan penyebabnya dibahas tuntas di kategori Makroekonomi.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Sistem ekonomi sering dibicarakan seperti pilihan antara dua kubu yang berlawanan.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Ekonomi pasar berarti pemerintah tidak ikut campur"',
            'Kata pasar bebas terdengar seperti tanpa aturan',
            'OpenStax menegaskan tidak ada pasar yang benar-benar bebas. Hak milik, kontrak, dan pajak selalu diatur',
          ],
          [
            '"Negara komando tidak punya pasar"',
            'Pemerintah memutuskan segalanya',
            'Jual beli tetap terjadi, dan aturan yang sangat ketat sering melahirkan pasar gelap',
          ],
          [
            '"Negara yang tumbuh cepat setelah reformasi membuktikan reformasi itu satu-satunya penyebab"',
            'Urutan waktunya terlihat jelas',
            'Dua hal yang terjadi bersamaan belum tentu sebab dan akibat. Banyak faktor lain ikut bekerja',
          ],
        ],
      ),
      p(
        'Baris pertama paling sering muncul dalam perdebatan politik. Bahkan pasar yang paling bebas pun butuh negara untuk menghukum pencuri, menegakkan janji jual beli, dan mencetak uang yang dipercaya. Tanpa itu, pembeli dan penjual tidak berani bertransaksi dengan orang yang tidak mereka kenal. Perdebatan yang jujur tentang sistem ekonomi selalu berada di wilayah tengah, yaitu aturan mana yang perlu dan seberapa jauh.',
      ),
      callout(
        'tip',
        'Pertanyaan pengganti',
        'Saat mendengar perdebatan "pasar atau negara", ganti pertanyaannya menjadi "untuk barang ini, keputusan mana yang sebaiknya diserahkan ke pasar, dan aturan apa yang tetap dibutuhkan?"',
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan membaca sistem ekonomi biasanya berasal dari memasukkan negara ke kotak yang terlalu sederhana.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memasukkan setiap negara ke satu kotak murni',
            'Tabel sistem ekonomi terlihat seperti daftar pilihan',
            'Hampir semua negara campuran, dan yang berbeda hanya posisinya di spektrum',
          ],
          [
            'Menyamakan sistem ekonomi dengan sistem politik',
            'Keduanya sering dibicarakan bersamaan',
            'Sistem ekonomi menjawab siapa yang memutuskan produksi. Cara memilih pemimpin adalah pertanyaan lain',
          ],
          [
            'Memakai satu indeks sebagai kebenaran mutlak',
            'Angka indeks terlihat objektif',
            'OpenStax mengingatkan indeks seperti itu hanya satu sudut pandang dan bisa bias',
          ],
          [
            'Mengira pasar hanya tempat fisik',
            'Kata pasar sehari-hari berarti tempat berjualan',
            'Pasar adalah lembaga yang mempertemukan pembeli dan penjual, termasuk aplikasi dan bursa',
          ],
        ],
      ),
      p(
        'Baris pertama membuat banyak diskusi berputar-putar. Kalau satu orang menyebut sebuah negara "kapitalis" dan orang lain menyebutnya "sosialis", keduanya sering sedang melihat bagian perekonomian yang berbeda dari negara yang sama. Spektrum OpenStax membantu menghindari perdebatan itu, karena pertanyaannya berubah dari "kotak mana" menjadi "seberapa jauh ke arah mana, untuk bagian yang mana".',
      ),
      callout(
        'tip',
        'Lihat per bagian',
        'Saat menilai sistem ekonomi sebuah negara, periksa beberapa bagian sekaligus, misalnya harga pangan, listrik, perbankan, dan pendidikan. Posisi di spektrum sering berbeda untuk setiap bagian.',
      ),

      references(
        {
          label: '1.4 How To Organize Economies: An Overview of Economic Systems',
          href: 'https://openstax.org/books/principles-economics-3e/pages/1-4-how-to-organize-economies-an-overview-of-economic-systems',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Ekonomi tradisional, komando, pasar, dan campuran, aturan main, serta globalisasi',
        },
        {
          label: 'Overview: China',
          href: 'https://www.worldbank.org/en/country/china/overview',
          source: 'Bank Dunia',
          note: 'Pertumbuhan, kemiskinan, dan tantangan Tiongkok sejak reformasi 1978',
        },
      ),
    ],
  ),
  written(
    'sistem-ekonomi-indonesia',
    'Sistem Ekonomi Indonesia menurut Pasal 33',
    14,
    'Pasal 33 UUD 1945 sebagai dasar perekonomian Indonesia. Bunyi kelima ayatnya, tafsir Mahkamah Konstitusi atas frasa dikuasai oleh negara, prinsip demokrasi ekonomi, dan di mana Indonesia berada di spektrum sistem ekonomi.',
    [
      p(
        'Setiap bulan Bu Rina membeli biji kopi dari salah satu dari empat pemasok yang bersaing menawarkan harga terbaik. Kalau satu pemasok terlalu mahal, ia pindah ke pemasok lain. Tetapi untuk listrik kedai, ia tidak pernah memilih perusahaan. Listrik datang dari PLN, dan tarifnya ditetapkan pemerintah.',
      ),
      p(
        'Dimas pernah bertanya kenapa begitu. Biji kopi dan listrik sama-sama dibutuhkan untuk membuat Latte, tetapi yang satu dijual siapa saja dengan harga bebas, yang lain diurus negara. Jawabannya berawal dari satu pasal di Undang-Undang Dasar 1945, dan dari tafsir Mahkamah Konstitusi atas satu frasanya.',
      ),

      terms(
        {
          term: 'Pasal 33 UUD 1945',
          meaning:
            'Pasal di Bab XIV UUD 1945, berjudul Perekonomian Nasional dan Kesejahteraan Sosial, yang menjadi dasar susunan perekonomian Indonesia. Naskah asli 1945 berisi tiga ayat. Perubahan Keempat yang ditetapkan 10 Agustus 2002 menambah ayat (4) dan (5) serta mengubah judul babnya, yang dulu hanya Kesejahteraan Sosial.',
        },
        {
          term: 'asas kekeluargaan',
          meaning:
            'Frasa dalam Pasal 33 ayat (1), "Perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan." Ayat ini tidak merinci bentuk usaha atau aturan teknis, sehingga penafsirannya beragam. Kategori Teori dan Aliran Pemikiran Ekonomi membahas pemikiran tokoh di baliknya dengan sumber aslinya.',
        },
        {
          term: 'hajat hidup orang banyak',
          meaning:
            'Frasa di Pasal 33 ayat (2) untuk kebutuhan pokok yang menyangkut kehidupan banyak orang. Cabang produksi yang penting bagi negara dan yang menguasai hajat hidup orang banyak dikuasai oleh negara. Contohnya Mahkamah Konstitusi pada 2004 menilai tenaga listrik masih termasuk cabang seperti itu.',
        },
        {
          term: 'dikuasai oleh negara',
          meaning:
            'Frasa di Pasal 33 ayat (2) dan (3). Mahkamah Konstitusi menafsirkannya sebagai penguasaan dalam arti luas yang bersumber dari kedaulatan rakyat. Isinya mandat kepada negara untuk membuat kebijakan, serta melakukan pengurusan, pengaturan, pengelolaan, dan pengawasan. Frasa ini tidak sama dengan dimiliki seluruhnya oleh negara.',
        },
        {
          term: 'demokrasi ekonomi',
          meaning:
            'Dasar penyelenggaraan perekonomian nasional menurut Pasal 33 ayat (4), dengan prinsip kebersamaan, efisiensi berkeadilan, berkelanjutan, berwawasan lingkungan, kemandirian, serta menjaga keseimbangan kemajuan dan kesatuan ekonomi nasional. Ayat ini ditambahkan pada Perubahan Keempat 2002.',
        },
        {
          term: 'BUMN',
          meaning:
            'Badan Usaha Milik Negara, perusahaan yang modalnya dimiliki negara, dibaca "be u em en". Dalam tafsir Mahkamah Konstitusi, kepemilikan saham dan keterlibatan dalam manajemen BUMN adalah salah satu cara negara menjalankan fungsi pengelolaan. Contohnya PLN sebagai pengelola tenaga listrik.',
        },
        {
          term: 'unbundling',
          meaning:
            'Pemisahan sebuah usaha menjadi bagian-bagian yang dijalankan badan usaha berbeda, dibaca "anbandling". Dalam kelistrikan, bagiannya adalah pembangkit, transmisi, dan distribusi. Istilah ini muncul di putusan Mahkamah Konstitusi 2004 yang dibahas di studi kasus sub-bab ini.',
        },
      ),

      h2('1. Bunyi Pasal 33'),
      p(
        'Pasal 33 adalah salah satu dari sedikit pasal UUD 1945 yang membahas perekonomian secara langsung. Tabel berikut memuat kelima ayatnya seperti tercantum dalam naskah UUD 1945 yang dimuat JDIH BPK, beserta asal masing-masing ayat.',
      ),
      table(
        ['Ayat', 'Bunyi', 'Asal'],
        [
          [
            '(1)',
            'Perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan.',
            'Naskah asli 1945',
          ],
          [
            '(2)',
            'Cabang-cabang produksi yang penting bagi negara dan yang menguasai hajat hidup orang banyak dikuasai oleh negara.',
            'Naskah asli 1945',
          ],
          [
            '(3)',
            'Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat.',
            'Naskah asli 1945',
          ],
          [
            '(4)',
            'Perekonomian nasional diselenggarakan berdasar atas demokrasi ekonomi dengan prinsip kebersamaan, efisiensi berkeadilan, berkelanjutan, berwawasan lingkungan, kemandirian, serta dengan menjaga keseimbangan kemajuan dan kesatuan ekonomi nasional.',
            'Perubahan Keempat, 10 Agustus 2002',
          ],
          [
            '(5)',
            'Ketentuan lebih lanjut mengenai pelaksanaan pasal ini diatur dalam undang-undang.',
            'Perubahan Keempat, 10 Agustus 2002',
          ],
        ],
        'Bunyi ayat dari naskah satu naskah UUD 1945 dan naskah asli 1945 di JDIH BPK.',
      ),
      p(
        'Perhatikan bahwa pasal ini tidak menyebut kata pasar, komando, atau campuran. Pasal ini menyebut usaha bersama, cabang produksi yang dikuasai negara, dan prinsip-prinsip penyelenggaraan. Menghubungkannya dengan spektrum sistem ekonomi di sub-bab 2.5 adalah pekerjaan menafsirkan. Lembaga yang berwenang menguji undang-undang terhadap UUD 1945 adalah Mahkamah Konstitusi, dan tafsirnya muncul dalam putusan pengujian itu.',
      ),

      h2('2. Ayat (1), usaha bersama berdasar asas kekeluargaan'),
      p(
        'Ayat pertama berbicara tentang semangat susunan perekonomian, yaitu usaha bersama dan asas kekeluargaan. Ayat ini tidak menyebut bentuk usaha tertentu, tidak menyebut siapa yang boleh berusaha, dan tidak menyebut cara menentukan harga. Karena itu ayat ini lebih sering dibaca sebagai arah nilai daripada aturan teknis.',
      ),
      p(
        'Karena rumusannya umum, arti asas kekeluargaan bisa ditafsirkan dengan banyak cara, dan sub-bab ini sengaja tidak memilih satu tafsir. Pemikiran ekonomi tokoh-tokoh Indonesia yang terkait dengan ayat ini dibahas di kategori Teori dan Aliran Pemikiran Ekonomi, dengan sumber aslinya.',
      ),

      h2('3. Ayat (2) dan (3), dikuasai oleh negara'),
      p(
        'Dua ayat berikutnya memuat frasa yang paling banyak diuji di pengadilan, yaitu dikuasai oleh negara. Dalam putusan perkara Nomor 001-021-022/PUU-I/2003 tentang Undang-Undang Ketenagalistrikan, yang diucapkan 15 Desember 2004, Mahkamah Konstitusi menafsirkan frasa itu dalam arti luas. Penguasaan bersumber dari kedaulatan rakyat atas kekayaan bumi, air, dan kekayaan alam, termasuk kepemilikan publik oleh rakyat secara kolektif. Rakyat memberi mandat kepada negara untuk menjalankan lima fungsi.',
      ),
      table(
        ['Fungsi', 'Istilah dalam putusan', 'Cara menjalankannya menurut putusan'],
        [
          ['Kebijakan', 'beleid', 'Negara menetapkan arah kebijakan'],
          [
            'Pengurusan',
            'bestuursdaad',
            'Pemerintah mengeluarkan dan mencabut izin, lisensi, dan konsesi',
          ],
          [
            'Pengaturan',
            'regelendaad',
            'DPR bersama pemerintah membuat undang-undang, dan pemerintah membuat regulasi',
          ],
          [
            'Pengelolaan',
            'beheersdaad',
            'Kepemilikan saham dan keterlibatan langsung dalam manajemen BUMN atau badan hukum milik negara',
          ],
          [
            'Pengawasan',
            'toezichthoudensdaad',
            'Pemerintah mengawasi dan mengendalikan supaya penguasaan benar-benar untuk kemakmuran rakyat',
          ],
        ],
        'Putusan Mahkamah Konstitusi Nomor 001-021-022/PUU-I/2003, halaman 333.',
      ),
      p(
        'Istilah di kolom tengah adalah istilah hukum berbahasa Belanda yang ditulis Mahkamah apa adanya di dalam putusannya. Yang penting dari tabel ini, dikuasai tidak sama dengan dimiliki seluruhnya. Negara bisa menguasai sebuah cabang produksi lewat izin dan aturan, tanpa harus menjalankan setiap usahanya sendiri. Mahkamah secara tegas menolak dua tafsir yang berlawanan arah. Penguasaan tidak identik dengan pemilikan dalam arti perdata, tetapi juga tidak bisa direduksi hanya menjadi kewenangan mengatur, karena kewenangan mengatur sudah melekat pada setiap negara bahkan tanpa Pasal 33.',
      ),
      p(
        'Mahkamah juga menegaskan bahwa cabang produksi mana yang penting bagi negara atau menguasai hajat hidup orang banyak bukan daftar yang tetap. Penilaiannya terpulang kepada pemerintah bersama lembaga perwakilan rakyat, dan cabang yang suatu waktu penting bisa berubah menjadi tidak penting lagi. Mahkamah berwenang menguji penilaian itu kalau ada pihak yang merasa hak konstitusionalnya dirugikan.',
      ),

      h2('4. Ayat (4) dan (5), demokrasi ekonomi'),
      p(
        'Perubahan Keempat tahun 2002 menambahkan ayat (4), yang menyebut perekonomian nasional diselenggarakan berdasar atas demokrasi ekonomi dengan tujuh prinsip. Kebersamaan, efisiensi berkeadilan, berkelanjutan, berwawasan lingkungan, kemandirian, serta menjaga keseimbangan kemajuan dan kesatuan ekonomi nasional.',
      ),
      p(
        'Beberapa prinsip itu langsung terhubung dengan alat yang sudah kamu pelajari. Efisiensi adalah gagasan sub-bab 2.1, yaitu tidak membuang sumber daya dengan berproduksi di dalam kurva kemungkinan produksi, dan kata berkeadilan menambahkan pertanyaan tentang siapa yang menikmati hasilnya. Kemandirian bersinggungan dengan pembahasan spesialisasi dan perdagangan di sub-bab 2.2 sampai 2.4, yang memperlihatkan bahwa membuat semuanya sendiri punya biaya peluang. Bagaimana prinsip-prinsip itu ditimbang satu sama lain dalam kebijakan nyata adalah pertanyaan normatif, dan ayat (5) menyerahkan pengaturan lebih lanjutnya kepada undang-undang.',
      ),

      h2('5. Di mana Indonesia di spektrum'),
      p(
        'Kalau dibaca dengan kerangka OpenStax di sub-bab 2.5, Pasal 33 menggambarkan perekonomian campuran. Ayat (2) dan (3) menempatkan cabang produksi yang penting dan kekayaan alam di bawah penguasaan negara dalam arti luas. Untuk barang di luar itu, seperti kopi, roti, pakaian, dan jasa kedai, pasal ini tidak menuntut penguasaan negara, sehingga keputusannya sebagian besar diserahkan kepada pembeli dan penjual.',
      ),
      p(
        'Mahkamah Konstitusi sendiri dalam putusan 2004 merumuskan pertanyaannya dengan kalimat "kalau penguasaan negara dalam Pasal 33 UUD 1945 tidak anti terhadap kompetisi dan tidak anti terhadap pasar, bagaimanakah penguasaan negara menurut Pasal 33 UUD 1945 dapat dilakukan". Rumusan itu memperlihatkan bahwa yang dipersoalkan bukan pasar atau negara, melainkan cara negara menguasai sebuah cabang di tengah pasar. Ini persis pertanyaan "seberapa banyak pasar dan seberapa banyak aturan" dari sub-bab 2.5, dijawab untuk konteks Indonesia.',
      ),
      callout(
        'info',
        'Membaca dengan alat sub-bab 1.6',
        'Bunyi Pasal 33 adalah fakta yang bisa diperiksa, jadi pernyataan positif. Cabang produksi mana yang seharusnya dikuasai negara adalah pertanyaan normatif, yang menurut Mahkamah dinilai pemerintah bersama DPR dan bisa diuji Mahkamah. Memisahkan keduanya membuat perdebatan tentang Pasal 33 jauh lebih jernih.',
      ),

      h2('Coba sendiri'),
      p(
        'Tentukan fungsi penguasaan negara menurut tafsir Mahkamah Konstitusi yang paling tepat untuk setiap tindakan berikut.',
      ),
      ul(
        'Pemerintah mencabut izin sebuah perusahaan tambang.',
        'DPR bersama pemerintah membuat undang-undang tentang ketenagalistrikan.',
        'Negara memegang saham dan ikut menentukan direksi perusahaan listrik negara.',
        'Pemerintah memeriksa apakah pasokan listrik benar-benar menjangkau seluruh wilayah.',
      ),
      table(
        ['Tindakan', 'Fungsi'],
        [
          ['Mencabut izin tambang', 'Pengurusan, karena menyangkut izin, lisensi, dan konsesi'],
          [
            'Membuat undang-undang ketenagalistrikan',
            'Pengaturan, lewat kewenangan legislasi DPR bersama pemerintah',
          ],
          [
            'Memegang saham dan menentukan direksi',
            'Pengelolaan, lewat kepemilikan saham dan keterlibatan dalam manajemen BUMN',
          ],
          [
            'Memeriksa jangkauan pasokan',
            'Pengawasan, supaya penguasaan benar-benar untuk kemakmuran rakyat',
          ],
        ],
        'Jawaban Coba sendiri, berdasarkan halaman 333 putusan Mahkamah Konstitusi Nomor 001-021-022/PUU-I/2003.',
      ),
      p(
        'Perhatikan bahwa tiga dari empat tindakan itu tidak menuntut negara memiliki perusahaannya. Hanya fungsi pengelolaan yang menyangkut kepemilikan. Inilah alasan tafsir Mahkamah disebut penguasaan dalam arti luas.',
      ),

      h2('Rangkuman'),
      ul(
        'Pasal 33 UUD 1945 adalah dasar susunan perekonomian Indonesia, dengan tiga ayat asli dan dua ayat tambahan dari Perubahan Keempat 10 Agustus 2002.',
        'Ayat (1) menyebut usaha bersama berdasar asas kekeluargaan, yang lebih sering dibaca sebagai arah nilai daripada aturan teknis.',
        'Menurut Mahkamah Konstitusi, dikuasai oleh negara berarti lima fungsi, yaitu kebijakan, pengurusan, pengaturan, pengelolaan, dan pengawasan, bukan sekadar dimiliki.',
        'Cabang produksi mana yang penting dinilai pemerintah bersama DPR, bisa berubah dari waktu ke waktu, dan bisa diuji Mahkamah.',
        'Ayat (4) menyebut demokrasi ekonomi dengan prinsip kebersamaan, efisiensi berkeadilan, berkelanjutan, berwawasan lingkungan, kemandirian, dan keseimbangan.',
        'Dibaca dengan kerangka OpenStax, Pasal 33 menggambarkan perekonomian campuran, dan Mahkamah sendiri menyebut penguasaan negara tidak anti terhadap pasar.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Pada 2002, DPR dan pemerintah mengesahkan Undang-Undang Nomor 20 Tahun 2002 tentang Ketenagalistrikan. Undang-undang itu mengatur kompetisi dalam usaha listrik, dengan pembangkit, transmisi, dan distribusi yang bisa dijalankan badan usaha berbeda. Beberapa pihak mengajukan pengujian ke Mahkamah Konstitusi, dan perkaranya diberi nomor 001-021-022/PUU-I/2003.',
      ),
      p(
        'Dalam pertimbangannya, Mahkamah lebih dulu menilai apakah tenaga listrik masih cabang produksi yang penting bagi negara dan menguasai hajat hidup orang banyak. Jawabannya ya. Mahkamah lalu menilai bahwa sistem pemisahan usaha atau unbundling akan semakin membuat terpuruk BUMN, yang bermuara pada tidak terjaminnya pasokan listrik kepada semua lapisan masyarakat. Mahkamah juga mengutip keterangan ahli tentang pengalaman di Eropa, Amerika Latin, Korea, dan Meksiko, di mana menurut keterangan itu sistem unbundling tidak menguntungkan dan tidak selalu efisien.',
      ),
      p(
        'Mahkamah menilai bahwa yang bertentangan dengan UUD 1945 pada dasarnya adalah Pasal 16, Pasal 17 ayat (3), dan Pasal 68, yaitu ketentuan tentang unbundling dan kompetisi. Tetapi karena pasal-pasal itu adalah jantung undang-undang tersebut, dan cabang produksi listrik harus dipandang sebagai satu kesatuan pembangkit, transmisi, dan distribusi, seluruh undang-undang tidak dapat dipertahankan. Dalam amar putusannya, Mahkamah menyatakan Undang-Undang Nomor 20 Tahun 2002 bertentangan dengan UUD 1945 dan tidak mempunyai kekuatan hukum mengikat. Putusan itu diucapkan pada Rabu, 15 Desember 2004.',
      ),
      p(
        'Putusan yang sama juga memperlihatkan bahwa penguasaan negara tidak berarti menutup pintu bagi swasta. Mahkamah menyebut tenaga listrik harus dikelola negara melalui perusahaan negara, dan bahwa perusahaan swasta nasional atau asing dapat ikut serta apabila diajak bekerja sama oleh BUMN, misalnya lewat kemitraan, penyertaan saham, atau pinjaman modal. Mahkamah bahkan menambahkan bahwa kalau suatu saat pemerintah bersama DPR menilai listrik tidak lagi penting bagi negara, pengaturan, pengurusan, pengelolaan, dan pengawasannya dapat diserahkan kepada pasar. Kasus ini memperlihatkan Pasal 33 sebagai garis yang ditarik di tengah perekonomian campuran, dan garis itu bisa bergeser.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Pasal 33 sering dikutip, tetapi sering juga dikutip dengan arti yang lebih sempit atau lebih luas daripada bunyinya.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Dikuasai negara berarti semuanya harus dimiliki dan dijalankan BUMN"',
            'Kata dikuasai terdengar seperti dimiliki',
            'Mahkamah menafsirkannya sebagai lima fungsi. Hanya fungsi pengelolaan yang menyangkut kepemilikan saham dan manajemen',
          ],
          [
            '"Pasal 33 melarang swasta dan modal asing"',
            'Penekanan pada penguasaan negara terdengar seperti larangan',
            'Dalam putusan 2004, Mahkamah menyebut swasta nasional atau asing dapat ikut serta bila diajak bekerja sama oleh BUMN',
          ],
          [
            '"Pasal 33 tidak pernah berubah sejak 1945"',
            'Pasal ini sering dikutip sebagai warisan pendiri negara',
            'Ayat (4) dan (5) serta judul babnya berasal dari Perubahan Keempat 10 Agustus 2002',
          ],
        ],
      ),
      p(
        'Baris pertama yang paling penting untuk membaca berita. Saat sebuah kebijakan disebut "melanggar Pasal 33" atau "sesuai Pasal 33", tanyakan fungsi penguasaan mana yang sedang dibicarakan. Sebuah izin tambang adalah urusan pengurusan, sedangkan penjualan saham BUMN adalah urusan pengelolaan. Keduanya bisa dinilai dengan cara yang sangat berbeda, walaupun sama-sama menyangkut frasa dikuasai oleh negara.',
      ),
      callout(
        'warning',
        'Satu putusan, satu perkara',
        'Putusan Mahkamah Konstitusi 2004 menilai satu undang-undang tentang satu cabang produksi pada satu waktu. Putusan itu sendiri menegaskan bahwa penilaian apakah sebuah cabang penting bergantung pada cabang dan waktunya, jadi kesimpulannya tentang listrik tidak otomatis berlaku untuk cabang lain.',
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca Pasal 33 biasanya terjadi karena hanya membaca sebagian.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengutip hanya ayat (3)',
            'Ayat tentang bumi dan air adalah yang paling terkenal',
            'Ayat (2), (4), dan (5) melengkapi cara ayat (3) dibaca, terutama prinsip efisiensi berkeadilan dan pengaturan lewat undang-undang',
          ],
          [
            'Menyamakan dikuasai dengan dimiliki',
            'Dalam bahasa sehari-hari menguasai barang berarti memilikinya',
            'Tafsir Mahkamah mencakup kebijakan, izin, aturan, dan pengawasan, bukan hanya kepemilikan',
          ],
          [
            'Menganggap daftar cabang produksi penting sudah tetap',
            'Undang-undang dasar terasa tidak berubah',
            'Mahkamah menyebut cabang yang penting bisa berubah dan penilaiannya terpulang kepada pemerintah bersama DPR',
          ],
          [
            'Menyebut tafsir pribadi sebagai bunyi pasal',
            'Tafsir yang sering diulang terdengar seperti teks aslinya',
            'Bunyi pasal bisa diperiksa di naskahnya. Tafsir resmi dalam pengujian undang-undang datang dari putusan Mahkamah',
          ],
        ],
      ),
      p(
        'Baris terakhir adalah kebiasaan yang perlu dibangun sejak sekarang. Banyak tulisan tentang Pasal 33 mencampur bunyi pasal, tafsir Mahkamah, dan pendapat penulisnya dalam satu kalimat. Pembaca yang teliti memisahkan ketiganya, sama seperti memisahkan pernyataan positif dan normatif di sub-bab 1.6. Naskah pasal dan putusan Mahkamah bisa dibaca sendiri di situs resminya, dan link-nya ada di bagian rujukan.',
      ),
      callout(
        'tip',
        'Tiga lapis saat membaca Pasal 33',
        'Apa bunyi pasalnya? Apa tafsir Mahkamah Konstitusi tentangnya? Apa pendapat penulis yang sedang kamu baca? Jawab ketiganya terpisah.',
      ),

      references(
        {
          label: 'UUD 1945 dan Amandemen',
          href: 'https://peraturan.bpk.go.id/Details/101646/uud-no--',
          source: 'JDIH BPK',
          note: 'Naskah asli, Perubahan Keempat, dan satu naskah yang memuat Pasal 33',
        },
        {
          label: 'Putusan Perkara Nomor 001-021-022/PUU-I/2003',
          href: 'https://www.mkri.id/public/content/persidangan/putusan/Putusan001PUUI2003.pdf',
          source: 'Mahkamah Konstitusi',
          note: 'Tafsir dikuasai oleh negara di halaman 333 dan amar putusan tentang UU Ketenagalistrikan',
        },
        {
          label: '1.4 How To Organize Economies: An Overview of Economic Systems',
          href: 'https://openstax.org/books/principles-economics-3e/pages/1-4-how-to-organize-economies-an-overview-of-economic-systems',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Spektrum sistem ekonomi yang dipakai untuk membaca Pasal 33',
        },
      ),
    ],
  ),
];
