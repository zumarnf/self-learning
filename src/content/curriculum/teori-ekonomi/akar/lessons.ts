import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Teori dan Aliran Pemikiran Ekonomi — Chapter 1, three lessons.
 *
 * Economic thought before Adam Smith: Ibn Khaldun, mercantilism, and the physiocrats. Official and primary material:
 * UNESCO's Memory of the World record of Kitab al-Ibar, Bank Indonesia's Ekonomi Mikro Islam textbook (written with
 * KNEKS) and its Ekonomi Syariah enrichment book for senior high school, the World Bank's 2009 Handbook for Tax
 * Simplification, Adam Smith's Wealth of Nations Book IV from the Project Gutenberg Literary Archive Foundation mirror
 * (planning.md, K19), the Trade Law (UU 7/2014), and BPS's 2025 GDP release.
 *
 * Mun's and Quesnay's own books are not on Gutenberg, so both are read through Smith's account of them, and the
 * lessons say so. The biography of Ibn Khaldun in the senior high school book cites a blog, so its facts are not used;
 * dates come from UNESCO and the Ekonomi Mikro Islam textbook instead.
 * plans/jalur-ekonomi/hitung/teori1.py recomputes every result and checks every quotation against the dated copies in
 * sumber/.
 */
export const lessons: LessonDraft[] = [
  written(
    'ibnu-khaldun',
    'Ibnu Khaldun dan Al-Muqaddimah',
    11,
    'Siapa Ibnu Khaldun dan apa Kitab al-Ibar menurut UNESCO, pandangannya tentang harga barang pokok dan barang mewah ketika kota tumbuh, pengaruh barang yang langka terhadap harga, pengamatannya tentang pajak di awal dan akhir sebuah dinasti, serta cara membaca sumber sekunder dan julukan Bapak Ekonomi Islam secara kritis.',
    [
      p(
        'Pada 1377, seorang sejarawan dari Afrika Utara menulis bahwa di awal sebuah dinasti, pajak menghasilkan penerimaan besar dari pungutan yang kecil, sedangkan di akhir dinasti, pajak menghasilkan penerimaan kecil dari pungutan yang besar. Lebih dari enam abad kemudian, kalimat itu dikutip Bank Dunia untuk membuka bab tentang ekonomi politik penyederhanaan pajak dalam buku pegangan terbitan 2009. Siapa penulisnya, dan kenapa pengamatannya masih dibaca ekonom hari ini?',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Keterangan tentang Kitab al-Ibar berasal dari halaman Memory of the World UNESCO. Pemikiran Ibnu Khaldun tentang harga berasal dari buku Ekonomi Mikro Islam terbitan Bank Indonesia bersama KNEKS, dan kutipan tentang pajak dari buku pegangan penyederhanaan pajak Bank Dunia. Karya Ibnu Khaldun sendiri tidak tersedia di perpustakaan digital yang dipakai jalur ini, jadi kutipannya dibaca lewat kedua buku itu. Perhitungan pajak dalam Coba sendiri adalah ilustrasi.',
      ),

      terms(
        {
          term: 'Kitab al-Ibar',
          meaning:
            'Karya sejarah Ibnu Khaldun yang menurut UNESCO terdiri atas tujuh jilid dan dipandang sebagai karya perintis sosiologi atau filsafat politik. Contohnya naskah jilid kelima yang tercatat dalam program Memory of the World UNESCO.',
        },
        {
          term: 'Al-Muqaddimah',
          meaning:
            'Karya Ibnu Khaldun yang menurut buku Ekonomi Mikro Islam terbitan Bank Indonesia memuat pemikirannya tentang pasar. Contohnya pembahasan harga barang pokok dan barang mewah di kota yang berkembang.',
        },
        {
          term: 'barang pokok dan barang mewah (necessities and luxuries)',
          meaning:
            'Pembagian barang dalam pemikiran Ibnu Khaldun menurut buku Ekonomi Mikro Islam. Barang pokok dibutuhkan setiap orang, barang mewah dibeli seiring naiknya gaya hidup. Contohnya bahan pangan sebagai barang pokok.',
        },
        {
          term: 'basis pajak (tax base)',
          meaning:
            'Nilai kegiatan yang dikenai pajak, misalnya penghasilan atau penjualan. Contohnya penjualan 800 yang dikenai pajak 10 persen dalam ilustrasi Coba sendiri.',
        },
        {
          term: 'sumber primer dan sekunder (primary and secondary sources)',
          meaning:
            'Sumber primer adalah karya tokoh itu sendiri, sedangkan sumber sekunder adalah tulisan orang lain tentang karya itu. Contohnya kutipan Muqaddimah di buku Bank Indonesia yang diambil dari terjemahan Rosanthal 1967 lewat buku Muhammad 2004.',
        },
      ),

      h2('1. Siapa Ibnu Khaldun'),
      p(
        'Halaman Memory of the World UNESCO mencatat Ibnu Khaldun hidup dari 1332 sampai 1406 Masehi, atau 732 sampai 808 Hijriah. Catatan itu menuliskan nama lengkapnya yang panjang, diawali Waliy eddine Abderrahmane dan diakhiri al-Hadrami. Naskah yang tercatat di UNESCO adalah jilid kelima dari tujuh jilid karya sejarahnya, Kitab al-Ibar. Menurut UNESCO, karya itu membahas sejarah sosial dan politik sambil merenungkan secara mendalam logika munculnya, terbentuknya, dan runtuhnya negara, dan dipandang sebagai karya perintis sosiologi atau filsafat politik.',
      ),
      p(
        'UNESCO juga mencatat bahwa bagi para sejarawan, naskah itu karya sejarah yang penting, baik secara umum maupun khususnya dari negeri-negeri Arab Muslim. Jadi lembaga resmi yang mencatat naskahnya menyebut Ibnu Khaldun sebagai penulis sejarah, sosiologi, dan filsafat politik, bukan sebagai penulis buku ekonomi.',
      ),
      p(
        'Ibnu Khaldun bukan ekonom dalam arti hari ini. Ia sejarawan yang ingin menjelaskan kenapa dinasti bangkit lalu runtuh. Dalam penjelasan itu, ia membahas pasar, harga, kerja, dan pajak, karena semua itu ikut menentukan kuat lemahnya sebuah negara. Buku Ekonomi Mikro Islam terbitan Bank Indonesia menyebut pemikirannya tentang pasar termuat dalam karya monumentalnya, Al-Muqaddimah.',
      ),

      h2('2. Harga barang pokok dan barang mewah'),
      p(
        'Menurut buku Ekonomi Mikro Islam, Ibnu Khaldun membagi barang menjadi barang pokok dan barang mewah. Bila sebuah kota berkembang dan penduduknya bertambah, harga barang pokok turun sedangkan harga barang mewah naik. Penawaran bahan pangan dan barang pokok lain meningkat karena barang itu penting dan dibutuhkan setiap orang, sehingga pengadaannya diprioritaskan. Harga barang mewah naik karena gaya hidup yang meningkat menaikkan permintaannya.',
      ),
      p(
        'Dengan alat dari Pengantar Ekonomi Bab 3, pengamatan ini adalah dua pergeseran yang berbeda. Untuk barang pokok, kurva penawaran bergeser ke kanan lebih jauh, sehingga harga turun. Untuk barang mewah, kurva permintaan bergeser ke kanan, sehingga harga naik. Pengantar Ekonomi Bab 4 menambahkan bahwa permintaan barang mewah biasanya peka terhadap kenaikan pendapatan. Buku yang sama menyimpulkan bahwa Ibnu Khaldun sebenarnya menjelaskan pengaruh permintaan dan penawaran terhadap harga, termasuk persaingan di antara konsumen dan biaya yang naik karena pajak dan pungutan lain.',
      ),

      h2('3. Barang yang langka'),
      p(
        'Buku Ekonomi Mikro Islam juga mengutip pernyataan Ibnu Khaldun tentang penawaran barang dari luar kota.',
      ),
      code(
        'text',
        `
        "…When goods (brought from outside) are few and rare, their prices go up.
        On the other hand, when the country is near and the road is safe for
        travelling, there will be many to transport the goods. Thus they will be
        found in large quantities, and the price will go down."

        Terjemahan penulis:
        "Bila barang yang didatangkan dari luar sedikit dan langka, harganya naik.
        Sebaliknya, bila negerinya dekat dan jalannya aman untuk dilalui, banyak
        orang yang mengangkut barang itu. Barangnya pun tersedia dalam jumlah
        besar, dan harganya turun."
        `,
        {
          caption:
            'Kutipan Muqaddimah seperti dimuat buku Ekonomi Mikro Islam Bank Indonesia, yang menyebut sumbernya Rosanthal 1967 dalam Muhammad 2004.',
        },
      ),
      p(
        'Jalan yang aman menurunkan biaya mengangkut barang, sehingga lebih banyak pedagang mau membawanya dan penawaran bertambah. Ini sama dengan pergeseran penawaran karena biaya produksi turun di Pengantar Ekonomi Bab 3. Perlu dicatat bahwa kutipan ini berbahasa Inggris, dan buku Bank Indonesia mengambilnya dari buku lain, yaitu Muhammad 2004, yang mengutip Rosanthal 1967. Terjemahan penulis di atas menambah satu lapis lagi di antara pembaca dan kalimat aslinya.',
      ),

      h2('4. Pajak di awal dan akhir dinasti'),
      code(
        'text',
        `
        "At the beginning of the dynasty, taxation yields a large revenue from
        small assessments. At the end of the dynasty, taxation yields a small
        revenue from large assessments."

        Terjemahan penulis:
        "Di awal dinasti, pajak menghasilkan penerimaan besar dari pungutan yang
        kecil. Di akhir dinasti, pajak menghasilkan penerimaan kecil dari pungutan
        yang besar."
        `,
        {
          caption:
            'Kutipan Ibnu Khaldun tahun 1377 di buku pegangan penyederhanaan pajak Bank Dunia, 2009. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Bank Dunia memakai kutipan ini di bagian berjudul Why Simplification Is Not Simple, atau kenapa penyederhanaan tidak sederhana. Menurut buku itu, semua orang di mana pun sepakat sistem pajak perlu disederhanakan, tetapi setiap tahun aturan pajak justru bertambah panjang dan berbelit. Masalah itu, tulisnya, jauh dari baru, lalu kalimat Ibnu Khaldun dikutip sebagai buktinya. Bank Dunia menyebut sumbernya Muqaddimah 1958, sedangkan buku Bank Indonesia menyebut Rosanthal 1967. Kedua buku mengutip versi bahasa Inggris dengan tahun yang berbeda.',
      ),
      p(
        'Kalimat itu bisa dibaca dengan hitungan sederhana. Penerimaan pajak adalah tarif dikali basis pajak. Bila pungutan yang makin besar membuat kegiatan yang dikenai pajak mengecil, penerimaan bisa justru turun walaupun tarifnya naik. Coba sendiri di bawah memakai ilustrasi angka untuk menunjukkan kemungkinan itu. Ilustrasi itu tafsiran penulis materi ini, bukan model yang ditulis Ibnu Khaldun.',
      ),

      h2('5. Pasar bebas atau campur tangan'),
      p(
        'Satu hal perlu dibaca hati-hati. Buku Ekonomi Mikro Islam menulis bahwa Ibnu Khaldun sangat menghargai harga yang terjadi di pasar bebas, tetapi tidak mengajukan saran kebijakan pemerintah untuk mengelola harga, karena ia lebih memusatkan perhatian pada faktor yang memengaruhi harga. Di bab lain, dengan mengutip Sukmana dan Beik 2008, buku yang sama menulis bahwa Ibn Taimiyyah dan Ibn Khaldun menolak intervensi pemerintah karena pasar pada masa itu berjalan adil, tetapi mengusulkan intervensi ketika pasar tidak seimbang akibat perilaku ekonomi yang menyimpang dari ajaran Islam, baik di sisi penawaran maupun permintaan.',
      ),
      p(
        'Dua pernyataan dalam satu buku itu tidak sepenuhnya sejalan. Bagi pembaca, pelajarannya adalah membedakan apa yang ditulis seorang tokoh dari apa yang ditulis orang lain tentang tokoh itu. Ketika karya aslinya tidak bisa dibaca langsung, setiap klaim sebaiknya disebut bersama sumbernya.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan basis pajak sebuah negeri sama dengan 1.000 dikurangi 20 untuk setiap 1 persen tarif, karena pungutan yang makin tinggi membuat orang mengurangi kegiatan yang dikenai pajak. Hitung penerimaan pajak pada tarif 10, 25, dan 40 persen.',
      ),
      code(
        'text',
        `
        tarif 10 persen   basis = 1.000 - 20 × 10 = 800   penerimaan = 10 persen × 800 = 80
        tarif 25 persen   basis = 1.000 - 20 × 25 = 500   penerimaan = 25 persen × 500 = 125
        tarif 40 persen   basis = 1.000 - 20 × 40 = 200   penerimaan = 40 persen × 200 = 80
        `,
        {
          caption:
            'Jawaban Coba sendiri. Hubungan basis pajak dan tarif ini ilustrasi, bukan data dan bukan rumus Ibnu Khaldun.',
        },
      ),
      p(
        'Tarif 10 persen dan 40 persen sama-sama menghasilkan 80. Pungutan empat kali lebih besar tidak menambah penerimaan sedikit pun, karena basisnya menyusut dari 800 menjadi 200. Dalam ilustrasi ini, penerimaan paling besar pada tarif 25 persen.',
      ),

      h2('Rangkuman'),
      ul(
        'Menurut UNESCO, Ibnu Khaldun hidup 1332 sampai 1406, dan Kitab al-Ibar dipandang sebagai karya perintis sosiologi atau filsafat politik.',
        'Ia mengamati bahwa ketika kota tumbuh, harga barang pokok turun dan harga barang mewah naik, yang bisa dibaca sebagai pergeseran penawaran dan permintaan.',
        'Barang yang langka harganya naik, dan jalan yang aman menambah penawaran sehingga harga turun.',
        'Pengamatannya tentang pajak di awal dan akhir dinasti dikutip Bank Dunia pada 2009 untuk membahas pajak yang makin rumit.',
        'Karya Ibnu Khaldun dalam sub-bab ini dibaca lewat sumber sekunder, sehingga setiap klaim perlu disebut bersama sumbernya.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Sesudah mengutip Ibnu Khaldun, buku pegangan Bank Dunia bertanya kenapa hal itu terjadi. Jawabannya, semua sistem pajak makin rumit seiring menumpuknya undang-undang, peraturan, praktik administrasi, kebiasaan birokrasi, dan norma masyarakat yang terus berubah. Sebagian terjadi secara kebetulan, sebagian disengaja karena strategi atau tawar-menawar politik.',
      ),
      p(
        'Buku itu juga menyebut pajak yang tidak dipaksakan sebagai kesepakatan politik, yang disebutnya kontrak sosial fiskal, antara warga pembayar pajak dan negara tentang tujuan nasional, hak politik, kewajiban, dan pertanggungjawaban pemerintah kepada warganya. Di halaman berikutnya, Bank Dunia menyebut keberhasilan Mesir pada 2005 menyederhanakan pajak dan menurunkan tarif untuk memperluas basis pajak, sehingga penerimaan naik, sebagai contoh mencolok cara melakukannya dengan benar.',
      ),
      p(
        'Contoh Mesir searah dengan Coba sendiri. Dalam ilustrasi, turun dari tarif 40 persen ke 25 persen menaikkan penerimaan dari 80 menjadi 125 karena basisnya melebar dari 200 menjadi 500. Angka ilustrasi itu bukan angka Mesir, tetapi logikanya sama. Pengamatan seorang sejarawan abad ke-14 tentang dinasti yang menua ternyata dipakai untuk membahas administrasi pajak abad ke-21.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Tokoh sejarah sering dibicarakan lewat julukan, bukan lewat karyanya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Ibnu Khaldun adalah Bapak Ekonomi Islam, jadi semua teori ekonomi modern berasal darinya"',
            'Buku pengayaan Ekonomi Syariah Bank Indonesia untuk SMA memakai julukan itu',
            'Bagian biografi di buku itu mengutip sebuah blog. UNESCO menyebut karyanya perintis sosiologi atau filsafat politik. Julukan sebaiknya dibaca sebagai penghargaan, bukan sebagai fakta sejarah tentang asal teori',
          ],
          [
            '"Ibnu Khaldun menolak semua campur tangan pemerintah"',
            'Ia dikenal menghargai harga pasar bebas',
            'Buku Ekonomi Mikro Islam memuat dua pernyataan yang tidak sepenuhnya sejalan. Satu menyebut ia tidak mengajukan saran kebijakan untuk mengelola harga, yang lain menyebut ia mengusulkan intervensi ketika pasar tidak seimbang',
          ],
          [
            '"Tarif pajak yang lebih tinggi pasti menambah penerimaan"',
            'Penerimaan adalah tarif dikali basis',
            'Bila basisnya menyusut, penerimaan bisa turun. Dalam ilustrasi, tarif 40 persen menghasilkan 80, sama dengan tarif 10 persen',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat membaca tokoh klasik biasanya terjadi pada sumber dan kalender.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengutip terjemahan seolah teks asli',
            'Tanda kutipnya sama',
            'Kutipan tentang barang langka adalah terjemahan bahasa Inggris yang dikutip dua kali sebelum sampai ke buku Bank Indonesia',
          ],
          [
            'Menghitung penerimaan dengan basis sebelum tarif naik',
            'Basis awal yang paling mudah ditemukan',
            'Dalam ilustrasi, tarif 40 persen dikalikan basis 200, bukan 1.000',
          ],
          [
            'Mengubah tahun Hijriah ke Masehi dengan selisih tetap',
            'Selisih tahun lahirnya 600',
            'Menurut UNESCO, 732 Hijriah adalah 1332 dan 808 Hijriah adalah 1406. Selisihnya 600 di awal dan 598 di akhir, karena panjang satu tahun di kedua kalender tidak sama',
          ],
        ],
      ),

      references(
        {
          label: 'Kitab al-ibar, wa diwan al-mobtadae wa al-khabar',
          href: 'https://www.unesco.org/en/memory-world/kitab-al-ibar-wa-diwan-al-mobtadae-wa-al-khabar',
          source: 'UNESCO, Memory of the World',
          note: 'Naskah karya Ibnu Khaldun dan tahun hidupnya',
        },
        {
          label: 'Ekonomi Mikro Islam',
          href: 'https://www.bi.go.id/id/edukasi/Documents/Buku-Ekonomi-Mikro-Islam.pdf',
          source: 'Bank Indonesia bersama KNEKS',
          note: 'Mekanisme pasar menurut Ibnu Khaldun dan kutipan tentang barang langka',
        },
        {
          label: 'A Handbook for Tax Simplification',
          href: 'https://documents1.worldbank.org/curated/en/317341468335679099/pdf/588150WP0FIAS110BOX353820B01PUBLIC1.pdf',
          source: 'World Bank Group, 2009',
          note: 'Kutipan Ibnu Khaldun tentang pajak di awal dan akhir dinasti',
        },
        {
          label: 'Ekonomi Syariah untuk Sekolah Menengah Atas Kelas X',
          href: 'https://www.bi.go.id/id/edukasi/Documents/BUKU%20EKSYAR%20SMA.pdf',
          source: 'Bank Indonesia, buku pengayaan pembelajaran',
          note: 'Julukan Bapak Ekonomi Islam beserta sumber biografinya',
        },
      ),
    ],
  ),

  written(
    'merkantilisme',
    'Merkantilisme',
    14,
    'Keyakinan bahwa kekayaan sama dengan emas dan perak, pergeseran dari melarang ekspor emas ke mengawasi neraca perdagangan, judul buku Thomas Mun yang menjadi semboyan, kritik Adam Smith dalam Buku IV The Wealth of Nations bahwa konsumsi adalah satu-satunya tujuan produksi, serta gema gagasan itu dalam perdebatan neraca perdagangan dan proteksi hari ini.',
    [
      p(
        'Ketika neraca perdagangan surplus, sebagian orang menyebutnya untung. Ketika defisit, sebagian menyebutnya rugi. Cara berpikir itu jauh lebih tua daripada berita ekonomi mana pun. Adam Smith membuka Buku IV The Wealth of Nations dengan menyebut anggapan bahwa kekayaan terdiri atas uang, atau emas dan perak, sebagai gagasan populer. Dari mana gagasan itu datang, dan kenapa Smith menghabiskan bagian panjang bukunya untuk membantahnya?',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Kutipan Adam Smith berasal dari teks The Wealth of Nations di mirror resmi Project Gutenberg. Buku Thomas Mun tidak tersedia di Project Gutenberg, jadi pemikirannya dibaca lewat pembahasan Smith. Ilustrasi bea masuk berasal dari sub-bab 9.1 Makroekonomi, dan Pasal 54 dari Undang-Undang Nomor 7 Tahun 2014 tentang Perdagangan.',
      ),

      terms(
        {
          term: 'merkantilisme (mercantilism)',
          meaning:
            'Aliran pemikiran dan kebijakan yang memandang kekayaan negara sebagai emas dan perak, dan karena itu mengejar surplus perdagangan. Smith menyebutnya sistem perdagangan atau sistem merkantil. Contohnya larangan mengekspor emas dan perak di Prancis dan Inggris yang dibahas Smith.',
        },
        {
          term: 'neraca perdagangan (balance of trade)',
          meaning:
            'Selisih nilai ekspor dan impor barang. Menurut Smith, perhatian pemerintah berpindah dari menjaga emas agar tidak keluar ke mengawasi neraca ini. Contohnya neraca barang Indonesia yang surplus di sebelas triwulan dari awal 2024 sampai triwulan III 2026, seperti dibahas sub-bab 9.2 Makroekonomi.',
        },
        {
          term: 'emas batangan (bullion)',
          meaning:
            'Emas dan perak dalam bentuk batangan, bukan koin. Contohnya emas batangan yang menurut Smith dibebaskan untuk diekspor di Prancis dan Inggris, sementara koin negara itu sendiri tetap dilarang.',
        },
        {
          term: 'perdagangan dalam negeri (home trade)',
          meaning:
            'Perdagangan antara penduduk satu negara. Smith menyebutnya perdagangan yang paling penting, tetapi dianggap hanya pelengkap oleh merkantilisme karena tidak membawa emas masuk. Contohnya penjualan beras dari satu provinsi ke provinsi lain.',
        },
        {
          term: 'kepentingan produsen dan konsumen',
          meaning:
            'Dua pihak yang menurut Smith harus ditimbang, dengan konsumen sebagai tujuan akhir. Contohnya bea masuk yang dalam ilustrasi sub-bab 9.1 menambah surplus produsen 1.625 tetapi mengurangi surplus konsumen 2.375.',
        },
      ),

      h2('1. Kekayaan disamakan dengan uang'),
      p(
        'Smith menjelaskan kenapa gagasan itu terasa wajar. Uang punya dua fungsi, sebagai alat perdagangan dan sebagai ukuran nilai, yang di Bab 6 Makroekonomi disebut alat tukar dan satuan hitung. Karena uang alat perdagangan, siapa pun yang memegangnya bisa membeli apa saja dengan mudah. Karena uang ukuran nilai, orang kaya disebut bernilai banyak uang. Lama-lama kaya dan punya uang dianggap sama artinya dalam bahasa sehari-hari.',
      ),
      code(
        'text',
        `
        "That wealth consists in money, or in gold and silver, is a popular notion
        which naturally arises from the double function of money, as the
        instrument of commerce, and as the measure of value."

        Terjemahan penulis:
        "Bahwa kekayaan terdiri atas uang, atau emas dan perak, adalah gagasan
        populer yang dengan sendirinya muncul dari fungsi ganda uang, sebagai alat
        perdagangan dan sebagai ukuran nilai."
        `,
        {
          caption:
            'Kalimat pembuka Buku IV, Bab I The Wealth of Nations. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Negara yang kaya lalu dibayangkan seperti orang kaya, yaitu negara yang berlimpah uang, dan menimbun emas dan perak dianggap cara tercepat untuk memperkaya negara. Smith memberi contoh. Beberapa waktu setelah Amerika ditemukan, pertanyaan pertama orang Spanyol setiap kali tiba di pantai yang belum dikenal adalah apakah ada emas atau perak di sekitarnya. Dari jawabannya mereka menilai apakah tempat itu layak ditinggali atau ditaklukkan.',
      ),
      p(
        'Smith membandingkannya dengan bangsa Tartar, yang menurut seorang utusan raja Prancis sering bertanya apakah di Prancis banyak domba dan sapi. Bagi bangsa penggembala, ternak adalah alat tukar dan ukuran nilai, jadi kekayaan menurut mereka adalah ternak. Dari kedua anggapan itu, tulis Smith, anggapan Tartar barangkali yang lebih mendekati kebenaran. Sub-bab 1.3 menunjukkan arah pikirannya, karena di sana Smith memuji pandangan bahwa kekayaan adalah barang yang bisa dikonsumsi.',
      ),
      p(
        'Ada dua alasan lain yang dicatat Smith. Locke berpendapat barang lain mudah habis dipakai, sedangkan uang ibarat sahabat setia yang tidak mudah habis selama tidak keluar dari negeri. Yang lain berpendapat negara yang berdagang dengan bangsa lain dan harus berperang di negeri jauh perlu menimbun emas dan perak di masa damai untuk membayar armada dan tentaranya.',
      ),

      h2('2. Dari melarang ekspor emas ke neraca perdagangan'),
      p(
        'Menurut Smith, Spanyol dan Portugal, pemilik tambang utama yang memasok emas dan perak ke Eropa, melarang ekspor kedua logam itu dengan hukuman paling berat atau mengenakan bea yang besar. Larangan serupa dulu juga berlaku di sebagian besar negara Eropa lain, termasuk Prancis dan Inggris, bahkan di beberapa undang-undang lama Skotlandia.',
      ),
      p(
        'Ketika negara-negara itu menjadi negara dagang, para pedagang merasa larangan itu sangat merepotkan, karena emas dan perak sering kali alat yang paling menguntungkan untuk membeli barang asing. Mereka mengajukan dua argumen. Pertama, mengekspor emas untuk membeli barang asing tidak selalu mengurangi emas di dalam negeri, karena barang itu bisa dijual kembali ke negara lain dengan laba besar dan membawa pulang lebih banyak emas. Thomas Mun membandingkannya dengan petani yang menabur benih.',
      ),
      code(
        'text',
        `
        "If we only behold," says he, "the actions of the husbandman in the seed
        time, when he casteth away much good corn into the ground, we shall
        account him rather a madman than a husbandman. But when we consider his
        labours in the harvest, which is the end of his endeavours, we shall find
        the worth and plentiful increase of his actions."

        Terjemahan penulis:
        "Bila kita hanya melihat," katanya, "tindakan petani di musim tanam,
        ketika ia membuang banyak gandum yang baik ke tanah, kita akan
        menganggapnya orang gila, bukan petani. Tetapi bila kita memperhatikan kerjanya di musim
        panen, yang menjadi tujuan usahanya, kita akan melihat nilai dan hasil
        berlimpah dari tindakannya."
        `,
        {
          caption:
            'Kalimat Thomas Mun seperti dikutip Smith di Buku IV, Bab I The Wealth of Nations. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Kedua, larangan itu tidak bisa mencegah emas keluar, karena emas dan perak kecil ukurannya dibanding nilainya sehingga mudah diselundupkan. Menurut para pedagang, emas hanya bisa dicegah keluar dengan memperhatikan neraca perdagangan. Bila ekspor lebih besar daripada impor, selisihnya dibayar bangsa lain dengan emas dan perak, dan sebaliknya.',
      ),
      p(
        'Smith menilai argumen itu sebagian kuat dan sebagian menyesatkan. Kuat ketika menyatakan bahwa ekspor emas dalam perdagangan sering menguntungkan, dan bahwa tidak ada larangan yang bisa mencegahnya bila orang melihat untung. Menyesatkan ketika menganggap menjaga atau menambah emas lebih butuh perhatian pemerintah daripada menjaga barang berguna lain, yang menurut Smith selalu tersedia dalam jumlah yang tepat lewat perdagangan bebas.',
      ),
      p(
        'Argumen itu tetap berhasil meyakinkan parlemen dan dewan para raja. Di Prancis dan Inggris, larangan dibatasi pada koin negara itu sendiri, sedangkan ekspor koin asing dan emas batangan dibebaskan. Di Belanda dan beberapa tempat lain, kebebasan itu bahkan meliputi koin negaranya sendiri. Perhatian pemerintah lalu berpindah ke neraca perdagangan, yang dianggap satu-satunya penyebab bertambah atau berkurangnya emas.',
      ),
      code(
        'text',
        `
        "From one fruitless care, it was turned away to another care much more
        intricate, much more embarrassing, and just equally fruitless. The title of
        Mun's book, England's Treasure in Foreign Trade, became a fundamental maxim
        in the political economy, not of England only, but of all other commercial
        countries."

        Terjemahan penulis:
        "Dari satu kepedulian yang sia-sia, perhatian dialihkan ke kepedulian lain
        yang jauh lebih rumit, jauh lebih merepotkan, dan sama sia-sianya. Judul buku
        Mun, England's Treasure in Foreign Trade, menjadi semboyan dasar ekonomi
        politik, bukan hanya di Inggris, tetapi di semua negara dagang."
        `,
        { caption: 'Buku IV, Bab I The Wealth of Nations. Terjemahan ditulis penulis materi ini.' },
      ),
      p(
        'Judul buku Thomas Mun itu berarti kekayaan Inggris ada dalam perdagangan luar negeri. Akibatnya, menurut Smith, perdagangan dalam negeri yang sebenarnya paling penting, tempat modal yang sama memberi pendapatan terbesar dan lapangan kerja terbanyak, dianggap hanya pelengkap perdagangan luar negeri, karena tidak membawa uang masuk atau keluar.',
      ),

      h2('3. Konsumsi adalah tujuan produksi'),
      code(
        'text',
        `
        "Consumption is the sole end and purpose of all production; and the
        interest of the producer ought to be attended to, only so far as it may be
        necessary for promoting that of the consumer."

        Terjemahan penulis:
        "Konsumsi adalah satu-satunya tujuan dan maksud dari semua produksi, dan
        kepentingan produsen hanya perlu diperhatikan sejauh diperlukan untuk
        memajukan kepentingan konsumen."
        `,
        {
          caption:
            'Buku IV, Bab VIII The Wealth of Nations. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Smith menyebut prinsip itu begitu jelas dengan sendirinya sehingga konyol bila dicoba dibuktikan. Masalahnya, menurut Smith, dalam sistem merkantil kepentingan konsumen hampir selalu dikorbankan demi kepentingan produsen, dan sistem itu memperlakukan produksi, bukan konsumsi, sebagai tujuan akhir semua industri dan perdagangan.',
      ),
      p(
        'Smith memberi dua contoh. Pembatasan impor barang yang bersaing dengan barang buatan dalam negeri membuat pembeli dalam negeri membayar harga yang lebih tinggi, sepenuhnya demi keuntungan produsen. Subsidi ekspor membuat pembeli dalam negeri membayar dua kali, pertama pajak untuk membiayai subsidinya, kedua pajak yang lebih besar lagi berupa harga barang itu yang naik di pasar dalam negeri.',
      ),
      p(
        'Untuk emas itu sendiri, Smith memakai perbandingan dengan anggur. Negara tanpa tambang harus mendatangkan emas dan perak dari luar, sama seperti negara tanpa kebun anggur harus mendatangkan anggur. Negara yang punya sesuatu untuk membeli anggur akan selalu mendapat anggur yang dibutuhkannya, dan negara yang punya sesuatu untuk membeli emas tidak akan kekurangan emas. Pemerintah tidak perlu lebih memikirkan yang satu daripada yang lain.',
      ),

      h2('4. Dibaca dengan alat hari ini'),
      p(
        'Kritik Smith bisa dihitung dengan alat yang sudah dipelajari. Dalam ilustrasi bea masuk di sub-bab 9.1 Makroekonomi, bea masuk 5 ribu rupiah per unit mengurangi surplus konsumen 2.375 juta rupiah, menambah surplus produsen 1.625, memberi negara 500, dan menghilangkan 250 sebagai deadweight loss. Konsumen menanggung kerugian yang lebih besar daripada keuntungan produsen, persis seperti yang dikeluhkan Smith.',
      ),
      p(
        'Sub-bab 9.2 Makroekonomi juga menunjukkan bahwa surplus neraca pembayaran keseluruhan bukan laba. Surplus itu hanya berarti cadangan devisa bertambah, dan dana yang masuk bisa berupa pinjaman yang kelak harus dibayar. Undang-undang hari ini memang masih memberi ruang membatasi impor. Pasal 54 ayat (3) Undang-Undang Nomor 7 Tahun 2014 tentang Perdagangan membolehkan pemerintah membatasi impor untuk membangun, mempercepat, dan melindungi industri tertentu, serta untuk menjaga neraca pembayaran atau neraca perdagangan. Pertimbangannya adalah stabilitas dan industri, bukan keyakinan bahwa emas sama dengan kekayaan, tetapi biaya yang ditanggung pembeli tetap ada seperti dalam ilustrasi di atas.',
      ),

      h2('Coba sendiri'),
      p(
        'Dua negara hanya berdagang satu sama lain. Negara A mengekspor 100 ke negara B dan mengimpor 80 dari negara B. Berapa neraca perdagangan masing-masing, dan bisakah keduanya surplus bersamaan?',
      ),
      code(
        'text',
        `
        neraca negara A = ekspor - impor = 100 - 80 = 20, surplus
        neraca negara B = ekspor - impor = 80 - 100 = -20, defisit
        jumlah kedua neraca = 20 + (-20) = 0
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Ekspor satu negara adalah impor negara lain, sehingga surplus satu pihak selalu diimbangi defisit pihak lain. Bila semua negara mengejar surplus seperti saran merkantilisme, tidak semuanya bisa berhasil bersamaan.',
      ),

      h2('Rangkuman'),
      ul(
        'Merkantilisme memandang kekayaan negara sebagai emas dan perak, gagasan yang menurut Smith lahir dari fungsi ganda uang.',
        'Perhatian pemerintah berpindah dari melarang ekspor emas ke mengawasi neraca perdagangan, yang menurut Smith sama sia-sianya.',
        'Smith menilai argumen para pedagang sebagian kuat, karena ekspor emas dalam perdagangan sering menguntungkan, dan sebagian menyesatkan, karena emas tidak butuh perhatian pemerintah lebih daripada barang lain.',
        'Judul buku Thomas Mun, England’s Treasure in Foreign Trade, menjadi semboyan ekonomi politik di negara-negara dagang.',
        'Smith menegaskan bahwa konsumsi adalah satu-satunya tujuan produksi, dan merkantilisme mengorbankan konsumen demi produsen.',
        'Surplus satu negara selalu diimbangi defisit negara lain, sehingga tidak semua negara bisa surplus bersamaan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Smith memberi contoh nyata dari Prancis. Colbert, menteri terkenal Louis XIV, digambarkan Smith sebagai orang yang jujur, sangat tekun, menguasai detail, berpengalaman dan teliti memeriksa keuangan negara, dan cakap menertibkan penerimaan serta pengeluaran negara. Namun menurut Smith, Colbert menganut semua prasangka sistem merkantil, yang pada dasarnya adalah sistem pembatasan dan pengaturan.',
      ),
      p(
        'Colbert, tulis Smith, berusaha mengatur industri dan perdagangan sebuah negara besar seperti mengatur bagian-bagian kantor pemerintah. Alih-alih membiarkan setiap orang mengejar kepentingannya sendiri dengan caranya sendiri, ia memberi hak istimewa luar biasa kepada cabang industri tertentu dan membebani cabang lain dengan pembatasan yang sama luar biasanya. Agar bahan makanan murah bagi penduduk kota, dan dengan begitu mendorong manufaktur dan perdagangan luar negeri, ia melarang sama sekali ekspor gandum.',
      ),
      p(
        'Larangan itu, ditambah pembatasan lama antarprovinsi atas pengangkutan gandum dan pajak sewenang-wenang yang merendahkan petani di hampir semua provinsi, menurut Smith menekan pertanian Prancis jauh di bawah tingkat yang semestinya bisa dicapai di tanah yang begitu subur dan iklim yang begitu baik. Orang Prancis lalu mencari penyebabnya, dan salah satu yang ditemukan adalah keberpihakan Colbert pada industri kota. Sub-bab 1.3 membahas aliran pemikiran yang lahir dari pencarian itu.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Gagasan merkantilis masih sering terdengar dalam percakapan sehari-hari tentang perdagangan.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Surplus perdagangan berarti negara untung"',
            'Kata surplus terdengar seperti laba',
            'Ekspor dan impor sama-sama memberi barang yang dibutuhkan. Smith menulis bahwa konsumsi adalah satu-satunya tujuan produksi, dan sub-bab 9.2 Makroekonomi menunjukkan surplus neraca pembayaran keseluruhan hanya berarti cadangan devisa bertambah',
          ],
          [
            '"Semua negara bisa surplus kalau berusaha"',
            'Setiap negara tampak bisa mendorong ekspornya',
            'Ekspor satu negara adalah impor negara lain, jadi surplus selalu diimbangi defisit di tempat lain',
          ],
          [
            '"Perdagangan dalam negeri tidak menambah kekayaan negara"',
            'Uangnya hanya berpindah tangan di dalam negeri',
            'Smith menyebut perdagangan dalam negeri yang paling penting, karena modal yang sama memberi pendapatan terbesar dan lapangan kerja terbanyak',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan membaca merkantilisme biasanya terjadi ketika menilai siapa yang untung dan rugi.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menilai bea masuk hanya dari keuntungan produsen',
            'Produsen dalam negeri yang paling terlihat',
            'Dalam ilustrasi sub-bab 9.1, konsumen kehilangan 2.375 juta rupiah, lebih besar daripada tambahan surplus produsen 1.625',
          ],
          [
            'Menganggap Smith menolak semua perdagangan luar negeri',
            'Ia mengkritik keras sistem merkantil',
            'Yang dikritik Smith adalah mengejar emas dan mengorbankan konsumen, bukan perdagangan itu sendiri',
          ],
          [
            'Menyebut setiap pembatasan impor hari ini sebagai merkantilisme',
            'Keduanya membatasi impor',
            'Pasal 54 Undang-Undang Perdagangan menyebut alasan industri dan neraca pembayaran. Alasannya perlu dibaca, walaupun biayanya bagi pembeli tetap dihitung',
          ],
        ],
      ),

      references(
        {
          label: 'An Inquiry into the Nature and Causes of the Wealth of Nations',
          href: 'https://gutenberg.pglaf.org/3/3/0/3300/3300-0.txt',
          source: 'Adam Smith, Project Gutenberg eBook 3300, mirror PGLAF',
          note: 'Buku IV, Bab I tentang sistem merkantil dan Bab VIII tentang konsumsi',
        },
        {
          label: '34.1 Protectionism: An Indirect Subsidy from Consumers to Producers',
          href: 'https://openstax.org/books/principles-economics-3e/pages/34-1-protectionism-an-indirect-subsidy-from-consumers-to-producers',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang proteksi',
        },
        {
          label: 'UU No. 7 Tahun 2014 tentang Perdagangan',
          href: 'https://peraturan.bpk.go.id/Details/38584/uu-no-7-tahun-2014',
          source: 'JDIH BPK',
          note: 'Pasal 54 tentang pembatasan ekspor dan impor',
        },
      ),
    ],
  ),

  written(
    'fisiokrat',
    'Fisiokrat',
    14,
    'Sistem pertanian yang menganggap hasil tanah satu-satunya sumber kekayaan, tiga kelas masyarakat menurut Quesnay seperti diringkas Adam Smith, neat produce dan kelas yang disebut mandul, Economical Table, penilaian Smith yang memuji sekaligus mengkritik, hasil nyata gerakan itu di Prancis, serta perbandingannya dengan PDB modern yang menghitung nilai tambah semua lapangan usaha.',
    [
      p(
        'Pada 2025, menurut BPS, industri pengolahan menyumbang 19,07 persen PDB Indonesia, sedangkan pertanian, kehutanan, dan perikanan 13,10 persen. Bagi sekelompok pemikir Prancis abad ke-18, angka seperti itu akan terdengar aneh. Mereka yakin hanya tanah yang benar-benar menghasilkan kekayaan baru, sedangkan pabrik dan perdagangan hanya mengganti apa yang mereka pakai. Bagaimana mereka sampai pada keyakinan itu, dan apa yang masih benar darinya?',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Ajaran fisiokrat dibaca lewat ringkasan Adam Smith di Buku IV, Bab IX The Wealth of Nations, dari mirror resmi Project Gutenberg, karena karya Quesnay sendiri tidak tersedia di Project Gutenberg. Pangsa lapangan usaha berasal dari Berita Resmi Statistik BPS tentang PDB 2025. Angka hasil panen dan penggilingan dalam Coba sendiri adalah ilustrasi.',
      ),

      terms(
        {
          term: 'fisiokrat (physiocrats)',
          meaning:
            'Kelompok pemikir Prancis abad ke-18 yang menganggap hasil tanah satu-satunya sumber pendapatan dan kekayaan negara. Smith mencatat mereka dikenal di kalangan cendekiawan Prancis dengan nama the Economists. Contohnya Quesnay, penyusun Economical Table.',
        },
        {
          term: 'sistem pertanian (agricultural system)',
          meaning:
            'Istilah Smith untuk ajaran fisiokrat, lawan dari sistem merkantil. Contohnya judul Buku IV, Bab IX The Wealth of Nations.',
        },
        {
          term: 'neat produce',
          meaning:
            'Hasil tanah yang tersisa sesudah seluruh biaya yang diperlukan untuk menghasilkannya terbayar penuh. Menurut ringkasan Smith, inilah sewa yang menjadi hak pemilik tanah. Contohnya sisa 300 dari hasil panen 1.000 dalam ilustrasi Coba sendiri.',
        },
        {
          term: 'kelas produktif dan kelas mandul (productive and barren class)',
          meaning:
            'Menurut fisiokrat, petani adalah kelas produktif karena menghasilkan neat produce, sedangkan pedagang, perajin, dan pabrikan disebut kelas mandul karena hanya mengganti nilai yang mereka pakai. Contohnya penggilingan beras yang dianggap tidak menambah nilai.',
        },
        {
          term: 'Economical Table',
          meaning:
            'Rumusan hitungan Quesnay tentang cara hasil tahunan tanah dibagi di antara tiga kelas, menurut Smith dalam keadaan kebebasan sempurna. Dalam bahasa Prancis dikenal sebagai Tableau économique. Contohnya rumusan pertama dari beberapa rumusan Quesnay yang dibahas Smith.',
        },
      ),

      h2('1. Lahir dari reaksi terhadap merkantilisme'),
      p(
        'Smith membuka Buku IV, Bab IX dengan menyebut sistem yang menganggap hasil tanah satu-satunya sumber pendapatan dan kekayaan negara tidak pernah dipakai negara mana pun, dan saat itu hanya ada dalam renungan segelintir orang terpelajar di Prancis. Smith tetap menjelaskannya karena menurutnya sistem itu sangat cerdik.',
      ),
      p(
        'Latar belakangnya adalah Colbert, yang di sub-bab 1.2 digambarkan menganut prasangka merkantil dan melarang ekspor gandum. Menurut Smith, Colbert lebih mengistimewakan industri kota daripada industri desa, bahkan bersedia menekan industri desa demi mendukung industri kota. Para fisiokrat membalikkannya.',
      ),
      p(
        'Smith menjelaskannya dengan sebuah pepatah. Bila sebatang tongkat terlalu bengkok ke satu arah, untuk meluruskannya kita harus membengkokkannya sama jauh ke arah sebaliknya. Para filsuf Prancis itu seolah memakai pepatah ini. Dalam rencana Colbert, industri kota jelas dinilai terlalu tinggi dibanding industri desa, dan dalam sistem mereka industri kota jelas dinilai terlalu rendah.',
      ),

      h2('2. Tiga kelas masyarakat'),
      p(
        'Menurut ringkasan Smith, fisiokrat membagi orang yang ikut menghasilkan produksi tahunan menjadi tiga kelas. Pertama, pemilik tanah. Kedua, petani, penggarap, dan buruh desa, yang mereka beri sebutan kehormatan kelas produktif. Ketiga, perajin, pabrikan, dan pedagang, yang mereka beri sebutan merendahkan kelas mandul atau tidak produktif.',
      ),
      image(
        '/images/ekonomi/kelas-fisiokrat.png',
        'Diagram tiga kotak. Di atas kotak pemilik tanah, di kiri bawah kotak petani atau kelas produktif, dan di kanan bawah kotak pedagang, perajin, dan pabrikan atau kelas mandul. Panah dari petani ke pemilik tanah bertuliskan sewa, yaitu neat produce. Panah dari petani ke kelas mandul bertuliskan bahan baku dan bahan pangan. Panah dari kelas mandul ke petani bertuliskan barang buatan dan barang asing. Panah dari pemilik tanah ke kelas mandul bertuliskan membayar upah dan laba.',
        640,
        460,
        'Hubungan tiga kelas menurut ringkasan Smith. Diagram ini menyederhanakan, karena menurut Smith pemilik tanah dan petani sama-sama memasok, membayar, dan membeli dari kelas mandul. Digambar dengan matplotlib.',
      ),
      p(
        'Pemilik tanah ikut menyumbang lewat pengeluaran untuk memperbaiki tanahnya, seperti bangunan, saluran air, dan pagar, yang membuat petani bisa menghasilkan lebih banyak dengan modal yang sama dan karena itu membayar sewa lebih tinggi. Sistem itu menyebut pengeluaran ini ground expenses, dalam bahasa Prancis dépenses foncières.',
      ),
      p(
        'Menurut Smith, kelas mandul sepenuhnya dihidupi dua kelas lainnya. Pemilik tanah dan petani memasok bahan kerja dan bahan makanannya, lalu pada akhirnya membayar upah semua pekerja dan laba semua majikan di kelas itu. Namun Smith juga mencatat bahwa fisiokrat mengakui kelas mandul sangat berguna, karena lewat pedagang dan perajin, pemilik tanah dan petani bisa membeli barang asing dan barang buatan dengan kerja yang jauh lebih sedikit daripada bila membuatnya sendiri.',
      ),
      p(
        'Dari sini fisiokrat sampai pada kesimpulan yang mengejutkan. Pemilik tanah dan petani tidak pernah berkepentingan membatasi industri kelas mandul, karena makin bebas kelas itu, makin ketat persaingannya dan makin murah barang yang mereka beli. Menurut ringkasan Smith, bagi ajaran ini keadilan sempurna, kebebasan sempurna, dan kesetaraan sempurna adalah rahasia sederhana yang paling efektif untuk membawa kemakmuran tertinggi bagi ketiga kelas. Sikap ini berlawanan dengan Colbert yang membatasi dan mengatur.',
      ),

      h2('3. Neat produce'),
      p(
        'Kenapa hanya petani yang disebut produktif? Menurut ringkasan Smith, hasil tanah harus lebih dulu mengganti dua jenis biaya petani beserta laba yang wajar. Pertama, biaya awal, yaitu alat pertanian, ternak, benih, dan biaya hidup keluarga, pekerja, serta ternak petani selama sebagian besar tahun pertama, sampai tanahnya memberi hasil. Kedua, biaya tahunan, yaitu benih, keausan alat, dan biaya hidup pekerja serta ternak setiap tahun. Sistem itu menyebutnya dépenses primitives dan dépenses annuelles.',
      ),
      p(
        'Sisa sesudah semua biaya itu terbayar penuh adalah neat produce, dan sewa yang menjadi hak pemilik tanah tidak lebih dari neat produce itu. Karena kerja petani menghasilkan sisa seperti ini, petani disebut kelas produktif. Bagian hasil yang diperlukan agar petani bisa terus bertani dianggap dana yang suci bagi pertanian. Bila pemilik tanah melanggarnya dengan menaikkan sewa terlalu tinggi, ia justru mengurangi hasil tanahnya sendiri.',
      ),
      p(
        'Kerja perajin dan pedagang, menurut fisiokrat, hanya mengganti nilai yang mereka konsumsi tanpa menambah jumlah nilai hasil tanah. Smith menuliskan contoh mereka. Seorang pembuat renda bisa menaikkan nilai rami seharga satu peni menjadi 30 pound sterling, yang menurut hitungan Smith sekitar 7.200 kali lipat. Namun bila pembuatan renda itu makan dua tahun, 30 pound itu menurut fisiokrat hanya mengganti biaya hidup pembuatnya selama dua tahun. Itulah kenapa kelas ini disebut mandul, dan bagian inilah yang menurut Smith terlalu sempit.',
      ),

      h2('4. Quesnay dan Economical Table'),
      p(
        'Smith menyebut Quesnay penulis sistem ini yang sangat cerdik dan mendalam, dan ia sendiri seorang dokter. Quesnay menggambarkan pembagian hasil tahunan di antara tiga kelas dalam beberapa rumusan hitungan. Rumusan pertama ia beri nama khusus Economical Table. Menurut Smith, tabel itu menggambarkan pembagian hasil dalam keadaan kebebasan paling sempurna, yang karena itu juga keadaan paling makmur, ketika hasil tahunan memberi neat produce sebesar mungkin.',
      ),
      p(
        'Rumusan-rumusan berikutnya menggambarkan pembagian dalam berbagai keadaan pembatasan dan pengaturan, ketika pemilik tanah atau kelas mandul lebih diistimewakan daripada petani dan mengambil sebagian bagian yang semestinya menjadi milik petani. Menurut sistem itu, setiap pelanggaran seperti ini pasti menurunkan hasil tahunan dari tahun ke tahun, makin cepat bila pelanggarannya makin besar.',
      ),
      p(
        'Smith tidak setuju dengan bagian terakhir itu, dan ia memakai profesi Quesnay sendiri sebagai perbandingan. Sebagian dokter, tulisnya, membayangkan tubuh hanya sehat dengan pola makan dan olahraga yang persis, padahal pengalaman menunjukkan tubuh sering tetap sehat dengan berbagai pola hidup. Quesnay seolah membayangkan hal serupa tentang tubuh politik.',
      ),
      code(
        'text',
        `
        "If a nation could not prosper without the enjoyment of perfect liberty
        and perfect justice, there is not in the world a nation which could ever
        have prospered."

        Terjemahan penulis:
        "Bila sebuah bangsa tidak bisa makmur tanpa kebebasan sempurna dan
        keadilan sempurna, tidak ada satu bangsa pun di dunia yang pernah bisa
        makmur."
        `,
        {
          caption: 'Buku IV, Bab IX The Wealth of Nations. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Menurut Smith, dalam tubuh politik ada daya pemulih, yaitu usaha alami setiap orang untuk terus memperbaiki keadaannya sendiri. Daya ini bisa mencegah dan memperbaiki banyak akibat buruk kebijakan ekonomi yang berat sebelah dan menindas. Kebijakan seperti itu memang memperlambat kemajuan sebuah bangsa menuju kemakmuran, tetapi tidak selalu bisa menghentikannya, apalagi membuatnya mundur.',
      ),

      h2('5. Penilaian Smith'),
      code(
        'text',
        `
        "This system, however, with all its imperfections, is perhaps the nearest
        approximation to the truth that has yet been published upon the subject of
        political economy."

        Terjemahan penulis:
        "Namun sistem ini, dengan segala kekurangannya, barangkali yang paling
        mendekati kebenaran di antara semua yang pernah diterbitkan tentang ekonomi
        politik."
        `,
        {
          caption: 'Buku IV, Bab IX The Wealth of Nations. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Smith memisahkan yang benar dan yang keliru. Menganggap hanya kerja di tanah yang produktif, menurutnya, terlalu sempit. Namun ajaran itu tepat dalam dua hal. Pertama, kekayaan bangsa bukan uang yang tidak bisa dikonsumsi, tetapi barang yang bisa dikonsumsi dan dihasilkan kembali setiap tahun oleh kerja masyarakat. Kedua, kebebasan sempurna adalah cara paling efektif untuk membuat hasil tahunan itu sebesar mungkin.',
      ),

      h2('6. Dibaca dengan PDB hari ini'),
      p(
        'Statistik pendapatan nasional modern menolak gagasan kelas mandul. Sub-bab 1.1 Makroekonomi menjelaskan bahwa PDB bisa dihitung dengan menjumlahkan nilai tambah setiap pelaku di rantai produksi, siapa pun pelakunya. Menurut BPS, pada 2025 industri pengolahan menyumbang 19,07 persen PDB dan perdagangan besar dan eceran 13,17 persen, sedangkan pertanian, kehutanan, dan perikanan 13,10 persen.',
      ),
      p(
        'Sub-bab 2.2 Makroekonomi menambahkan bahwa pada Agustus 2025 pertanian menyerap 28,15 persen pekerja, industri pengolahan 13,86 persen, dan perdagangan besar dan eceran 18,73 persen. Bila pangsa PDB dibagi pangsa pekerja, hasilnya 0,47 untuk pertanian, 1,38 untuk industri pengolahan, dan 0,70 untuk perdagangan. Nilai tambah per pekerja di pertanian justru paling kecil di antara ketiganya, padahal fisiokrat menganggap hanya pertanian yang produktif.',
      ),
      p(
        'Yang bertahan dari fisiokrat adalah cara berpikirnya. Gagasan bahwa hasil tahunan mengalir di antara kelompok-kelompok dalam perekonomian, dan bisa digambarkan dalam satu tabel, adalah bibit dari diagram aliran melingkar di Pengantar Ekonomi Bab 1.',
      ),

      h2('Coba sendiri'),
      p(
        'Seorang petani memanen padi senilai 1.000. Untuk itu ia membeli benih dan pupuk 200 dari toko tani, dan memerlukan 500 lagi untuk upah, biaya hidup keluarganya, keausan alat, dan laba wajarnya. Anggap toko tani tidak membeli apa pun dari pihak lain. Penggilingan membeli padi itu seharga 1.000 dan menjual beras seharga 1.300. Berapa kekayaan baru menurut fisiokrat, dan berapa jumlah nilai tambah menurut cara menghitung PDB di sub-bab 1.1 Makroekonomi?',
      ),
      code(
        'text',
        `
        Menurut fisiokrat
        biaya yang diperlukan petani = 200 + 500       = 700
        neat produce petani          = 1.000 - 700     = 300
        kekayaan baru                = 300, hanya dari petani

        Menurut cara menghitung PDB
        nilai tambah toko tani       = 200
        nilai tambah petani          = 1.000 - 200     = 800
        nilai tambah penggilingan    = 1.300 - 1.000   = 300
        jumlah nilai tambah          = 200 + 800 + 300 = 1.300
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Jumlah nilai tambah 1.300 sama dengan harga beras sebagai barang akhir, seperti di rantai kopi sub-bab 1.1 Makroekonomi. Fisiokrat hanya menyebut 300 sebagai kekayaan baru. Selisih 1.000 berasal dari tiga tempat, yaitu 500 upah dan laba petani yang oleh fisiokrat dianggap biaya yang sekadar diganti, 300 dari penggilingan, dan 200 dari toko tani. Dua yang terakhir oleh fisiokrat dianggap kelas mandul.',
      ),

      h2('Rangkuman'),
      ul(
        'Fisiokrat menganggap hasil tanah satu-satunya sumber kekayaan, sebagai reaksi terhadap merkantilisme yang dianut Colbert.',
        'Mereka membagi masyarakat menjadi pemilik tanah, kelas produktif yaitu petani, dan kelas mandul yaitu pedagang, perajin, dan pabrikan.',
        'Neat produce adalah sisa hasil tanah sesudah seluruh biaya terbayar, dan sewa pemilik tanah tidak lebih dari itu.',
        'Quesnay menggambarkan pembagian hasil tahunan dalam Economical Table, dan Smith menolak anggapannya bahwa bangsa hanya bisa makmur dengan kebebasan dan keadilan sempurna.',
        'Smith menilai sistem itu terlalu sempit, tetapi paling mendekati kebenaran karena melihat kekayaan sebagai barang yang dihasilkan kembali setiap tahun.',
        'PDB modern menghitung nilai tambah semua lapangan usaha, sehingga gagasan kelas mandul tidak dipakai lagi.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Smith mencatat bahwa pengikut fisiokrat sangat banyak. Menurutnya, karena orang suka paradoks dan suka tampak memahami hal yang tidak dipahami orang biasa, paradoks bahwa kerja manufaktur tidak produktif barangkali ikut menambah pengagumnya. Mereka membentuk kelompok yang cukup besar, yang di kalangan cendekiawan Prancis dikenal dengan nama the Economists.',
      ),
      p(
        'Karya-karya mereka, tulis Smith, jelas berguna bagi Prancis. Mereka membawa banyak persoalan yang belum pernah diperiksa dengan baik ke dalam pembahasan umum, dan sampai batas tertentu memengaruhi pemerintahan agar lebih berpihak pada pertanian. Berkat usulan mereka, pertanian Prancis terbebas dari beberapa beban yang sebelumnya menindihnya.',
      ),
      table(
        ['Perubahan di Prancis menurut Smith', 'Sebelum', 'Sesudah'],
        [
          [
            'Masa sewa tanah yang tetap sah terhadap setiap pembeli atau pemilik tanah berikutnya',
            '9 tahun',
            '27 tahun',
          ],
          [
            'Pengangkutan gandum dari satu provinsi ke provinsi lain',
            'Dibatasi hukum provinsi lama',
            'Seluruh pembatasan dihapus',
          ],
          [
            'Ekspor gandum ke luar negeri',
            'Dilarang sama sekali di masa Colbert',
            'Bebas ke semua negara dalam keadaan biasa, sebagai hukum umum kerajaan',
          ],
        ],
      ),
      p(
        'Tabel itu bisa dibaca bersama sub-bab 1.2. Dua dari tiga perubahan membongkar persis beban yang menurut Smith menekan pertanian Prancis di masa Colbert, yaitu larangan ekspor gandum dan pembatasan antarprovinsi. Masa sewa yang lebih panjang memberi petani kepastian untuk menanam biaya awal di tanah garapannya, sesuai dengan penekanan fisiokrat pada dana yang suci bagi pertanian.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Pertanian sering dipuji dengan cara yang mirip fisiokrat.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Hanya pertanian dan tambang yang benar-benar menghasilkan, yang lain hanya memindahkan"',
            'Barang dari alam terasa lebih nyata daripada jasa',
            'Penggilingan, pabrik, dan toko menambah nilai. Menurut BPS, industri pengolahan menyumbang 19,07 persen PDB 2025, lebih besar daripada pertanian',
          ],
          [
            '"Smith menolak fisiokrat sepenuhnya"',
            'Smith mengkritik gagasan kelas mandul',
            'Smith menyebut sistem itu barangkali yang paling mendekati kebenaran yang pernah diterbitkan, dan setuju bahwa kekayaan adalah barang yang dihasilkan kembali setiap tahun',
          ],
          [
            '"Fisiokrat pernah dijalankan sebagai sistem sebuah negara"',
            'Ajarannya memengaruhi kebijakan Prancis',
            'Smith menulis sistem itu tidak pernah dipakai negara mana pun, walaupun para pengikutnya ikut mendorong perubahan aturan pertanian di Prancis',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan saat membandingkan fisiokrat dengan PDB biasanya terjadi pada cara menghitung nilai.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjumlahkan nilai penjualan petani dan penggilingan sebagai PDB',
            'Keduanya penjualan yang sah',
            'Padi 1.000 sudah terhitung di harga beras 1.300. Menjumlahkan 1.000 dan 1.300 menghitung padi dua kali. Dalam ilustrasi, jumlah nilai tambahnya 1.300',
          ],
          [
            'Menyamakan neat produce dengan nilai tambah petani',
            'Keduanya sama-sama sisa dari hasil panen',
            'Neat produce dihitung sesudah upah dan laba wajar dikurangkan, jadi 300. Nilai tambah hanya dikurangi barang antara, jadi 800',
          ],
          [
            'Membaca Economical Table sebagai data statistik Prancis',
            'Isinya angka',
            'Menurut Smith, rumusan Quesnay menggambarkan pembagian hasil dalam keadaan yang diandaikan, misalnya kebebasan sempurna',
          ],
        ],
      ),

      references(
        {
          label: 'An Inquiry into the Nature and Causes of the Wealth of Nations',
          href: 'https://gutenberg.pglaf.org/3/3/0/3300/3300-0.txt',
          source: 'Adam Smith, Project Gutenberg eBook 3300, mirror PGLAF',
          note: 'Buku IV, Bab IX tentang sistem pertanian',
        },
        {
          label: 'Ekonomi Indonesia Tahun 2025 Tumbuh 5,11 Persen',
          href: 'https://www.bps.go.id/id/pressrelease/2026/02/05/169697/ekonomi-indonesia-tahun-2025-tumbuh-5-11-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'Struktur PDB 2025 menurut lapangan usaha',
        },
        {
          label: '19.1 Measuring the Size of the Economy: Gross Domestic Product',
          href: 'https://openstax.org/books/principles-economics-3e/pages/19-1-measuring-the-size-of-the-economy-gross-domestic-product',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang cara menghitung PDB',
        },
      ),
    ],
  ),
];
