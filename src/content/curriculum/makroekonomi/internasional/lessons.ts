import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Makroekonomi — Chapter 9, four lessons.
 *
 * Trade policy and protection, the balance of payments, the exchange rate and the foreign exchange market, and
 * exchange rate systems with capital flows. Official material: the Trade Law (UU 7/2014, whose Pasal 54 and 67 to 72
 * were left untouched by UU 6/2023), the 2026 safeguard duty on yarn (PMK 37/2026), the WTO's pages on the principles
 * of the trading system and on safeguards, the Office of the Historian's page on interwar protectionism, Bank
 * Indonesia's balance of payments release and report for 2026 Q3, its JISDOR statistics and exchange rate pages, its
 * Seri Kebanksentralan No. 24 on the exchange rate, the November 2026 BI-Rate release, the Ministry of Finance's APBN
 * KiTa deck of 13 November 2026, the Foreign Exchange and Exchange Rate System Law (UU 24/1999), the export proceeds
 * regulation (PP 36/2023 as amended by PP 8/2025, PP 2/2026 and PP 21/2026), Pasal 10A of the Bank Indonesia Law as
 * inserted by UU 4/2023, the Hong Kong Monetary Authority's page on the Linked Exchange Rate System, the 1999 Nobel
 * press release, and World Bank API series for the official exchange rate and the PPP conversion factor.
 *
 * OpenStax is cited by section title only (planning.md, K18). data.worldbank.org answers automated requests with 403,
 * so the World Bank series are cited through api.worldbank.org, which serves the same indicators.
 * plans/jalur-ekonomi/hitung/makro9.py recomputes every result and checks every official figure against the dated
 * copies in sumber/.
 */
