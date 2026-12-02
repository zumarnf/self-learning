import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Mikroekonomi — Chapter 4, five lessons.
 *
 * Monopoly and competition law: where monopoly power comes from, how a monopolist chooses output and
 * price where marginal revenue meets marginal cost, the deadweight loss it causes, natural monopoly and
 * how its price can be regulated, and Indonesia's competition law with the commission that enforces
 * it. The illustration keeps the station market of Bab 3: the station grants one operator the
 * exclusive right to sell kopi susu, the operator runs kiosks at their cheapest output so each glass
 * costs the Bab 3 long-run minimum, and demand is unchanged. Section 4.4 adds one town's water network.
 * Every constant is in plans/jalur-ekonomi/alat/grafik.py, and plans/jalur-ekonomi/hitung/mikro4.py
 * recomputes every result.
 *
 * OpenStax is cited by section title only (planning.md, K18). Real cases come from UU 13/2016 on
 * patents as amended by UU 65/2024, an FDA study of generic drug prices from December 2019, UUD 1945
 * Pasal 33, the Nobel popular explanation for 2014, UU 5/1999, and KPPU's ruling in case
 * 03/KPPU-L/2020 on cement sales in South Kalimantan.
 */
export const lessons: LessonDraft[] = [
  written(
    'sumber-kekuatan-monopoli',
    'Sumber Kekuatan Monopoli',
    11,
    'Apa itu monopoli dan kenapa ia bergantung pada tidak adanya barang pengganti yang dekat, pasar bersangkutan, empat sumber hambatan masuk yaitu hak dari hukum, penguasaan sumber daya penting, skala ekonomi, dan efek jaringan, serta Undang-Undang Paten sebagai monopoli yang sengaja diberikan negara untuk waktu terbatas.',
    [
      p(
        'Setahun setelah pujasera tenang dengan 40 kios, pengelola stasiun mengumumkan perubahan besar. Mulai bulan depan, hak menjual kopi di seluruh kawasan stasiun akan dilelang kepada satu perusahaan saja selama lima tahun. Pemenangnya, sebut saja Kopi Tunggal, akan mengambil alih kios-kios di lorong itu, dan para pemilik kios lain, termasuk Pak Hendra, harus pergi.',
      ),
      p(
        'Dimas membaca pengumuman itu dengan cemas. "Kalau penjualnya tinggal satu, harga kopi bisa dinaikkan semaunya, kan?" Bu Rina menggeleng pelan. "Bisa naik, dan hampir pasti naik. Tetapi tidak semaunya." Bab 4 menjelaskan kedua bagian jawaban Bu Rina, dimulai dari pertanyaan paling dasar, yaitu dari mana sebuah perusahaan mendapat kekuatan untuk menentukan harga.',
      ),
      callout(
        'info',
        'Angka dalam bab ini',
        'Kopi Tunggal dan lelang hak eksklusif adalah ilustrasi rekaan. Permintaan kopi susu sama dengan Bab 3, yaitu `Qd = 16.800 - 600P`, dan setiap gelas berbiaya Rp16.000, yaitu biaya total rata-rata terendah kios Pak Hendra yang sudah memuat laba normal. Undang-Undang Paten yang dibahas di studi kasus adalah peraturan resmi.',
      ),

      terms(
        {
          term: 'monopoli (monopoly)',
          meaning:
            'Bentuk pasar dengan satu penjual untuk barang yang tidak punya pengganti dekat, sehingga penjual itu menghadapi seluruh permintaan pasar. Contohnya Kopi Tunggal, satu-satunya penjual kopi di kawasan stasiun dalam ilustrasi bab ini.',
        },
        {
          term: 'penentu harga (price maker)',
          meaning:
            'Penjual yang bisa memilih harganya sendiri karena tidak ada pesaing yang menawarkan barang yang sama, tetapi tetap dibatasi oleh permintaan pembeli. Contohnya Kopi Tunggal bisa memasang Rp22.000, tetapi pada Rp28.000 tidak ada yang membeli sama sekali.',
        },
        {
          term: 'hambatan masuk (barrier to entry)',
          meaning:
            'Apa pun yang mencegah penjual baru masuk ke pasar walaupun penjual yang ada mendapat laba ekonomi. Contohnya hak eksklusif dari pengelola stasiun yang melarang orang lain menjual kopi di kawasan itu.',
        },
        {
          term: 'pasar bersangkutan (relevant market)',
          meaning:
            'Batas barang dan wilayah tempat persaingan benar-benar terjadi, yang dipakai untuk menilai apakah sebuah perusahaan punya kekuatan pasar. Contohnya kopi susu di dalam kawasan stasiun, yang bisa saja terlalu sempit kalau di luar pintu stasiun ada puluhan warung kopi.',
        },
        {
          term: 'paten (patent)',
          meaning:
            'Menurut Undang-Undang Paten setelah perubahan 2024, hak eksklusif yang diberikan oleh negara kepada inventor atas invensinya di bidang teknologi untuk jangka waktu tertentu melaksanakan sendiri invensi tersebut atau memberikan persetujuan kepada pihak lain untuk melaksanakannya. Contohnya paten atas obat baru.',
        },
        {
          term: 'efek jaringan (network effect)',
          meaning:
            'Keadaan ketika nilai sebuah produk bagi satu pemakai naik karena pemakainya bertambah banyak. Contohnya aplikasi pesan yang makin berguna justru karena teman-teman kita juga memakainya.',
        },
      ),

      h2('1. Satu penjual tanpa pengganti dekat'),
      p(
        'Di Bab 3, Pak Hendra menghadapi permintaan yang mendatar. Kalau ia menaikkan harga sedikit saja, pembelinya pindah ke kios sebelah. Kopi Tunggal berada dalam keadaan yang sama sekali berbeda. Tidak ada kios sebelah. Kalau Kopi Tunggal menaikkan harga, sebagian penumpang memang berhenti membeli, tetapi yang tetap membeli tidak punya tempat lain di kawasan stasiun. Kopi Tunggal menghadapi seluruh permintaan pasar, `Qd = 16.800 - 600P`, yang menurun.',
      ),
      p(
        'Karena itu monopolis disebut penentu harga. Tetapi kebebasannya terbatas. Permintaan tetap menentukan berapa gelas yang laku pada setiap harga. Pada Rp22.000, 3.600 gelas terjual. Pada Rp28.000, tidak ada satu gelas pun yang laku. Monopolis memilih satu titik di sepanjang kurva permintaan, bukan harga dan jumlah sekaligus sesukanya.',
      ),
      code(
        'text',
        `
        Qd pada Rp22.000 = 16.800 - 600 × 22 = 3.600 gelas
        Qd pada Rp28.000 = 16.800 - 600 × 28 = 0 gelas
        `,
        { caption: 'Permintaan yang dihadapi Kopi Tunggal. Angkanya ilustrasi.' },
      ),

      h2('2. Pasar bersangkutan'),
      p(
        'Apakah Kopi Tunggal benar-benar monopolis? Jawabannya bergantung pada batas pasarnya. Kalau di luar pintu stasiun, dua menit berjalan kaki, ada puluhan warung kopi, maka penumpang yang tidak suka harga Kopi Tunggal cukup membeli kopi di luar sebelum masuk peron. Kekuatan Kopi Tunggal jauh lebih kecil daripada yang terlihat dari dalam lorong pujasera.',
      ),
      p(
        'Batas yang sama berlaku untuk jenis barangnya. Kalau penumpang bersedia menggantinya dengan teh manis atau minuman botol, maka pasar yang relevan bukan hanya kopi susu. Lembaga pengawas persaingan menyebut batas barang dan wilayah ini pasar bersangkutan, dan sub-bab 4.5 menunjukkan bahwa menentukannya adalah langkah pertama setiap pemeriksaan. Ilustrasi bab ini menganggap penumpang tidak punya pengganti yang dekat, supaya logika monopoli terlihat jelas.',
      ),

      h2('3. Hambatan dari hukum'),
      p(
        'Laba ekonomi di Bab 3 menarik pendatang baru sampai labanya habis. Monopoli hanya bisa bertahan kalau ada sesuatu yang menghalangi pendatang itu. Hambatan yang paling jelas datang dari hukum. Hak eksklusif yang diberikan pengelola stasiun membuat pemilik kios lain tidak boleh menjual kopi di sana, berapa pun laba yang dilihatnya.',
      ),
      p(
        'Di tingkat negara, hambatan dari hukum muncul dalam bentuk izin usaha yang jumlahnya dibatasi, hak eksklusif yang diberikan lewat kontrak atau lelang, serta hak kekayaan intelektual seperti paten. Paten adalah contoh yang menarik, karena negara sengaja memberikan monopoli sementara sebagai imbalan atas penemuan. Studi kasus sub-bab ini membahas aturannya di Indonesia.',
      ),

      h2('4. Penguasaan sumber daya penting'),
      p(
        'Hambatan kedua adalah penguasaan atas sesuatu yang tidak bisa diganti. Bayangkan satu-satunya mata air yang layak diminum di sebuah pulau kecil, atau satu-satunya jalan masuk ke peron yang lewat lahan milik satu perusahaan. Siapa pun yang menguasai sumber daya seperti itu bisa menghalangi pesaing tanpa perlu aturan khusus.',
      ),
      p(
        'Hambatan seperti ini jarang bertahan selamanya. Sumber baru bisa ditemukan, teknologi pengganti bisa muncul, dan pemerintah bisa membuka akses. Tetapi selama ia ada, perusahaan yang menguasainya punya kekuatan pasar yang besar.',
      ),

      h2('5. Skala ekonomi'),
      p(
        'Hambatan ketiga datang dari biaya, dan sudah muncul di sub-bab 2.4. Kalau skala efisien minimum sebuah usaha sangat besar dibandingkan seluruh permintaan, satu perusahaan bisa melayani seluruh pasar dengan biaya per unit lebih rendah daripada dua perusahaan. Pendatang baru yang lebih kecil akan selalu menanggung biaya per unit yang lebih tinggi, sehingga ia tidak bisa bersaing.',
      ),
      p(
        'Keadaan ini disebut monopoli alamiah, karena muncul dari struktur biaya, bukan dari larangan. Jaringan pipa air minum dan jaringan listrik adalah contoh klasiknya. Sub-bab 4.4 membahasnya dengan angka, termasuk kenapa negara biasanya ikut mengatur harganya.',
      ),

      h2('6. Efek jaringan'),
      p(
        'Hambatan keempat lebih baru. Ada produk yang nilainya bagi satu pemakai bergantung pada berapa banyak orang lain yang memakainya, seperti aplikasi pesan, media sosial, atau aplikasi pemesanan kendaraan. Pengemudi pergi ke aplikasi yang penumpangnya banyak, dan penumpang memilih aplikasi yang pengemudinya banyak.',
      ),
      p(
        'Begitu satu produk unggul, keunggulannya cenderung makin besar. Pendatang baru dengan produk yang sama bagusnya tetap sulit menarik pemakai, karena pemakai pertamanya hampir tidak mendapat manfaat. Pasar seperti ini sering disebut pasar platform, dan sub-bab 4.5 menunjukkan bahwa pasar platform membuat pengawasan persaingan menjadi lebih rumit.',
      ),

      h2('Coba sendiri'),
      p(
        'Tentukan sumber hambatan masuk yang paling kuat untuk setiap keadaan berikut. Satu, obat baru yang baru saja mendapat paten. Dua, satu-satunya penyedia air bersih lewat pipa di sebuah kota. Tiga, aplikasi pemesanan ojek yang paling banyak dipakai pengemudi dan penumpang. Empat, tambang yang memiliki satu-satunya cadangan mineral tertentu di sebuah negara.',
      ),
      table(
        ['Keadaan', 'Sumber hambatan masuk'],
        [
          ['Obat baru berpaten', 'Hak dari hukum, yaitu paten'],
          ['Satu-satunya penyedia air bersih lewat pipa', 'Skala ekonomi, yaitu monopoli alamiah'],
          ['Aplikasi ojek dengan pemakai terbanyak', 'Efek jaringan'],
          ['Satu-satunya cadangan mineral tertentu', 'Penguasaan sumber daya penting'],
        ],
        'Jawaban Coba sendiri.',
      ),
      p(
        'Dalam kenyataan, satu perusahaan bisa punya beberapa hambatan sekaligus. Penyedia air bersih, misalnya, menikmati skala ekonomi sekaligus izin dari pemerintah daerah. Yang penting adalah mengenali hambatan mana yang paling sulit diatasi pendatang baru.',
      ),

      h2('Rangkuman'),
      ul(
        'Monopoli adalah satu penjual untuk barang tanpa pengganti dekat, sehingga ia menghadapi seluruh permintaan pasar yang menurun.',
        'Monopolis menentukan harga, tetapi tetap dibatasi permintaan, karena pada harga yang terlalu tinggi tidak ada yang membeli.',
        'Kekuatan monopoli bergantung pada batas pasar bersangkutan, yaitu barang dan wilayah tempat persaingan terjadi.',
        'Monopoli bertahan karena hambatan masuk, yaitu hak dari hukum, penguasaan sumber daya penting, skala ekonomi, atau efek jaringan.',
        'Paten adalah monopoli yang sengaja diberikan negara untuk waktu terbatas sebagai imbalan atas penemuan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Undang-Undang Nomor 13 Tahun 2016 tentang Paten, yang terakhir diubah dengan Undang-Undang Nomor 65 Tahun 2024, adalah contoh monopoli yang sengaja dibuat negara. Setelah perubahan 2024, Pasal 1 mendefinisikan paten sebagai hak eksklusif yang diberikan oleh negara kepada inventor atas invensinya di bidang teknologi untuk jangka waktu tertentu melaksanakan sendiri invensi tersebut atau memberikan persetujuan kepada pihak lain untuk melaksanakannya.',
      ),
      p(
        'Isi hak eksklusif itu diatur di Pasal 19. Pemegang paten berhak melaksanakan patennya, memberi izin kepada pihak lain untuk melaksanakannya, dan melarang pihak lain yang tanpa persetujuannya membuat, menggunakan, menjual, mengimpor, menyewakan, atau menyerahkan produk yang diberi paten. Dalam bahasa sub-bab ini, Pasal 19 adalah hambatan masuk yang ditulis dalam undang-undang.',
      ),
      p(
        'Yang membuat paten berbeda dari monopoli lain adalah batas waktunya. Pasal 22 menetapkan paten diberikan untuk jangka waktu 20 tahun terhitung sejak tanggal penerimaan, dan jangka waktu itu tidak dapat diperpanjang. Paten sederhana, menurut Pasal 23, berlaku 10 tahun dan juga tidak dapat diperpanjang. Setelah masa itu habis, siapa pun boleh membuat produk yang sama, dan pasar terbuka untuk persaingan.',
      ),
      p(
        'Kenapa negara mau menciptakan monopoli? Karena menemukan obat atau teknologi baru bisa sangat mahal, sedangkan menirunya setelah ditemukan sering kali murah. Tanpa perlindungan, peniru bisa langsung masuk dan harga turun sampai biaya membuatnya, sehingga penemu tidak pernah memperoleh kembali biaya penelitiannya. Paten memberi kesempatan itu, dengan harga berupa monopoli selama 20 tahun. Sub-bab 4.2 dan 4.3 menunjukkan berapa mahal harga itu bagi pembeli.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Monopoli sering dibayangkan sebagai kekuasaan tanpa batas.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Monopolis bisa memasang harga berapa pun"',
            'Tidak ada pesaing yang menahan harganya',
            'Permintaan tetap membatasi. Pada Rp28.000 tidak ada yang membeli kopi Kopi Tunggal, dan sub-bab 4.2 menunjukkan harga terbaiknya Rp22.000',
          ],
          [
            '"Perusahaan yang sangat besar pasti monopoli"',
            'Monopoli identik dengan perusahaan raksasa',
            'Monopoli soal tidak adanya pengganti dekat dan hambatan masuk, bukan ukuran. Perusahaan besar di pasar yang ramai pesaing tidak punya kekuatan monopoli',
          ],
          [
            '"Paten adalah kesalahan karena menciptakan monopoli"',
            'Monopoli terdengar selalu buruk',
            'Paten sengaja diberikan sebagai imbalan atas penemuan, dan dibatasi 20 tahun tanpa perpanjangan. Pertanyaannya adalah keseimbangan antara dorongan menemukan dan harga yang lebih mahal',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menilai kekuatan monopoli biasanya terjadi saat pasarnya tidak didefinisikan dulu.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyebut sebuah perusahaan monopolis tanpa menentukan pasarnya',
            'Perusahaan itu terlihat satu-satunya di tempat yang diamati',
            'Kekuatannya bergantung pada pasar bersangkutan. Kopi Tunggal lemah kalau ada warung kopi dua menit dari pintu stasiun',
          ],
          [
            'Mengira hambatan masuk hanya berasal dari aturan pemerintah',
            'Larangan adalah hambatan yang paling mudah dilihat',
            'Skala ekonomi, penguasaan sumber daya, dan efek jaringan juga menghalangi pendatang tanpa larangan apa pun',
          ],
          [
            'Mengira paten berlaku selamanya',
            'Merek dagang terkenal bertahan puluhan tahun',
            'Pasal 22 Undang-Undang Paten membatasi paten 20 tahun sejak tanggal penerimaan dan tidak dapat diperpanjang',
          ],
        ],
      ),

      references(
        {
          label: '9.1 How Monopolies Form: Barriers to Entry',
          href: 'https://openstax.org/books/principles-economics-3e/pages/9-1-how-monopolies-form-barriers-to-entry',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang hambatan masuk',
        },
        {
          label: 'UU No. 13 Tahun 2016 tentang Paten',
          href: 'https://peraturan.bpk.go.id/Details/37536/uu-no-13-tahun-2016',
          source: 'JDIH BPK',
          note: 'Pasal 22 dan Pasal 23 tentang jangka waktu paten dan paten sederhana',
        },
        {
          label:
            'UU No. 65 Tahun 2024 tentang Perubahan Ketiga atas Undang-Undang Nomor 13 Tahun 2016 tentang Paten',
          href: 'https://peraturan.bpk.go.id/Details/306515/uu-no-65-tahun-2024',
          source: 'JDIH BPK',
          note: 'Perubahan Pasal 1 tentang definisi paten dan Pasal 19 tentang hak eksklusif',
        },
      ),
    ],
  ),

  written(
    'laba-maksimum-monopoli',
    'Laba Maksimum Monopoli',
    11,
    'Kenapa pendapatan marginal monopolis lebih kecil daripada harga, cara monopolis memilih jumlah saat pendapatan marginal sama dengan biaya marginal lalu membaca harga dari permintaan, kenapa harga monopoli berada di bagian permintaan yang elastis, dan studi FDA tentang turunnya harga obat saat pesaing generik masuk.',
    [
      p(
        'Hari pertama Kopi Tunggal beroperasi, manajernya duduk bersama Dimas, yang kini bekerja paruh waktu di sana. Di layar laptop ada satu baris, permintaan kopi susu `Qd = 16.800 - 600P`, dan satu angka biaya, Rp16.000 per gelas. "Harga berapa yang paling menguntungkan?" tanya manajer itu. "Rp27.000? Rp20.000? Atau tetap Rp16.000 seperti dulu?"',
      ),
      p(
        'Dimas tahu satu hal dari Bab 3. Pak Hendra cukup membandingkan biaya marginal dengan harga, karena harga tidak bisa ia ubah. Kopi Tunggal berbeda. Setiap kali ingin menjual lebih banyak gelas, ia harus menurunkan harga untuk semua pembelinya. Sub-bab ini menunjukkan bagaimana satu perbedaan itu mengubah seluruh hitungan.',
      ),
      callout(
        'info',
        'Biaya Kopi Tunggal',
        'Kopi Tunggal menjalankan kios-kios seperti milik Pak Hendra, masing-masing pada 180 gelas sehari, sehingga setiap gelas berbiaya Rp16.000 berapa pun jumlah kiosnya. Biaya ini sudah memuat laba normal, jadi laba yang muncul di sub-bab ini adalah laba ekonomi. Semua angka Kopi Tunggal ilustrasi.',
      ),

      terms(
        {
          term: 'pendapatan marginal monopolis (monopolist marginal revenue)',
          meaning:
            'Tambahan pendapatan dari menjual satu unit tambahan, yang bagi monopolis lebih kecil daripada harga, karena untuk menjual unit itu harga semua unit harus diturunkan. Contohnya menurunkan harga dari Rp22.000 ke Rp20.000 menambah pendapatan hanya Rp14.000 per gelas tambahan.',
        },
        {
          term: 'aturan pendapatan marginal sama dengan biaya marginal',
          meaning:
            'Aturan bahwa perusahaan menambah produksi selama pendapatan marginal lebih besar daripada biaya marginal, dan berhenti ketika keduanya sama. Aturan ini berlaku untuk semua perusahaan. Bagi penerima harga di Bab 3, pendapatan marginal kebetulan sama dengan harga.',
        },
        {
          term: 'markup',
          meaning:
            'Selisih antara harga dan biaya marginal. Contohnya markup Kopi Tunggal Rp22.000 dikurangi Rp16.000, yaitu Rp6.000 per gelas, sedangkan markup di pujasera Bab 3 nol.',
        },
        {
          term: 'obat generik (generic drug)',
          meaning:
            'Obat dengan zat aktif yang sama dengan obat bermerek, yang dibuat produsen lain setelah perlindungan obat bermerek itu berakhir. Contohnya produsen generik yang masuk ke pasar setelah paten obat bermerek habis.',
        },
      ),

      h2('1. Menurunkan harga untuk menjual lebih banyak'),
      p(
        'Dimas menyusun tabel dengan harga yang turun Rp2.000 setiap baris. Jumlah gelas dibaca dari permintaan, dan pendapatan total adalah harga dikali jumlah gelas.',
      ),
      table(
        ['Harga', 'Gelas', 'Pendapatan total', 'Biaya total', 'Laba ekonomi'],
        [
          ['Rp26.000', '1.200', 'Rp31.200.000', 'Rp19.200.000', 'Rp12.000.000'],
          ['Rp24.000', '2.400', 'Rp57.600.000', 'Rp38.400.000', 'Rp19.200.000'],
          ['Rp22.000', '3.600', 'Rp79.200.000', 'Rp57.600.000', 'Rp21.600.000'],
          ['Rp20.000', '4.800', 'Rp96.000.000', 'Rp76.800.000', 'Rp19.200.000'],
          ['Rp18.000', '6.000', 'Rp108.000.000', 'Rp96.000.000', 'Rp12.000.000'],
          ['Rp16.000', '7.200', 'Rp115.200.000', 'Rp115.200.000', 'nol'],
        ],
        'Pendapatan, biaya, dan laba Kopi Tunggal sehari. Angkanya ilustrasi.',
      ),
      p(
        'Laba terbesar Rp21.600.000 sehari, pada harga Rp22.000 dan 3.600 gelas. Harga yang lebih tinggi menjual terlalu sedikit gelas. Harga yang lebih rendah menjual lebih banyak gelas, tetapi laba setiap gelasnya mengecil terlalu cepat. Pada Rp16.000, harga pujasera dulu, laba ekonominya nol.',
      ),

      h2('2. Pendapatan marginal lebih kecil daripada harga'),
      p(
        'Untuk memahami kenapa Rp22.000 yang terbaik, lihat apa yang terjadi saat harga diturunkan dari Rp22.000 ke Rp20.000. Kopi Tunggal menjual 1.200 gelas tambahan seharga Rp20.000, yaitu Rp24.000.000. Tetapi 3.600 gelas yang tadinya laku Rp22.000 kini juga harus dijual Rp20.000, sehingga Kopi Tunggal kehilangan Rp2.000 per gelas atas 3.600 gelas itu, yaitu Rp7.200.000.',
      ),
      code(
        'text',
        `
        tambahan dari gelas baru   = 1.200 × Rp20.000 = Rp24.000.000
        kehilangan dari gelas lama = 3.600 × Rp2.000  = Rp7.200.000
        tambahan pendapatan        = Rp24.000.000 - Rp7.200.000 = Rp16.800.000
        per gelas tambahan         = Rp16.800.000 ÷ 1.200 = Rp14.000
        `,
        {
          caption:
            'Pendapatan marginal saat harga turun dari Rp22.000 ke Rp20.000. Angkanya ilustrasi.',
        },
      ),
      p(
        'Setiap gelas tambahan memang dijual Rp20.000, tetapi menambah pendapatan hanya Rp14.000. Inilah pendapatan marginal monopolis, yang selalu lebih kecil daripada harga. Bagi Pak Hendra di Bab 3, kehilangan dari gelas lama tidak ada, karena ia bisa menjual sebanyak yang ia mau pada harga pasar. Bagi Kopi Tunggal, kehilangan itu selalu ada.',
      ),
      table(
        [
          'Harga turun ke',
          'Tambahan gelas',
          'Tambahan pendapatan',
          'Pendapatan marginal per gelas',
        ],
        [
          ['Rp26.000', '1.200', 'Rp31.200.000', 'Rp26.000'],
          ['Rp24.000', '1.200', 'Rp26.400.000', 'Rp22.000'],
          ['Rp22.000', '1.200', 'Rp21.600.000', 'Rp18.000'],
          ['Rp20.000', '1.200', 'Rp16.800.000', 'Rp14.000'],
          ['Rp18.000', '1.200', 'Rp12.000.000', 'Rp10.000'],
          ['Rp16.000', '1.200', 'Rp7.200.000', 'Rp6.000'],
        ],
        'Pendapatan marginal Kopi Tunggal pada setiap langkah harga. Angkanya ilustrasi.',
      ),
      p(
        'Untuk permintaan garis lurus seperti ini, kurva pendapatan marginal juga garis lurus yang dimulai dari titik yang sama, Rp28.000, tetapi turun dua kali lebih cepat. Permintaannya `P = 28 - Q/600`, dan pendapatan marginalnya `MR = 28 - Q/300`, keduanya dalam ribu rupiah.',
      ),

      h2('3. Pendapatan marginal sama dengan biaya marginal'),
      p(
        'Aturan yang dipakai sama dengan aturan Pak Hendra, hanya bentuknya yang lebih umum. Tambah produksi selama pendapatan marginal lebih besar daripada biaya marginal, dan berhenti ketika keduanya sama. Langkah dari 2.400 ke 3.600 gelas memberi pendapatan marginal Rp18.000, di atas biaya Rp16.000, jadi layak. Langkah dari 3.600 ke 4.800 gelas memberi Rp14.000, di bawah Rp16.000, jadi tidak layak.',
      ),
      code(
        'text',
        `
        MR = MC          28 - Q/300 = 16
        jumlah           Q = 3.600 gelas
        harga            P = 28 - 3.600/600 = 22, yaitu Rp22.000
        laba ekonomi     = (Rp22.000 - Rp16.000) × 3.600 = Rp21.600.000
        `,
        { caption: 'Jumlah dan harga terbaik Kopi Tunggal. Angkanya ilustrasi.' },
      ),
      p(
        'Perhatikan urutannya. Pertama, jumlah ditemukan di titik pendapatan marginal sama dengan biaya marginal. Kedua, harga dibaca dari kurva permintaan pada jumlah itu. Pada 3.600 gelas pendapatan marginalnya Rp16.000, tetapi harga yang bisa dipasang adalah harga tertinggi yang membuat 3.600 gelas laku, yaitu Rp22.000. Untuk membuat 3.600 gelas, Kopi Tunggal cukup menjalankan 20 kios, masing-masing 180 gelas.',
      ),
      image(
        '/images/ekonomi/laba-monopoli.png',
        'Diagram dengan jumlah gelas per hari di sumbu datar dan rupiah per gelas dalam ribu di sumbu tegak. Garis biru permintaan turun dari 28 ke 11,3 pada 10.000 gelas. Garis oranye pendapatan marginal turun dua kali lebih cepat dari 28 ke nol pada 8.400 gelas. Garis putus hitam pada 16 adalah biaya marginal dan biaya rata-rata. Pendapatan marginal memotong biaya pada 3.600 gelas, harga monopoli Rp22.000 dibaca di permintaan tepat di atasnya, dan persegi panjang biru muda di antara 16 dan 22 adalah laba ekonomi Rp21.600.000. Titik persaingan sempurna ada pada 7.200 gelas dan Rp16.000.',
        640,
        440,
        'Monopolis memilih jumlah tempat pendapatan marginal memotong biaya marginal, lalu membaca harga dari permintaan. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),

      h2('4. Bukan harga setinggi mungkin'),
      p(
        'Monopolis tidak memasang harga tertinggi yang mungkin. Ia memilih harga yang memberi laba terbesar, dan harga itu selalu berada di bagian permintaan yang elastis. Pengantar sub-bab 4.1 menunjukkan bahwa di tengah garis permintaan lurus, elastisitasnya tepat satu. Untuk permintaan kawasan stasiun, titik itu ada di Rp14.000. Di bawah harga itu permintaan inelastis, dan pendapatan marginalnya negatif, sehingga monopolis tidak pernah memilih harga di sana.',
      ),
      code(
        'text',
        `
        elastisitas pada Rp22.000 = 600 × 22 ÷ 3.600 = sekitar 3,67
        `,
        { caption: 'Permintaan pada harga monopoli elastis, di atas satu. Angkanya ilustrasi.' },
      ),
      p(
        'Pada Rp22.000 elastisitasnya sekitar 3,67, jauh di atas satu. Ini memberi pelajaran yang berguna saat membaca berita. Kalau sebuah perusahaan yang dicurigai punya kekuatan monopoli menghadapi permintaan yang inelastis pada harga yang sedang berlaku, ia hampir pasti belum memakai seluruh kekuatannya, atau ada sesuatu yang menahannya, misalnya aturan harga atau ancaman pendatang baru.',
      ),

      h2('5. Monopolis tidak punya kurva penawaran'),
      p(
        'Di Bab 3, kurva penawaran Pak Hendra adalah kurva biaya marginalnya, karena untuk setiap harga ia hanya menjawab berapa gelas yang dibuat. Monopolis tidak menjawab pertanyaan itu. Ia memilih harga dan jumlah sekaligus dari kurva permintaan. Kalau bentuk permintaannya berubah, harga terbaiknya bisa berubah walaupun biayanya sama. Karena itu tidak ada kurva penawaran monopoli dalam arti Bab 3.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan Kopi Tunggal menemukan pemasok susu yang lebih murah, sehingga biaya per gelas turun dari Rp16.000 menjadi Rp14.000. Dengan permintaan yang sama, berapa jumlah, harga, dan laba terbaiknya? Berapa harga turun dibandingkan penurunan biayanya?',
      ),
      code(
        'text',
        `
        MR = MC          28 - Q/300 = 14, jadi Q = 4.200 gelas
        harga            P = 28 - 4.200/600 = 21, yaitu Rp21.000
        laba ekonomi     = (Rp21.000 - Rp14.000) × 4.200 = Rp29.400.000
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Jumlah terbaiknya 4.200 gelas, harganya Rp21.000, dan labanya Rp29.400.000 sehari. Biaya turun Rp2.000, tetapi harga hanya turun Rp1.000. Untuk permintaan garis lurus seperti ini, monopolis meneruskan separuh penurunan biaya kepada pembeli dan menyimpan separuhnya sebagai laba. Di pujasera dengan banyak kios, persaingan akan mendorong harga turun sebesar seluruh penurunan biaya dalam jangka panjang.',
      ),

      h2('Rangkuman'),
      ul(
        'Monopolis harus menurunkan harga untuk semua pembeli bila ingin menjual lebih banyak, sehingga pendapatan marginalnya lebih kecil daripada harga.',
        'Jumlah terbaik monopolis ada di titik pendapatan marginal sama dengan biaya marginal, dan harganya dibaca dari kurva permintaan.',
        'Harga monopoli berada di atas biaya marginal, dan selisihnya disebut markup.',
        'Monopolis selalu memilih bagian permintaan yang elastis, bukan harga setinggi mungkin.',
        'Monopolis tidak punya kurva penawaran, karena harga dan jumlahnya bergantung pada bentuk permintaan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Obat berpaten adalah contoh nyata monopoli yang bisa diukur. Selama paten berlaku, hanya pemegang paten yang boleh menjual obat itu. Begitu paten berakhir, produsen obat generik boleh masuk. U.S. Food and Drug Administration, badan pengawas obat Amerika Serikat, menerbitkan studi pada Desember 2019 yang membandingkan harga obat generik dengan harga obat bermerek sebelum ada persaingan.',
      ),
      p(
        'Studi itu memakai semua produk obat yang mendapat pesaing generik pertama antara 2015 dan 2017, dan dua sumber harga grosir, yaitu harga rata-rata produsen yang dilaporkan kepada pemerintah, atau AMP, dan harga berdasarkan faktur pembelian apotek.',
      ),
      table(
        [
          'Jumlah produsen generik',
          'Penurunan harga dengan data AMP',
          'Penurunan harga dengan data faktur',
        ],
        [
          ['1', '39 persen', '31 persen'],
          ['2', '54 persen', '44 persen'],
          ['4', '79 persen', '73 persen'],
          ['6 atau lebih', 'lebih dari 95 persen', 'lebih dari 95 persen'],
        ],
        'Penurunan harga obat generik dibandingkan harga obat bermerek sebelum persaingan. Sumber FDA, Generic Competition and Drug Prices, Desember 2019.',
      ),
      p(
        'Angka terakhir paling mencolok. Dengan enam produsen atau lebih, harga generik kurang dari 5 persen harga obat bermerek sebelum ada persaingan. Artinya selama masih dijual satu pemegang paten, harganya lebih dari 20 kali harga yang terbentuk saat persaingan ramai. Inilah markup monopoli dalam skala nyata. Pola penurunannya juga sesuai dengan sub-bab ini dan Bab 3. Satu pesaing belum cukup menurunkan harga sampai dekat biaya, tetapi setiap pesaing tambahan mendorongnya lebih dekat.',
      ),
      p(
        'Angka ini perlu dibaca dengan dua catatan. Pertama, harga obat bermerek juga harus menutup biaya penelitian yang dikeluarkan sebelum obat itu ada, yang tidak ditanggung produsen generik. Itulah alasan paten diberikan, seperti di sub-bab 4.1. Kedua, angkanya adalah harga grosir di Amerika Serikat, sehingga tidak bisa langsung dipakai untuk harga obat di apotek Indonesia.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Perilaku monopolis sering ditebak dari kekuatannya, bukan dari hitungannya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Monopolis selalu memasang harga setinggi mungkin"',
            'Tidak ada pesaing yang menahannya',
            'Pada Rp28.000 tidak ada yang membeli. Laba terbesar Kopi Tunggal justru pada Rp22.000',
          ],
          [
            '"Monopolis juga berproduksi sampai harga sama dengan biaya marginal"',
            'Aturan itu yang dipelajari di Bab 3',
            'Monopolis berhenti saat pendapatan marginal sama dengan biaya marginal. Harganya Rp22.000, jauh di atas biaya marginal Rp16.000',
          ],
          [
            '"Kalau biayanya turun, monopolis menurunkan harga sebesar penurunan biaya"',
            'Di pasar persaingan, harga mengikuti biaya',
            'Dalam Coba sendiri, biaya turun Rp2.000 tetapi harga hanya turun Rp1.000',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung monopoli biasanya terjadi saat kurva yang dibaca tertukar.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyamakan pendapatan marginal monopolis dengan harga',
            'Untuk Pak Hendra keduanya memang sama',
            'Bagi monopolis, pendapatan marginal selalu di bawah harga. Saat harga turun ke Rp20.000, pendapatan marginalnya hanya Rp14.000',
          ],
          [
            'Membaca harga dari kurva pendapatan marginal',
            'Jumlahnya ditemukan di kurva itu',
            'Harga dibaca dari kurva permintaan. Pada 3.600 gelas pendapatan marginalnya Rp16.000, tetapi harganya Rp22.000',
          ],
          [
            'Mengurangkan laba normal sekali lagi dari laba Kopi Tunggal',
            'Laba Rp21.600.000 terlihat terlalu besar',
            'Biaya Rp16.000 per gelas sudah memuat laba normal, jadi Rp21.600.000 adalah laba ekonomi, kelebihan di atas laba normal',
          ],
        ],
      ),

      references(
        {
          label: '9.2 How a Profit-Maximizing Monopoly Chooses Output and Price',
          href: 'https://openstax.org/books/principles-economics-3e/pages/9-2-how-a-profit-maximizing-monopoly-chooses-output-and-price',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang keputusan harga dan jumlah monopolis',
        },
        {
          label: 'Generic Competition and Drug Prices',
          href: 'https://www.fda.gov/about-fda/center-drug-evaluation-and-research-cder/generic-competition-and-drug-prices',
          source: 'U.S. Food and Drug Administration',
          note: 'Halaman studi harga obat generik, termasuk laporan Desember 2019 tentang harga menurut jumlah produsen generik',
        },
      ),
    ],
  ),

  written(
    'deadweight-loss-monopoli',
    'Deadweight Loss Monopoli',
    11,
    'Siapa yang dirugikan saat pasar dikuasai satu penjual. Surplus konsumen yang berpindah menjadi laba, deadweight loss dari gelas yang tidak pernah dibuat, perburuan rente lewat lelang hak eksklusif, batas harga sebagai salah satu obatnya, dan aturan pelaksanaan paten oleh pemerintah untuk produk farmasi yang mahal.',
    [
      p(
        'Sebulan setelah Kopi Tunggal beroperasi, Dimas membandingkan dua catatan. Dulu, dengan 40 kios, pujasera menjual 7.200 gelas sehari seharga Rp16.000. Sekarang Kopi Tunggal menjual 3.600 gelas seharga Rp22.000. Separuh penumpang yang dulu membeli kopi setiap pagi kini lewat begitu saja.',
      ),
      p(
        '"Penumpang yang masih membeli membayar Rp6.000 lebih mahal," kata Dimas. "Tetapi yang berhenti membeli lebih aneh lagi. Mereka mau membayar lebih dari Rp16.000, biaya membuat kopinya juga Rp16.000, tetapi kopinya tidak pernah dibuat." Sub-bab ini mengukur kedua kerugian itu dengan alat surplus dari Pengantar Bab 5.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Surplus dihitung dari permintaan `Qd = 16.800 - 600P`, yang mencapai nol pada Rp28.000, dan biaya Rp16.000 per gelas. Pembandingnya adalah keseimbangan jangka panjang pujasera di Bab 3. Undang-Undang Paten di studi kasus adalah peraturan resmi.',
      ),

      terms(
        {
          term: 'deadweight loss',
          meaning:
            'Bagian surplus total yang hilang karena transaksi yang saling menguntungkan tidak terjadi, seperti di Pengantar sub-bab 5.4. Contohnya Rp10.800.000 sehari dari 3.600 gelas yang tidak lagi dibuat setelah pasar dikuasai Kopi Tunggal.',
        },
        {
          term: 'perpindahan surplus (surplus transfer)',
          meaning:
            'Bagian surplus konsumen yang tidak hilang, tetapi berpindah menjadi laba penjual karena harga lebih tinggi. Contohnya Rp6.000 per gelas atas 3.600 gelas, yaitu Rp21.600.000 sehari.',
        },
        {
          term: 'perburuan rente (rent seeking)',
          meaning:
            'Pengeluaran sumber daya untuk memperoleh atau mempertahankan hak istimewa yang memberi laba monopoli, bukan untuk membuat barang yang lebih banyak atau lebih baik. Contohnya perusahaan yang menghabiskan uang dan waktu untuk memenangkan lelang hak eksklusif menjual kopi.',
        },
        {
          term: 'batas harga (price cap)',
          meaning:
            'Harga tertinggi yang boleh dipasang penjual, yang ditetapkan pihak yang berwenang. Contohnya pengelola stasiun yang mewajibkan Kopi Tunggal menjual paling mahal Rp19.000.',
        },
        {
          term: 'pelaksanaan paten oleh pemerintah',
          meaning:
            'Menurut Undang-Undang Paten, keadaan ketika pemerintah melaksanakan sendiri sebuah paten di Indonesia, antara lain karena kebutuhan mendesak untuk kepentingan masyarakat, dengan memberikan imbalan yang wajar kepada pemegang paten. Contohnya untuk produk farmasi yang harganya mahal.',
        },
      ),

      h2('1. Surplus sebelum dan sesudah'),
      p(
        'Di pujasera dengan 40 kios, seluruh surplus total menjadi surplus konsumen, karena laba ekonomi kios nol. Setelah Kopi Tunggal menguasai pasar, surplus itu terbagi tiga.',
      ),
      table(
        ['Keadaan', 'Harga', 'Gelas', 'Surplus konsumen', 'Laba ekonomi', 'Deadweight loss'],
        [
          ['Persaingan sempurna, 40 kios', 'Rp16.000', '7.200', 'Rp43.200.000', 'nol', 'nol'],
          [
            'Monopoli, Kopi Tunggal',
            'Rp22.000',
            '3.600',
            'Rp10.800.000',
            'Rp21.600.000',
            'Rp10.800.000',
          ],
        ],
        'Surplus pasar kopi susu kawasan stasiun sehari. Angkanya ilustrasi.',
      ),
      code(
        'text',
        `
        surplus konsumen monopoli = 1/2 × 3.600 × (Rp28.000 - Rp22.000) = Rp10.800.000
        laba ekonomi              = (Rp22.000 - Rp16.000) × 3.600 = Rp21.600.000
        deadweight loss           = 1/2 × (7.200 - 3.600) × (Rp22.000 - Rp16.000) = Rp10.800.000
        jumlah ketiganya          = Rp43.200.000, sama dengan surplus konsumen saat persaingan
        `,
        { caption: 'Pembagian surplus setelah pasar dikuasai satu penjual. Angkanya ilustrasi.' },
      ),

      h2('2. Sebagian berpindah, sebagian hilang'),
      image(
        '/images/ekonomi/dwl-monopoli.png',
        'Diagram dengan jumlah gelas per hari di sumbu datar dan rupiah per gelas dalam ribu di sumbu tegak. Garis biru permintaan turun dari 28. Garis putus hitam pada 16 adalah biaya. Segitiga biru muda di antara 22 dan permintaan, dari nol sampai 3.600 gelas, adalah surplus konsumen Rp10.800.000. Persegi panjang oranye muda di antara 16 dan 22 adalah laba Rp21.600.000. Segitiga berarsir dari 3.600 sampai 7.200 gelas di antara permintaan dan biaya adalah deadweight loss Rp10.800.000.',
        640,
        440,
        'Monopoli memindahkan sebagian surplus konsumen menjadi laba dan menghilangkan sebagian lainnya. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),
      p(
        'Dari Rp43.200.000 surplus konsumen saat persaingan, Rp10.800.000 masih dinikmati pembeli. Rp21.600.000 berpindah ke Kopi Tunggal sebagai laba, karena 3.600 pembeli yang tersisa membayar Rp6.000 lebih mahal. Perpindahan ini merugikan pembeli dan menguntungkan penjual dengan jumlah yang sama, sehingga bagi masyarakat secara keseluruhan tidak ada yang hilang, hanya pembagiannya yang berubah.',
      ),
      p(
        'Rp10.800.000 sisanya tidak dinikmati siapa pun. Itulah deadweight loss, segitiga berarsir di diagram. Bentuknya sama dengan deadweight loss pajak di Pengantar sub-bab 5.4, dan penyebabnya juga mirip, yaitu harga yang dibayar pembeli lebih tinggi daripada biaya membuat barangnya.',
      ),

      h2('3. Gelas yang tidak pernah dibuat'),
      p(
        'Deadweight loss berasal dari 3.600 gelas yang dulu dibuat dan kini tidak lagi. Penumpang yang dulu membeli gelas-gelas itu bersedia membayar antara Rp16.000 dan Rp22.000. Membuat setiap gelas itu berbiaya Rp16.000. Kalau gelas itu dibuat dan dijual pada harga di antara kedua angka, pembeli dan penjual sama-sama untung. Tetapi Kopi Tunggal tidak mau menurunkan harga untuk menjualnya, karena penurunan harga juga berlaku untuk 3.600 gelas lainnya.',
      ),
      p(
        'Dalam bahasa sub-bab 3.5, monopoli tidak efisien secara alokatif. Pada jumlah 3.600 gelas, nilai gelas terakhir bagi pembeli Rp22.000, jauh di atas biaya marginalnya Rp16.000. Masih ada gelas yang lebih bernilai daripada biayanya, tetapi tidak dibuat.',
      ),

      h2('4. Perburuan rente'),
      p(
        'Hak eksklusif menjual kopi di stasiun bernilai sangat besar, karena siapa pun yang memegangnya bisa mendapat laba ekonomi Rp21.600.000 sehari. Dalam lelang, perusahaan-perusahaan akan bersaing menawar hak itu, dan tawaran tertingginya bisa mendekati laba tersebut. Dengan begitu, laba monopoli itu berpindah lagi, dari pembeli kopi ke pemenang lelang, lalu ke pengelola stasiun yang melelang.',
      ),
      p(
        'Masalahnya, perusahaan juga bisa mengeluarkan sumber daya untuk memenangkan hak istimewa itu, misalnya biaya pengacara, perundingan, dan pendekatan kepada pengambil keputusan. Pengeluaran seperti ini tidak menambah satu gelas kopi pun. Ekonom menyebutnya perburuan rente, dan menganggapnya sebagai kerugian tambahan di atas deadweight loss. Ilustrasi ini sengaja memakai lelang terbuka, karena lelang yang terbuka setidaknya membuat laba monopoli itu diterima pengelola stasiun, bukan hilang dalam pendekatan yang tertutup.',
      ),

      h2('5. Batas harga sebagai salah satu obat'),
      p(
        'Misalkan pengelola stasiun, setelah mendengar keluhan penumpang, mewajibkan Kopi Tunggal menjual paling mahal Rp19.000. Pada harga itu, 5.400 gelas diminta. Karena biaya setiap gelas Rp16.000, masih di bawah Rp19.000, Kopi Tunggal tetap untung menjual semua gelas yang diminta, dan ia membuatnya dengan 30 kios.',
      ),
      table(
        ['Keadaan', 'Harga', 'Gelas', 'Surplus konsumen', 'Laba ekonomi', 'Deadweight loss'],
        [
          [
            'Monopoli tanpa batas harga',
            'Rp22.000',
            '3.600',
            'Rp10.800.000',
            'Rp21.600.000',
            'Rp10.800.000',
          ],
          [
            'Batas harga Rp19.000',
            'Rp19.000',
            '5.400',
            'Rp24.300.000',
            'Rp16.200.000',
            'Rp2.700.000',
          ],
        ],
        'Akibat batas harga Rp19.000 bagi pasar kopi susu stasiun. Angkanya ilustrasi.',
      ),
      p(
        'Batas harga menurunkan deadweight loss dari Rp10.800.000 menjadi Rp2.700.000, dan memindahkan sebagian laba kembali ke pembeli. Batas harga di bawah harga monopoli justru membuat monopolis menjual lebih banyak, kebalikan dari harga maksimum di pasar persaingan di Pengantar sub-bab 5.2 yang menimbulkan kekurangan. Bedanya, di sini harga semula lebih tinggi daripada biaya karena kekuatan pasar, bukan karena keseimbangan permintaan dan penawaran.',
      ),
      p(
        'Tetapi batas harga butuh satu informasi yang sulit didapat, yaitu biaya sebenarnya. Kalau pengelola stasiun menetapkan batas di bawah Rp16.000, Kopi Tunggal merugi dan bisa berhenti berjualan. Sub-bab 4.4 membahas masalah informasi ini lewat teori Jean Tirole.',
      ),

      h2('6. Kenapa sebagian monopoli tetap dibiarkan'),
      p(
        'Kalau monopoli menimbulkan deadweight loss, kenapa tidak semuanya dihapus? Karena sebagian monopoli memberi sesuatu sebagai gantinya. Paten menimbulkan deadweight loss selama 20 tahun, tetapi tanpa paten sebagian obat dan teknologi mungkin tidak pernah ditemukan. Monopoli alamiah di sub-bab 4.4 lebih murah dilayani satu perusahaan daripada beberapa. Pertanyaan kebijakannya jarang berupa monopoli atau tidak, melainkan bagaimana mengurangi kerugiannya tanpa kehilangan manfaatnya.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan batas harganya diturunkan lagi menjadi Rp17.000. Berapa gelas yang dijual, dan berapa surplus konsumen, laba ekonomi, serta deadweight loss-nya?',
      ),
      code(
        'text',
        `
        gelas            Qd = 16.800 - 600 × 17 = 6.600
        surplus konsumen = 1/2 × 6.600 × (Rp28.000 - Rp17.000) = Rp36.300.000
        laba ekonomi     = (Rp17.000 - Rp16.000) × 6.600 = Rp6.600.000
        deadweight loss  = 1/2 × (7.200 - 6.600) × (Rp17.000 - Rp16.000) = Rp300.000
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Dengan batas Rp17.000, Kopi Tunggal menjual 6.600 gelas. Surplus konsumen naik menjadi Rp36.300.000, laba ekonominya turun menjadi Rp6.600.000, dan deadweight loss tinggal Rp300.000. Jumlah ketiganya tetap Rp43.200.000. Semakin dekat batas harga ke biaya Rp16.000, semakin kecil kerugian monopoli, selama batas itu tidak turun di bawah biaya.',
      ),

      h2('Rangkuman'),
      ul(
        'Monopoli memindahkan sebagian surplus konsumen menjadi laba penjual, dan perpindahan itu mengubah pembagian, bukan jumlah.',
        'Monopoli juga menghilangkan sebagian surplus, yaitu deadweight loss, dari barang yang lebih bernilai daripada biayanya tetapi tidak dibuat.',
        'Hak istimewa yang memberi laba monopoli bisa diperebutkan, dan sumber daya yang dihabiskan untuk itu disebut perburuan rente.',
        'Batas harga di antara biaya dan harga monopoli menambah jumlah yang dijual dan mengecilkan deadweight loss.',
        'Sebagian monopoli dibiarkan karena memberi manfaat, seperti dorongan menemukan lewat paten, sehingga kebijakannya mencari keseimbangan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Undang-Undang Paten mengakui bahwa monopoli atas obat bisa membuat sebagian orang tidak mampu membelinya, dan menyediakan jalan keluar. Setelah diubah dengan Undang-Undang Nomor 65 Tahun 2024, Pasal 109 menyatakan bahwa pemerintah dapat melaksanakan sendiri paten di Indonesia berdasarkan pertimbangan yang berkaitan dengan pertahanan dan keamanan negara atau kebutuhan mendesak untuk kepentingan masyarakat.',
      ),
      p(
        'Pelaksanaan itu dilakukan secara terbatas, diutamakan untuk memenuhi kebutuhan dalam negeri, bersifat nonkomersial, dan ditetapkan dengan peraturan presiden. Pasal 111 setelah perubahan menyebut, untuk kebutuhan mendesak itu, antara lain produk farmasi, alat kesehatan, dan bioteknologi yang harganya mahal atau diperlukan untuk menanggulangi penyakit yang dapat mengakibatkan kematian mendadak dalam jumlah banyak, kecacatan yang signifikan, atau kedaruratan kesehatan masyarakat.',
      ),
      p(
        'Pemegang paten tidak kehilangan semuanya. Pasal 115 mengatur bahwa pelaksanaan paten oleh pemerintah dilakukan dengan memberikan imbalan yang wajar kepada pemegang paten. Dalam bahasa sub-bab ini, aturan ini adalah cara mengecilkan deadweight loss monopoli untuk barang yang paling penting, yaitu dengan membuat produk lebih terjangkau bagi pasien yang tidak mampu membayar harga monopoli, sambil tetap memberi imbalan kepada penemunya supaya dorongan untuk menemukan tidak hilang sama sekali.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kerugian monopoli sering dihitung hanya dari harga yang lebih mahal.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Kerugian monopoli adalah seluruh laba monopolis"',
            'Laba itu diambil dari kantong pembeli',
            'Laba Rp21.600.000 adalah perpindahan dari pembeli ke penjual. Kerugian bagi masyarakat secara keseluruhan adalah deadweight loss Rp10.800.000',
          ],
          [
            '"Yang dirugikan monopoli hanya orang yang tetap membeli"',
            'Merekalah yang membayar lebih mahal',
            'Penumpang yang berhenti membeli juga dirugikan. Mereka bersedia membayar lebih dari biayanya, tetapi kopinya tidak lagi dibuat',
          ],
          [
            '"Batas harga selalu menimbulkan kekurangan barang"',
            'Itu yang terjadi pada harga maksimum di Pengantar sub-bab 5.2',
            'Di pasar monopoli, batas harga di atas biaya justru menambah jumlah yang dijual, dari 3.600 menjadi 5.400 gelas pada batas Rp19.000',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung deadweight loss biasanya terjadi saat titik pembandingnya salah.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung deadweight loss sampai pendapatan marginal',
            'Kurva pendapatan marginal ada di diagram yang sama',
            'Segitiganya dibatasi permintaan dan biaya marginal, dari 3.600 sampai 7.200 gelas, bukan dari kurva pendapatan marginal',
          ],
          [
            'Memakai harga monopoli sebagai alas segitiga surplus konsumen persaingan',
            'Harga monopoli yang sedang berlaku',
            'Surplus konsumen saat persaingan memakai harga Rp16.000 dan 7.200 gelas, sehingga hasilnya Rp43.200.000',
          ],
          [
            'Menetapkan batas harga tanpa memeriksa biaya',
            'Harga yang lebih rendah terdengar selalu lebih baik',
            'Batas di bawah biaya Rp16.000 membuat penjual merugi dan bisa berhenti berjualan, sehingga pembeli tidak mendapat apa pun',
          ],
        ],
      ),

      references(
        {
          label: '9.2 How a Profit-Maximizing Monopoly Chooses Output and Price',
          href: 'https://openstax.org/books/principles-economics-3e/pages/9-2-how-a-profit-maximizing-monopoly-chooses-output-and-price',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama, termasuk kerugian akibat monopoli',
        },
        {
          label:
            'UU No. 65 Tahun 2024 tentang Perubahan Ketiga atas Undang-Undang Nomor 13 Tahun 2016 tentang Paten',
          href: 'https://peraturan.bpk.go.id/Details/306515/uu-no-65-tahun-2024',
          source: 'JDIH BPK',
          note: 'Perubahan Pasal 109 dan Pasal 111 tentang pelaksanaan paten oleh pemerintah',
        },
        {
          label: 'UU No. 13 Tahun 2016 tentang Paten',
          href: 'https://peraturan.bpk.go.id/Details/37536/uu-no-13-tahun-2016',
          source: 'JDIH BPK',
          note: 'Pasal 115 tentang imbalan yang wajar kepada pemegang paten',
        },
      ),
    ],
  ),

  written(
    'monopoli-alamiah',
    'Monopoli Alamiah dan Peran Negara',
    12,
    'Pasar yang paling murah dilayani satu perusahaan karena biaya tetapnya sangat besar, kenapa dua jaringan pipa lebih mahal daripada satu, tiga cara mengatur harga monopoli alamiah beserta untung ruginya, masalah informasi yang dihadapi pengatur, Pasal 33 UUD 1945, dan teori regulasi Jean Tirole dari penjelasan Nobel 2014.',
    [
      p(
        'Kota tempat cabang Bogor Kopi Pagi berada sedang ramai membicarakan air bersih. Seorang pengusaha mengusulkan membangun jaringan pipa kedua, supaya perusahaan air minum yang sekarang punya pesaing dan tarif turun. Bu Rina, yang kedainya memakai banyak air, mengikuti perdebatan itu dengan serius.',
      ),
      p(
        '"Bukankah persaingan selalu menurunkan harga?" tanya Dimas. Bu Rina mengingat Bab 3. "Untuk kios kopi, ya. Tetapi kios kopi bisa dibuka dengan modal kecil. Jaringan pipa harus menjangkau setiap rumah sebelum setetes air pun terjual." Sub-bab ini menjelaskan kenapa sebagian pasar justru paling murah dilayani satu perusahaan, dan apa artinya bagi cara harga diatur.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Jaringan air minum kota ini adalah ilustrasi rekaan dengan biaya tetap Rp40.000.000 sehari, biaya marginal Rp1.000 per meter kubik, dan permintaan `Q = 60.000 - 10P`, dengan P dalam rupiah per meter kubik. Pasal 33 UUD 1945 dan penjelasan Nobel 2014 di studi kasus adalah sumber resmi.',
      ),

      terms(
        {
          term: 'monopoli alamiah (natural monopoly)',
          meaning:
            'Pasar yang dapat dilayani satu perusahaan dengan biaya total lebih rendah daripada dua perusahaan atau lebih, biasanya karena biaya tetapnya sangat besar dibandingkan biaya marginalnya. Contohnya jaringan pipa air minum sebuah kota.',
        },
        {
          term: 'harga sama dengan biaya rata-rata (average cost pricing)',
          meaning:
            'Aturan yang menetapkan harga setinggi biaya rata-rata, sehingga perusahaan tidak rugi dan tidak mendapat laba ekonomi. Contohnya tarif air Rp2.000 per meter kubik dengan 40.000 meter kubik sehari.',
        },
        {
          term: 'harga sama dengan biaya marginal (marginal cost pricing)',
          meaning:
            'Aturan yang menetapkan harga setinggi biaya marginal, sehingga tidak ada deadweight loss, tetapi perusahaan monopoli alamiah merugi sebesar biaya tetapnya. Contohnya tarif air Rp1.000 per meter kubik yang membutuhkan subsidi Rp40.000.000 sehari.',
        },
        {
          term: 'informasi asimetris (asymmetric information)',
          meaning:
            'Keadaan ketika satu pihak tahu lebih banyak daripada pihak lain. Dalam regulasi, perusahaan lebih tahu biayanya sendiri daripada pengatur. Contohnya pengatur tarif air yang tidak tahu pasti berapa biaya pemeliharaan pipa yang sebenarnya.',
        },
        {
          term: 'batas atas harga (price cap)',
          meaning:
            'Aturan yang menetapkan harga tertinggi tanpa mengatur laba secara langsung, sehingga perusahaan boleh menyimpan penghematan biaya. Contohnya batas harga Rp19.000 untuk Kopi Tunggal di sub-bab 4.3.',
        },
      ),

      h2('1. Biaya tetap besar, biaya marginal kecil'),
      p(
        'Sebelum air pertama mengalir, perusahaan air minum harus membangun instalasi penjernih, menara air, dan pipa yang menjangkau setiap jalan. Dalam ilustrasi ini, seluruh biaya itu dihitung Rp40.000.000 sehari. Setelah jaringannya ada, mengalirkan satu meter kubik tambahan hanya butuh listrik pompa dan bahan penjernih, sekitar Rp1.000.',
      ),
      table(
        ['Air per hari', 'Biaya total', 'Biaya rata-rata per meter kubik'],
        [
          ['25.000 m³', 'Rp65.000.000', 'Rp2.600'],
          ['40.000 m³', 'Rp80.000.000', 'Rp2.000'],
          ['50.000 m³', 'Rp90.000.000', 'Rp1.800'],
        ],
        'Biaya jaringan air minum satu kota. Angkanya ilustrasi.',
      ),
      p(
        'Biaya rata-rata terus turun selama air yang dialirkan bertambah, karena biaya tetap yang sangat besar dibagi ke lebih banyak meter kubik. Dalam bahasa sub-bab 2.4, skala efisien minimumnya lebih besar daripada seluruh permintaan kota. Seberapa pun banyak air yang diminta warga, satu jaringan yang lebih besar selalu lebih murah per meter kubik.',
      ),

      h2('2. Kenapa dua jaringan lebih mahal daripada satu'),
      p(
        'Kembali ke usul pengusaha tadi. Misalkan jaringan kedua dibangun dengan biaya yang sama, dan kedua jaringan berbagi pasar sama rata, masing-masing 20.000 meter kubik sehari dari total 40.000.',
      ),
      code(
        'text',
        `
        satu jaringan, 40.000 m³ = Rp40.000.000 + 40.000 × Rp1.000 = Rp80.000.000
        dua jaringan, 40.000 m³  = 2 × Rp40.000.000 + 40.000 × Rp1.000 = Rp120.000.000
        biaya rata-rata tiap jaringan pada 20.000 m³ = Rp1.000 + Rp40.000.000 ÷ 20.000 = Rp3.000
        `,
        {
          caption:
            'Biaya satu jaringan dan dua jaringan untuk jumlah air yang sama. Angkanya ilustrasi.',
        },
      ),
      p(
        'Untuk jumlah air yang sama, dua jaringan berbiaya Rp120.000.000 sehari, Rp40.000.000 lebih mahal daripada satu jaringan, karena pipa yang sama dibangun dua kali. Kalau tarif bersaing turun ke Rp2.000, setiap jaringan berbiaya rata-rata Rp3.000 dan rugi Rp20.000.000 sehari. Persaingan seperti ini tidak bisa bertahan, dan biasanya berakhir dengan satu jaringan lagi. Inilah alasan monopoli alamiah disebut alamiah.',
      ),

      h2('3. Monopoli tanpa aturan'),
      p(
        'Kalau satu perusahaan air minum dibiarkan menetapkan harga seperti Kopi Tunggal, ia memakai aturan sub-bab 4.2. Permintaannya `P = 6.000 - Q/10`, sehingga pendapatan marginalnya `MR = 6.000 - Q/5`.',
      ),
      code(
        'text',
        `
        MR = MC     6.000 - Q/5 = 1.000, jadi Q = 25.000 m³
        harga       P = 6.000 - 25.000/10 = Rp3.500 per m³
        laba        = (Rp3.500 - Rp1.000) × 25.000 - Rp40.000.000 = Rp22.500.000 sehari
        `,
        { caption: 'Harga monopoli alamiah tanpa aturan. Angkanya ilustrasi.' },
      ),
      p(
        'Tanpa aturan, warga membayar Rp3.500 per meter kubik dan hanya memakai 25.000 meter kubik sehari, padahal air tambahan hanya berbiaya Rp1.000. Untuk barang sepenting air, akibat ini sulit diterima, dan karena itu hampir semua negara mengatur harga monopoli alamiah.',
      ),

      h2('4. Tiga cara mengatur harga'),
      image(
        '/images/ekonomi/monopoli-alamiah.png',
        'Diagram dengan jumlah air dalam meter kubik per hari di sumbu datar dan rupiah per meter kubik di sumbu tegak. Garis biru permintaan turun dari 6.000 ke nol pada 60.000 meter kubik. Kurva oranye biaya rata-rata turun tajam lalu melandai ke 1.667 pada 60.000. Garis hijau mendatar pada 1.000 adalah biaya marginal. Tiga titik hitam menandai monopoli tanpa aturan Rp3.500 dan 25.000 meter kubik, harga sama dengan biaya rata-rata Rp2.000 dan 40.000 meter kubik, serta harga sama dengan biaya marginal Rp1.000 dan 50.000 meter kubik.',
        640,
        440,
        'Biaya rata-rata monopoli alamiah terus turun sepanjang permintaan, dan tiga aturan harga memberi tiga titik berbeda. Diagram digambar dengan matplotlib dari angka di atas.',
      ),
      table(
        ['Aturan', 'Harga per m³', 'Air per hari', 'Laba perusahaan', 'Deadweight loss'],
        [
          ['Tanpa aturan', 'Rp3.500', '25.000 m³', 'Rp22.500.000', 'Rp31.250.000'],
          ['Harga sama dengan biaya rata-rata', 'Rp2.000', '40.000 m³', 'nol', 'Rp5.000.000'],
          ['Harga sama dengan biaya marginal', 'Rp1.000', '50.000 m³', 'minus Rp40.000.000', 'nol'],
        ],
        'Tiga cara mengatur harga monopoli alamiah. Deadweight loss dihitung terhadap harga sama dengan biaya marginal. Angkanya ilustrasi.',
      ),
      p(
        'Harga sama dengan biaya marginal tidak menimbulkan deadweight loss, karena setiap meter kubik yang lebih bernilai daripada Rp1.000 dialirkan. Tetapi perusahaan rugi Rp40.000.000 sehari, persis sebesar biaya tetapnya, sehingga perlu subsidi dari pajak, dan pajak sendiri menimbulkan deadweight loss di tempat lain.',
      ),
      p(
        'Harga sama dengan biaya rata-rata adalah jalan tengah. Perusahaan tidak rugi dan tidak mendapat laba ekonomi, warga memakai 40.000 meter kubik, dan deadweight loss tinggal Rp5.000.000 dari 10.000 meter kubik yang tidak dialirkan walaupun bernilai di atas biayanya. Aturan tarif air minum di Indonesia yang dibahas di sub-bab 2.3, yaitu tarif rata-rata yang sama dengan biaya dasar, adalah bentuk aturan ini.',
      ),
      code(
        'text',
        `
        harga sama dengan biaya rata-rata pada 40.000 m³
        permintaan      P = 6.000 - 40.000/10 = Rp2.000
        biaya rata-rata = Rp1.000 + Rp40.000.000 ÷ 40.000 = Rp2.000
        `,
        { caption: 'Pemeriksaan harga sama dengan biaya rata-rata. Angkanya ilustrasi.' },
      ),

      h2('5. Masalah informasi'),
      p(
        'Semua hitungan di atas mengandaikan pengatur tahu biaya perusahaan dengan tepat. Kenyataannya tidak. Perusahaan air minum tahu jauh lebih banyak tentang kondisi pipanya, harga bahan penjernihnya, dan seberapa efisien pegawainya daripada pemerintah daerah yang mengaturnya. Kalau tarif selalu disesuaikan dengan biaya yang dilaporkan, perusahaan tidak punya dorongan untuk berhemat, karena setiap penghematan langsung dipotong dari tarif berikutnya.',
      ),
      p(
        'Batas atas harga mencoba menjawab masalah ini. Pengatur menetapkan harga tertinggi untuk beberapa tahun, dan perusahaan boleh menyimpan laba dari setiap penghematan biaya. Dorongan untuk berhemat muncul, tetapi kalau batasnya terlalu longgar, perusahaan bisa mendapat laba yang berlebihan. Studi kasus sub-bab ini menunjukkan bahwa menimbang kedua hal ini adalah inti karya Jean Tirole.',
      ),

      h2('6. Peran negara'),
      p(
        'Di Indonesia, banyak monopoli alamiah dijalankan badan usaha milik negara atau milik daerah, seperti perusahaan air minum daerah dan perusahaan listrik negara. Dasarnya ada di Pasal 33 ayat 2 UUD 1945, yang menyatakan bahwa cabang-cabang produksi yang penting bagi negara dan yang menguasai hajat hidup orang banyak dikuasai oleh negara. Pengantar sub-bab 2.6 membahas tafsir frasa dikuasai oleh negara.',
      ),
      p(
        'Kepemilikan negara tidak menghapus masalah di sub-bab ini. Perusahaan negara pun bisa boros kalau tidak ada yang mendorongnya berhemat, dan tetap butuh aturan tarif yang menimbang keterjangkauan dengan kemampuan perusahaan menutup biayanya. Pilihan antara perusahaan negara yang diawasi dan perusahaan swasta yang diatur adalah salah satu pertanyaan yang dijawab berbeda oleh negara yang berbeda.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan biaya tetap jaringan hanya Rp22.500.000 sehari, dengan biaya marginal dan permintaan yang sama. Berapa harga dan jumlah air bila harga ditetapkan sama dengan biaya rata-rata? Berapa subsidi yang diperlukan bila harga ditetapkan sama dengan biaya marginal?',
      ),
      code(
        'text',
        `
        coba Q = 45.000 m³
        permintaan      P = 6.000 - 45.000/10 = Rp1.500
        biaya rata-rata = Rp1.000 + Rp22.500.000 ÷ 45.000 = Rp1.500
        subsidi bila harga Rp1.000 = biaya tetap = Rp22.500.000 sehari
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Dengan biaya tetap Rp22.500.000, harga sama dengan biaya rata-rata adalah Rp1.500 per meter kubik dengan 45.000 meter kubik sehari, karena pada jumlah itu harga dari permintaan dan biaya rata-rata sama-sama Rp1.500. Kalau harga ditetapkan Rp1.000, perusahaan rugi sebesar biaya tetapnya, sehingga butuh subsidi Rp22.500.000 sehari. Semakin kecil biaya tetap, semakin kecil jarak antara kedua aturan itu.',
      ),

      h2('Rangkuman'),
      ul(
        'Monopoli alamiah muncul ketika biaya tetap sangat besar dan biaya marginal kecil, sehingga biaya rata-rata turun sepanjang permintaan.',
        'Membangun jaringan kedua menggandakan biaya tetap, sehingga persaingan justru lebih mahal bagi masyarakat.',
        'Tanpa aturan, monopolis alamiah memasang harga tinggi dan menimbulkan deadweight loss yang besar.',
        'Harga sama dengan biaya marginal menghapus deadweight loss tetapi butuh subsidi, harga sama dengan biaya rata-rata tidak butuh subsidi tetapi menyisakan sedikit deadweight loss.',
        'Pengatur jarang tahu biaya sebenarnya, sehingga rancangan aturan harus memberi dorongan berhemat tanpa memberi laba berlebihan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Penjelasan populer Nobel Ekonomi 2014 menyebut Jean Tirole sebagai salah satu ekonom paling berpengaruh di zamannya, terutama karena ia menjelaskan cara memahami dan mengatur industri yang dikuasai sedikit perusahaan besar. Hadiahnya diberikan untuk analisisnya tentang kekuatan pasar dan regulasi.',
      ),
      p(
        'Penjelasan itu dibuka dengan pengalaman banyak negara. Banyak pemerintah membuka monopoli publik bagi pihak swasta, di industri seperti kereta api, jalan tol, air, pos, dan telekomunikasi. Hasilnya beragam, dan sering kali lebih sulit dari perkiraan untuk membuat perusahaan swasta berperilaku seperti yang diharapkan. Penjelasan itu menyebut dua kesulitan utama. Pertama, banyak pasar dikuasai sedikit perusahaan yang semuanya memengaruhi harga, jumlah, dan mutu. Kedua, pengatur tidak punya informasi tentang biaya perusahaan dan mutu barang serta jasanya, dan kekurangan informasi ini sering memberi perusahaan yang diatur keuntungan alami.',
      ),
      p(
        'Penelitian Tirole menunjukkan bahwa aturan sederhana bekerja baik dalam keadaan tertentu tetapi lebih banyak merugikan dalam keadaan lain. Penjelasan Nobel itu mencontohkan batas atas harga, yang bisa memberi perusahaan dominan dorongan kuat untuk menurunkan biaya, hal yang baik bagi masyarakat, tetapi juga bisa memberi laba yang berlebihan, hal yang buruk bagi masyarakat. Pada 1986, Tirole dan Jean-Jacques Laffont menunjukkan bahwa pengatur yang tidak tahu biaya perusahaan bisa menawarkan sekumpulan kontrak pilihan, dan setiap perusahaan akan memilih kontrak yang sesuai dengan keadaannya karena kepentingannya sendiri.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Persaingan sering dianggap selalu lebih baik, termasuk untuk jaringan.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Membangun jaringan pipa kedua pasti menurunkan tarif"',
            'Persaingan menurunkan harga kopi di Bab 3',
            'Jaringan kedua menggandakan biaya tetap. Untuk 40.000 m³, dua jaringan berbiaya Rp120.000.000 sehari, sedangkan satu jaringan Rp80.000.000',
          ],
          [
            '"Tarif terbaik adalah tarif yang paling murah"',
            'Pembeli selalu ingin harga rendah',
            'Tarif Rp1.000 membuat perusahaan rugi Rp40.000.000 sehari dan butuh subsidi, yang juga dibayar warga lewat pajak',
          ],
          [
            '"Perusahaan milik negara tidak perlu diatur"',
            'Negara dianggap selalu bekerja untuk rakyat',
            'Masalah informasi tetap ada. Perusahaan negara pun bisa boros kalau tidak ada dorongan untuk berhemat',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung monopoli alamiah biasanya terjadi saat biaya tetap terlupa.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menetapkan harga sama dengan biaya marginal tanpa menghitung subsidinya',
            'Aturan itu menghapus deadweight loss',
            'Perusahaan monopoli alamiah rugi sebesar biaya tetapnya, Rp40.000.000 sehari, dan subsidi itu harus dibiayai',
          ],
          [
            'Membandingkan harga dengan biaya marginal untuk menilai untung rugi perusahaan',
            'Biaya marginal adalah biaya setiap meter kubik tambahan',
            'Untung rugi ditentukan biaya rata-rata. Pada Rp2.000 dan 40.000 m³, biaya rata-ratanya juga Rp2.000, jadi labanya nol',
          ],
          [
            'Memilih titik potong yang salah saat mencari harga sama dengan biaya rata-rata',
            'Permintaan dan biaya rata-rata berpotongan dua kali',
            'Pilih titik dengan jumlah lebih besar dan harga lebih rendah, yaitu Rp2.000 pada 40.000 m³',
          ],
        ],
      ),

      references(
        {
          label: '11.3 Regulating Natural Monopolies',
          href: 'https://openstax.org/books/principles-economics-3e/pages/11-3-regulating-natural-monopolies',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pengaturan monopoli alamiah',
        },
        {
          label: 'The Prize in Economic Sciences 2014, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2014/popular-information/',
          source: 'NobelPrize.org',
          note: 'Penjelasan populer tentang kekuatan pasar, regulasi, dan informasi yang tidak sama',
        },
        {
          label: 'UUD 1945 dan Amandemen',
          href: 'https://peraturan.bpk.go.id/Details/101646/uud-no--',
          source: 'JDIH BPK',
          note: 'Pasal 33 ayat 2 tentang cabang produksi yang penting bagi negara',
        },
      ),
    ],
  ),

  written(
    'kppu-dan-uu-persaingan-usaha',
    'KPPU dan Undang-Undang Persaingan Usaha',
    11,
    'Undang-Undang Nomor 5 Tahun 1999 dan Komisi Pengawas Persaingan Usaha yang menegakkannya, posisi dominan dan batas pangsa pasarnya, larangan jual rugi untuk menyingkirkan pesaing dan ujinya dengan biaya variabel rata-rata, putusan KPPU tentang penjualan semen di Kalimantan Selatan, dan pasar platform yang membuat ujian itu tidak sederhana.',
    [
      p(
        'Bayangkan pujasera kembali ke masa sebelum lelang, dengan 40 kios dan harga Rp16.000. Suatu hari sebuah jaringan kedai besar membuka kios di sana dan menjual kopi susu Rp10.000. Antrean pindah ke kiosnya. Satu per satu kios lain tutup, karena Rp10.000 bahkan di bawah titik tutup kios Pak Hendra, Rp11.600.',
      ),
      p(
        'Dimas curiga. "Mereka pasti rugi di harga segitu. Kenapa mau rugi?" Bu Rina menjawab dengan pertanyaan lain. "Bagaimana kalau setelah semua kios lain tutup, harganya dinaikkan ke Rp22.000 seperti Kopi Tunggal?" Indonesia punya undang-undang dan lembaga khusus untuk keadaan seperti ini. Sub-bab ini membahas keduanya, dan memakai konsep biaya dari Bab 2 dan Bab 3 yang ternyata dipakai langsung dalam pemeriksaannya.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Jaringan kedai yang menjual Rp10.000 dan angka pangsa pasar di Coba sendiri adalah ilustrasi. Isi undang-undang dan putusan KPPU di studi kasus dikutip dari salinan putusan resmi KPPU dan data JDIH BPK.',
      ),

      terms(
        {
          term: 'persaingan usaha tidak sehat',
          meaning:
            'Persaingan antarpelaku usaha yang dilakukan dengan cara tidak jujur, melawan hukum, atau menghambat persaingan. Contohnya menjual di bawah biaya untuk menyingkirkan pesaing lalu menaikkan harga setelah pesaing pergi.',
        },
        {
          term: 'posisi dominan (dominant position)',
          meaning:
            'Keadaan ketika pelaku usaha tidak punya pesaing berarti atau paling kuat di pasar bersangkutan. Undang-Undang Nomor 5 Tahun 1999 memakai batas pangsa pasar 50 persen untuk satu pelaku usaha dan 75 persen untuk dua atau tiga pelaku usaha. Contohnya jaringan kedai yang menjual separuh kopi di pujasera.',
        },
        {
          term: 'pangsa pasar (market share)',
          meaning:
            'Bagian penjualan seorang pelaku usaha dari seluruh penjualan di pasar bersangkutan. Contohnya 3.600 dari 7.200 gelas sehari, yaitu 50 persen.',
        },
        {
          term: 'jual rugi (predatory pricing)',
          meaning:
            'Menurut pedoman KPPU yang dikutip dalam putusannya, harga jual yang ditetapkan pelaku usaha di bawah biaya produksinya. Undang-undang melarangnya bila dilakukan dengan maksud menyingkirkan atau mematikan pesaing. Contohnya kopi susu Rp10.000 di bawah biaya variabel kios yang paling efisien.',
        },
        {
          term: 'pemulihan kerugian (recoupment)',
          meaning:
            'Tahap setelah pesaing tersingkir, ketika pelaku jual rugi menaikkan harga di atas tingkat persaingan untuk menutup kerugiannya. Contohnya menaikkan kopi ke Rp22.000 setelah semua kios lain tutup.',
        },
        {
          term: 'KPPU',
          meaning:
            'Komisi Pengawas Persaingan Usaha, lembaga yang memeriksa dugaan pelanggaran Undang-Undang Nomor 5 Tahun 1999 dan menjatuhkan sanksi. Contohnya Majelis Komisi yang memutus perkara penjualan semen di Kalimantan Selatan.',
        },
      ),

      h2('1. Undang-undang dari 1999'),
      p(
        'Undang-Undang Nomor 5 Tahun 1999 tentang Larangan Praktek Monopoli dan Persaingan Usaha Tidak Sehat ditetapkan pada 5 Maret 1999. Menurut data JDIH BPK, undang-undang ini kemudian diubah dengan Undang-Undang Cipta Kerja. Penegaknya adalah Komisi Pengawas Persaingan Usaha, atau KPPU, yang memeriksa perkara melalui sidang Majelis Komisi dan menjatuhkan sanksi kepada pelaku usaha yang terbukti melanggar.',
      ),
      p(
        'Pengawasan seperti ini dibutuhkan karena hambatan masuk tidak selalu berbentuk larangan resmi. Perusahaan yang sudah kuat bisa menciptakan hambatannya sendiri, misalnya dengan perjanjian yang mengikat pemasok, atau dengan harga yang sengaja dibuat sangat rendah. Sub-bab 4.3 menunjukkan kerugian yang ditimbulkan monopoli, dan undang-undang ini berusaha mencegah monopoli yang lahir dari cara-cara seperti itu.',
      ),

      h2('2. Posisi dominan dan pangsa pasar'),
      p(
        'Undang-undang ini memakai pangsa pasar sebagai salah satu ukuran kekuatan. Pasal 25 ayat 2, sebagaimana dikutip dalam putusan KPPU, menyebut pelaku usaha memiliki posisi dominan apabila satu pelaku usaha atau satu kelompok pelaku usaha menguasai 50 persen atau lebih pangsa pasar satu jenis barang atau jasa tertentu, atau dua atau tiga pelaku usaha atau kelompok pelaku usaha menguasai 75 persen atau lebih.',
      ),
      code(
        'text',
        `
        jaringan kedai menjual 3.600 dari 7.200 gelas
        pangsa pasar = 3.600 ÷ 7.200 = 50 persen, memenuhi batas satu pelaku usaha
        `,
        { caption: 'Menghitung pangsa pasar di pujasera. Angkanya ilustrasi.' },
      ),
      p(
        'Angka pangsa pasar selalu bergantung pada pasar bersangkutan dari sub-bab 4.1. Kalau pasarnya didefinisikan sebagai kopi susu di pujasera, jaringan kedai tadi menguasai separuhnya. Kalau pasarnya mencakup semua minuman yang dijual di sekitar stasiun, pangsanya jauh lebih kecil. Karena itu, setiap pemeriksaan dimulai dengan menentukan barang dan wilayah pasar bersangkutan.',
      ),

      h2('3. Jual rugi'),
      p(
        'Pasal 20 undang-undang ini, sebagaimana dikutip dalam putusan KPPU, melarang pelaku usaha melakukan pemasokan barang atau jasa dengan cara melakukan jual rugi atau menetapkan harga yang sangat rendah dengan maksud untuk menyingkirkan atau mematikan usaha pesaingnya di pasar bersangkutan sehingga dapat mengakibatkan terjadinya praktek monopoli atau persaingan usaha tidak sehat.',
      ),
      p(
        'Strateginya selalu dua tahap. Pada tahap pertama, pelaku menjual sangat murah dan menanggung rugi sampai pesaing pergi. Pada tahap kedua, ia menaikkan harga untuk memulihkan kerugiannya. Ilustrasi berikut memperlihatkan hitungannya.',
      ),
      code(
        'text',
        `
        rugi sehari bila menjual 7.200 gelas pada Rp10.000 = (Rp16.000 - Rp10.000) × 7.200 = Rp43.200.000
        laba sehari setelah pesaing pergi, harga Rp22.000  = Rp21.600.000
        hari harga tinggi untuk menutup sehari harga rendah = Rp43.200.000 ÷ Rp21.600.000 = 2
        `,
        { caption: 'Hitungan sederhana jual rugi lalu pemulihan kerugian. Angkanya ilustrasi.' },
      ),
      p(
        'Strategi ini hanya masuk akal kalau setelah pesaing pergi, pendatang baru tidak bisa segera masuk lagi. Di pujasera Bab 3 yang bebas dimasuki, kios-kios baru akan kembali begitu harga naik, dan kerugian tahap pertama tidak pernah tertutup. Karena itu jual rugi biasanya dicurigai di pasar dengan hambatan masuk yang tinggi.',
      ),

      h2('4. Ujian dengan biaya variabel rata-rata'),
      p(
        'Bagaimana membedakan jual rugi dari harga yang sekadar murah? Di sinilah konsep Bab 3 dipakai langsung. Pendapat ahli yang dimuat dalam putusan KPPU tentang penjualan semen menyebut bahwa harga di bawah biaya total rata-rata masih dapat dikatakan wajar bila berada di atas biaya variabel rata-rata, karena pada kondisi itu masih ada gunanya bagi pelaku usaha untuk berproduksi. Sebaliknya, bila pelaku usaha berproduksi pada harga di bawah biaya variabel rata-rata, harga tersebut dapat dikatakan sudah tidak wajar lagi, dan jual rugi yang dilakukannya dapat dicurigai mempunyai maksud tertentu.',
      ),
      p(
        'Penalaran ini sama persis dengan titik tutup di sub-bab 3.3. Penjual yang sekadar berjuang bertahan akan tutup sementara kalau harga di bawah biaya variabel rata-ratanya. Kalau ada penjual yang dengan sengaja terus menjual di bawah biaya variabelnya sendiri, ia sedang menanggung rugi yang bisa dihindarinya, dan pertanyaan wajarnya adalah untuk apa. Dalam ilustrasi pujasera, harga Rp15.000 di antara titik tutup dan titik impas tidak otomatis mencurigakan, sedangkan Rp10.000 jauh di bawah biaya variabel kios yang efisien.',
      ),

      h2('5. Tidak semua harga murah adalah jual rugi'),
      p(
        'Ujian biaya hanya langkah awal. Pendapat ahli dalam putusan yang sama menyebut bahwa menjual dengan harga rendah belum tentu menjual rugi, karena harga rendah bisa berasal dari biaya produksi yang rendah. Perusahaan yang menemukan cara membuat kopi lebih murah dan menurunkan harganya sedang bersaing dengan sehat, dan pembeli diuntungkan.',
      ),
      p(
        'Pasar platform menambah kerumitan. Penjelasan Nobel 2014 untuk Jean Tirole mencontohkan pasar surat kabar, ketika membagikan koran secara gratis bisa menjadi cara menarik pembaca dan dengan itu pemasang iklan baru yang menutup kerugian produksi dan distribusi. Dalam keadaan seperti itu, menurut penjelasan tersebut, diragukan apakah harga yang sangat rendah perlu dilarang. Kartu debit dan kredit, mesin pencari, dan media sosial disebut sebagai contoh platform lain.',
      ),

      h2('Coba sendiri'),
      p(
        'Di sebuah pasar bersangkutan dengan penjualan 7.200 gelas sehari, jaringan A menjual 3.000 gelas, jaringan B 1.800 gelas, jaringan C 900 gelas, dan sisanya 1.500 gelas dijual kios-kios kecil. Apakah ada yang memenuhi batas posisi dominan menurut Pasal 25 ayat 2?',
      ),
      code(
        'text',
        `
        A saja        = 3.000 ÷ 7.200 = 41,67 persen, di bawah 50 persen
        A dan B       = 4.800 ÷ 7.200 = 66,67 persen, di bawah 75 persen
        A, B, dan C   = 5.700 ÷ 7.200 = 79,17 persen, memenuhi batas 75 persen
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Tidak ada satu jaringan pun yang menguasai 50 persen, dan dua jaringan terbesar baru 66,67 persen. Tetapi tiga jaringan terbesar bersama-sama menguasai 79,17 persen, sehingga memenuhi batas 75 persen untuk dua atau tiga pelaku usaha. Memenuhi batas ini baru menunjukkan kekuatan pasar yang besar. Apakah ada pelanggaran bergantung pada perilakunya, misalnya jual rugi seperti di bagian 3, yang harus dibuktikan dalam pemeriksaan.',
      ),

      h2('Rangkuman'),
      ul(
        'Undang-Undang Nomor 5 Tahun 1999 mengatur larangan praktek monopoli dan persaingan usaha tidak sehat, dan ditegakkan KPPU.',
        'Posisi dominan diukur antara lain dengan pangsa pasar, yaitu 50 persen untuk satu pelaku usaha atau 75 persen untuk dua atau tiga pelaku usaha.',
        'Jual rugi dilarang bila dilakukan untuk menyingkirkan pesaing, dan strateginya bergantung pada pemulihan kerugian setelah pesaing pergi.',
        'Harga di bawah biaya variabel rata-rata dianggap tidak wajar, penalaran yang sama dengan titik tutup di Bab 3.',
        'Harga murah bisa berasal dari biaya rendah atau dari sifat pasar platform, sehingga tidak semua harga di bawah biaya adalah jual rugi.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Salah satu perkara jual rugi yang diputus KPPU adalah Perkara Nomor 03/KPPU-L/2020 tentang dugaan pelanggaran Pasal 20 oleh PT Conch South Kalimantan Cement dalam penjualan semen di wilayah Kalimantan Selatan. Salinan putusannya mencatat bahwa pada tahun 2014 terlapor mulai memasuki pasar semen di Kalimantan Selatan dengan penjualan sekitar 2 persen dari keseluruhan penjualan semen di wilayah itu.',
      ),
      p(
        'Dalam pertimbangannya, putusan itu merujuk pada pedoman Pasal 20 yang ditetapkan dengan Peraturan Komisi Nomor 6 Tahun 2011, yang mengartikan jual rugi sebagai harga jual yang ditetapkan pelaku usaha di bawah biaya produksinya. Putusan itu juga memuat pendapat ahli tentang ujian biaya variabel rata-rata yang dibahas di bagian 4.',
      ),
      p(
        'Majelis Komisi menyatakan terlapor secara sah dan meyakinkan melanggar Pasal 20 dan menghukumnya membayar denda Rp22.352.000.000. Putusan itu ditetapkan dalam musyawarah Majelis Komisi pada 13 Januari 2021 dan dibacakan dalam sidang terbuka untuk umum pada 15 Januari 2021. Putusan KPPU dapat diajukan keberatan ke pengadilan, dan materi ini tidak memeriksa kelanjutan perkara tersebut setelah putusan dibacakan.',
      ),
      p(
        'Perkara ini menunjukkan bagaimana konsep di bab-bab sebelumnya menjadi alat hukum. Pasar bersangkutan ditentukan sebagai penjualan semen di wilayah Kalimantan Selatan, harga dibandingkan dengan biaya, dan biaya variabel rata-rata menjadi salah satu batas antara harga murah yang wajar dan harga yang dicurigai bermaksud menyingkirkan pesaing.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Undang-undang persaingan sering dikira melarang perusahaan menjadi besar.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Undang-undang persaingan melarang perusahaan menjadi besar atau dominan"',
            'Namanya larangan praktek monopoli',
            'Pasal 20 yang dibahas di sub-bab ini menyasar perilaku, yaitu jual rugi untuk menyingkirkan pesaing. Batas pangsa pasar di Pasal 25 ayat 2 menentukan posisi dominan, bukan larangan menjadi besar',
          ],
          [
            '"Harga murah selalu menguntungkan konsumen"',
            'Konsumen membayar lebih sedikit hari ini',
            'Jual rugi menyingkirkan pesaing lalu menaikkan harga. Dalam ilustrasi, sehari harga Rp10.000 ditutup dengan dua hari harga Rp22.000',
          ],
          [
            '"Setiap harga di bawah biaya pasti jual rugi"',
            'Menjual rugi terdengar selalu mencurigakan',
            'Harga di atas biaya variabel rata-rata masih dapat dikatakan wajar, dan di pasar platform harga sangat rendah bisa punya alasan yang sah',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menilai persaingan biasanya terjadi saat angka dihitung tanpa pasar yang jelas.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung pangsa pasar tanpa menentukan pasar bersangkutan',
            'Penjualan perusahaan terlihat jelas',
            'Pangsa pasar bergantung pada penyebutnya. Kopi susu di pujasera dan semua minuman di sekitar stasiun memberi pangsa yang sangat berbeda',
          ],
          [
            'Membandingkan harga dengan biaya total rata-rata untuk menilai jual rugi',
            'Biaya total terasa lebih lengkap',
            'Pendapat ahli dalam putusan KPPU memakai biaya variabel rata-rata. Harga di antara biaya variabel rata-rata dan biaya total rata-rata masih dapat dikatakan wajar',
          ],
          [
            'Menjumlahkan pangsa empat pelaku usaha untuk batas 75 persen',
            'Semakin banyak yang dijumlahkan, semakin mudah melewati batas',
            'Batas 75 persen dalam Pasal 25 ayat 2 berlaku untuk dua atau tiga pelaku usaha atau kelompok pelaku usaha',
          ],
        ],
      ),

      references(
        {
          label: '11.2 Regulating Anticompetitive Behavior',
          href: 'https://openstax.org/books/principles-economics-3e/pages/11-2-regulating-anticompetitive-behavior',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pengawasan perilaku antipersaingan',
        },
        {
          label:
            'UU No. 5 Tahun 1999 tentang Larangan Praktek Monopoli dan Persaingan Usaha Tidak Sehat',
          href: 'https://peraturan.bpk.go.id/Details/45280/uu-no-5-tahun-1999',
          source: 'JDIH BPK',
          note: 'Tanggal penetapan dan perubahan undang-undang',
        },
        {
          label: 'Perkara Nomor: 03/KPPU-L/2020',
          href: 'https://putusan.kppu.go.id/_lib/file/doc/Final%20Salinan%20Putusan%20Perkara%2003%20Semen.pdf',
          source: 'Komisi Pengawas Persaingan Usaha',
          note: 'Salinan putusan tentang penjualan semen di Kalimantan Selatan, termasuk kutipan Pasal 20 dan Pasal 25',
        },
        {
          label: 'The Prize in Economic Sciences 2014, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2014/popular-information/',
          source: 'NobelPrize.org',
          note: 'Contoh pasar surat kabar dan pasar platform',
        },
      ),
    ],
  ),
];