export const lessons: LessonDraft[] = [
  written(
    'perdagangan-dan-proteksi',
    'Perdagangan Internasional dan Proteksi',
    17,
    'Kenapa pemerintah membatasi impor padahal perdagangan saling menguntungkan, alat proteksi berupa bea masuk, kuota, dan hambatan nontarif, aturan WTO tentang perlakuan yang sama dan batas atas tarif, hitungan siapa yang untung dan rugi dari bea masuk dalam ilustrasi pasar barang impor, kuota yang menaikkan harga dengan cara yang sama, tindakan pengamanan, antidumping, dan imbalan menurut Undang-Undang Perdagangan, bea masuk tindakan pengamanan atas benang tahun 2026, serta tarif Smoot-Hawley tahun 1930.',
    [
      p(
        'Pada 20 Mei 2026, Menteri Keuangan menetapkan Peraturan Menteri Keuangan Nomor 37 Tahun 2026. Setiap kilogram benang dari serat stapel sintetik dan artifisial yang diimpor dikenai bea masuk tambahan Rp324 selama tahun pertama, lalu Rp308 pada tahun kedua. Alasannya, industri dalam negeri masih membutuhkan waktu untuk menyelesaikan penyesuaian struktural. Di Pengantar Ekonomi sub-bab 2.3 dan 2.4 kita belajar bahwa perdagangan saling menguntungkan karena keunggulan komparatif. Kalau begitu, kenapa pemerintah sengaja membuat barang impor lebih mahal, dan siapa yang sebenarnya menanggung bebannya?',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Bea masuk benang berasal dari Peraturan Menteri Keuangan Nomor 37 Tahun 2026. Pasar barang impor dengan garis permintaan dan penawaran lurus adalah ilustrasi. Prinsip WTO berasal dari halaman resmi WTO, pasal pengamanan perdagangan dari Undang-Undang Nomor 7 Tahun 2014 tentang Perdagangan, dan angka perdagangan Amerika Serikat 1929 sampai 1934 dari halaman Office of the Historian, Departemen Luar Negeri Amerika Serikat.',
      ),

      terms(
        {
          term: 'proteksi (protectionism)',
          meaning:
            'Kebijakan yang melindungi produsen dalam negeri dari persaingan barang impor. Contohnya bea masuk tambahan atas benang impor sejak 22 Mei 2026.',
        },
        {
          term: 'bea masuk atau tarif impor (tariff)',
          meaning:
            'Pungutan negara atas barang yang diimpor. Bisa dihitung sebagai persen dari nilai barang, atau sebagai rupiah per satuan barang. Contohnya Rp324 per kilogram benang dalam tahun pertama Peraturan Menteri Keuangan Nomor 37 Tahun 2026.',
        },
        {
          term: 'kuota impor (import quota)',
          meaning:
            'Batas jumlah barang yang boleh diimpor dalam satu periode. Contohnya kuota sebagai salah satu bentuk tindakan pengamanan perdagangan menurut Pasal 69 Undang-Undang Perdagangan.',
        },
        {
          term: 'hambatan nontarif (non-tariff barrier)',
          meaning:
            'Pembatasan perdagangan selain bea masuk. Contohnya larangan impor dan kuota, yang disebut halaman WTO sebagai hambatan di samping bea masuk.',
        },
        {
          term: 'MFN (most-favoured-nation)',
          meaning:
            'Prinsip WTO bahwa keringanan yang diberikan kepada satu negara anggota, misalnya bea masuk yang lebih rendah, harus diberikan juga kepada semua anggota lain. Contohnya bea masuk umum yang menurut Peraturan Menteri Keuangan Nomor 37 Tahun 2026 disebut bea masuk Most Favoured Nation.',
        },
        {
          term: 'tindakan pengamanan perdagangan (safeguard)',
          meaning:
            'Pembatasan impor sementara untuk melindungi industri dalam negeri dari lonjakan impor yang menimbulkan kerugian serius atau ancaman kerugian serius. Contohnya bea masuk tindakan pengamanan atas benang selama dua tahun.',
        },
        {
          term: 'dumping',
          meaning:
            'Ekspor barang dengan harga lebih rendah daripada nilai normalnya. Undang-Undang Perdagangan menyebut tindakan untuk mengatasinya sebagai tindakan antidumping. Contohnya bea masuk antidumping yang ditetapkan Menteri Keuangan atas usulan Menteri Perdagangan.',
        },
        {
          term: 'harga dunia (world price)',
          meaning:
            'Harga barang di pasar internasional. Contohnya harga 50 ribu rupiah per unit dalam ilustrasi sub-bab ini, yang tidak berubah berapa pun jumlah yang diimpor karena negaranya kecil.',
        },
      ),

      h2('1. Perdagangan menguntungkan negara, tetapi tidak setiap orang'),
      p(
        'Sub-bab 2.4 Pengantar Ekonomi menunjukkan bahwa dua pihak yang berdagang sesuai keunggulan komparatifnya sama-sama bisa menikmati lebih banyak barang. Itu benar untuk negara secara keseluruhan. Namun keuntungan untuk negara tidak berarti setiap orang di dalamnya ikut untung. Ketika benang impor lebih murah daripada benang buatan dalam negeri, pembeli benang seperti pabrik kain diuntungkan, sedangkan pemintal benang dalam negeri kehilangan pembeli.',
      ),
      p(
        'Keuntungan dan kerugian itu juga tidak tersebar sama rata. Keuntungannya terbagi tipis di antara banyak pembeli, sedangkan kerugiannya terpusat pada satu industri yang tahu persis apa yang hilang. Karena itu desakan untuk proteksi lebih sering datang dari produsen yang dirugikan daripada dari pembeli yang tersebar, seperti terlihat dalam studi kasus di akhir sub-bab ini. Pemerintah punya beberapa alat untuk memenuhinya, dan setiap alat punya harga yang dibayar pihak lain.',
      ),

      h2('2. Alat proteksi dan aturan mainnya'),
      p(
        'Alat yang paling umum adalah bea masuk. Bea masuk bisa dihitung sebagai persen dari nilai barang, atau sebagai rupiah per satuan barang. Bea masuk tindakan pengamanan atas benang memakai cara kedua, yaitu rupiah per kilogram. Pasal 4 Peraturan Menteri Keuangan Nomor 37 Tahun 2026 menegaskan bahwa bea itu merupakan tambahan dari bea masuk umum (Most Favoured Nation) atau bea masuk preferensi berdasarkan perjanjian internasional yang sudah dikenakan.',
      ),
      p(
        'Alat kedua adalah kuota, yaitu batas jumlah impor. Selain itu ada hambatan nontarif lain seperti larangan impor dan prosedur yang berbelit. Halaman WTO tentang prinsip sistem perdagangan menyebut hambatan perdagangan mencakup bea masuk dan langkah seperti larangan impor atau kuota yang membatasi jumlah secara selektif.',
      ),
      p(
        'Halaman yang sama menjelaskan tiga aturan utama. Pertama, MFN, yaitu keringanan untuk satu negara anggota harus diberikan kepada semua anggota. Kedua, perlakuan nasional (national treatment), yaitu barang impor yang sudah masuk pasar diperlakukan sama dengan barang lokal. Halaman itu menegaskan bahwa memungut bea masuk atas impor tidak melanggar perlakuan nasional, karena aturan ini baru berlaku setelah barang masuk pasar. Ketiga, mengikat (binding), yaitu setiap negara menetapkan batas atas tarif yang hanya bisa dinaikkan lewat perundingan dengan mitra dagang. WTO mencatat bahwa sejak GATT dibentuk pada 1947 sampai 1948 sudah ada delapan putaran perundingan, dan pada pertengahan 1990-an tarif barang industri di negara industri sudah turun menjadi kurang dari 4 persen.',
      ),
      table(
        ['Alat', 'Cara kerjanya', 'Dasar atau contoh di Indonesia'],
        [
          [
            'Bea masuk',
            'Menaikkan harga barang impor',
            'Bea masuk umum, ditambah bea masuk tindakan pengamanan benang',
          ],
          ['Kuota', 'Membatasi jumlah impor', 'Pasal 69 ayat (2) Undang-Undang Perdagangan'],
          [
            'Pembatasan impor',
            'Melindungi industri tertentu atau menjaga neraca pembayaran',
            'Pasal 54 ayat (3) Undang-Undang Perdagangan',
          ],
          [
            'Bea masuk antidumping',
            'Mengatasi impor yang dijual di bawah nilai normal',
            'Pasal 70 Undang-Undang Perdagangan',
          ],
          [
            'Bea masuk imbalan',
            'Mengatasi impor yang disubsidi negara pengekspor',
            'Pasal 71 Undang-Undang Perdagangan',
          ],
        ],
      ),

      h2('3. Menghitung dampak bea masuk'),
      p(
        'Ambil satu barang impor dalam sebuah perekonomian kecil. Permintaan dalam negeri adalah 1.000 dikurangi 10 kali harga, dan penawaran dalam negeri adalah 10 kali harga dikurangi 200. Harga dalam ribu rupiah per unit dan jumlah dalam ribu unit, sehingga luas daerah di diagram bernilai juta rupiah. Harga dunia 50 ribu rupiah. Negara ini kecil, jadi berapa pun yang ia impor tidak mengubah harga dunia.',
      ),
      code(
        'text',
        `
        tanpa bea masuk, harga 50
          permintaan             = 1.000 - 10 × 50 = 500
          penawaran dalam negeri = 10 × 50 - 200   = 300
          impor                  = 500 - 300       = 200
        bea masuk 5, harga dalam negeri 55
          permintaan             = 1.000 - 10 × 55 = 450
          penawaran dalam negeri = 10 × 55 - 200   = 350
          impor                  = 450 - 350       = 100
        `,
        {
          caption:
            'Pasar barang impor ilustrasi. Harga dalam ribu rupiah per unit, jumlah dalam ribu unit.',
        },
      ),
      p(
        'Bea masuk menaikkan harga di dalam negeri sebesar bea itu sendiri, dari 50 menjadi 55, karena barang impor kini baru bisa dijual pada harga dunia ditambah bea masuk. Produsen dalam negeri ikut menjual pada harga 55, memproduksi lebih banyak, dan impor turun separuh. Siapa yang untung dan siapa yang rugi bisa dihitung dari luas daerah di diagram.',
      ),
      code(
        'text',
        `
        surplus konsumen turun = 5 × (500 + 450) ÷ 2   = 2.375
        surplus produsen naik  = 5 × (300 + 350) ÷ 2   = 1.625
        penerimaan bea masuk   = 5 × 100               = 500
        deadweight loss        = 2.375 - 1.625 - 500   = 250
          sisi produksi        = 5 × (350 - 300) ÷ 2   = 125
          sisi konsumsi        = 5 × (500 - 450) ÷ 2   = 125
        semua dalam juta rupiah
        `,
        { caption: 'Untung dan rugi dari bea masuk 5 ribu rupiah per unit dalam ilustrasi.' },
      ),
      image(
        '/images/ekonomi/tarif-impor.png',
        'Diagram pasar barang impor dengan jumlah dalam ribu unit di sumbu mendatar dan harga dalam ribu rupiah di sumbu tegak. Garis permintaan dalam negeri biru menurun dan garis penawaran dalam negeri oranye menanjak. Garis putus-putus mendatar menandai harga dunia 50 dan garis titik-titik menandai harga dengan bea masuk 55. Pada harga 50 produsen dalam negeri menjual 300 dan pembeli membeli 500. Pada harga 55 angkanya 350 dan 450. Daerah oranye tipis di kiri antara kedua harga adalah tambahan surplus produsen 1.625. Persegi abu-abu antara 350 dan 450 adalah penerimaan bea masuk 500. Dua segitiga berarsir di kiri dan kanan persegi itu masing-masing deadweight loss 125.',
        640,
        440,
        'Bea masuk 5 ribu rupiah menaikkan harga dari 50 menjadi 55. Pembeli kehilangan 2.375 juta rupiah, produsen dalam negeri mendapat 1.625, negara 500, dan 250 hilang tanpa diterima siapa pun. Diagram digambar dengan matplotlib dari ilustrasi sub-bab ini.',
      ),
      p(
        'Pembeli kehilangan 2.375 juta rupiah. Sebanyak 1.625 berpindah ke produsen dalam negeri dan 500 masuk kas negara. Sisanya 250 tidak diterima siapa pun. Bagian produksi 125 muncul karena 50 ribu unit kini dibuat di dalam negeri dengan biaya lebih tinggi daripada harga dunia. Bagian konsumsi 125 muncul karena 50 ribu unit tidak jadi dibeli, padahal pembelinya bersedia membayar lebih dari harga dunia.',
      ),
      p(
        'Deadweight loss dari pajak sudah dibahas di Pengantar Ekonomi Bab 5. Bea masuk adalah pajak atas barang impor, jadi logikanya sama. Bedanya, pajak dalam negeri hanya punya satu segitiga, sedangkan bea masuk punya dua, satu karena produksi dalam negeri yang lebih mahal dan satu karena pembelian yang batal.',
      ),

      h2('4. Kuota menaikkan harga yang sama, tetapi uangnya ke tempat lain'),
      p(
        'Misalkan pemerintah tidak memungut bea masuk, tetapi membatasi impor 100 ribu unit. Pada harga 50 pembeli ingin 500 sedangkan produsen dalam negeri hanya menjual 300, jadi kekurangannya 200 padahal impor hanya boleh 100. Harga naik sampai selisih permintaan dan penawaran dalam negeri tinggal 100.',
      ),
      code(
        'text',
        `
        permintaan - penawaran dalam negeri = kuota
        (1.000 - 10 P) - (10 P - 200) = 100
        1.200 - 20 P = 100
        P = 55
        `,
        { caption: 'Harga dengan kuota impor 100 ribu unit dalam ilustrasi.' },
      ),
      p(
        'Harga, produksi dalam negeri, dan pembelian sama persis dengan bea masuk 5 ribu rupiah, begitu juga deadweight loss 250. Bedanya hanya pada persegi abu-abu. Selisih 5 ribu rupiah antara harga dunia dan harga dalam negeri untuk setiap unit impor tidak masuk kas negara, tetapi dinikmati siapa pun yang memegang izin impor. Dalam ilustrasi ini nilainya 500 juta rupiah. Karena itu izin kuota punya nilai, dan pembagiannya mudah menjadi rebutan.',
      ),

      h2('5. Tindakan pengamanan, antidumping, dan imbalan'),
      p(
        'Undang-Undang Nomor 7 Tahun 2014 tentang Perdagangan mengatur proteksi dalam Bab IX tentang pelindungan dan pengamanan perdagangan. Pasal 69 mewajibkan pemerintah mengambil tindakan pengamanan bila lonjakan impor menyebabkan produsen dalam negeri dari barang sejenis atau barang yang langsung bersaing menderita kerugian serius atau ancaman kerugian serius. Bentuknya bea masuk tindakan pengamanan atau kuota. Bea masuknya ditetapkan menteri keuangan berdasarkan usulan yang telah diputuskan Menteri Perdagangan. Pasal 70 mengatur bea masuk antidumping untuk impor dengan harga lebih rendah daripada nilai normal, dan Pasal 71 bea masuk imbalan untuk impor yang menerima subsidi dari negara pengekspor.',
      ),
      p(
        'Undang-undang ini sudah diubah Undang-Undang Nomor 6 Tahun 2023 tentang Cipta Kerja. Pasal 46 undang-undang itu mengubah tiga puluh enam butir, tetapi tidak menyentuh Pasal 54 dan Pasal 67 sampai 72 yang dikutip di sub-bab ini.',
      ),
      p(
        'Di tingkat dunia, halaman WTO tentang safeguard menjelaskan bahwa negara anggota boleh membatasi impor sebuah barang untuk sementara bila lonjakan impornya menimbulkan atau mengancam menimbulkan kerugian serius bagi industri dalam negeri. Sebelum WTO, sebagian pemerintah melindungi industrinya lewat pengaturan yang disebut sukarela, yaitu pembatasan ekspor atas mobil, baja, dan semikonduktor. Perjanjian Safeguard WTO melarang langkah abu-abu semacam itu dan memberi batas waktu pada setiap tindakan pengamanan.',
      ),
      p(
        'Peraturan Menteri Keuangan Nomor 37 Tahun 2026 adalah contoh nyatanya. Bea masuk tindakan pengamanan dikenakan atas benang dari serat stapel sintetik dan artifisial pada enam pos tarif selama dua tahun, mulai 22 Mei 2026. Peraturan ini memperpanjang pengenaan yang diatur Peraturan Menteri Keuangan Nomor 46 Tahun 2023 yang telah berakhir masa berlakunya. Usulannya datang dari Menteri Perdagangan setelah rekomendasi Komite Pengamanan Perdagangan Indonesia. Bea ini berlaku untuk impor dari semua negara, kecuali 123 negara berkembang anggota WTO yang tercantum dalam lampirannya.',
      ),
      code(
        'text',
        `
        bea masuk tindakan pengamanan, per kilogram benang
          tahun pertama  22 Mei 2026 sampai 21 Mei 2027   Rp324
          tahun kedua    22 Mei 2027 sampai 21 Mei 2028   Rp308
        untuk 1 ton atau 1.000 kilogram
          tahun pertama  1.000 × Rp324 = Rp324.000
          tahun kedua    1.000 × Rp308 = Rp308.000
        turun Rp16 per kilogram, atau 16 ÷ 324 = 4,94 persen
        `,
        {
          caption:
            'Besaran bea masuk tindakan pengamanan menurut Lampiran Peraturan Menteri Keuangan Nomor 37 Tahun 2026.',
        },
      ),
      p(
        'Karena dihitung per kilogram, beban bea ini untuk setiap kilogram tetap Rp324 berapa pun harga benangnya. Bila harga benang dunia turun, beban itu menjadi bagian yang lebih besar dari harga barang, dan sebaliknya.',
      ),

      h2('Coba sendiri'),
      p(
        'Dengan pasar ilustrasi yang sama, misalkan bea masuk dinaikkan menjadi 10 ribu rupiah per unit. Berapa impor, penerimaan bea masuk, dan deadweight loss?',
      ),
      code(
        'text',
        `
        harga dalam negeri    = 50 + 10 = 60
        permintaan            = 1.000 - 10 × 60 = 400
        penawaran dalam negeri = 10 × 60 - 200  = 400
        impor                 = 400 - 400       = 0
        penerimaan bea masuk  = 10 × 0          = 0
        surplus konsumen turun = 10 × (500 + 400) ÷ 2 = 4.500
        surplus produsen naik  = 10 × (300 + 400) ÷ 2 = 3.500
        deadweight loss        = 4.500 - 3.500 - 0    = 1.000
        `,
        { caption: 'Jawaban Coba sendiri, dalam juta rupiah, dari pasar barang impor ilustrasi.' },
      ),
      p(
        'Bea masuk setinggi ini disebut tarif yang melarang (prohibitive tariff). Harga dalam negeri sama dengan harga tanpa perdagangan, impor berhenti, dan negara tidak menerima apa pun. Deadweight loss menjadi 1.000, empat kali lipat dari bea masuk 5 ribu rupiah.',
      ),

      h2('Rangkuman'),
      ul(
        'Perdagangan menguntungkan negara secara keseluruhan, tetapi produsen yang bersaing dengan impor bisa dirugikan.',
        'Alat proteksi meliputi bea masuk, kuota, dan hambatan nontarif seperti larangan impor.',
        'WTO tidak melarang tarif, tetapi mengatur perlakuan yang sama antaranggota dan batas atas tarif.',
        'Dalam ilustrasi, bea masuk 5 ribu rupiah memindahkan 1.625 juta rupiah ke produsen dan 500 ke negara, dan 250 hilang sebagai deadweight loss.',
        'Kuota yang menghasilkan harga yang sama memindahkan 500 itu kepada pemegang izin impor, bukan ke negara.',
        'Undang-Undang Perdagangan mengatur tindakan pengamanan, antidumping, dan imbalan, dan bea masuknya ditetapkan Menteri Keuangan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Halaman Office of the Historian, Departemen Luar Negeri Amerika Serikat, tentang proteksionisme antara dua perang dunia menceritakan bagaimana sebuah tarif tumbuh di luar rencana. Pada kampanye 1928, Herbert Hoover berjanji membantu petani dengan menaikkan tarif produk pertanian. Begitu revisi tarif dimulai, permintaan perlindungan datang dari kelompok kepentingan industri, dan rancangan yang tadinya untuk petani menjadi kenaikan tarif di semua sektor. Hasilnya Tariff Act of 1930, yang lebih dikenal sebagai tarif Smoot-Hawley.',
      ),
      p(
        'Halaman itu jujur soal batas pengetahuan. Para ahli berbeda pendapat tentang seberapa besar perlindungan yang benar-benar diberikan tarif itu, dan tentang apakah tarif itu memicu balasan dari negara lain yang memperdalam Depresi Besar. Yang pasti menurut halaman itu, Smoot-Hawley tidak membantu kerja sama antarnegara dan menjadi lambang kebijakan beggar-thy-neighbor, yaitu menguntungkan diri sendiri dengan merugikan tetangga. Kebijakan serupa yang dipakai banyak negara saat itu ikut menyebabkan penyusutan tajam perdagangan internasional.',
      ),
      code(
        'text',
        `
        Amerika Serikat dengan Eropa, juta dolar AS
                          1929     1932    turun
        impor dari Eropa  1.334     390      944, yaitu 70,8 persen
        ekspor ke Eropa   2.341     784    1.557, yaitu 66,5 persen
        perdagangan dunia 1929 sampai 1934: turun sekitar 66 persen
        `,
        {
          caption:
            'Angka dari halaman Protectionism in the Interwar Period. Persen penurunan dihitung penulis.',
        },
      ),
      p(
        'Angka ini tidak bisa dibaca sebagai akibat tarif saja, karena terjadi bersama Depresi Besar dan kebijakan serupa di banyak negara. Halaman itu mencatat bahwa sesudah Smoot-Hawley, mulai dengan Reciprocal Trade Agreements Act 1934, Amerika Serikat umumnya mengejar liberalisasi perdagangan lewat penurunan tarif bilateral atau multilateral.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Proteksi sering dibicarakan seolah biayanya ditanggung orang lain.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Bea masuk dibayar oleh negara asal barang"',
            'Pungutannya dikenakan pada barang dari negara lain',
            'Dalam ilustrasi negara kecil, harga dalam negeri naik penuh sebesar bea masuk, dari 50 menjadi 55. Pembeli di dalam negeri yang membayar harga lebih tinggi',
          ],
          [
            '"Proteksi melindungi lapangan kerja tanpa biaya"',
            'Pekerjaan di industri yang dilindungi terlihat jelas',
            'Pembeli membayar harga lebih tinggi untuk setiap unit, dan dalam ilustrasi 250 juta rupiah hilang tanpa diterima siapa pun',
          ],
          [
            '"WTO melarang semua tarif"',
            'WTO dikenal sebagai lembaga perdagangan bebas',
            'Halaman WTO sendiri menyebut sistemnya membolehkan tarif dan, dalam keadaan terbatas, bentuk proteksi lain. Yang diatur adalah perlakuan yang sama dan batas atas tarif',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menghitung dampak bea masuk biasanya terjadi saat memilih jumlah impor yang dipakai.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung penerimaan bea masuk dari impor sebelum bea, 5 kali 200',
            'Angka impor awal yang terlihat lebih dulu',
            'Bea masuk dipungut dari impor sesudah bea masuk berlaku, yaitu 100, jadi penerimaannya 500, bukan 1.000',
          ],
          [
            'Menghitung satu segitiga deadweight loss saja',
            'Diagram pajak di Pengantar Ekonomi Bab 5 hanya punya satu',
            'Bea masuk punya dua segitiga, sisi produksi dan sisi konsumsi, masing-masing 125',
          ],
          [
            'Menganggap bea masuk Rp324 per kilogram sebagai persen',
            'Bea masuk umum sering ditulis dalam persen',
            'Bea masuk tindakan pengamanan benang ditetapkan dalam rupiah per kilogram, jadi bebannya per kilogram tidak ikut naik turun bersama harga',
          ],
        ],
      ),

      references(
        {
          label: '34.1 Protectionism: An Indirect Subsidy from Consumers to Producers',
          href: 'https://openstax.org/books/principles-economics-3e/pages/34-1-protectionism-an-indirect-subsidy-from-consumers-to-producers',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang proteksi',
        },
        {
          label: 'Understanding the WTO, principles of the trading system',
          href: 'https://www.wto.org/english/thewto_e/whatis_e/tif_e/fact2_e.htm',
          source: 'World Trade Organization',
          note: 'MFN, perlakuan nasional, tarif yang mengikat, dan putaran perundingan',
        },
        {
          label: 'Safeguard measures',
          href: 'https://www.wto.org/english/tratop_e/safeg_e/safeg_e.htm',
          source: 'World Trade Organization',
          note: 'Tindakan pengamanan dan larangan langkah abu-abu',
        },
        {
          label: 'UU No. 7 Tahun 2014 tentang Perdagangan',
          href: 'https://peraturan.bpk.go.id/Details/38584/uu-no-7-tahun-2014',
          source: 'JDIH BPK',
          note: 'Pasal 54 dan Pasal 67 sampai 72, beserta status perubahannya',
        },
        {
          label:
            'PMK No. 37 Tahun 2026 tentang Pengenaan Bea Masuk Tindakan Pengamanan atas Impor Produk Benang (Selain Benang Jahit) dari Serat Stafel dan Artifisial',
          href: 'https://peraturan.bpk.go.id/Details/349202/pmk-no-37-tahun-2026',
          source: 'JDIH BPK',
          note: 'Bea masuk tindakan pengamanan Rp324 dan Rp308 per kilogram',
        },
        {
          label: 'Protectionism in the Interwar Period',
          href: 'https://history.state.gov/milestones/1921-1936/protectionism',
          source: 'Office of the Historian, U.S. Department of State',
          note: 'Tarif Smoot-Hawley 1930 dan penyusutan perdagangan dunia',
        },
      ),
    ],
  ),

  written(
    'neraca-pembayaran',
    'Neraca Pembayaran',
    13,
    'Neraca pembayaran sebagai catatan transaksi antara penduduk dan bukan penduduk, transaksi berjalan dengan empat komponennya, transaksi modal dan finansial, selisih perhitungan dan cadangan devisa, aturan tanda dalam tabel Bank Indonesia, hubungan transaksi berjalan dengan tabungan dan investasi, serta membaca Neraca Pembayaran Indonesia triwulan III 2026 termasuk revisi angka triwulan sebelumnya.',
    [
      p(
        'Pada 20 November 2026, Bank Indonesia mengumumkan Neraca Pembayaran Indonesia triwulan III 2026 surplus 0,1 miliar dolar AS. Dalam siaran pers yang sama tertulis transaksi berjalan defisit 2,0 miliar dolar AS. Bagaimana satu neraca bisa surplus dan defisit sekaligus, dan defisit mana yang perlu diperhatikan?',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Angka neraca pembayaran berasal dari siaran pers Bank Indonesia 20 November 2026 dan Lampiran Tabel 1 Laporan Neraca Pembayaran Indonesia triwulan III 2026, dalam juta dolar AS. Laporan itu menandai angka 2025 sampai triwulan II 2026 sebagai angka sementara dan triwulan III 2026 sebagai angka sangat sementara. Definisi penduduk berasal dari Undang-Undang Nomor 24 Tahun 1999 tentang Lalu Lintas Devisa dan Sistem Nilai Tukar, dan posisi cadangan devisa akhir Oktober 2026 dari siaran pers BI-Rate 18 November 2026.',
      ),

      terms(
        {
          term: 'neraca pembayaran (balance of payments)',
          meaning:
            'Catatan seluruh transaksi ekonomi antara penduduk suatu negara dan bukan penduduk selama satu periode. Contohnya Neraca Pembayaran Indonesia triwulan III 2026 yang disusun Bank Indonesia.',
        },
        {
          term: 'penduduk (resident)',
          meaning:
            'Menurut Pasal 1 Undang-Undang Nomor 24 Tahun 1999, orang, badan hukum, atau badan lainnya yang berdomisili atau berencana berdomisili di Indonesia sekurang-kurangnya satu tahun, termasuk perwakilan dan staf diplomatik Indonesia di luar negeri. Contohnya pabrik milik investor asing yang berbadan hukum di Indonesia.',
        },
        {
          term: 'transaksi berjalan (current account)',
          meaning:
            'Bagian neraca pembayaran yang mencatat perdagangan barang dan jasa, pendapatan primer, dan pendapatan sekunder. Contohnya defisit 2.022 juta dolar AS pada triwulan III 2026.',
        },
        {
          term: 'pendapatan primer (primary income)',
          meaning:
            'Penerimaan dan pembayaran imbal hasil investasi dan balas jasa tenaga kerja antara penduduk dan bukan penduduk. Contohnya pembayaran imbal hasil kepada investor asing, yang menurut siaran pers Bank Indonesia menentukan naik turunnya defisit pendapatan primer.',
        },
        {
          term: 'pendapatan sekunder (secondary income)',
          meaning:
            'Transfer tanpa imbalan antara penduduk dan bukan penduduk. Contohnya kiriman uang dari pekerja migran kepada keluarganya di Indonesia.',
        },
        {
          term: 'transaksi modal dan finansial (capital and financial account)',
          meaning:
            'Bagian neraca pembayaran yang mencatat transfer modal serta perubahan aset dan kewajiban finansial antara penduduk dan bukan penduduk, yaitu investasi langsung, investasi portofolio, derivatif finansial, dan investasi lainnya. Contohnya surplus 2,1 miliar dolar AS pada triwulan III 2026.',
        },
        {
          term: 'investasi langsung (direct investment)',
          meaning:
            'Penanaman modal yang memberi pengaruh atas pengelolaan usaha, misalnya membangun atau membeli pabrik. Contohnya surplus investasi langsung 2.259 juta dolar AS pada triwulan III 2026.',
        },
        {
          term: 'investasi portofolio (portfolio investment)',
          meaning:
            'Pembelian saham dan surat utang tanpa maksud mengendalikan usaha. Contohnya pembelian SBN oleh investor asing.',
        },
        {
          term: 'cadangan devisa (international reserves)',
          meaning:
            'Aset valuta asing yang dikelola bank sentral dan siap dipakai, misalnya untuk menstabilkan kurs. Contohnya 146,3 miliar dolar AS pada akhir September 2026.',
        },
      ),

      h2('1. Apa yang dicatat neraca pembayaran'),
      p(
        'Neraca pembayaran mencatat transaksi antara penduduk dan bukan penduduk. Yang menentukan bukan kewarganegaraan, tetapi tempat berdomisili. Pabrik milik investor Jepang yang berbadan hukum di Indonesia adalah penduduk, jadi penjualannya kepada pembeli di Indonesia tidak tercatat di neraca pembayaran. Ketika pabrik itu membayar dividen kepada pemiliknya di Jepang, barulah transaksinya tercatat.',
      ),
      p(
        'Datanya dikumpulkan dari banyak sumber. Pasal 3 Undang-Undang Nomor 24 Tahun 1999 mewajibkan setiap penduduk memberikan keterangan dan data tentang kegiatan lalu lintas devisanya kepada Bank Indonesia. Boks 1 Laporan NPI triwulan III 2026 menyebut data lalu lintas devisa sebagai salah satu sumber pemutakhiran angka.',
      ),
      p(
        'Satu hal perlu diperhatikan sebelum membaca tabelnya. Catatan Lampiran Tabel 1 menyebut tabel itu disusun berdasarkan BPM6, tetapi tanda plus dan minus mengikuti BPM5. Dalam praktiknya, angka positif berarti dana masuk ke Indonesia, misalnya ekspor atau modal asing yang masuk, dan angka negatif berarti dana keluar. Pengecualiannya baris cadangan devisa, yang menurut catatan kaki tabel bertanda negatif bila neraca surplus.',
      ),

      h2('2. Transaksi berjalan'),
      p(
        'Transaksi berjalan terdiri atas empat komponen. Untuk triwulan III 2026, angkanya sebagai berikut.',
      ),
      code(
        'text',
        `
        triwulan III 2026, juta dolar AS
        barang                10.721    ekspor 80.443, impor 69.722
        jasa                  -5.040
        pendapatan primer     -9.510    penerimaan 2.209, pembayaran 11.719
        pendapatan sekunder    1.807
        transaksi berjalan    -2.022    sekitar 0,5 persen PDB
        `,
        {
          caption:
            'Transaksi berjalan triwulan III 2026 dari Lampiran Tabel 1 Laporan NPI Bank Indonesia.',
        },
      ),
      p(
        'Siaran pers Bank Indonesia menjelaskan perbaikan dari triwulan sebelumnya. Surplus neraca perdagangan nonmigas meningkat karena ekspor nonmigas naik seiring kenaikan harga komoditas ekspor Indonesia. Defisit migas menurun karena impor minyak dan gas lebih rendah. Defisit jasa menyempit karena kunjungan wisatawan mancanegara meningkat. Defisit pendapatan primer menurun karena pembayaran imbal hasil investasi asing lebih rendah, sedangkan surplus pendapatan sekunder relatif stabil.',
      ),
      image(
        '/images/ekonomi/transaksi-berjalan-triwulanan.png',
        'Diagram batang bertumpuk transaksi berjalan Indonesia dari triwulan I 2024 sampai triwulan III 2026 dalam miliar dolar AS. Di atas garis nol, batang biru barang dan batang berarsir pendapatan sekunder. Di bawah garis nol, batang oranye jasa dan batang hijau pendapatan primer. Garis hitam bertitik menunjukkan transaksi berjalan, hampir selalu di bawah nol, kecuali triwulan III 2025 sekitar 4,1. Titik terendah triwulan II 2026 minus 12,6 ketika batang barang hanya sekitar 1,4, dan triwulan III 2026 minus 2,0.',
        640,
        480,
        'Barang selalu surplus, sedangkan jasa dan pendapatan primer selalu defisit pada sebelas triwulan ini. Angka dari Lampiran Tabel 1 Laporan NPI triwulan III 2026 Bank Indonesia. Diagram digambar dengan matplotlib.',
      ),
      p(
        'Diagram itu memperlihatkan pola yang lebih penting daripada angka satu triwulan. Di sebelas triwulan dari awal 2024 sampai triwulan III 2026, barang selalu surplus, pendapatan sekunder selalu surplus, sedangkan jasa dan pendapatan primer selalu defisit. Defisit pendapatan primer adalah yang terbesar. Pada triwulan III 2026 pembayaran pendapatan primer ke luar negeri 11.719 juta dolar AS, lebih dari lima kali penerimaannya yang 2.209 juta dolar AS.',
      ),

      h2('3. Transaksi modal dan finansial'),
      p('Bagian kedua mencatat dana yang membiayai transaksi berjalan.'),
      code(
        'text',
        `
        triwulan III 2026, juta dolar AS
        transaksi modal                      54
        transaksi finansial               2.025
          investasi langsung              2.259
          investasi portofolio             -230
          derivatif finansial              -388
          investasi lainnya                 384
        transaksi modal dan finansial     2.079    siaran pers: 2,1 miliar dolar AS
        `,
        {
          caption:
            'Transaksi modal dan finansial triwulan III 2026 dari Lampiran Tabel 1 Laporan NPI Bank Indonesia.',
        },
      ),
      p(
        'Menurut siaran pers, investasi langsung surplus sebagai cerminan persepsi positif investor terhadap prospek perekonomian dan iklim investasi. Investasi lainnya surplus terutama karena penduduk menarik kas dan simpanannya di luar negeri, dan dana yang ditarik pulang tercatat sebagai dana masuk. Investasi portofolio defisit, terutama karena aliran masuk modal asing ke surat utang dalam negeri lebih rendah di tengah ketidakpastian pasar keuangan global.',
      ),

      h2('4. Dari transaksi sampai cadangan devisa'),
      p('Kedua bagian dijumlahkan, lalu ditambah selisih perhitungan.'),
      code(
        'text',
        `
        triwulan III 2026, juta dolar AS
        transaksi berjalan                  -2.022
        transaksi modal dan finansial        2.079
        total                                   57
        selisih perhitungan bersih              23
        neraca keseluruhan                      80    siaran pers: surplus 0,1 miliar dolar AS
        transaksi cadangan devisa              -80    negatif berarti cadangan bertambah
        `,
        {
          caption:
            'Dari transaksi berjalan sampai cadangan devisa, Lampiran Tabel 1 Laporan NPI Bank Indonesia.',
        },
      ),
      p(
        'Selisih perhitungan bersih (net errors and omissions) muncul karena transaksi dicatat dari banyak sumber yang berbeda, sehingga jumlah seluruh catatan tidak persis seimbang. Inilah jawaban pertanyaan pembuka. Transaksi berjalan defisit 2.022 juta dolar AS, tetapi dana yang masuk lewat transaksi modal dan finansial lebih besar, sehingga neraca keseluruhan surplus 80 juta dolar AS dan cadangan devisa bertambah sebesar itu.',
      ),
      p(
        'Bila neraca keseluruhan defisit, cadangan devisa yang dipakai. Pada triwulan II 2026 neraca keseluruhan defisit 882 juta dolar AS, dan transaksi cadangan devisa tercatat positif 882.',
      ),
      p(
        'Posisi cadangan devisa naik dari 145.594 juta dolar AS pada akhir Juni menjadi 146.320 juta dolar AS pada akhir September 2026, bertambah 726. Padahal transaksi cadangan dalam neraca pembayaran hanya 80. Laporan itu tidak merinci selisihnya, tetapi angkanya menunjukkan bahwa posisi cadangan tidak hanya berubah karena transaksi yang tercatat di neraca pembayaran. Siaran pers menyebut posisi akhir September setara dengan pembiayaan 5,4 bulan impor atau 5,2 bulan impor dan pembayaran utang luar negeri pemerintah, di atas standar kecukupan internasional sekitar 3 bulan impor. Pada akhir Oktober 2026 posisinya 146,8 miliar dolar AS menurut siaran pers BI-Rate 18 November 2026.',
      ),

      h2('5. Transaksi berjalan, tabungan, dan investasi'),
      p(
        'Transaksi berjalan yang defisit berarti penduduk Indonesia secara keseluruhan membelanjakan dan menginvestasikan lebih banyak daripada pendapatan yang mereka peroleh. Selisihnya ditutup dana dari bukan penduduk lewat transaksi finansial. Hubungan ini bisa ditulis sebagai identitas.',
      ),
      code(
        'text',
        `
        transaksi berjalan = tabungan nasional - investasi dalam negeri
        defisit transaksi berjalan  berarti  investasi dalam negeri > tabungan nasional
        `,
        { caption: 'Identitas tabungan dan investasi dalam perekonomian terbuka.' },
      ),
      p(
        'Tabungan nasional mencakup tabungan pemerintah. Defisit APBN di Bab 8 berarti pemerintah menabung negatif, sehingga bila tabungan swasta dan investasi tidak berubah, defisit transaksi berjalan melebar. Identitas ini juga menjelaskan kenapa defisit transaksi berjalan tidak otomatis buruk. Bila dana dari luar negeri dipakai untuk investasi yang kelak menghasilkan, defisit itu bisa sehat. Yang perlu diperhatikan adalah besarnya terhadap PDB dan bentuk pembiayaannya, yang dibahas di sub-bab 9.4.',
      ),
      p(
        'Neraca pembayaran juga muncul dalam undang-undang. Pasal 54 ayat (3) Undang-Undang Perdagangan membolehkan pemerintah membatasi impor untuk menjaga neraca pembayaran atau neraca perdagangan. Sub-bab 9.1 menunjukkan bahwa pembatasan semacam itu punya harga yang ditanggung pembeli di dalam negeri.',
      ),

      h2('Coba sendiri'),
      p(
        'Pakai angka triwulan II 2026 dari Lampiran Tabel 1. Barang 1.352, jasa minus 6.037, pendapatan primer minus 9.667, pendapatan sekunder 1.760, transaksi modal 37, transaksi finansial 11.830, dan selisih perhitungan bersih minus 157, semuanya juta dolar AS. Hitung transaksi berjalan, total, dan neraca keseluruhan.',
      ),
      code(
        'text',
        `
        transaksi berjalan  = 1.352 - 6.037 - 9.667 + 1.760 = -12.592
        total               = -12.592 + 37 + 11.830         = -725
        neraca keseluruhan  = -725 - 157                    = -882
        `,
        { caption: 'Jawaban Coba sendiri, dalam juta dolar AS.' },
      ),
      p(
        'Hasilnya sama dengan tabel, dan cocok dengan siaran pers triwulan III yang menyebut neraca triwulan II defisit 0,9 miliar dolar AS dan transaksi berjalan defisit 12,6 miliar dolar AS atau 3,4 persen PDB.',
      ),

      h2('Rangkuman'),
      ul(
        'Neraca pembayaran mencatat transaksi antara penduduk dan bukan penduduk, dan penduduk ditentukan oleh domisili, bukan kewarganegaraan.',
        'Transaksi berjalan terdiri atas barang, jasa, pendapatan primer, dan pendapatan sekunder.',
        'Di sebelas triwulan sejak awal 2024, barang selalu surplus, sedangkan jasa dan pendapatan primer selalu defisit.',
        'Transaksi berjalan ditambah transaksi modal dan finansial dan selisih perhitungan menghasilkan neraca keseluruhan, yang menambah atau mengurangi cadangan devisa.',
        'Pada triwulan III 2026 transaksi berjalan defisit 2.022 juta dolar AS, tetapi neraca keseluruhan surplus 80 juta dolar AS.',
        'Transaksi berjalan sama dengan tabungan nasional dikurangi investasi dalam negeri.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Triwulan II 2026 menunjukkan seberapa cepat transaksi berjalan bisa berubah. Defisitnya 12.592 juta dolar AS atau 3,4 persen PDB, padahal triwulan sebelumnya 3.665 juta dolar AS. Penyebab langsungnya terlihat di baris barang. Surplus barang tinggal 1.352 juta dolar AS karena impor melonjak jauh lebih cepat daripada ekspor, baik impor nonmigas maupun migas.',
      ),
      code(
        'text',
        `
        juta dolar AS            triwulan I 2026   triwulan II 2026   naik
        ekspor barang                    66.424             73.420     6.996
        impor barang                     58.242             72.068    13.826
          impor nonmigas                 48.260             58.323    10.063
          impor migas                     8.001             13.098     5.097, yaitu 63,70 persen
        `,
        {
          caption:
            'Ekspor dan impor barang dari Lampiran Tabel 1 Laporan NPI triwulan III 2026. Impor nonmigas dan migas adalah barang dagangan umum. Selisih dan persen dihitung penulis.',
        },
      ),
      p(
        'Dalam angka mutlak, impor nonmigas bertambah paling banyak. Dalam persen, impor migas yang melonjak paling tajam. Pada triwulan III 2026 impor migas turun lagi menjadi 10.272 juta dolar AS, dan siaran pers menyebut lebih rendahnya impor minyak dan gas sebagai salah satu penyebab perbaikan transaksi berjalan.',
      ),
      p(
        'Kasus yang sama mengajarkan hal kedua. Boks 1 laporan triwulan III membandingkan angka lama dan baru. Transaksi berjalan triwulan II 2026 semula diumumkan defisit 12.487 juta dolar AS, lalu direvisi menjadi 12.592. Transaksi modal dan finansial triwulan itu direvisi dari 11.982 menjadi 11.867. Menurut laporan itu, perubahan terjadi karena pemutakhiran data lalu lintas devisa, data utang luar negeri, dan data institusi. Angka neraca pembayaran triwulan terbaru selalu angka sementara, dan bisa berubah di laporan berikutnya.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Kata defisit dan surplus di neraca pembayaran sering dibaca seperti laporan laba rugi perusahaan.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Defisit transaksi berjalan berarti negara bangkrut"',
            'Kata defisit terdengar seperti rugi',
            'Defisit transaksi berjalan berarti selisihnya dibiayai dana dari luar negeri. Pada triwulan III 2026 transaksi berjalan defisit, tetapi neraca keseluruhan surplus',
          ],
          [
            '"Neraca pembayaran surplus berarti negara untung"',
            'Surplus terdengar seperti laba',
            'Surplus neraca keseluruhan hanya berarti cadangan devisa bertambah. Dana yang masuk bisa berupa investasi maupun pinjaman yang kelak harus dibayar',
          ],
          [
            '"Cadangan devisa adalah tabungan pemerintah untuk dibelanjakan"',
            'Disebut cadangan devisa negara',
            'Menurut Pasal 10 Undang-Undang Bank Indonesia sebagaimana diubah Undang-Undang Nomor 4 Tahun 2023, mengelola cadangan devisa negara adalah wewenang Bank Indonesia dalam menjalankan kebijakan moneter',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Tabel neraca pembayaran punya aturan sendiri yang mudah terlewat.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membaca minus di baris cadangan devisa sebagai cadangan berkurang',
            'Minus biasanya berarti berkurang',
            'Catatan kaki Lampiran Tabel 1 menyebut negatif berarti surplus. Minus 80 pada triwulan III 2026 berarti cadangan bertambah 80',
          ],
          [
            'Heran ketika jumlah empat komponen berbeda 1 dari total yang tercetak',
            'Total seharusnya persis sama dengan jumlah komponennya',
            'Setiap angka dibulatkan sendiri. Triwulan I 2024 barang 9.326, jasa minus 4.214, pendapatan primer minus 8.837, dan pendapatan sekunder 1.304 berjumlah minus 2.421, sedangkan total tercetak minus 2.420',
          ],
          [
            'Membandingkan angka triwulan lama dari siaran pers lama dengan laporan baru',
            'Angkanya untuk triwulan yang sama',
            'Angka bisa direvisi. Transaksi berjalan triwulan II 2026 berubah dari defisit 12.487 menjadi 12.592 juta dolar AS',
          ],
        ],
      ),

      references(
        {
          label: '23.1 Measuring Trade Balances',
          href: 'https://openstax.org/books/principles-economics-3e/pages/23-1-measuring-trade-balances',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang neraca perdagangan dan transaksi berjalan',
        },
        {
          label: '23.4 The National Saving and Investment Identity',
          href: 'https://openstax.org/books/principles-economics-3e/pages/23-4-the-national-saving-and-investment-identity',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan tentang identitas tabungan dan investasi',
        },
        {
          label:
            'Neraca Pembayaran Indonesia Triwulan III 2026 Surplus, Ketahanan Eksternal Terjaga',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2825526.aspx',
          source: 'Bank Indonesia, 20 November 2026',
          note: 'Ringkasan dan penjelasan setiap komponen NPI triwulan III 2026',
        },
        {
          label: 'Laporan Neraca Pembayaran Indonesia',
          href: 'https://www.bi.go.id/id/publikasi/laporan/Documents/NPI_Tw-III_2026.pdf',
          source: 'Bank Indonesia, realisasi triwulan III 2026',
          note: 'Lampiran Tabel 1 dan Boks 1 tentang revisi angka',
        },
        {
          label: 'UU No. 24 Tahun 1999 tentang Lalu Lintas Devisa dan Sistem Nilai Tukar',
          href: 'https://peraturan.bpk.go.id/Details/45335/uu-no-24-tahun-1999',
          source: 'JDIH BPK',
          note: 'Definisi penduduk dan kewajiban memberikan data lalu lintas devisa',
        },
        {
          label:
            'BI-Rate Naik 25 bps menjadi 6,00%: Memperkuat Stabilitas, Mendorong Pertumbuhan Ekonomi',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2825426.aspx',
          source: 'Bank Indonesia',
          note: 'Posisi cadangan devisa akhir Oktober 2026',
        },
      ),
    ],
  ),

  written(
    'kurs-dan-pasar-valas',
    'Kurs dan Pasar Valuta Asing',
    15,
    'Kurs sebagai harga satu mata uang dalam mata uang lain, JISDOR sebagai kurs acuan Bank Indonesia, apresiasi dan depresiasi serta cara menghitung persennya, permintaan dan penawaran dolar di pasar valuta asing, kurs riil, paritas daya beli dengan data Bank Dunia 2025, dan dampak pelemahan rupiah bagi importir, eksportir, dan peminjam dalam dolar.',
    [
      p(
        'Pada 16 November 2026, JISDOR tercatat Rp18.250 per dolar AS. Sebelas hari kemudian, 27 November 2026, angkanya Rp18.375. APBN 2026 disusun dengan asumsi kurs Rp16.500 per dolar AS. Apa yang menentukan angka ini, kenapa ia bergerak setiap hari, dan siapa yang untung atau rugi ketika rupiah melemah?',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'JISDOR 16 sampai 27 November 2026 dan penjelasannya berasal dari halaman statistik dan halaman informasi kurs Bank Indonesia. Asumsi kurs APBN dan kurs tengah Bank Indonesia berasal dari paparan APBN KiTa 13 November 2026. Definisi apresiasi, depresiasi, kurs riil, dan paritas daya beli berasal dari Seri Kebanksentralan No. 24 Bank Indonesia Institute. Faktor konversi paritas daya beli dan kurs rata-rata tahunan berasal dari API Bank Dunia yang diperbarui 11 November 2026. Pasar dolar dengan garis lurus dan contoh kaos adalah ilustrasi.',
      ),

      terms(
        {
          term: 'kurs atau nilai tukar (exchange rate)',
          meaning:
            'Harga satu mata uang dalam mata uang lain. Contohnya Rp18.375 per dolar AS menurut JISDOR 27 November 2026.',
        },
        {
          term: 'JISDOR (Jakarta Interbank Spot Dollar Rate)',
          meaning:
            'Kurs acuan dolar AS terhadap rupiah yang disusun Bank Indonesia dari transaksi spot antarbank di pasar valuta asing Indonesia. Contohnya Rp18.250 pada 16 November 2026.',
        },
        {
          term: 'pasar valuta asing (foreign exchange market)',
          meaning:
            'Tempat bertemunya permintaan dan penawaran mata uang asing. Contohnya transaksi dolar AS terhadap rupiah antarbank yang menjadi dasar JISDOR.',
        },
        {
          term: 'apresiasi dan depresiasi (appreciation, depreciation)',
          meaning:
            'Menurut Seri Kebanksentralan No. 24, penguatan dan pelemahan nilai tukar secara bertahap yang digerakkan pasar. Contohnya rupiah yang terdepresiasi ketika JISDOR naik dari Rp18.250 menjadi Rp18.375.',
        },
        {
          term: 'devaluasi dan revaluasi (devaluation, revaluation)',
          meaning:
            'Menurut buku yang sama, kebijakan memperlemah atau memperkuat nilai tukar secara signifikan. Contohnya devaluasi rupiah September 1986 dari Rp1.134 menjadi Rp1.644 per dolar AS, dibahas di sub-bab 9.4.',
        },
        {
          term: 'kurs riil (real exchange rate)',
          meaning:
            'Kurs nominal yang disesuaikan dengan perbandingan tingkat harga di luar negeri dan di dalam negeri. Contohnya perbandingan harga kaos yang sama di Amerika Serikat dan Indonesia setelah dikonversi ke rupiah.',
        },
        {
          term: 'paritas daya beli (purchasing power parity, PPP)',
          meaning:
            'Gagasan bahwa kurs bergerak menyamakan daya beli dua mata uang, yang menurut Seri Kebanksentralan No. 24 cenderung berlaku dalam jangka panjang. Contohnya faktor konversi PPP Bank Dunia untuk Indonesia 2025 sebesar Rp4.721 per dolar internasional.',
        },
      ),

      h2('1. Kurs adalah harga'),
      p(
        'Seperti harga kopi susu yang ditulis dalam rupiah per gelas, kurs rupiah ditulis dalam rupiah per dolar AS. Bila angkanya naik dari Rp18.250 menjadi Rp18.375, satu dolar AS menjadi lebih mahal. Dengan kata lain, rupiah melemah. Angka kurs yang naik berarti rupiah yang melemah, dan banyak pembaca tersandung justru di sini.',
      ),
      p(
        'Kurs yang paling sering dikutip adalah JISDOR. Menurut halaman informasi kurs Bank Indonesia, JISDOR adalah harga spot dolar AS terhadap rupiah yang disusun dari kurs transaksi antarbank di pasar valuta asing Indonesia, lewat sistem pemantauan transaksi valuta asing di Bank Indonesia secara real time. Tujuannya memberi referensi harga pasar yang representatif. JISDOR tersedia setiap hari kerja. Sejak Peraturan Anggota Dewan Gubernur Nomor 7 Tahun 2026, data transaksinya diambil pukul 09.00 sampai 15.00 WIB dan dipublikasikan pukul 15.15 WIB.',
      ),
      table(
        ['Tanggal', 'JISDOR, rupiah per dolar AS'],
        [
          ['16 November 2026', '18.250'],
          ['17 November 2026', '18.264'],
          ['18 November 2026', '18.252'],
          ['19 November 2026', '18.269'],
          ['20 November 2026', '18.278'],
          ['23 November 2026', '18.223'],
          ['24 November 2026', '18.204'],
          ['25 November 2026', '18.303'],
          ['26 November 2026', '18.390'],
          ['27 November 2026', '18.375'],
        ],
      ),
      p(
        'Tanggal 21 dan 22 November tidak ada karena jatuh pada Sabtu dan Minggu. Arah kurs juga tidak lurus. Dalam sepuluh hari kerja itu rupiah sempat menguat sampai Rp18.204 pada 24 November, lalu melemah ke Rp18.390 dua hari kemudian.',
      ),

      h2('2. Menghitung apresiasi dan depresiasi'),
      p('Perubahan kurs bisa dihitung dari dua sisi, dan keduanya tidak memberi angka yang sama.'),
      code(
        'text',
        `
        16 November 2026   Rp18.250 per dolar AS
        27 November 2026   Rp18.375 per dolar AS
        harga dolar dalam rupiah   (18.375 - 18.250) ÷ 18.250 = 0,685 persen lebih mahal
        nilai rupiah dalam dolar   1 - 18.250 ÷ 18.375         = 0,680 persen lebih murah
        `,
        { caption: 'Perubahan JISDOR 16 sampai 27 November 2026 dihitung dari dua sisi.' },
      ),
      p(
        'Untuk perubahan kecil, selisihnya hanya di angka ketiga di belakang koma. Untuk perubahan besar, hasilnya jauh berbeda.',
      ),
      code(
        'text',
        `
        rata-rata 1997   Rp2.909 per dolar AS
        rata-rata 1998   Rp10.014 per dolar AS
        harga dolar naik    10.014 ÷ 2.909 - 1 = sekitar 244 persen
        nilai rupiah turun  1 - 2.909 ÷ 10.014 = sekitar 71 persen
        `,
        { caption: 'Kurs rata-rata tahunan dari API Bank Dunia, dibulatkan ke rupiah terdekat.' },
      ),
      p(
        'Kalimat rupiah melemah 244 persen keliru, karena sebuah mata uang tidak bisa kehilangan lebih dari 100 persen nilainya. Yang naik 244 persen adalah harga dolar dalam rupiah. Nilai rupiah dalam dolar turun sekitar 71 persen.',
      ),
      p(
        'Cara yang sama dipakai untuk membandingkan kurs dengan asumsi APBN di Bab 8. Paparan APBN KiTa 13 November 2026 mencatat kurs tengah Bank Indonesia Rp18.154 per dolar AS pada 12 November dan rata-rata Rp17.529 sejak awal tahun. Rata-rata itu 6,24 persen di atas asumsi APBN Rp16.500, dan posisi 12 November 10,02 persen di atasnya. Kolom outlook laporan semester dalam paparan yang sama mencantumkan Rp17.500.',
      ),

      h2('3. Permintaan dan penawaran dolar'),
      p(
        'Seperti harga barang, kurs ditentukan oleh permintaan dan penawaran. Yang meminta dolar adalah importir yang membayar barang, perusahaan yang membayar utang luar negeri atau dividen, dan penduduk yang menanam modal atau berwisata ke luar negeri. Yang menawarkan dolar adalah eksportir yang menukar hasil ekspornya, investor asing yang membeli saham atau SBN, dan wisatawan mancanegara.',
      ),
      p(
        'Misalkan permintaan dolar adalah 200 dikurangi 10 kali kurs, dan penawarannya 10 kali kurs dikurangi 160. Kurs ditulis dalam ribu rupiah per dolar dan jumlahnya dalam miliar dolar per bulan. Lalu investor asing menarik dana, sehingga penawaran dolar berkurang 10 miliar pada setiap kurs.',
      ),
      code(
        'text',
        `
        sebelum modal keluar
          200 - 10 E = 10 E - 160      E = 18, yaitu Rp18.000 per dolar, jumlah 20 miliar dolar
        sesudah penawaran berkurang 10
          200 - 10 E = 10 E - 170      E = 18,5, yaitu Rp18.500 per dolar, jumlah 15 miliar dolar
        harga dolar naik  500 ÷ 18.000 = 2,78 persen
        `,
        { caption: 'Pasar dolar ilustrasi. Angka dan bentuk garisnya bukan data Indonesia.' },
      ),
      image(
        '/images/ekonomi/pasar-valas.png',
        'Diagram pasar dolar AS terhadap rupiah dengan jumlah dolar dalam miliar per bulan di sumbu mendatar dan kurs dalam ribu rupiah per dolar di sumbu tegak. Garis permintaan dolar biru menurun dan garis penawaran dolar oranye menanjak, berpotongan di titik A pada 18.000 per dolar dan 20 miliar dolar. Garis oranye putus-putus penawaran sesudah modal keluar berada 10 miliar di kiri garis oranye, dengan panah dari garis lama ke garis baru. Titik B pada 18.500 per dolar dan 15 miliar dolar.',
        640,
        440,
        'Modal asing yang keluar mengurangi penawaran dolar, sehingga kurs naik dari A ke B dan rupiah melemah. Diagram digambar dengan matplotlib dari ilustrasi sub-bab ini.',
      ),
      p(
        'Seri Kebanksentralan No. 24 menjelaskan kurs dengan cara yang sama. Kurs ditentukan keseimbangan permintaan dan penawaran valuta asing, dan bila penawaran valuta asing bergeser ke kanan, rupiah terapresiasi, begitu pula sebaliknya. Apa pun yang mengubah keputusan importir, eksportir, dan investor akan menggeser salah satu garis, misalnya selisih suku bunga dengan Amerika Serikat yang dibahas di sub-bab 7.4, harga komoditas ekspor, dan sentimen investor.',
      ),

      h2('4. Kurs riil dan paritas daya beli'),
      p(
        'Kurs nominal saja tidak cukup untuk menilai apakah barang Indonesia murah bagi pembeli di luar negeri. Yang dibutuhkan adalah kurs riil. Seri Kebanksentralan No. 24 menuliskannya sebagai kurs nominal dikali tingkat harga luar negeri, dibagi tingkat harga dalam negeri.',
      ),
      code(
        'text',
        `
        kurs riil = kurs nominal × harga luar negeri ÷ harga dalam negeri
        kurs nominal              Rp18.000 per dolar AS
        kaos di Amerika Serikat   15 dolar, yaitu 15 × 18.000 = Rp270.000
        kaos yang sama di sini    Rp150.000
        kurs riil = 18.000 × 15 ÷ 150.000 = 1,8
        harga di sini naik 10 persen menjadi Rp165.000
        kurs riil = 18.000 × 15 ÷ 165.000 = 1,64
        `,
        { caption: 'Kurs riil untuk satu barang. Angkanya ilustrasi.' },
      ),
      p(
        'Kaos di Amerika Serikat 1,8 kali lebih mahal daripada kaos yang sama di Indonesia setelah dikonversi ke rupiah. Bila harga di Indonesia naik 10 persen sementara kurs nominal dan harga di Amerika Serikat tetap, kurs riil turun menjadi 1,64. Barang Indonesia menjadi relatif lebih mahal walaupun kurs nominal tidak bergerak sedikit pun. Karena itu Seri Kebanksentralan No. 24 menyebut kurs riil mencerminkan daya saing perdagangan sebuah negara.',
      ),
      p(
        'Paritas daya beli menyatakan bahwa dalam jangka panjang kurs bergerak menyamakan daya beli. Versi relatifnya menyatakan bahwa perubahan kurs sama dengan selisih inflasi kedua negara. Seri Kebanksentralan No. 24 memberi contoh. Bila inflasi Amerika Serikat 5 persen dan inflasi Indonesia 10 persen, rupiah terdepresiasi 5 persen terhadap dolar AS. Buku yang sama mengingatkan bahwa PPP cenderung berlaku dalam jangka panjang, ada penentu kurs lain selain inflasi, dan asumsinya sulit dipenuhi.',
      ),
      p(
        'Bank Dunia menerbitkan faktor konversi PPP. Menurut keterangan indikatornya, faktor ini mengubah mata uang yang berbeda ke mata uang bersama sambil menghapus perbedaan tingkat harga antarnegara, untuk tingkat PDB dengan dolar AS sebagai dasarnya. Satuannya mata uang setempat per dolar internasional, dan satu dolar internasional punya daya beli satu dolar AS di Amerika Serikat. Membagi faktor konversi itu dengan kurs pasar memberi perbandingan tingkat harga.',
      ),
      code(
        'text',
        `
        Indonesia 2025
        faktor konversi PPP     Rp4.721 per dolar internasional
        kurs rata-rata          Rp16.478 per dolar AS
        tingkat harga           4.721 ÷ 16.478  = 28,7 persen tingkat harga Amerika Serikat
        daya beli satu dolar    16.478 ÷ 4.721  = 3,49 dolar barang dan jasa Amerika Serikat
        `,
        {
          caption:
            'Faktor konversi PPP untuk PDB dan kurs resmi rata-rata tahunan dari API Bank Dunia.',
        },
      ),
      image(
        '/images/ekonomi/rasio-tingkat-harga-2025.png',
        'Diagram batang mendatar tingkat harga tujuh negara pada 2025 sebagai persen tingkat harga Amerika Serikat. Dari bawah ke atas, Indonesia 28,7 berwarna oranye, Thailand 30,7, Malaysia 31,6, Filipina 33,2, Singapura 60,5, Jepang 64,9, dan Amerika Serikat 100,0 berwarna biru.',
        640,
        440,
        'Tingkat harga barang dan jasa dalam PDB, dihitung dari faktor konversi PPP dibagi kurs rata-rata 2025 API Bank Dunia. Diagram digambar dengan matplotlib.',
      ),
      p(
        'Satu dolar yang ditukar ke rupiah dengan kurs pasar bisa membeli barang dan jasa senilai sekitar 3,49 dolar di Amerika Serikat. Indonesia tidak sendirian. Malaysia, Thailand, dan Filipina berada antara 30,7 dan 33,2 persen, sedangkan Singapura dan Jepang 60,5 dan 64,9 persen. Sub-bab 1.4 sudah menyebut bahwa perbedaan seperti ini biasanya besar untuk jasa yang tidak bisa diperdagangkan antarnegara.',
      ),

      h2('5. Siapa untung dan siapa rugi ketika rupiah melemah'),
      p(
        'Pelemahan rupiah dari Rp18.000 menjadi Rp18.500 per dolar AS dalam ilustrasi tadi terasa berbeda bagi setiap pihak.',
      ),
      code(
        'text',
        `
        importir mesin seharga 10.000 dolar AS
          kurs Rp18.000   10.000 × 18.000 = Rp180.000.000
          kurs Rp18.500   10.000 × 18.500 = Rp185.000.000
        eksportir yang menukar hasil ekspor 10.000 dolar AS
          kurs Rp18.000   Rp180.000.000 diterima
          kurs Rp18.500   Rp185.000.000 diterima
        perusahaan dengan utang 1 juta dolar AS
          kurs Rp18.000   Rp18.000.000.000
          kurs Rp18.500   Rp18.500.000.000
        `,
        { caption: 'Dampak pelemahan rupiah 2,78 persen bagi tiga pihak. Angkanya ilustrasi.' },
      ),
      p(
        'Importir membayar Rp5 juta lebih mahal untuk mesin yang sama, dan sebagian kenaikan biaya itu bisa sampai ke harga jual. Inilah sebabnya nilai tukar termasuk faktor yang memengaruhi inflasi inti di Bab 4, dan menjadi salah satu jalur transmisi di sub-bab 7.3. Eksportir menerima Rp5 juta lebih banyak untuk hasil ekspor yang sama. Perusahaan yang berutang dalam dolar tetapi berpenghasilan rupiah menanggung tambahan utang Rp500 juta tanpa meminjam sepeser pun lagi.',
      ),

      h2('Coba sendiri'),
      p(
        'Dengan pasar dolar ilustrasi yang sama, misalkan harga komoditas ekspor naik sehingga eksportir menukar 6 miliar dolar lebih banyak pada setiap kurs. Berapa kurs keseimbangan baru, dan berapa persen harga dolar berubah dari Rp18.000?',
      ),
      code(
        'text',
        `
        penawaran baru = 10 E - 160 + 6 = 10 E - 154
        200 - 10 E = 10 E - 154     E = 17,7, yaitu Rp17.700 per dolar, jumlah 23 miliar dolar
        harga dolar turun  300 ÷ 18.000 = 1,67 persen, rupiah menguat
        `,
        { caption: 'Jawaban Coba sendiri, dari pasar dolar ilustrasi.' },
      ),

      h2('Rangkuman'),
      ul(
        'Kurs adalah harga satu mata uang dalam mata uang lain, dan angka kurs rupiah per dolar yang naik berarti rupiah melemah.',
        'JISDOR adalah kurs acuan Bank Indonesia yang disusun dari transaksi spot antarbank.',
        'Persen kenaikan harga dolar tidak sama dengan persen penurunan nilai rupiah, dan bedanya besar untuk perubahan besar.',
        'Kurs ditentukan permintaan dan penawaran dolar, dan modal asing yang keluar melemahkan rupiah.',
        'Kurs riil memperhitungkan tingkat harga, dan pada 2025 tingkat harga Indonesia sekitar 28,7 persen tingkat harga Amerika Serikat.',
        'Rupiah yang melemah merugikan importir dan peminjam dalam dolar, tetapi menguntungkan eksportir.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Siaran pers Bank Indonesia 18 November 2026 mencatat nilai tukar rupiah pada 17 November 2026 Rp18.245 per dolar AS, melemah 0,66 persen dibandingkan posisi akhir Oktober 2026. Penyebabnya menurut siaran itu adalah ketidakpastian global yang tetap tinggi dan berlanjutnya sentimen investor asing di pasar saham. Dalam siaran yang sama Bank Indonesia menaikkan BI-Rate 25 basis poin menjadi 6,00 persen, antara lain untuk memperkuat stabilisasi nilai tukar rupiah, seperti dibahas di Bab 7.',
      ),
      p(
        'Paparan APBN KiTa 13 November 2026 menyebut pelemahan rupiah dipengaruhi faktor geopolitik dan arah kebijakan moneter global. JISDOR sesudahnya masih bergerak naik turun, dari Rp18.252 pada 18 November menjadi Rp18.375 pada 27 November. Satu keputusan suku bunga tidak menghentikan pergerakan kurs, tetapi mengubah salah satu alasan investor untuk menahan atau melepas aset rupiah.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kurs sering dibaca sebagai rapor kekuatan sebuah negara.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Kurs naik berarti rupiah menguat"',
            'Angka yang naik biasanya kabar baik',
            'Kurs ditulis dalam rupiah per dolar, jadi angka yang naik berarti dolar lebih mahal dan rupiah melemah',
          ],
          [
            '"Satu dolar sama dengan belasan ribu rupiah, berarti ekonomi Indonesia lemah"',
            'Angka kurs yang besar terlihat seperti tanda kelemahan',
            'Besarnya angka kurs bergantung pada satuan mata uang. Yen Jepang rata-rata 149,658 per dolar AS pada 2025 menurut API Bank Dunia, dan Jepang negara maju. Yang bermakna adalah perubahan kurs dan kurs riil',
          ],
          [
            '"Rupiah melemah merugikan semua orang"',
            'Berita lebih sering menonjolkan importir dan harga barang',
            'Eksportir menerima lebih banyak rupiah untuk setiap dolar hasil ekspornya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan dengan kurs biasanya terjadi saat menghitung persen dan membandingkan angka dari sumber berbeda.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyebut persen kenaikan harga dolar sebagai persen pelemahan rupiah',
            'Keduanya menggambarkan kejadian yang sama',
            'Dari Rp2.909 ke Rp10.014, harga dolar naik sekitar 244 persen, sedangkan nilai rupiah turun sekitar 71 persen',
          ],
          [
            'Membandingkan kurs dari sumber berbeda',
            'Semuanya disebut kurs rupiah',
            'Siaran pers Bank Indonesia menyebut Rp18.245 pada 17 November 2026, sedangkan JISDOR hari itu Rp18.264. Pakai satu jenis kurs untuk semua tanggal yang dibandingkan',
          ],
          [
            'Menganggap kurs PPP sebagai kurs yang seharusnya berlaku besok',
            'PPP terdengar seperti kurs yang benar',
            'Seri Kebanksentralan No. 24 menyebut PPP cenderung berlaku dalam jangka panjang dan asumsinya sulit dipenuhi',
          ],
        ],
      ),

      references(
        {
          label: '29.1 How the Foreign Exchange Market Works',
          href: 'https://openstax.org/books/principles-economics-3e/pages/29-1-how-the-foreign-exchange-market-works',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pasar valuta asing',
        },
        {
          label: '29.2 Demand and Supply Shifts in Foreign Exchange Markets',
          href: 'https://openstax.org/books/principles-economics-3e/pages/29-2-demand-and-supply-shifts-in-foreign-exchange-markets',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan tentang pergeseran permintaan dan penawaran valuta asing',
        },
        {
          label: 'Informasi Kurs JISDOR',
          href: 'https://www.bi.go.id/id/statistik/informasi-kurs/jisdor/default.aspx',
          source: 'Bank Indonesia',
          note: 'JISDOR 16 sampai 27 November 2026',
        },
        {
          label: 'JISDOR, Kurs Acuan Non-USD/IDR, dan Kurs Transaksi',
          href: 'https://www.bi.go.id/id/fungsi-utama/moneter/informasi-kurs/default.aspx',
          source: 'Bank Indonesia',
          note: 'Cara JISDOR disusun dan jam pengambilan datanya',
        },
        {
          label: 'Konsep, Dinamika dan Respon Kebijakan Nilai Tukar di Indonesia',
          href: 'https://www.bi.go.id/id/edukasi/Documents/BSK-24-Nilai-Tukar-Ferry.pdf',
          source: 'Bank Indonesia Institute, Seri Kebanksentralan No. 24, 2015',
          note: 'Apresiasi, depresiasi, kurs riil, paritas daya beli, dan permintaan serta penawaran valuta asing',
        },
        {
          label: 'Konferensi Pers, Kinerja APBN s.d. Oktober 2026',
          href: 'https://media.kemenkeu.go.id/getmedia/e15f6400-fc1e-4c21-aa7f-903cc971721d/Publikasi-Web-Konpers-APBN-KITA-Nov-2026.pdf?ext=.pdf',
          source: 'Kementerian Keuangan, APBN KiTa 13 November 2026',
          note: 'Asumsi kurs APBN 2026 dan kurs tengah Bank Indonesia',
        },
        {
          label: 'PPP conversion factor, GDP (LCU per international $)',
          href: 'https://api.worldbank.org/v2/country/IDN;MYS;THA;PHL;VNM;SGP;JPN;USA/indicator/PA.NUS.PPP?format=json&per_page=500&date=2022:2025',
          source: 'World Bank, API v2',
          note: 'Faktor konversi PPP 2025 untuk tujuh negara',
        },
        {
          label: 'Official exchange rate (LCU per US$, period average)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/PA.NUS.FCRF?format=json&per_page=100&date=1985:2025',
          source: 'World Bank, API v2',
          note: 'Kurs rupiah rata-rata tahunan 1985 sampai 2025',
        },
        {
          label:
            'BI-Rate Naik 25 bps menjadi 6,00%: Memperkuat Stabilitas, Mendorong Pertumbuhan Ekonomi',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2825426.aspx',
          source: 'Bank Indonesia',
          note: 'Rupiah 17 November 2026 dan alasan kenaikan BI-Rate',
        },
      ),
    ],
  ),

  written(
    'sistem-kurs-dan-aliran-modal',
    'Sistem Kurs dan Aliran Modal',
    15,
    'Pilihan sistem nilai tukar dari tetap sampai mengambang dan siapa yang menetapkannya menurut Undang-Undang Nomor 24 Tahun 1999, sejarah sistem kurs Indonesia dari devaluasi 1978 sampai mengambang sejak 14 Agustus 1997, sistem kurs terkait Hong Kong, trilema Mundell, investasi langsung dan portofolio dalam neraca pembayaran, serta kebijakan devisa hasil ekspor sumber daya alam.',
    [
      p(
        'Pada 14 Agustus 1997, Indonesia melepas sistem kurs yang sejak Januari 1994 menahan rupiah di dalam pita intervensi. Sebulan sebelumnya pita itu baru saja diperlebar menjadi 12 persen. Sejak hari itu, kurs rupiah ditentukan permintaan dan penawaran di pasar. Kenapa sebuah negara memilih menahan kursnya, kenapa Indonesia akhirnya melepaskannya, dan apa yang harus dikorbankan untuk setiap pilihan?',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Sejarah sistem kurs Indonesia berasal dari Seri Kebanksentralan No. 24 Bank Indonesia Institute, terbitan 2015. Pasal tentang sistem nilai tukar berasal dari Undang-Undang Nomor 24 Tahun 1999 dan penjelasannya. Hasil Mundell berasal dari siaran pers Nobel Ekonomi 1999, sistem kurs Hong Kong dari halaman Hong Kong Monetary Authority, aliran modal dari Laporan NPI triwulan III 2026 dan siaran pers BI-Rate 18 November 2026, dan kurs rata-rata tahunan dari API Bank Dunia.',
      ),

      terms(
        {
          term: 'sistem nilai tukar (exchange rate system)',
          meaning:
            'Menurut Pasal 1 Undang-Undang Nomor 24 Tahun 1999, sistem yang digunakan untuk pembentukan harga mata uang rupiah terhadap mata uang asing. Contohnya sistem mengambang yang berlaku sejak 14 Agustus 1997.',
        },
        {
          term: 'kurs tetap (fixed exchange rate)',
          meaning:
            'Sistem yang menahan kurs pada tingkat yang ditetapkan otoritas. Contohnya rupiah pada Rp625 per dolar AS sesudah devaluasi November 1978.',
        },
        {
          term: 'kurs mengambang (floating exchange rate)',
          meaning:
            'Sistem yang membiarkan kurs ditentukan permintaan dan penawaran di pasar. Contohnya rupiah sejak 14 Agustus 1997.',
        },
        {
          term: 'mengambang terkendali (managed floating)',
          meaning:
            'Sistem yang membiarkan kurs bergerak dalam arahan bank sentral, misalnya lewat kurs tengah harian dan pita intervensi. Contohnya rupiah antara September 1986 dan Agustus 1997.',
        },
        {
          term: 'pita intervensi (intervention band)',
          meaning:
            'Rentang di sekitar kurs tengah tempat kurs boleh bergerak, dijaga bank sentral dengan membeli dan menjual valuta asing di dekat batasnya. Contohnya pita Rp304 atau 12 persen pada Juli 1997.',
        },
        {
          term: 'aliran modal (capital flows)',
          meaning:
            'Perpindahan dana investasi antarnegara, yang tercatat di transaksi finansial neraca pembayaran. Contohnya aliran masuk bersih 4,80 miliar dolar AS pada triwulan IV 2026 sampai 16 November.',
        },
        {
          term: 'trilema (impossible trinity)',
          meaning:
            'Hasil Mundell bahwa dengan modal yang bebas berpindah, kebijakan moneter hanya bisa diarahkan ke sasaran luar negeri seperti kurs atau ke sasaran dalam negeri seperti tingkat harga, tidak keduanya sekaligus. Contohnya negara yang memilih kurs mengambang supaya suku bunganya bisa dipakai untuk sasaran inflasi.',
        },
        {
          term: 'devisa hasil ekspor sumber daya alam (DHE SDA)',
          meaning:
            'Menurut Peraturan Pemerintah Nomor 2 Tahun 2026, devisa hasil kegiatan ekspor barang yang berasal dari kegiatan pengusahaan, pengelolaan, atau pengolahan sumber daya alam. Contohnya devisa dari ekspor hasil sektor pertambangan, yang disebut Pasal 18A hasil perubahan ketiga.',
        },
      ),

      h2('1. Pilihan sistem nilai tukar'),
      p(
        'Penjelasan Pasal 5 Undang-Undang Nomor 24 Tahun 1999 menyebut tiga pilihan, yaitu sistem nilai tukar tetap, mengambang, dan mengambang terkendali. Siapa yang memilih juga diatur. Bank Indonesia mengajukan sistem nilai tukar, Pemerintah menetapkannya dengan Keputusan Presiden, lalu Bank Indonesia melaksanakan kebijakan nilai tukar berdasarkan sistem itu. Seri Kebanksentralan No. 24 menjelaskan alasannya. Perubahan sistem nilai tukar berdampak sangat luas, tidak hanya ke sektor moneter dan keuangan, tetapi juga ke konsumsi, investasi, dan perdagangan luar negeri.',
      ),
      table(
        [
          'Sistem',
          'Siapa yang menentukan kurs',
          'Kebijakan bank sentral menurut Seri Kebanksentralan No. 24',
        ],
        [
          ['Tetap', 'Otoritas menetapkan tingkatnya', 'Devaluasi atau revaluasi'],
          [
            'Mengambang terkendali',
            'Pasar, dalam arahan bank sentral',
            'Menetapkan kurs harian dan lebar kisaran intervensi',
          ],
          [
            'Mengambang',
            'Permintaan dan penawaran di pasar',
            'Intervensi di pasar valuta asing untuk meredam gejolak',
          ],
        ],
      ),
      p(
        'Dalam sistem mengambang, intervensi tidak dimaksudkan untuk membawa rupiah ke tingkat tertentu. Seri Kebanksentralan No. 24 menyebut intervensi Bank Indonesia lebih diarahkan untuk menstabilkan atau menghindari gejolak, bukan untuk mencapai atau mengarahkan rupiah ke tingkat atau kisaran tertentu.',
      ),

      h2('2. Sejarah sistem kurs Indonesia'),
      p('Seri Kebanksentralan No. 24 mencatat bahwa ketiga sistem pernah dipakai di Indonesia.'),
      table(
        ['Periode', 'Sistem', 'Catatan'],
        [
          [
            'Sebelum 1973',
            'Kurs berganda',
            'Sistem Bukti Ekspor sejak 1957 dan Sistem Bonus Ekspor sejak 1967',
          ],
          [
            '1973 sampai Maret 1983',
            'Tetap',
            'Devaluasi November 1978 dari Rp425 menjadi Rp625 per dolar AS',
          ],
          [
            'Maret 1983 sampai September 1986',
            'Mengambang terkendali secara ketat',
            'Devaluasi Maret 1983 dari Rp625 menjadi Rp825, dan September 1986 dari Rp1.134 menjadi Rp1.644',
          ],
          [
            'September 1986 sampai Januari 1994',
            'Mengambang terkendali lebih fleksibel',
            'Bank Indonesia mengeluarkan kurs tengah setiap hari',
          ],
          [
            'Januari 1994 sampai Agustus 1997',
            'Mengambang terkendali dengan pita intervensi',
            'Pita diperlebar beberapa kali sampai 12 persen',
          ],
          ['Sejak 14 Agustus 1997', 'Mengambang', 'Dikukuhkan Undang-Undang Nomor 24 Tahun 1999'],
        ],
      ),
      code(
        'text',
        `
        devaluasi      rupiah per dolar AS   harga dolar naik    nilai rupiah turun
        November 1978  425 menjadi 625       47,06 persen        32,00 persen
        Maret 1983     625 menjadi 825       32,00 persen        24,24 persen
        September 1986 1.134 menjadi 1.644   44,97 persen        31,02 persen
        `,
        {
          caption:
            'Tiga devaluasi menurut Seri Kebanksentralan No. 24. Persen dihitung penulis dengan cara sub-bab 9.3.',
        },
      ),
      p(
        'Pita intervensi dijaga dengan cara yang dijelaskan buku itu. Bank Indonesia membeli valuta asing bila kurs mendekati batas bawah pita dan menjual valuta asing bila kurs mendekati batas atas. Lebar pita diperlebar delapan kali.',
      ),
      code(
        'text',
        `
        pita intervensi
          awal            Rp6     0,25 persen
          September 1992  Rp10    0,5 persen
          Januari 1994    Rp20    1 persen
          September 1994  Rp30    1,5 persen
          Mei 1995        Rp44    2 persen
          Desember 1995   Rp66    3 persen
          Juni 1996       Rp118   5 persen
          September 1996  Rp192   8 persen
          Juli 1997       Rp304   12 persen
        `,
        { caption: 'Pelebaran pita intervensi menurut Seri Kebanksentralan No. 24.' },
      ),
      image(
        '/images/ekonomi/kurs-rupiah-1985-2025.png',
        'Diagram garis kurs rupiah per dolar AS rata-rata tahunan dari 1985 sampai 2025. Latar diberi pita abu-abu untuk masa mengambang terkendali ketat sampai 1986 dan masa pita intervensi 1994 sampai 1997, dan garis putus-putus tegak menandai 14 Agustus 1997. Garis naik pelan dari sekitar 1.111 pada 1985 sampai 2.909 pada 1997, melonjak ke 10.014 pada 1998, turun ke sekitar 7.855 pada 1999, lalu naik bertahap sampai 16.478 pada 2025.',
        640,
        480,
        'Kurs rata-rata tahunan dari API Bank Dunia, batas sistem kurs dari Seri Kebanksentralan No. 24. Karena rata-rata setahun, lonjakan sesudah Agustus 1997 baru terlihat penuh pada angka 1998. Diagram digambar dengan matplotlib.',
      ),
      p(
        'Seri Kebanksentralan No. 24 menceritakan alasan perpindahan ke sistem mengambang. Serangan spekulasi yang menjalar dari baht Thailand melemahkan rupiah, investor luar negeri menarik dananya besar-besaran, dan perusahaan serta bank dalam negeri memborong valuta asing untuk membayar atau melindungi kewajiban luar negerinya. Pemerintah dan Bank Indonesia mencoba intervensi di pasar valuta asing dan beberapa kali memperlebar pita, tetapi cadangan devisa terus menurun. Bila sistem lama dipertahankan, cadangan devisa dikhawatirkan habis dan menimbulkan krisis neraca pembayaran yang berat. Korea Selatan dan Thailand juga beralih ke sistem mengambang. Bab 10 membahas krisis ini lebih lengkap.',
      ),
      p(
        'Satu catatan tentang sistem devisa. Penjelasan Umum Undang-Undang Nomor 24 Tahun 1999 menyebut sejak 1970 pemerintah telah menerapkan sistem devisa bebas. Seri Kebanksentralan No. 24 menyebut Perpu Nomor 64 Tahun 1970 sebagai sistem semi terkontrol, karena devisa hasil ekspor masih wajib diserahkan kepada Bank Indonesia, dan menyebut sistem devisa bebas baru dimulai dengan PP Nomor 1 Tahun 1982. Dua dokumen resmi ini tidak sepakat, jadi tahun mulai sistem devisa bebas sebaiknya selalu disebut bersama sumbernya.',
      ),

      h2('3. Kurs tetap hari ini, Hong Kong'),
      p(
        'Kurs tetap bukan hanya cerita masa lalu. Menurut Hong Kong Monetary Authority, Linked Exchange Rate System berlaku di Hong Kong sejak 17 Oktober 1983. Lewat sistem currency board, kurs dolar Hong Kong dijaga stabil di dalam rentang 7,75 sampai 7,85 dolar Hong Kong per dolar AS. Rentangnya hanya 10 sen dolar Hong Kong, sekitar 1,3 persen dari batas bawahnya.',
      ),
      code(
        'text',
        `
        rentang kurs Hong Kong   7,75 sampai 7,85 dolar Hong Kong per dolar AS
        lebar rentang            7,85 - 7,75 = 0,10
        terhadap batas bawah     0,10 ÷ 7,75 = 1,29 persen
        `,
        { caption: 'Rentang Linked Exchange Rate System menurut Hong Kong Monetary Authority.' },
      ),

      h2('4. Trilema Mundell'),
      p(
        'Kenapa tidak semua negara memilih kurs tetap yang stabil seperti Hong Kong? Siaran pers Nobel Ekonomi 1999 untuk Robert Mundell merangkum jawabannya.',
      ),
      code(
        'text',
        `
        "With (i) free capital mobility, monetary policy can be oriented towards either
        (ii) an external objective – such as the exchange rate – or (iii) an internal
        (domestic) objective – such as the price level – but not both at the same time."

        Terjemahan penulis:
        "Dengan (i) mobilitas modal yang bebas, kebijakan moneter bisa diarahkan ke
        (ii) sasaran luar negeri, seperti nilai tukar, atau (iii) sasaran dalam negeri,
        seperti tingkat harga, tetapi tidak keduanya sekaligus."
        `,
        {
          caption:
            'Kutipan dari siaran pers Nobel Ekonomi 1999. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Siaran pers yang sama menyebut ketidakcocokan tiga hal ini, the incompatible trinity, sudah dianggap jelas oleh para ekonom dan disepakati sebagian besar peserta perdebatan kebijakan. Penjelasannya juga ada di sana. Dengan kurs tetap dan mobilitas modal yang tinggi, bank sentral harus melayani permintaan valuta asing pada kurs yang dipatok, sehingga kehilangan kendali atas jumlah uang beredar. Operasi pasar terbuka untuk kebijakan moneter sendiri menjadi sia-sia.',
      ),
      p(
        'Indonesia hari ini memilih dua sisi segitiga itu. Undang-Undang Nomor 24 Tahun 1999 membolehkan setiap penduduk bebas memiliki dan menggunakan devisa, dan Bab 7 menunjukkan kebijakan moneter Bank Indonesia diarahkan ke sasaran inflasi. Menurut trilema, kurs rupiah karena itu tidak bisa sekaligus dipatok, dan memang dibiarkan mengambang sejak 1997.',
      ),

      h2('5. Aliran modal dan kebijakan devisa'),
      p(
        'Modal yang bebas berpindah tidak semuanya sama. Lampiran Tabel 1 Laporan NPI memperlihatkan perbedaan investasi langsung dan investasi portofolio di sebelas triwulan terakhir.',
      ),
      code(
        'text',
        `
        juta dolar AS     investasi langsung   investasi portofolio
        I-2024                  4.822               -2.089
        II-2024                 2.354                3.080
        III-2024                5.136                9.770
        IV-2024                 3.570               -2.525
        I-2025                  2.767                1.042
        II-2025                 4.013               -8.039
        III-2025                4.479               -6.897
        IV-2025                 3.609                4.717
        I-2026                  3.725                  258
        II-2026                 3.082                9.934
        III-2026                2.259                 -230
        `,
        {
          caption:
            'Investasi langsung dan portofolio per triwulan, Lampiran Tabel 1 Laporan NPI triwulan III 2026.',
        },
      ),
      p(
        'Investasi langsung surplus di setiap triwulan, antara 2.259 dan 5.136 juta dolar AS. Investasi portofolio berganti tanda enam kali, dari defisit 8.039 sampai surplus 9.934 juta dolar AS. Dana yang membeli saham dan surat utang bisa masuk dan keluar dalam waktu singkat. Siaran pers BI-Rate 18 November 2026 memperlihatkan hal yang sama dalam hitungan minggu. Sampai 16 November 2026, modal keluar dari pasar saham 0,9 miliar dolar AS, tetapi secara keseluruhan aliran modal triwulan IV 2026 masuk bersih 4,80 miliar dolar AS, terutama lewat SBN.',
      ),
      p(
        'Karena itu negara yang memilih modal bebas berpindah tetap punya alat untuk mengatur arusnya. Undang-Undang Nomor 4 Tahun 2023 menyisipkan Pasal 10A ke Undang-Undang Bank Indonesia. Pasal itu membolehkan Bank Indonesia menetapkan ketentuan tentang pelaporan lalu lintas devisa dan pengelolaan risiko terkait aliran modal, serta tentang penerimaan atau penggunaan devisa oleh penduduk, dalam rangka menangani masalah stabilitas makroekonomi dan sistem keuangan.',
      ),
      p(
        'Contoh dari sisi pemerintah adalah Peraturan Pemerintah Nomor 36 Tahun 2023 tentang devisa hasil ekspor sumber daya alam, yang sudah diubah tiga kali. Pasal 7 hasil perubahan oleh Peraturan Pemerintah Nomor 8 Tahun 2025 mewajibkan DHE SDA yang sudah masuk ke rekening khusus tetap ditempatkan 100 persen di sistem keuangan Indonesia paling singkat 12 bulan. Untuk minyak dan gas bumi, yang wajib tetap ditempatkan paling sedikit 30 persen paling singkat 3 bulan. Perubahan kedua lewat Peraturan Pemerintah Nomor 2 Tahun 2026 mengubah antara lain tempat penempatan dan penggunaan devisanya, tetapi tidak mengubah Pasal 7. Perubahan ketiga lewat Peraturan Pemerintah Nomor 21 Tahun 2026, berlaku 1 Juni 2026, hanya mengubah Pasal 18A tentang ketentuan khusus untuk pelaksanaan perjanjian perdagangan bilateral. Menurut pertimbangannya, penataan ulang ini dilakukan untuk mendukung ketahanan eksternal, meningkatkan transparansi, dan memperdalam pasar keuangan dalam negeri.',
      ),

      h2('Coba sendiri'),
      p(
        'Seri Kebanksentralan No. 24 mencatat pita intervensi Rp192 setara 8 persen pada September 1996 dan Rp304 setara 12 persen pada Juli 1997. Dari setiap pasangan angka itu, kira-kira berapa kurs tengah yang dipakai sebagai dasar persen?',
      ),
      code(
        'text',
        `
        September 1996   192 ÷ 0,08 = Rp2.400 per dolar AS
        Juli 1997        304 ÷ 0,12 = Rp2.533 per dolar AS, dibulatkan
        `,
        {
          caption:
            'Jawaban Coba sendiri. Hasilnya perkiraan, karena persen dalam buku itu sudah dibulatkan.',
        },
      ),
      p(
        'Angka pertama dekat dengan kurs rata-rata 1996 menurut Bank Dunia, Rp2.342. Rata-rata 1997, Rp2.909, lebih tinggi karena sudah memuat lonjakan sesudah Agustus. Lebar pita yang bertambah dari Rp192 menjadi Rp304 tidak hanya karena persennya naik, tetapi juga karena kurs dasarnya ikut naik.',
      ),

      h2('Rangkuman'),
      ul(
        'Undang-Undang Nomor 24 Tahun 1999 menyebut tiga sistem nilai tukar, yaitu tetap, mengambang, dan mengambang terkendali.',
        'Bank Indonesia mengajukan sistem nilai tukar, Pemerintah menetapkannya, dan Bank Indonesia melaksanakan kebijakannya.',
        'Indonesia memakai kurs tetap sampai 1983, mengambang terkendali sampai Agustus 1997, dan mengambang sejak 14 Agustus 1997.',
        'Menurut trilema Mundell, dengan modal bebas berpindah, kebijakan moneter tidak bisa sekaligus mengejar kurs dan tingkat harga.',
        'Investasi langsung cenderung stabil, sedangkan investasi portofolio bisa berbalik arah dari triwulan ke triwulan.',
        'Pemerintah dan Bank Indonesia tetap punya alat untuk mengatur devisa, misalnya kewajiban menempatkan devisa hasil ekspor sumber daya alam di dalam negeri.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Diagram kurs rupiah memperlihatkan harga pilihan sistem kurs. Selama pita intervensi, kurs rata-rata naik pelan dari Rp2.161 pada 1994 menjadi Rp2.342 pada 1996. Setelah pita dilepas, rata-ratanya Rp2.909 pada 1997 dan Rp10.014 pada 1998. Pita menahan pergerakan selama cadangan devisa cukup untuk mempertahankannya. Ketika cadangan tidak lagi cukup, kurs yang lama tertahan bergerak sekaligus.',
      ),
      p(
        'Seri Kebanksentralan No. 24 juga menunjukkan alasan kedua kenapa krisis itu sulit ditangani. Di bawah PP Nomor 1 Tahun 1982, tidak ada kewajiban melaporkan lalu lintas devisa, sehingga besarnya kewajiban luar negeri swasta tidak bisa diketahui dengan jelas. Undang-Undang Nomor 24 Tahun 1999 mempertahankan sistem devisa bebas, tetapi menambahkan kewajiban memberikan data lalu lintas devisa kepada Bank Indonesia. Data itulah yang kini dipakai dalam menyusun neraca pembayaran di sub-bab 9.2.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Pilihan sistem kurs sering dinilai dari satu sisi saja.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Kurs tetap selalu lebih baik karena stabil"',
            'Pedagang dan peminjam menyukai kepastian',
            'Menurut trilema Mundell, dengan modal bebas berpindah, kurs tetap mengorbankan kebijakan moneter untuk sasaran dalam negeri. Indonesia 1997 menunjukkan kurs yang ditahan bisa lepas ketika cadangan devisa menipis',
          ],
          [
            '"Kurs mengambang berarti Bank Indonesia diam saja"',
            'Kata mengambang terdengar seperti dibiarkan',
            'Seri Kebanksentralan No. 24 menyebut Bank Indonesia tetap melakukan intervensi di pasar valuta asing, tetapi untuk meredam gejolak, bukan untuk mengarahkan rupiah ke tingkat tertentu',
          ],
          [
            '"Semua modal asing sama baiknya"',
            'Semuanya tercatat sebagai dana masuk',
            'Di sebelas triwulan terakhir investasi langsung selalu surplus, sedangkan investasi portofolio berganti tanda enam kali',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca sejarah kurs biasanya datang dari data rata-rata tahunan.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpulkan rupiah baru jatuh pada 1998 dari diagram rata-rata tahunan',
            'Lonjakan di diagram terlihat pada titik 1998',
            'Sistem berubah 14 Agustus 1997. Rata-rata 1997 masih memuat lebih dari tujuh bulan sebelum perubahan itu, jadi lonjakannya baru terlihat penuh di rata-rata 1998',
          ],
          [
            'Menganggap pita 12 persen sebagai kenaikan kurs 12 persen',
            'Angka persen terlihat seperti perubahan',
            'Pita adalah lebar rentang tempat kurs boleh bergerak, bukan besarnya pergerakan kurs',
          ],
          [
            'Menyebut tahun mulai sistem devisa bebas tanpa sumber',
            'Kedengarannya fakta sejarah yang pasti',
            'Penjelasan Undang-Undang Nomor 24 Tahun 1999 menyebut 1970, sedangkan Seri Kebanksentralan No. 24 menyebut PP Nomor 1 Tahun 1982',
          ],
        ],
      ),

      references(
        {
          label: '29.4 Exchange Rate Policies',
          href: 'https://openstax.org/books/principles-economics-3e/pages/29-4-exchange-rate-policies',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang kebijakan kurs',
        },
        {
          label: 'UU No. 24 Tahun 1999 tentang Lalu Lintas Devisa dan Sistem Nilai Tukar',
          href: 'https://peraturan.bpk.go.id/Details/45335/uu-no-24-tahun-1999',
          source: 'JDIH BPK',
          note: 'Pasal 1, 2, dan 5 beserta penjelasannya',
        },
        {
          label: 'Konsep, Dinamika dan Respon Kebijakan Nilai Tukar di Indonesia',
          href: 'https://www.bi.go.id/id/edukasi/Documents/BSK-24-Nilai-Tukar-Ferry.pdf',
          source: 'Bank Indonesia Institute, Seri Kebanksentralan No. 24, 2015',
          note: 'Sejarah sistem nilai tukar dan sistem devisa di Indonesia',
        },
        {
          label: 'Linked Exchange Rate System',
          href: 'https://www.hkma.gov.hk/eng/key-functions/money/linked-exchange-rate-system/',
          source: 'Hong Kong Monetary Authority',
          note: 'Sistem kurs terkait Hong Kong sejak 17 Oktober 1983',
        },
        {
          label: 'The Prize in Economic Sciences 1999, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1999/press-release/',
          source: 'The Nobel Prize',
          note: 'Model Mundell Fleming dan the incompatible trinity',
        },
        {
          label: 'Laporan Neraca Pembayaran Indonesia',
          href: 'https://www.bi.go.id/id/publikasi/laporan/Documents/NPI_Tw-III_2026.pdf',
          source: 'Bank Indonesia, realisasi triwulan III 2026',
          note: 'Investasi langsung dan portofolio per triwulan',
        },
        {
          label:
            'PP No. 36 Tahun 2023 tentang Devisa Hasil Ekspor dari Kegiatan Pengusahaan, Pengelolaan, dan/atau Pengolahan Sumber Daya Alam',
          href: 'https://peraturan.bpk.go.id/Details/255125/pp-no-36-tahun-2023',
          source: 'JDIH BPK',
          note: 'Status perubahan oleh PP 8/2025, PP 2/2026, dan PP 21/2026',
        },
        {
          label:
            'PP No. 21 Tahun 2026 tentang Perubahan Ketiga atas Peraturan Pemerintah Nomor 36 Tahun 2023',
          href: 'https://peraturan.bpk.go.id/Details/349944/pp-no-21-tahun-2026',
          source: 'JDIH BPK',
          note: 'Perubahan ketiga, berlaku 1 Juni 2026',
        },
        {
          label: 'Official exchange rate (LCU per US$, period average)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/PA.NUS.FCRF?format=json&per_page=100&date=1985:2025',
          source: 'World Bank, API v2',
          note: 'Kurs rupiah rata-rata tahunan 1985 sampai 2025',
        },
      ),
    ],
  ),
];
